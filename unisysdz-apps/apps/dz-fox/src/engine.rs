use reqwest::Client;
use scraper::{Html, Selector};
use serde::{Deserialize, Serialize};
use thiserror::Error;
use url::Url;

/// Built-in Enhanced Tracking Protection blocklist (inspired by Mozilla ETP).
const TRACKER_DOMAINS: &[&str] = &[
    "doubleclick.net",
    "googletagmanager.com",
    "google-analytics.com",
    "connect.facebook.net",
    "ads.twitter.com",
    "scorecardresearch.com",
    "taboola.com",
    "outbrain.com",
];

#[derive(Debug, Error)]
pub enum EngineError {
    #[error("invalid URL: {0}")]
    InvalidUrl(#[from] url::ParseError),
    #[error("network request failed: {0}")]
    Network(#[from] reqwest::Error),
    #[error("blocked by Enhanced Tracking Protection: {0}")]
    BlockedTracker(String),
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ParsedPage {
    pub url: String,
    pub title: String,
    pub tls_secure: bool,
    pub trackers_blocked: usize,
    pub reader_text: String,
    pub links: Vec<String>,
}

#[derive(Clone)]
pub struct BrowserEngine {
    client: Client,
    strict_etp: bool,
}

impl BrowserEngine {
    pub fn new(strict_etp: bool) -> Result<Self, EngineError> {
        let client = Client::builder()
            .user_agent("DzFox/0.9.0 (UniSysDz; Rust; rv:134.0) Gecko-Compat/20261221")
            .use_rustls_tls()
            .https_only(false)
            .build()?;

        Ok(Self { client, strict_etp })
    }

    pub fn is_tracker(&self, target: &Url) -> bool {
        if !self.strict_etp {
            return false;
        }
        let Some(host) = target.host_str() else {
            return false;
        };
        let host = host.to_ascii_lowercase();
        TRACKER_DOMAINS
            .iter()
            .any(|domain| host == *domain || host.ends_with(&format!(".{domain}")))
    }

    pub async fn fetch_and_parse(&self, raw_url: &str) -> Result<ParsedPage, EngineError> {
        let url = Url::parse(raw_url)?;
        if self.is_tracker(&url) {
            return Err(EngineError::BlockedTracker(url.to_string()));
        }

        let tls_secure = url.scheme() == "https";
        let response = self.client.get(url.clone()).send().await?;
        let final_url = response.url().to_string();
        let html_body = response.text().await?;

        Ok(Self::parse_document(&final_url, &html_body, tls_secure, self.strict_etp))
    }

    fn parse_document(url: &str, body: &str, tls_secure: bool, strict_etp: bool) -> ParsedPage {
        let document = Html::parse_document(body);
        let title_sel = Selector::parse("title").expect("valid selector");
        let p_sel = Selector::parse("article p, main p, p").expect("valid selector");
        let a_sel = Selector::parse("a[href]").expect("valid selector");
        let script_sel = Selector::parse("script[src]").expect("valid selector");

        let title = document
            .select(&title_sel)
            .next()
            .map(|el| el.text().collect::<String>().trim().to_string())
            .filter(|t| !t.is_empty())
            .unwrap_or_else(|| url.to_string());

        let reader_text = document
            .select(&p_sel)
            .take(40)
            .map(|el| el.text().collect::<String>().trim().to_string())
            .filter(|line| line.len() > 24)
            .collect::<Vec<_>>()
            .join("\n\n");

        let mut links = Vec::new();
        for el in document.select(&a_sel).take(24) {
            if let Some(href) = el.value().attr("href") {
                if href.starts_with("http://") || href.starts_with("https://") {
                    links.push(href.to_string());
                }
            }
        }

        let mut trackers_blocked = 0;
        if strict_etp {
            for el in document.select(&script_sel) {
                if let Some(src) = el.value().attr("src") {
                    if TRACKER_DOMAINS.iter().any(|d| src.contains(d)) {
                        trackers_blocked += 1;
                    }
                }
            }
        }

        ParsedPage {
            url: url.to_string(),
            title,
            tls_secure,
            trackers_blocked,
            reader_text,
            links,
        }
    }
}
