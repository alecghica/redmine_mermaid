# Changelog

## 2026-12-15

### Fixed

- detect Mermaid diagrams in plain preformatted issue description previews

## 1.2.0 — 2026-12-14

### Changed

- update Mermaid from the floating v11 CDN release to pinned v12.4.1
- use Mermaid v12 default theme and layout so diagrams match the current Live Editor more closely

### Fixed

- preserve the SVG's natural width and allow horizontal scrolling for large diagrams
- render Mermaid diagrams in Redmine previews for issue descriptions, notes, and wiki pages

## 1.1.2

- detect Mermaid diagrams in Redmine Textile output when Redmine rewrites
  `<pre class="mermaid">` to a plain `<div class="pre-wrapper"><pre>...</pre></div>`
- keep Mermaid auto-detection scoped to known diagram declarations so regular
  preformatted code blocks are not rendered accidentally
- update package metadata and README to document Textile behavior more accurately

## 1.1.1

- add support for Markdown and Textile Mermaid blocks

## 1.0.0

- initial release
