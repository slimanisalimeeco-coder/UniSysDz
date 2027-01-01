use serde::{Deserialize, Serialize};
use std::collections::BTreeMap;

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Workbook {
    pub name: String,
    pub cells: BTreeMap<String, String>,
}

impl Workbook {
    pub fn sample() -> Self {
        let mut cells = BTreeMap::new();
        cells.insert("A1".into(), "Item".into());
        cells.insert("B1".into(), "Qty".into());
        cells.insert("C1".into(), "Unit Price".into());
        cells.insert("D1".into(), "Total".into());
        cells.insert("A2".into(), "Live USB Drives".into());
        cells.insert("B2".into(), "10".into());
        cells.insert("C2".into(), "1200".into());
        cells.insert("D2".into(), "=B2*C2".into());
        cells.insert("A3".into(), "Build Runners".into());
        cells.insert("B3".into(), "4".into());
        cells.insert("C3".into(), "4500".into());
        cells.insert("D3".into(), "=B3*C3".into());
        cells.insert("D4".into(), "=SUM(D2:D3)".into());
        Self {
            name: "Budget".into(),
            cells,
        }
    }

    pub fn numeric_cell(&self, key: &str) -> Option<f64> {
        let raw = self.cells.get(&key.to_uppercase())?;
        if raw.starts_with('=') {
            self.eval_formula(raw).ok()
        } else {
            raw.trim().parse::<f64>().ok()
        }
    }

    pub fn eval_formula(&self, raw: &str) -> Result<f64, String> {
        let expr = raw.trim().strip_prefix('=').unwrap_or(raw).trim();
        let upper = expr.to_uppercase();

        if let Some(inner) = upper.strip_prefix("SUM(").and_then(|s| s.strip_suffix(')')) {
            return Ok(self.expand_range(inner).into_iter().sum());
        }
        if let Some(inner) = upper
            .strip_prefix("AVG(")
            .or_else(|| upper.strip_prefix("AVERAGE("))
            .and_then(|s| s.strip_suffix(')'))
        {
            let vals = self.expand_range(inner);
            if vals.is_empty() {
                return Ok(0.0);
            }
            return Ok(vals.iter().sum::<f64>() / vals.len() as f64);
        }
        if let Some(inner) = upper.strip_prefix("MIN(").and_then(|s| s.strip_suffix(')')) {
            return Ok(self
                .expand_range(inner)
                .into_iter()
                .fold(f64::INFINITY, f64::min));
        }
        if let Some(inner) = upper.strip_prefix("MAX(").and_then(|s| s.strip_suffix(')')) {
            return Ok(self
                .expand_range(inner)
                .into_iter()
                .fold(f64::NEG_INFINITY, f64::max));
        }
        if let Some(inner) = upper.strip_prefix("COUNT(").and_then(|s| s.strip_suffix(')')) {
            return Ok(self.expand_range(inner).len() as f64);
        }

        if let Some((a, b)) = upper.split_once('*') {
            return Ok(self.resolve_term(a)? * self.resolve_term(b)?);
        }
        if let Some((a, b)) = upper.split_once('+') {
            return Ok(self.resolve_term(a)? + self.resolve_term(b)?);
        }
        if let Some((a, b)) = upper.split_once('-') {
            return Ok(self.resolve_term(a)? - self.resolve_term(b)?);
        }
        if let Some((a, b)) = upper.split_once('/') {
            let denom = self.resolve_term(b)?;
            if denom == 0.0 {
                return Err("Division by zero".into());
            }
            return Ok(self.resolve_term(a)? / denom);
        }

        self.resolve_term(&upper)
    }

    fn resolve_term(&self, term: &str) -> Result<f64, String> {
        let t = term.trim();
        if let Ok(n) = t.parse::<f64>() {
            return Ok(n);
        }
        self.numeric_cell(t)
            .ok_or_else(|| format!("Invalid reference '{}'", t))
    }

    fn expand_range(&self, spec: &str) -> Vec<f64> {
        if let Some((start, end)) = spec.split_once(':') {
            let sc = start.chars().take_while(|c| c.is_ascii_alphabetic()).collect::<String>();
            let sr = start[sc.len()..].parse::<usize>().unwrap_or(1);
            let ec = end.chars().take_while(|c| c.is_ascii_alphabetic()).collect::<String>();
            let er = end[ec.len()..].parse::<usize>().unwrap_or(sr);
            if sc == ec && !sc.is_empty() {
                return (sr..=er)
                    .filter_map(|r| self.numeric_cell(&format!("{}{}", sc, r)))
                    .collect();
            }
        }
        spec.split(',')
            .filter_map(|s| self.resolve_term(s).ok())
            .collect()
    }
}
