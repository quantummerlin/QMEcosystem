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
node gematria/tools/test-browser.cjs
```
The browser test requires Playwright and a working Chromium executable (set CHROMIUM_PATH if needed). It starts a local HTTP server. Match and worker tests require only Node.

## Roadmap / limitations
- 125,357 catalog records plus the original 2,558 built-in words/phrases; overlap means the counts must not be summed as unique.
- Chunked source packs are lazy-loaded together on the first catalog query. This is not yet a million-entry, on-demand score-sharded index. Before growing beyond the current size, implement score-based shards with pagination or an offline binary index; preserve local input privacy and document any number-only requests.
- Add documented open-data adapters for large historical, music, book and geography datasets, including entity identifiers, source links and dates. Verify provenance and licenses before importing.
- Add date explorer, multi-cipher matching, saved research and dedicated artwork as separate changes.
- Do not publish personal search queries as entries. Numerical matches alone do not imply real-world links.
