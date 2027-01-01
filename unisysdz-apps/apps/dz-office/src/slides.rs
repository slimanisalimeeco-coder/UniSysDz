use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Slide {
    pub title: String,
    pub subtitle: String,
    pub bullets: Vec<String>,
    pub theme: String,
    pub notes: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Presentation {
    pub title: String,
    pub slides: Vec<Slide>,
}

impl Presentation {
    pub fn sample() -> Self {
        Self {
            title: "UniSysDz Roadmap".into(),
            slides: vec![
                Slide {
                    title: "UniSysDz OS".into(),
                    subtitle: "Independent Algerian OS powered by Linux 6.12 LTS & Pure Rust".into(),
                    bullets: vec![
                        "Memory-safe Rust userland".into(),
                        "Standalone GitHub App Library (unisysdz-apps)".into(),
                        "DzOffice Suite built in pure Rust".into(),
                    ],
                    theme: "emerald".into(),
                    notes: "Introduce the vision and separation between base ISO and external apps.".into(),
                },
                Slide {
                    title: "DzOffice Architecture".into(),
                    subtitle: "Writer · Sheets · Slides in one native .dzpkg".into(),
                    bullets: vec![
                        "OOXML container support (.docx, .xlsx, .pptx)".into(),
                        "Zero telemetry and full offline capability".into(),
                        "Native Arabic RTL & English LTR typography".into(),
                    ],
                    theme: "slate".into(),
                    notes: "Highlight formula evaluation and cross-platform export.".into(),
                },
            ],
        }
    }
}
