# Soul Blueprint development

Use this file to track the Soul Blueprint app. The older ecosystem plans in `Expand/` describe a wider product vision. This handover takes precedence for Soul Blueprint where they differ on accounts, paywalls and AI.

## Production status

| Area | Implemented | Outstanding |
| --- | --- | --- |
| Lifetime reading | Shared chart and numerology calculations, reading library, saved readings and progress | Additional independent degree and house fixtures, stable identifiers for individual reading sections and editorial review of deterministic language |
| A Moment Today | Birthday-based cycles, solar system positions, natal transits when birth time and location resolve, lunar phase, Chinese zodiac, seven-day numerology outlook, basic synthesis and optional focus | Independent ephemeris fixtures, richer synthesis library, life chapters, house activations, longer cycles and selected-date readings |
| Connections | Multiple relationship contexts, local reusable theme codes and two-way onboarding | Test optional online codes against production availability and add distinct parenting and business guidance |
| Offline | One installable app, precached reading resources and browser-based generation | Physical iPhone upgrade and offline checks |
| Data | Local profiles and reading progress, portable version 1 backup and merge on restore | Inventory and version any future journal, bookmark and gift metadata before adding those to backups |
| Presentation | On-page daily and lifetime readings | One shared structured reading for Essence, Journey and Deep Dive, then exportable infographic, slideshow and narration |
| Ecosystem | Lifetime, Today and Connections can share birth details | Audit Soul Compass, Soul Journal, Soul Journey and Natal Blueprint before wiring them to the shared profile |
| AI | The core reading and comparison calculations run locally with deterministic rules | Audit and remove legacy AI and external-prompt entry points from the core application |

## Backlog in order

1. Extend the independent check to time-zone changes and births close to sign and house boundaries. The reference chart agreed with PyEphem for ten geocentric ecliptic longitudes within 0.02° and matched a separate Ascendant computation and Whole Sign house order. This single chart does not establish accuracy across the full date range.
2. Keep upgrade testing against the most recent production version. Give reading sections stable content IDs and preserve old progress with a mapping.
3. Build a daily reading data model for the full set of candidate sections in the handover. Start with synthesis, personal cycles, natal activations, reflection and daily actions. Include Chinese astrology and BaZi detail only where the calculations can be verified.
4. Generate Essence, Journey and Deep Dive from the same result. Extend that result to the infographic, slideshow and optional audio.
5. Connect the remaining tools after auditing their storage and calculation conventions. Keep journal and gifting data covered by the storage and export design.
6. Review the public onboarding, support text and legacy entry points for consistent AI-free, free-access language and privacy claims.

## Asset inventory

| Asset | Use |
| --- | --- |
| `art/enchanted-gateway.webp` | Existing Soul Blueprint entrance art |
| `art/celestial-scenes.webp` | Existing chapter and scene art used by the shared stylesheet |
| `icon-180.png`, `icon-192.png`, `icon-512.png` | Existing home screen and install icons |
| Approved graphite and crimson yin-yang dragons | Confirm the canonical master asset location before any use or change |

## Decisions

- The browser calculates readings locally with deterministic rules. Core features require no account, paid tier or AI provider.
- Keep the current birthday-to-birthday convention. Test the eight supplied dates using `node soulblueprint/tests/birthday-cycles.cjs`.
- Keep backup format versions independent of service-worker cache versions. Version 1 includes saved reading profiles, progress, active reading and supported display and daily focus preferences. Files contain birth details. The browser keeps existing records and imports missing reading IDs.
- Review live artwork against the approved palette before adding any new visual exports. The master emblem requires explicit approval for any redesign.
- Keep claims about symbolic meaning separate from calculations. Known gaps in accuracy or scope belong in the relevant reading screen or method notes.

## Immersion appraisal

The artwork, device-local profiles and direct resume are already useful entry points. The main friction is choosing where to begin in a long lifetime reading and keeping momentum after finishing a part. The lifetime view now opens the first unread part from its title area and advances from the current card when readers choose to mark it read. They can still explore out of order with Contents. Today offers a direct link from its suggested action to the evening reflection.

The next usability check is a first visit on a small phone. Watch whether a reader can start, finish one part and explain how they would act on it. Then test whether they can share or enter a Connection Code without coaching. Use those results to order follow-up changes.

- **Today:** Provide a one-minute Essence view followed by optional deeper sections. Keep the day's action near the top.
- **Lifetime:** Add a short reflection question to selected cards before expanding the content library. Review the usefulness of legacy prompt and tool links.
- **Connections:** Carry the two clear starting choices through to the result. Make the first shared insight and a question worth asking easy to spot.
- **Visuals:** Keep animation brief and respect reduced-motion preferences. Put new artwork and slideshow work behind the shared reading data model.

## Reading copy and layout

In on-screen Quantum Merlin readings, begin each new sentence on a fresh line and let long sentences wrap naturally on narrow screens. Give short statements and questions space to stand on their own. Keep punctuation inside abbreviations and numbers intact. When someone opens a deeper reading, show the interpretation first. Put focus settings, method notes and optional navigation after the reading content.
