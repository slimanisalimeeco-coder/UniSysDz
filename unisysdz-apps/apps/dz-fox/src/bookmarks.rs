use serde::{Deserialize, Serialize};
use std::path::Path;

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Bookmark {
    pub title: String,
    pub url: String,
    pub folder: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct SearchEngine {
    pub id: String,
    pub name: String,
    pub query_template: String,
}

pub fn default_search_engines() -> Vec<SearchEngine> {
    vec![
        SearchEngine { id: "google".into(), name: "Google".into(), query_template: "https://www.google.com/search?q={query}".into() },
        SearchEngine { id: "bing".into(), name: "Bing".into(), query_template: "https://www.bing.com/search?q={query}".into() },
        SearchEngine { id: "ddg".into(), name: "DuckDuckGo".into(), query_template: "https://duckduckgo.com/?q={query}".into() },
        SearchEngine { id: "brave".into(), name: "Brave Search".into(), query_template: "https://search.brave.com/search?q={query}".into() },
        SearchEngine { id: "yahoo".into(), name: "Yahoo".into(), query_template: "https://search.yahoo.com/search?p={query}".into() },
        SearchEngine { id: "yandex".into(), name: "Yandex".into(), query_template: "https://yandex.com/search/?text={query}".into() },
        SearchEngine { id: "ecosia".into(), name: "Ecosia".into(), query_template: "https://www.ecosia.org/search?q={query}".into() },
        SearchEngine { id: "startpage".into(), name: "Startpage".into(), query_template: "https://www.startpage.com/sp/search?query={query}".into() },
        SearchEngine { id: "qwant".into(), name: "Qwant".into(), query_template: "https://www.qwant.com/?q={query}".into() },
        SearchEngine { id: "wiki".into(), name: "Wikipedia".into(), query_template: "https://en.wikipedia.org/wiki/Special:Search?search={query}".into() },
    ]
}

pub fn default_bookmarks() -> Vec<Bookmark> {
    vec![
        Bookmark {
            title: "UniSysDz Apps".into(),
            url: "https://github.com/slimanisalim/unisysdz-apps".into(),
            folder: "Toolbar".into(),
        },
        Bookmark {
            title: "Rust Language".into(),
            url: "https://www.rust-lang.org".into(),
            folder: "Toolbar".into(),
        },
        Bookmark {
            title: "Servo Engine".into(),
            url: "https://servo.org".into(),
            folder: "Toolbar".into(),
        },
        Bookmark {
            title: "MDN Web Docs".into(),
            url: "https://developer.mozilla.org".into(),
            folder: "Toolbar".into(),
        },
    ]
}

pub async fn save_bookmarks(path: &Path, items: &[Bookmark]) -> std::io::Result<()> {
    let payload = serde_json::to_string_pretty(items).expect("serializable bookmarks");
    tokio::fs::write(path, payload).await
}
