# Mermaid 12 rendering

The plugin loads Mermaid 12.4.1 from jsDelivr using a fixed version. Pinning the
version keeps diagram rendering stable across deployments.

The plugin does not set a global theme or layout. Mermaid 12 selects its current
defaults for each diagram type, including the modern theme and ELK layout where
supported. A diagram can still select a theme or layout in its own Mermaid
configuration.

The plugin sets each rendered SVG to its viewBox width. Large diagrams remain
readable and scroll horizontally inside the Redmine content area instead of
being shrunk to fit that area.

Redmine inserts preview HTML into `.wiki-preview` after an AJAX request. The
plugin observes updates in that container and reruns diagram discovery after
the HTML is inserted. Redmine uses the same preview container for issue
descriptions, issue notes, and wiki page content.

Taskman's `zzzz_eea_patches` plugin contains a copy of the Mermaid head view.
Keep its CDN version and initialization settings in sync with this plugin.
