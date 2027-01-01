use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Tab {
    pub id: u64,
    pub title: String,
    pub url: String,
    pub private: bool,
    pub reader_mode: bool,
    pub history: Vec<String>,
    pub history_index: usize,
    pub trackers_blocked: usize,
}

impl Tab {
    pub fn new(id: u64, url: impl Into<String>, private: bool) -> Self {
        let initial = url.into();
        Self {
            id,
            title: if private {
                "New Private Tab".to_string()
            } else {
                "DzFox Start".to_string()
            },
            url: initial.clone(),
            private,
            reader_mode: false,
            history: vec![initial],
            history_index: 0,
            trackers_blocked: 0,
        }
    }

    pub fn navigate(&mut self, next_url: impl Into<String>, title: impl Into<String>) {
        let next = next_url.into();
        if self.history_index + 1 < self.history.len() {
            self.history.truncate(self.history_index + 1);
        }
        self.history.push(next.clone());
        self.history_index = self.history.len() - 1;
        self.url = next;
        self.title = title.into();
    }

    pub fn go_back(&mut self) -> Option<&str> {
        if self.history_index == 0 {
            return None;
        }
        self.history_index -= 1;
        self.url = self.history[self.history_index].clone();
        Some(&self.url)
    }

    pub fn go_forward(&mut self) -> Option<&str> {
        if self.history_index + 1 >= self.history.len() {
            return None;
        }
        self.history_index += 1;
        self.url = self.history[self.history_index].clone();
        Some(&self.url)
    }
}

pub struct TabManager {
    next_id: u64,
    pub tabs: Vec<Tab>,
    pub active_id: u64,
}

impl TabManager {
    pub fn new(initial_url: impl Into<String>, private: bool) -> Self {
        let first = Tab::new(1, initial_url, private);
        Self {
            next_id: 2,
            active_id: first.id,
            tabs: vec![first],
        }
    }

    pub fn open_tab(&mut self, url: impl Into<String>, private: bool) -> u64 {
        let id = self.next_id;
        self.next_id += 1;
        self.tabs.push(Tab::new(id, url, private));
        self.active_id = id;
        id
    }

    pub fn close_tab(&mut self, id: u64) -> bool {
        if self.tabs.len() <= 1 {
            return false;
        }
        if let Some(pos) = self.tabs.iter().position(|t| t.id == id) {
            self.tabs.remove(pos);
            if self.active_id == id {
                let fallback = pos.saturating_sub(1);
                self.active_id = self.tabs[fallback].id;
            }
            return true;
        }
        false
    }

    pub fn active_mut(&mut self) -> Option<&mut Tab> {
        self.tabs.iter_mut().find(|t| t.id == self.active_id)
    }
}
