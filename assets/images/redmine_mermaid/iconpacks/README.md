# Mermaid icon packs

This folder contains the icon packs used by Mermaid in Redmine.

## Location

JSON files must be placed in this plugin folder:

```text
plugins/redmine_mermaid/assets/images/redmine_mermaid/iconpacks/
```

Example:

```text
plugins/redmine_mermaid/assets/images/redmine_mermaid/iconpacks/icons.json
```

## Expected format

Each file must be an Iconify JSON file and must include the `prefix` field.

Simplified example:

```json
{
  "prefix": "logos",
  "icons": {
    "aws-lambda": {
      "body": "...",
      "width": 24,
      "height": 24
    }
  }
}
```

The value of `prefix` is the name that will be used inside Mermaid diagrams.

For example, if the JSON contains:

```json
{
  "prefix": "logos"
}
```

then Mermaid diagrams can reference icons like this:

```mermaid
flowchart LR
    Lambda@{ icon: "logos:aws-lambda", label: "Lambda" }
```

Or in `architecture-beta`:

```mermaid
architecture-beta
    service lambda(logos:aws-lambda)[Lambda]
```

## Example currently used

The icon pack currently used is the Iconify `logos` package:

```text
https://unpkg.com/@iconify-json/logos@1.2.11/icons.json
```

Manual download example:

```bash
curl -L \
  -o plugins/redmine_mermaid/assets/images/redmine_mermaid/iconpacks/icons.json \
  'https://unpkg.com/@iconify-json/logos@1.2.11/icons.json'
```

## Publishing in Redmine

After adding or modifying JSON files, assets must be precompiled:

```bash
cd /usr/src/redmine
bundle exec rake assets:precompile RAILS_ENV=production
```

In Redmine 6.x, the file will be published under a versioned path similar to:

```text
/assets/plugin_assets/redmine_mermaid/redmine_mermaid/iconpacks/icons-<hash>.json
```

Do not reference this hashed path manually. The ERB hook must resolve it through `asset_path(...)`.

## Notes

- The file name does not need to match the `prefix`.
- The `prefix` must be unique across all loaded icon packs.
- If two files use the same `prefix`, one may override or conflict with the other.
- The browser cannot list this folder directly; the file list must be generated from Ruby/ERB.
