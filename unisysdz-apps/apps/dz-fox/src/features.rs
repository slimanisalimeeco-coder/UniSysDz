use serde::{Deserialize, Serialize};

/// Classic & modern Mozilla Firefox feature registry implemented in DzFox.
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct FeatureFlags {
    pub tracking_protection_strict: bool,
    pub https_only_mode: bool,
    pub vertical_tabs: bool,
    pub bookmarks_toolbar: bool,
    pub reader_mode_enabled: bool,
    pub do_not_track_gpc: bool,
    pub multi_account_containers: bool,
    pub reopen_closed_tabs: bool,
    pub find_in_page: bool,
    pub offline_reading_list: bool,
}

impl Default for FeatureFlags {
    fn default() -> Self {
        Self {
            tracking_protection_strict: true,
            https_only_mode: true,
            vertical_tabs: false,
            bookmarks_toolbar: true,
            reader_mode_enabled: true,
            do_not_track_gpc: true,
            multi_account_containers: true,
            reopen_closed_tabs: true,
            find_in_page: true,
            offline_reading_list: true,
        }
    }
}

#[derive(Debug, Clone, Copy, Serialize, Deserialize, PartialEq, Eq)]
pub enum Container {
    Default,
    Personal,
    Work,
    Banking,
    Shopping,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ExtensionManifest {
    pub id: String,
    pub name: String,
    pub version: String,
    pub enabled: bool,
}

pub fn builtin_extensions() -> Vec<ExtensionManifest> {
    vec![
        ExtensionManifest { id: "ublock".into(), name: "uBlock Shield".into(), version: "1.62.0".into(), enabled: true },
        ExtensionManifest { id: "dark-reader".into(), name: "Dark Reader".into(), version: "4.9.9".into(), enabled: false },
        ExtensionManifest { id: "containers".into(), name: "Multi-Account Containers".into(), version: "8.3.0".into(), enabled: true },
        ExtensionManifest { id: "tree-tabs".into(), name: "Vertical Tabs Sidebar".into(), version: "2.4.1".into(), enabled: false },
        ExtensionManifest { id: "pocket".into(), name: "Read Later (Pocket)".into(), version: "3.1.0".into(), enabled: true },
        ExtensionManifest { id: "translate-dz".into(), name: "Firefox Local Translate".into(), version: "1.5.0".into(), enabled: true },
    ]
}
