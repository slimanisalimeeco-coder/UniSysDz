mod ooxml;
mod sheets;
mod slides;
mod writer;

use clap::{Parser, Subcommand};

#[derive(Parser)]
#[command(name = "dz-office", version = "0.9.0", about = "Pure Rust Office Suite for UniSysDz")]
struct Cli {
    #[command(subcommand)]
    command: Commands,
}

#[derive(Subcommand)]
enum Commands {
    /// Open or inspect a Writer document (.docx / .md / .dzdoc)
    Writer {
        #[arg(short, long)]
        file: Option<String>,
        #[arg(long)]
        rtl: bool,
    },
    /// Open or evaluate a Sheets workbook (.xlsx / .csv / .dzsheet)
    Sheets {
        #[arg(short, long)]
        file: Option<String>,
        #[arg(long)]
        eval: Option<String>,
    },
    /// Open or present a Slides deck (.pptx / .dzslides)
    Slides {
        #[arg(short, long)]
        file: Option<String>,
        #[arg(long)]
        present: bool,
    },
    /// Display supported OOXML formats and suite metadata
    Info,
}

fn main() {
    let cli = Cli::parse();
    match cli.command {
        Commands::Writer { file, rtl } => {
            let mut doc = writer::Document::sample();
            doc.rtl = rtl;
            if let Some(path) = file {
                println!("dz-office writer: loading {}", path);
            }
            println!("{}", doc.summary());
        }
        Commands::Sheets { file, eval } => {
            let wb = sheets::Workbook::sample();
            if let Some(path) = file {
                println!("dz-office sheets: loading {}", path);
            }
            if let Some(formula) = eval {
                match wb.eval_formula(&formula) {
                    Ok(v) => println!("{} = {}", formula, v),
                    Err(e) => eprintln!("Formula error: {}", e),
                }
            } else {
                println!("Sheet '{}' ({} cells)", wb.name, wb.cells.len());
            }
        }
        Commands::Slides { file, present } => {
            let deck = slides::Presentation::sample();
            if let Some(path) = file {
                println!("dz-office slides: loading {}", path);
            }
            println!(
                "Deck '{}' — {} slides (present={})",
                deck.title,
                deck.slides.len(),
                present
            );
        }
        Commands::Info => {
            println!("DzOffice Suite v0.9.0 (pure Rust, MPL-2.0)");
            println!("Formats: {}", ooxml::supported_formats().join(", "));
        }
    }
}
