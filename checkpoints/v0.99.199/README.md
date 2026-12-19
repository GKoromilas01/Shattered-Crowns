# Shattered Crowns 0.99.199 — source checkpoint (candidate)

This branch preserves the current prototype source, not a standalone public playable release. The repository is public; recordings and generated asset payloads requiring distribution-rights review are intentionally not republished here. The owner has the full 0.99.199 candidate ZIP privately, including all models, music, cinematics and cumulative handoff. No merge or deployment.

- `index.source.html.gz`: full HTML/JS source template, with large embedded binary strings replaced by SHA-256 placeholders. Decompress to inspect/edit the readable source; it is **not** playable without restoration.
- `MANIFEST.json`: exact 199 index hash, accepted input 198/199 index hashes and every asset/media/data file hash.
- `restore.py`: offline deterministic reconstruction using the owner's full candidate 198 or 199 ZIP. Run `python3 restore.py Shattered_Crowns_0.99.199_Interface_Selection_Candidate.zip restored199`. If using 198 as input, the gameplay index is identical to 199 after restoration, but version-specific docs/test files remain from input. Prefer 199.
- `HANDOFF.md`: latest technical decisions, limitations, deferred work; full cumulative handoff is in the private candidate ZIP.
- `VERIFY_199.json`: local static/VM verification; real browser playtest still pending.

The original main branch and old project files are untouched. For autonomous development without an owner ZIP, arrange private asset storage/rights clearance and authenticated Git LFS or equivalent, then migrate this source checkpoint to a complete repository checkout.
