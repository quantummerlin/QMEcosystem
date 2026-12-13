# Catalogue recovery audit

Source: Expand/genesis/js/frequency-database.js (674 entries). Earlier backup has 103 actual entries, despite header. Expansion files contain 492 and 79 entries and are not additive without comparison.

Imported 670 valid source entries, retained 8 additional provisional entries, matched 1 existing candidate. Total 678; 640 distinct unordered tone sets; 36 shared-tone groups. No duplicate source IDs. Excluded track_1403, track_2004, track_2012, track_2048 because they did not pass frequency/name validation. Preserve source files unchanged.

Legacy waveform and volume arrays retained as unverified metadata; source may have reordered frequencies independently, so do not assume layer alignment. No historical play counts or placeholder Spotify IDs used as verified data. Nine provisional Spotify searches, zero verified direct links. Recipes are not recordings.

Compass now reads catalogue.json over HTTP, filters and searches, and displays up to 60 matching entries. Browser and mobile audio testing outstanding. The prototype uses a simplified audible preview, not the legacy engine. Next: compare engines, add pagination and exact Spotify recording matching. No Genesis or main branch changes.
