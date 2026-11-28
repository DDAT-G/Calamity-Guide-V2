# Catalog audit mirror · V118

This is a **read-only derived mirror** of `preview/catalog-data.json`. The browser continues to load the original file, unchanged. Each generated JSON part is capped at 650,000 UTF-8 bytes, well below 1 MB. Use [manifest.json](manifest.json) for section counts, source SHA-256/Git blob, and the ordered list of parts.

- `items/`, `npcs/`, `recipes/` — complete original entries by ID.
- `editorial/`, `guideDescriptions/` — full registered explanations.
- Other folders — all remaining original top-level dictionaries, including NPC loot, recipe audits and crafting stations.
- `name-index/` — compact Korean/English/raw names, IDs and categories for link inspection; not a replacement for full records.
- Source scalar metadata is in the manifest. All shards are valid standalone JSON objects.

Run `node tools/split-catalog.mjs` at the repository root after an update to the original. The script verifies the semantic reconstruction before writing, and removes stale generated parts. JSON formatting can differ from the original; the parsed values and keys must be identical. Never edit derived parts manually.

V118 initial generation: 40 complete data parts, 3 name-index parts, largest part 649998 bytes. Reconstructed original parsed JSON compared equal before commit. No browser loader changes.
