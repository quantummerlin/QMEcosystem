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

    function savedProfile() {
        try {
            const lastReading = JSON.parse(localStorage.getItem('lastReading') || 'null');
            if (lastReading?.birthDate) {
                return {
                    birthDate: lastReading.birthDate,
                    birthTime: lastReading.birthTime,
                    birthZone: lastReading.birthZone || lastReading.birthTimezone,
                    convention: lastReading.numerologyConvention,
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
                    birthZone: active.timezone,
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

    function validZone(value) {
        try {
            return Boolean(value) && Boolean(new Intl.DateTimeFormat('en', { timeZone: value }));
        } catch {
            return false;
        }
    }

    function showSky(profile, date, zone) {
        set('sky-time', '');
        set('phase', '');
        set('sky-status', '');
        setList('transits', []);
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
            set('sky-status', 'Add your birth time and birth time zone to calculate natal transits.');
            return;
        }

        let natalTime;
        try {
            natalTime = window.QMEphemeris.instant(profile.birthDate, profile.birthTime, profile.birthZone);
        } catch {
            set('sky-status', 'That local birth time is ambiguous or unavailable in the birth time zone. Check your birth details.');
            return;
        }

        try {
            const natal = window.QMEphemeris.chart(natalTime);
            const aspects = window.QMEphemeris.transits(natal, sky.current);
            if (!aspects.length) {
                set('sky-status', 'No major planet-to-planet aspects within 2° at the selected time.');
                return;
            }
            set('sky-status', 'Up to six closest major aspects within 2° at the selected time.');
            setList('transits', aspects.slice(0, 6).map(aspect =>
                aspect.transiting + ' ' + aspect.aspect + ' natal ' + aspect.natal +
                ' · ' + aspect.orb.toFixed(2) + '° orb'
            ));
            byId('transits').hidden = false;
        } catch {
            set('sky-status', 'Natal transits could not be calculated for these birth details.');
        }
    }

    function renderReading(focusResult) {
        byId('reading').hidden = true;
        set('form-status', '');
        const birthDate = fields.birthDate.value;
        const date = fields.readingDate.value;
        const zone = fields.readingZone.value.trim();
        const birthZone = fields.birthZone.value.trim();
        const invalidZone = !validZone(zone) ? fields.readingZone : birthZone && !validZone(birthZone) ? fields.birthZone : null;
        if (invalidZone) {
            set('form-status', 'Use a time zone name such as Australia/Melbourne, Asia/Dubai or UTC.');
            byId('settings').open = true;
            invalidZone.focus();
            return;
        }
        if (date < birthDate) {
            set('form-status', 'Choose a reading date on or after your birth date.');
            fields.readingDate.focus();
            return;
        }
        let cycles;
        try {
            cycles = calculateTemporalCycles(birthDate, date, { convention: fields.convention.value, timeZone: zone });
        } catch {
            set('form-status', 'The reading could not be calculated. Check the dates and try again.');
            return;
        }
        const [title, prompt] = themes[cycles.personalDay - 1];
        set('theme', title);
        set('reflection', prompt);
        set('personal', 'Personal Year ' + cycles.personalYear + ' · Month ' + cycles.personalMonth + ' · Day ' + cycles.personalDay);
        set('universal', 'Universal Year ' + cycles.universalYear + ' · Month ' + cycles.universalMonth + ' · Day ' + cycles.universalDay);
        const conventionLabel = cycles.convention === 'birthday' ? 'Birthday to birthday' : 'Calendar year';
        set('cycle', conventionLabel + ' · ' + cycles.cycleStart + ' to ' + cycles.cycleEnd);
        setList('formulas', [
            'Personal Year · ' + cycles.calculation.formula,
            'Personal Month · ' + cycles.calculation.monthFormula,
            'Personal Day · ' + cycles.calculation.dayFormula
        ]);
        showSky({ birthDate, birthTime: fields.birthTime.value, birthZone }, date, zone);
        byId('reading').hidden = false;
        if (focusResult) byId('theme').focus();
    }

    const profile = savedProfile();
    fields.birthDate.value = profile.birthDate || '';
    fields.birthTime.value = profile.birthTime || '';
    fields.birthZone.value = profile.birthZone || '';
    fields.convention.value = profile.convention === 'calendar' ? 'calendar' : 'birthday';
    fields.readingZone.value = deviceZone;
    fields.readingDate.value = readingCivilDate(new Date(), deviceZone);
    if (profile.source) {
        set('profile-source', profile.source);
        byId('profile-source').hidden = false;
    }
    fields.birthDate.addEventListener('input', () => { byId('profile-source').hidden = true; });
    form.addEventListener('submit', event => {
        event.preventDefault();
        renderReading(true);
    });
    if (fields.birthDate.value) renderReading(false);
})();
