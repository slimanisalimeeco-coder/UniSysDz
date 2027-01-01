mod bookmarks;
mod engine;
mod features;
mod tabs;

use bookmarks::{default_bookmarks, default_search_engines};
use clap::Parser;
use engine::BrowserEngine;
use tabs::TabManager;
use tracing::{info, warn};

/// DzFox — Mozilla-inspired privacy-first web browser built in Rust for UniSysDz.
#[derive(Parser, Debug)]
#[command(name = "dz-fox", version, about)]
struct Args {
    /// Initial URL to open on launch
    #[arg(short, long, default_value = "about:home")]
    url: String,

    /// Start in an isolated Private Browsing session
    #[arg(short, long, default_value_t = false)]
    private: bool,

    /// Render the requested page directly in Reader Mode
    #[arg(short, long, default_value_t = false)]
    reader: bool,

    /// Disable strict Enhanced Tracking Protection
    #[arg(long, default_value_t = false)]
    no_etp: bool,

    /// Output parsed page metadata as JSON (headless mode)
    #[arg(long, default_value_t = false)]
    headless: bool,
}

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    tracing_subscriber::fmt()
        .with_env_filter("dz_fox=info")
        .init();

    let args = Args::parse();
    let engine = BrowserEngine::new(!args.no_etp)?;
    let mut manager = TabManager::new(&args.url, args.private);
    let bookmarks = default_bookmarks();
    let engines = default_search_engines();

    info!(
        version = env!("CARGO_PKG_VERSION"),
        private = args.private,
        etp_strict = !args.no_etp,
        bookmarks = bookmarks.len(),
        search_engines = engines.len(),
        "Starting DzFox Rust Browser"
    );

    if args.url.starts_with("http://") || args.url.starts_with("https://") {
        match engine.fetch_and_parse(&args.url).await {
            Ok(page) => {
                if let Some(tab) = manager.active_mut() {
                    tab.navigate(&page.url, &page.title);
                    tab.reader_mode = args.reader;
                    tab.trackers_blocked = page.trackers_blocked;
                }
                if args.headless {
                    println!("{}", serde_json::to_string_pretty(&page)?);
                } else {
                    println!("Title: {} ({})", page.title, if page.tls_secure { "HTTPS" } else { "HTTP" });
                    println!("Trackers blocked: {}", page.trackers_blocked);
                    if args.reader {
                        println!("\n{}\n", page.reader_text);
                    }
                }
            }
            Err(err) => warn!(error = %err, "Failed to load URL"),
        }
    } else {
        println!(
            "DzFox v{} ready — {} tabs open (private: {})",
            env!("CARGO_PKG_VERSION"),
            manager.tabs.len(),
            args.private
        );
    }

    Ok(())
}
