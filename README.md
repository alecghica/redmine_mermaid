# Redmine Mermaid

A Redmine plugin that renders [Mermaid](https://mermaid.js.org/) diagrams in issues, wiki pages, and anywhere else Redmine processes text — supporting both **Markdown (CommonMark)** and **Textile** formatting.

Claude Code assisted with the implementation.

## Requirements

- Redmine 5.0+ or 6.0+
- Ruby 3.0+
- CommonMark or Textile text formatting enabled (Administration > Settings > General > Text formatting)
- Internet access (Mermaid.js is loaded from jsDelivr CDN)

## Compatibility

| Plugin Version | Redmine    | Ruby | Text Formatting        |
|----------------|------------|------|------------------------|
| 1.0.0          | 5.x / 6.x | 3.0+ | CommonMark only        |
| 1.1.1          | 5.x / 6.x | 3.0+ | CommonMark + Textile   |
| 1.1.2          | 5.x / 6.x | 3.0+ | CommonMark + Textile   |
| 1.2.0          | 5.x / 6.x | 3.0+ | CommonMark + Textile   |

## Screenshots

### Wiki Page

Flowchart and sequence diagrams rendered on a wiki page. Regular code blocks (e.g. Ruby) are unaffected.

![Wiki page with mermaid diagrams](screenshots/wiki_page.png)

### Issue Page

Mermaid diagrams in issue descriptions render identically.

![Issue page with mermaid diagrams](screenshots/issue_page.png)

### Sequence Diagrams

Advanced sequence diagrams with participants, activation boxes, alt/else blocks, loops, and notes.

![Sequence diagrams](screenshots/sequence_diagrams.png)

## Supported Diagram Types

All diagram types supported by Mermaid.js v12 work out of the box, including:

- Flowchart / Graph
- Sequence Diagram
- Class Diagram
- State Diagram
- Entity Relationship Diagram
- Gantt Chart
- Pie Chart
- Git Graph
- Mindmap
- Timeline

See the [Mermaid documentation](https://mermaid.js.org/intro/) for the full list and syntax reference.

## Installation

1. Clone the repository into your Redmine plugins directory:

   ```bash
   cd /path/to/redmine/plugins
   git clone https://github.com/alecghica/redmine_mermaid.git
   ```

2. Restart Redmine:

   ```bash
   touch tmp/restart.txt
   ```

No database migrations are required.

## Usage

### Markdown (CommonMark)

Use a fenced code block with the `mermaid` language tag:

````markdown
```mermaid
graph TD
    A[Start] --> B{Decision}
    B -->|Yes| C[OK]
    B -->|No| D[Try Again]
    D --> B
```
````

### Textile

**Recommended — `<pre class="mermaid">`:**

```
<pre class="mermaid">
graph TD
    A[Start] --> B{Decision}
    B -->|Yes| C[OK]
    B -->|No| D[Try Again]
    D --> B
</pre>
```

This is the safest Textile syntax because Redmine does not process the contents of `<pre>` blocks, so arrows (`-->`) and other Mermaid syntax are preserved as-is.

As of version `1.1.2`, the plugin also handles the Redmine Textile output where
`<pre class="mermaid">` is rewritten to a plain `<div class="pre-wrapper"><pre>...</pre></div>`
before it reaches the browser.

**Alternative — `<pre><code class="mermaid">`:**

```
<pre><code class="mermaid">
graph TD
    A --> B
</code></pre>
```

**Standard mermaid.js — `<div class="mermaid">` with `<notextile>`:**

```
<notextile>
<div class="mermaid">
graph TD
    A --> B
</div>
</notextile>
```

The `<notextile>` wrapper is required here because Textile would otherwise mangle `-->` arrows inside `<div>` blocks.

When the page is viewed, the diagram source is replaced with a rendered SVG.
Large diagrams keep their natural size and can be scrolled horizontally in the
Redmine content area.

## How It Works

1. The plugin hooks into `view_layouts_base_html_head` to inject a `<script type="module">` on every page
2. The script imports Mermaid.js 12.4.1 from jsDelivr CDN. Mermaid's default theme and layout are used unless a diagram overrides them in its own configuration.
3. On page load it detects mermaid content in five ways:
   - `<pre><code data-language="mermaid">` — CommonMark fenced block output
   - `<pre><code class="mermaid">` — Textile `<pre><code>` style
   - `<pre class="mermaid">` — Textile `<pre>` style (recommended)
   - `<div class="mermaid">` — standard mermaid.js style
   - `<div class="pre-wrapper"><pre>...</pre></div>` when the first line is a Mermaid diagram declaration
4. Each detected element is rendered as an SVG diagram in place
5. Redmine's AJAX Preview is watched and newly inserted diagrams are rendered
6. Pages without mermaid content have no rendering overhead (the script exits early)

Non-mermaid code blocks are completely unaffected.

## Uninstallation

1. Remove the plugin directory:

   ```bash
   rm -rf plugins/redmine_mermaid
   ```

2. Restart Redmine.

No database rollback is needed since the plugin has no migrations.

## License

MIT License - see [LICENSE](LICENSE) for details.
