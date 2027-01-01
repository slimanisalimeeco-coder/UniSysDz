pub fn supported_formats() -> &'static [&'static str] {
    &[".docx", ".xlsx", ".pptx", ".md", ".csv", ".html", ".dzdoc", ".dzsheet", ".dzslides"]
}

pub fn content_types_xml() -> &'static str {
    r#"<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
</Types>"#
}
