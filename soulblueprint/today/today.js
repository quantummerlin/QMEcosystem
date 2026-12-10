(() => {
    'use strict';

    const form = document.getElementById('daily-form');
    const fields = form.elements;
    const byId = id => document.getElementById(id);
    const set = (id, value) => { byId(id).textContent = value; };
    const deviceZone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
    const themes = [
        ['Begin with one move', 'What could you start today with the time and resources already available?'],
        ['Make room for partnership', 'Where would a thoughtful question or a small act of cooperation change the tone?'],
        ['Give an idea a voice', 'What would you enjoy making, sharing or saying plainly today?'],
        ['Build a sound foundation', 'Which small piece of order would make the rest of your week easier?'],
        ['Try a different route', 'Where could a small experiment teach you more than another round of planning?'],
        ['Care with intention', 'What would care look like if it made room for your own needs too?'],
        ['Leave space to listen', 'What becomes clearer when you give yourself a few quiet minutes to think?'],
        ['Use your resources well', 'Which commitment deserves your time or attention today?'],
        ['Bring something to a close', 'What can you finish, give away or stop carrying into tomorrow?']
    ];

    const fromBlueprint = location.hash === '#from-blueprint';
    const { readJSON, todayHandoff } = window.QMReadingStorage;
    const handoff = fromBlueprint ? todayHandoff() : null;

    function savedProfile() {
        const selected = handoff?.userData;
        if (selected?.birthDate) {
            return {
                birthDate: selected.birthDate,
                birthTime: selected.birthTime,
                birthPlace: selected.birthPlace || '',
                birthZone: window.QMEphemeris.birthZoneFor(selected),
                source: selected.name ? 'Using the Soul Blueprint for ' + selected.name + '.' : 'Using the selected Soul Blueprint.'
            };
        }

        try {
            const lastReading = readJSON('lastReading');
            if (lastReading?.birthDate) {
                return {
                    birthDate: lastReading.birthDate,
                    birthTime: lastReading.birthTime,
                    birthPlace: lastReading.birthPlace || '',
                    birthZone: window.QMEphemeris.birthZoneFor(lastReading),
                    source: 'Birth details loaded from your most recent Soul Blueprint on this device.'
                };
            }
        } catch { /* Device storage can be unavailable. */ }

        try {
            const active = window.QMProfiles?.getActive();
            if (active?.dob) {
                return {
                    birthDate: active.dob,
                    birthTime: active.tob,
                    birthPlace: active.pob || '',
                    birthZone: window.QMEphemeris.birthZoneFor({ birthZone: active.timezone, birthPlace: active.pob }),
                    source: 'Birth details loaded from your active Quantum Merlin profile.'
                };
            }
        } catch { /* Manual entry remains available. */ }
        return {};
    }

    function setList(id, entries) {
        byId(id).replaceChildren(...entries.map(entry => {
            const item = document.createElement('li');
            item.textContent = entry;
            return item;
        }));
    }

    function showSky(profile, date, zone) {
        set('sky-time', '');
        set('phase', '');
        set('sky-status', '');
        setList('transits', []);
        setList('natal-placements', []);
        byId('natal-details').hidden = true;
        byId('transits').hidden = true;

        let sky;
        try {
            sky = window.QMEphemeris.sky({}, date, zone);
            set('sky-time', 'Local noon in ' + zone + ' (' + sky.timestamp + ').');
            set('phase', 'Moon phase · ' + sky.phase + ' (' + sky.phaseAngle.toFixed(1) + '°)');
        } catch {
            set('sky-status', 'The sky calculation was unavailable for this date and time zone.');
            return;
        }

        if (!profile.birthTime || !profile.birthZone) {
            set('sky-status', 'Add your birth time and a recognised birthplace to calculate natal transits.');
            return;
        }

        const issue = window.QMEphemeris.birthInputIssue(profile);
        if (issue) {
            set('sky-status', issue.message);
            return;
        }

        try {
            const natal = window.QMEphemeris.natal(profile).current;
            setList('natal-placements', natal.map(planet => planet.body + ' · ' + planet.sign + ' ' + planet.degree.toFixed(2) + '°'));
            byId('natal-details').hidden = false;
            const aspects = window.QMEphemeris.transits(natal, sky.current);
            if (!aspects.length) {
                set('sky-status', 'No major planet-to-planet aspects within 2° at local noon.');
                return;
            }
            set('sky-status', 'Up to six closest major aspects within 2° at local noon.');
            setList('transits', aspects.slice(0, 6).map(aspect =>
                aspect.transiting + ' ' + aspect.aspect + ' natal ' + aspect.natal +
                ' · ' + aspect.orb.toFixed(2) + '° orb'
            ));
            byId('transits').hidden = false;
        } catch {
            set('sky-status', 'Natal transits could not be calculated for these birth details.');
        }
    }

    function renderReading(generatedAt) {
        byId('reading').hidden = true;
        set('form-status', '');
        const birthDate = fields.birthDate.value;
        const zone = deviceZone;
        const birthPlace = fields.birthPlace.value.trim();
        const birthZone = window.QMEphemeris.birthZoneFor({ birthPlace })
            || (birthPlace === (profile.birthPlace || '') ? profile.birthZone : null);
        const date = readingCivilDate(generatedAt, zone);
        if (date < birthDate) {
            set('form-status', 'Enter a birth date on or before today.');
            fields.birthDate.focus();
            return;
        }
        let cycles;
        try {
            cycles = calculateTemporalCycles(birthDate, date, { convention: 'birthday', timeZone: zone });
        } catch {
            set('form-status', 'The reading could not be calculated. Check the dates and try again.');
            return;
        }
        const [title, prompt] = themes[cycles.personalDay - 1];
        set('theme', title);
        set('reading-date', cycles.targetDate);
        set('reflection', prompt);
        set('personal', 'Personal Year ' + cycles.personalYear + ' · Month ' + cycles.personalMonth + ' · Day ' + cycles.personalDay);
        set('universal', 'Universal Year ' + cycles.universalYear + ' · Month ' + cycles.universalMonth + ' · Day ' + cycles.universalDay);
        set('cycle', 'Birthday to birthday · ' + cycles.cycleStart + ' to ' + cycles.cycleEnd);
        setList('formulas', [
            'Personal Year · ' + cycles.calculation.formula,
            'Personal Month · ' + cycles.calculation.monthFormula,
            'Personal Day · ' + cycles.calculation.dayFormula
        ]);
        showSky({ birthDate, birthTime: fields.birthTime.value, birthZone }, date, zone);
        byId('reading').hidden = false;
        byId('theme').focus();
    }

    const profile = savedProfile();
    fields.birthDate.value = profile.birthDate || '';
    fields.birthTime.value = profile.birthTime || '';
    fields.birthPlace.value = profile.birthPlace || '';
    window.QMEphemeris.populateBirthplaces(byId('dailyBirthplaces'));
    if (profile.source) {
        set('profile-source', profile.source);
        byId('profile-source').hidden = false;
    }
    form.addEventListener('input', () => { byId('profile-source').hidden = true; });
    const returnLink = byId('return-to-reading');
    if (handoff?.readingId) {
        returnLink.href = '/soulblueprint/#resume-reading';
        returnLink.hidden = false;
    }
    if (fromBlueprint && profile.birthDate) renderReading(new Date());
    form.addEventListener('submit', event => {
        event.preventDefault();
        renderReading(new Date());
    });
})();
