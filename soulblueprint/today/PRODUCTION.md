# A Moment Today | Release record

## Roadmap and decisions

1. Tested in Node. Keep the existing birthday calculator, local Astronomy Engine, local civil noon, handoff and companion store. Retain the familiar short reading, weekly outlook and extra controls in a disclosure after the continuous reading. No replacement of the lifetime report, other themes or master emblem.
2. Implemented but unverified in browsers. Date picker, profile name handoff, local journal metadata and JSON export, illustrated reading, chart labels, reduced-motion rules and service worker precache update. Storage remains opt-in, with the existing key based on edition and birth details. People with identical details in the same edition share that key. Legacy journal entries retain their original fields.
3. Release gate. Run the device checklist below, resolve failures and review the art before promotion. This is a review branch.
4. Planned. Expand editorial variants and exact repetition checks across a month, give individual crowded planets keyboard-accessible labels, add dated retrograde station periods, validate more boundary cases and inventory the full lifetime report before adding any further systems.

## Calculation conventions

- Birthdays use the local civil date and a 28 February anniversary in ordinary years. The end date is inclusive. Remaining days are measured to the next birthday. The nine positions use reduced roots. The display preserves master 11, 22 or 33 for the year, including the universal root alongside the master. Personal and universal months and days use single digits. The optional calendar mode is not selected. Names use the existing Latin alphabet calculator. Pinnacles and challenges follow the shared inclusive age boundaries.
- Civil day index is (Gregorian JDN + 49) modulo 60 with Jia Zi at zero. Local midnight starts the day. Clock hours use two-hour branches from 23:00, with no apparent solar time adjustment. Missing or ambiguous data suppress uncertain pillars. Solar longitude starts the year at 315 degrees and solar months every 30 degrees. Solar terms use 15 degrees. Today's year and month are sampled at local noon. Traditional animal pairs, trios and oppositions are branch relationships, not scores.
- Lunar New Year uses the existing table first. ICU dates can disagree, especially near midnight. Lunar month/day is suppressed if the related year or astronomical new Moon day conflicts. Unverified outside the shared table. No lunar month is used to set the BaZi month.
- Tropical geocentric positions at local noon. Natal comparison requires a resolved time and zone. Whole Sign houses require coordinates. Major aspects within two degrees. Retrograde status is the signed difference over one hour, not station timing. Four principal phases have a one-degree window. Remaining intervals use waxing or waning crescent or gibbous. The wheel is sign-oriented, not horizon-oriented. The Moon is schematic, not a local sky orientation.
- Benchmark 00:00 UTC is a separate regression reference. Melbourne noon is 01:00 UTC in January. Compare only like instants.
- Reference checks: https://www.hko.gov.hk/tc/gts/astron2027/files/2027cal02.pdf , https://pillarwise.io/bazi-chart/1981/05/03 , https://www.zodiacrune.com/bazi/hour-pillars/wei/ , https://mingpan.co/almanac/2027-01-01 .

## Interpretation and artwork inventory

- Operational baseline: calculations.js, ephemeris.js, reading-storage.js, synthesis.js, deep-model.js, companion.js and deep-view.js. Daily library covers work, choices, connection, creativity, balance, house prompts and lunar contacts. Birth-report libraries for planetary, aspect, house, numerology and animal readings remain separate. Full 73-section content audit is partial.
- Partially supported: cycles.js supplies Chinese pillars and timing, story.js combines daily priorities, annual transitions, branch interactions, solar element and aspect tension. Tarot uses the Rider–Waite–Smith daily 1 through 9 correspondence. No random draw.
- Implemented but unverified visually: illustrations.js has 12 original branch-animal paths, 22 Major Arcana line motifs indexed 0–21, a continuous Moon, Five Element diagram and two-ring aspect wheel. Only nine Major Arcana motifs are used in daily readings. Sign and planet symbols are font glyphs. Existing enchanted-gateway.webp and celestial-scenes.webp are referenced by shared CSS. No external image generation or remote runtime requests added.
- Planned: individual illustrated Western signs, planets, numerological and master-number artwork, broader landscapes, separate elements and phase exports, paired variations and a richer synthesis graphic. Current line motifs are not full paintings.
- Awaiting validated data and reviewed conventions: additional traditions and Gold Miner imports. Require source, attribution, licence, unique ID, review date, tags, supported convention, version, plain text and duplicate checks before accepting new material. No automated import or new Vedic, Human Design, Gene Keys, Mayan, Celtic, Ki or I Ching calculations.

## Test record and backlog

Run node soulblueprint/today/regression.cjs. Tests cover the supplied calendar and sky references, age transitions, leap anniversaries, DST gaps and overlaps, solar term boundary, lunar new year, angular orbs, title diversity, two profiles, journal metadata and opt-in storage via a test adapter. A minimal DOM stub checks rendering logic, not layout. Twelve consecutive titles are distinct for the fixture. Some annual and domain prompts still recur. No independent second ephemeris comparison has been performed.

Pending before release: full app handoff, invalid/empty forms, adjacent dates, daylight rollover, real journal export and reload, older entries, profile switching, actual offline reinstall and cache upgrade, iOS Safari, Android, desktop, 320–430px widths and zoom, font fallback, contrast, keyboard and screen reader, reduced motion, broken images, chart collisions and performance. Review consecutive prose, not just titles. No public release or cross-theme rollout recorded.

## Adult edition rollout

This release supersedes the initial branch-only plan. soulblueprint, christmas, beyond-the-veil, hero-within, kpop-kosmic, tea, football, halloween, cinnamon share the illustrated daily controller, profile adapter, narrative, visuals and companion UI. Theme storage prefixes are preserved, including steeped for tea. All nine calendar and ephemeris source hashes match. Squishy keeps its separate child interface and the same birthday calculator. For future editions use the shared URLs and service worker allowlist from an adult edition, keeping the edition's own assets. Verification on physical iOS devices and offline installation remains outstanding.

## Standing editorial standard for Quantum Merlin and future themes

Write for an adult who is meeting the subject for the first time.
Use words a ten-year-old could follow and examples that respect adult experience.
Start with what the idea means, show where it might come up today and give one manageable choice.
Put each new sentence on a fresh line.
Explain unfamiliar terms in context and keep the full method available beneath the reading.
Treat symbols as invitations to reflect. Never infer private circumstances.
Give the opening, checklist and journal different jobs.
Check consecutive dates and different profiles for repeated advice, confusing language and assumptions.
Test with a new reader by asking them to explain the main idea and name one thing they could do.

### Plain language release
Shared adult story, book and decision guide updated. No data, artwork or calculation changes.
Automated checks cover reading order, journal storage, calendar boundaries and dated readings.
Independent reader feedback and small-screen device review remain open.

## Full reading | Personalised portrait
All nine adult editions use portrait.js and portrait.css. No new external assets.
The bars count each of the ten placements once. The house grouping and closest major angle use the seven bodies available in the shared house and aspect calculations.
The stages come from the existing birthday-based cycles. The name convention uses A E I O U as vowels.
Replaced fixed event likelihoods with eight reflective readings in the same position.
Run node soulblueprint/portrait-test.cjs to compare dates and isolate changes to spelling, time and location.
Remaining review includes deeper legacy interpretation libraries, printed exports, offline upgrades and independent comprehension tests.

## Full reading | Deeper chapters
The shared chapters.js library replaces the old thinking scores, phonetic ratings, biological forecasts and city rankings in adult readings. Legacy objects determine which slots appear so saved card order can be retained. No new external assets.
The name bars show counts of letters. The timeline uses elapsed civil days in the existing birthday cycle. Interpretations are prompts for personal experiments.
Tested in Node with chapters-test.cjs across 45 birth dates, missing times, alternative spellings, birthday boundaries and a leap birthday. Check section counts, non-repetition and the name chart before editing these chapters.
Outstanding work includes independent comprehension testing, offline upgrade tests, export checks and review of the older archetype and relationship libraries.

## Full reading | Relationships, archetypes and Life Blueprints
Adult full readings use chapters.js v2. Existing slots now read the calculator’s venusSign and marsSign. The archetype adapter maps northNode to northNodeSign. Correcting that input can change the roles shown in an existing reading. An expandable list shows which inputs added weight. Tied scores are disclosed. These are symbolic associations.
Six Life Blueprints use birth placements and numerology to suggest practical experiments. For missing time the career chapter uses the Sun and signs are labelled as estimates. No new assets or storage keys.
Node tests cover 90 profiles, six roles, ties, missing times, separate name and placement changes and the Mercury and Venus example. Remaining work includes reader feedback, offline updates, print and the older planet and identity libraries.

## Full Blueprint | Planet chapters v3

Eight adult chapters reuse existing card positions. Compare each timed longitude to the Sun, Moon, Mercury, Venus and Mars excluding itself. Select the lowest absolute orb using calculateAspect (8 degree maximum). No extra aspect cards or stored data changes. Missing timing uses sign estimates only.
Artwork inventory adds a shared inline SVG, two concentric longitude rings with 30 degree ticks. Interpretation inventory adds eight stories, twelve sign approaches, four exercises per planet and five symbolic angle prompts.
Tested 384 card outputs including date-only readings and the five angles. Browser review, print and offline upgrades remain on the checklist alongside the identity library and reader feedback.

## Full Blueprint | Identity v2
Shared portrait and four chapter introductions use existing natal and numerology data. Inline Sun, Moon, horizon and Life Path icons open separate reflection prompts. No new storage, scores or requests. Sixteen Sun and Moon element pairings, twelve sign profiles and the existing Life Path library. Same name convention as the calculator, vowels AEIOU only for Soul Urge. Birth time or angle missing hides the Rising prompt. Missing time marks estimates.
Tested 144 generated profiles, name changes, missing times and 97 Sun and Moon combinations. Remaining checks include physical mobile Safari, offline upgrade and print.

## Full Blueprint | Hidden Patterns
First chapter before numbered card collection. Keep stored IDs and read progress unchanged. Five placements grouped by traditional modality, ties explicit. No scoring. Interpretation library combines modality, shared Whole Sign house where available, Life Path and Expression. CSS dots with text counts, no external assets.
Shared prose style uses centred text, sentence breaks and no em dashes. Test fixtures include decimals, titles, initials, missing time, missing letters and 144 charts. Check theme rendering, printed and offline copies and mobile Safari separately.

## Lunar resonance and Black Moon Lilith
Nine adult themes. No storage changes. Reuse the existing Moon SVG with lit fraction and schematic orientation. Identical phase classifier thresholds (tested every half degree), 1 degree around principal phases, Balsamic label in the final 45 degrees of waning crescent. Compare at local noon. A phase return is the next matching elongation from the start of the selected civil day, rounded to a minute. Exact birth time and zone required. Same and opposite labels compare broad phase classes.
Mean follows Meeus mean perigee plus 180 projected with the mean node and inclination. True uses the geocentric eccentricity vector with Earth plus Moon GM. Interpolated is our cubic fit to four Astronomy Engine apogee longitudes, not Swiss Ephemeris. These methods are model dependent. Natal aspects use a two degree orb. Houses require a known location. No fallback to the fixed daily rate or Aries.
Node lunar-test.cjs checks phase timing, DST, apogee and perigee alignment and wraparound. References https://eclipse.gsfc.nasa.gov/phase/phases1901.html and https://www.astropixels.com/almanac/almanac21/almanac2027gmt.html and https://www.astro.com/swisseph/swisseph.htm section 2.2. Pending direct comparison of all three longitude series against a separate reference engine, physical mobile and offline updates.
