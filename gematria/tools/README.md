# Quantum Gematria catalog pipeline

The original seven-cipher engine is retained. This is an additive catalog using static data packs loaded by a browser worker after a user searches. Initial downloads total about 1.3 MB uncompressed; all queries, including names, filters and numbers, stay in the worker, not in HTTP request URLs. The original 2,558-entry calculator remains available if the catalog fails to load.

## Sources
- CMU Pronouncing Dictionary: https://github.com/cmusphinx/cmudict/blob/master/cmudict.dict (source blob `2c0411740cce3e2026a80b90b650d5f6a7258164`; 125,135 distinct usable spellings). The full license is retained in `../data/LICENSE-CMUDICT.txt`. This is a pronunciation lexicon including names and spellings, not an English definitions database. Phonetic transcriptions are not redistributed.
- Original editorial seed: 222 labels across people, history, places, film, music, books, science, astronomy, sacred texts, mathematics and phrases. This is an illustrative first collection, not an authoritative event chronology; no birth dates, event dates or biographies are asserted.

## Regenerate
Download the upstream CMU file as `gematria/tools/cmudict.dict` (verify the intended revision), then run from repository root:
```sh
node gematria/tools/import-catalog.cjs gematria/tools/catalog-config.json /tmp/qm-catalog-new
```
The importer accepts line-based lexicons, CMU pronunciation format, or structured JSONL records with text, category, optional reference and description. Each source must declare its name, URL and license. No remote source is fetched automatically. Source priority is config order; duplicates within a category are removed while different categories remain separate. Invalid rows are reported. Never overwrite a working catalog before reviewing counts, license and query tests. Publish the generated manifest and all packs together.

## Test
```sh
node gematria/tools/test-catalog.cjs
node gematria/tools/test-worker.cjs
node gematria/tools/test-history.cjs
node gematria/tools/test-browser.cjs
```
The browser test requires Playwright and a working Chromium executable (set CHROMIUM_PATH if needed). It starts a local HTTP server. Match and worker tests require only Node.

## Roadmap / limitations
- 127,202 catalog records plus the original 2,558 built-in words/phrases; overlap means the counts must not be summed as unique.
- Chunked source packs are lazy-loaded together on the first catalog query. This is not yet a million-entry, on-demand score-sharded index. Before growing beyond the current size, implement score-based shards with pagination or an offline binary index; preserve local input privacy and document any number-only requests.
- Add documented open-data adapters for large historical, music, book and geography datasets, including entity identifiers, source links and dates. Verify provenance and licenses before importing.
- Add multi-cipher matching, saved research and dedicated artwork as separate changes.
- Do not publish personal search queries as entries. Numerical matches alone do not imply real-world links.

## Dated data expansion (2026-12-23)
- Nobel Prize Outreach via https://github.com/datasets/nobel-prizes (CC0, API terms apply). Input CSV blobs: laureates `675ca00fd93fabc08e326d9e48ac3418a359bec9`, awards `0c83b8a1077ccbdf133971b3b31b366c52a54077`, prizes `8911b0b91c48596e0ad4ce579b5a2ca779580384`. Data was retrieved by the upstream dataset on 18 December 2026. Attribution: Nobel Prize Outreach, nobelprize.org. No endorsement is implied. 1,028 laureates (1,000 people and 28 organisations) and 639 awarded prize-year entries. Source name is the encoded label; the full name, if different, is metadata. Prize dates are year precision only; incomplete birth/death dates retain month/year precision.
- 176 Wikidata-derived solar eclipse and scheduled Olympics events from https://github.com/mneedham/wikipedia-onthisday (CC0, events.jsonl blob `9838c58edf679ce24f316858e237ad72ad795cda`). Only source=wikidata and those categories were selected; synthetic and Wikipedia text entries were excluded. Future dates are source listings, not independent ephemeris computations or guarantees.
- 10 originally labelled historical milestones with source links to Wikipedia date pages. No bulk Wikipedia event prose is redistributed.
- 8 editorial duplicates were superseded by sourced records. Catalog total: 127,202. The separate built-in phrase index remains unchanged.

To refresh: acquire the three named Nobel CSV files in this tools directory; filter the upstream JSONL for source=wikidata and category=solar eclipse or olympics into `celestial-source.jsonl`. Run `python gematria/tools/prepare-history.py` before the importer. Prepared JSONL snapshots are also committed, so a rebuild does not require downloading the Nobel files unless refreshing. Only the prepared catalog data and source attribution, not the original CSVs, are distributed. All data must be reviewed for provenance, date precision and source updates before production deployment.

The date explorer uses a separate worker query that fetches only packs marked dated. It supports exact date, same month/day, same year and equal date digit sum, plus Gregorian elapsed-day arithmetic. It does not claim a match establishes a relationship. No birth time or precise natal chart is inferred from a date. Source labels are retained as encoded strings; English cipher treatment of accented characters is unchanged from the existing engine.
