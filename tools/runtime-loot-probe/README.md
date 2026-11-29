# V143-K runtime loot evidence probe (draft)

## Why
The public Calamity source checked at commit 1a8cebd27ec5615316b78f71973446b5528d2b78 declares 2.2.2. The catalog target is 2.2.4. A condition type name such as LambdaDropRuleCondition is not a predicate. This tool exports the registered rule graph and delegate method evidence from the actually loaded mod, without executing predicates or changing world progress.

## Local execution
1. In tModLoader, create a new temporary local audit world. Back up saves. Use Calamity 2.2.4 and its required dependencies only, plus this probe; avoid extra gameplay-changing mods.
2. Copy the CalamityLootProbe folder under Documents/My Games/Terraria/tModLoader/ModSources (or the actual ModSources location).
3. In Workshop > Develop Mods, Build + Reload the probe. This is uncompiled draft code; if the installed API differs, save the build error rather than treating the export as successful.
4. Enter the temporary world in single-player and type /lootprobe in chat. The command writes a timestamped loot-probe-*.json to Main.SavePath. Do not upload the game DLL, world, player files or logs with account details.
5. Review the export locally and share the generated JSON for analysis if desired. Disable the probe after use.

## Evidence scope
- Source-specific NPC and container roots, numeric item ID map, rule graph with parent/chain fields, condition objects and delegate IL bytes, resolved member references and scalar closure captures.
- No calls to CanDrop, TryDroppingItem, arbitrary delegate predicates or game-state setters. No probability simulation. No game save modification.
- Version and loaded-mod manifest are mandatory. Other enabled gameplay mods can alter rules; do not silently accept their output.
- A field name referenced by an IL method does not establish its logical polarity or complete meaning. Review the full IL/branch sequence and nested methods before interpreting a predicate; never promote a match from a name alone.
- Global rules use the documented GlobalLoot.Get() API in schema 2. Public chain edges are captured explicitly.
- Private field layouts, API compatibility, opaque closures, missing method bodies, reflection failures and chain completeness require real compilation and runtime validation. No verified 2.2.4 probabilities are claimed in this version.

API reference: https://docs.tmodloader.net/docs/stable/class_item_drop_database.html

## Validate and match to catalog
From the repository root, run `node tools/runtime-loot-probe/check-export.mjs PATH_TO_EXPORT_JSON`. This writes a local `.index.json` of source-level candidates and unmatched rows. Only exact source keys and known item-ID fields are linked; condition polarity and actual probabilities are never inferred. Extra mods, graph warnings and source errors are blockers. The fixture regression tests the importer only, not the real mod. Share the original export if you want to continue the audit. Do not commit or upload it publicly by default.

## Windows installation package
See 설치안내.md. The optional Install-Probe.ps1 copies local source files without overwriting an existing mod folder. The CI artifact includes only probe source and instructions, not a compiled mod or game binaries.
