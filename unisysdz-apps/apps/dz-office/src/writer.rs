use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub enum Alignment {
    Left,
    Center,
    Right,
    Justify,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct TextRun {
    pub text: String,
    pub bold: bool,
    pub italic: bool,
    pub underline: bool,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Block {
    pub heading_level: Option<u8>,
    pub bullet: bool,
    pub align: Alignment,
    pub runs: Vec<TextRun>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Document {
    pub title: String,
    pub rtl: bool,
    pub blocks: Vec<Block>,
}

impl Document {
    pub fn sample() -> Self {
        Self {
            title: "UniSysDz Technical Brief".into(),
            rtl: false,
            blocks: vec![
                Block {
                    heading_level: Some(1),
                    bullet: false,
                    align: Alignment::Left,
                    runs: vec![TextRun {
                        text: "UniSysDz OS — Office Suite Specification".into(),
                        bold: true,
                        italic: false,
                        underline: false,
                    }],
                },
                Block {
                    heading_level: None,
                    bullet: false,
                    align: Alignment::Left,
                    runs: vec![TextRun {
                        text: "DzOffice is a standalone pure Rust productivity suite hosted in unisysdz-apps.".into(),
                        bold: false,
                        italic: false,
                        underline: false,
                    }],
                },
            ],
        }
    }

    pub fn word_count(&self) -> usize {
        self.blocks
            .iter()
            .flat_map(|b| b.runs.iter())
            .flat_map(|r| r.text.split_whitespace())
            .count()
    }

    pub fn summary(&self) -> String {
        format!(
            "Document '{}' ({} blocks, {} words, rtl={})",
            self.title,
            self.blocks.len(),
            self.word_count(),
            self.rtl
        )
    }

    pub fn to_markdown(&self) -> String {
        let mut out = String::new();
        for block in &self.blocks {
            if let Some(level) = block.heading_level {
                out.push_str(&"#".repeat(level.clamp(1, 6) as usize));
                out.push(' ');
            } else if block.bullet {
                out.push_str("- ");
            }
            for run in &block.runs {
                let mut text = run.text.clone();
                if run.bold {
                    text = format!("**{}**", text);
                }
                if run.italic {
                    text = format!("*{}*", text);
                }
                out.push_str(&text);
            }
            out.push_str("\n\n");
        }
        out
    }
}
