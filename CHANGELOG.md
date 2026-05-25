# Changelog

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
