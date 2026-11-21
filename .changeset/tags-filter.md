---
"pearkit": minor
---

New headless **tags** and **filter** modules, the one tag model and one filter model every app shares. `pearkit/tags`: the tag grammar (`namespace/path/leaf`), a namespace registry with the Danbooru rating scale, tag records with sources and verdicts (machine tags are silenced, never deleted), `dispNorm()`, read-time adapters for today's stores (GenBuddy review.json, MediaMETA levels and pairs, NSFW booleans, CivitAI levels, lora-manager families, PearDrive photos) and exports to Lightroom XMP, MediaMETA pairs and Nostr NIP-32 label events. `pearkit/filter`: a MongoDB-style JSON query with `$under` / `$untagged`, one evaluator over host adapters, facets as data with counts that always answer "how many if I turn this on", NSFW as a facet, model compatibility from one family table, and `createSurface()` with per-surface persistence. Unit suite under `vitest --project unit`. Guide: docs/tags-filter.md.
