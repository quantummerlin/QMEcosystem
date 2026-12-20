/* Connections combines symbolic lenses with the Soul Blueprint birth calculations. */
(() => {
    const styles = {
        start: { label: 'initiative', need: 'room to act', move: 'starting things and testing them in practice' },
        ground: { label: 'steadiness', need: 'a dependable plan', move: 'building trust through consistency' },
        explore: { label: 'curiosity', need: 'room to change direction', move: 'exploring options and following new ideas' },
        connect: { label: 'care', need: 'time to feel heard', move: 'noticing how decisions affect people' },
        reflect: { label: 'reflection', need: 'space to think', move: 'observing patterns before responding' },
        build: { label: 'purpose', need: 'a clear outcome', move: 'turning intentions into something tangible' }
    };
    const elements = { Fire: 'start', Earth: 'ground', Air: 'explore', Water: 'connect' };
    const animals = {
        Rat: 'explore', Ox: 'ground', Tiger: 'start', Rabbit: 'connect',
        Dragon: 'build', Snake: 'reflect', Horse: 'explore', Goat: 'connect',
        Monkey: 'explore', Rooster: 'build', Dog: 'ground', Pig: 'connect'
    };
    const paths = {
        1: 'start', 2: 'connect', 3: 'explore', 4: 'ground', 5: 'explore', 6: 'connect',
        7: 'reflect', 8: 'build', 9: 'connect', 11: 'reflect', 22: 'build', 33: 'connect'
    };
    const contexts = {
        general: { label: 'General connection', focus: [], question: 'When do you feel most in sync, and when is a different perspective helpful?' },
        creative: { label: 'Creative collaboration', focus: ['explore', 'start'], question: 'How could we make room for a new idea while still finishing what we started?' },
        friendship: { label: 'Friendship', focus: ['explore', 'connect'], question: 'What would we enjoy doing regularly, and where would we each like more freedom?' },
        family: { label: 'Family', focus: ['connect', 'ground'], question: 'Which familiar routine helps us feel close, and where could we make room for different needs?' },
        romance: { label: 'Romance', focus: ['connect', 'reflect'], question: 'When we need closeness or space, how can we ask for it clearly?' },
        collaboration: { label: 'Professional', focus: ['build', 'start'], question: 'What should we agree on up front, and which decisions can we leave open to experiment?' }
    };
    const complementary = [
        ['start', 'build'], ['start', 'reflect'], ['ground', 'connect'],
        ['ground', 'build'], ['explore', 'reflect'], ['connect', 'reflect']
    ];
    const lenses = [
        { label: 'Western zodiac', subject: 'Everyday pace', key: 'western', style: p => elements[p.element] },
        { label: 'Chinese zodiac', subject: 'How you respond to change', key: 'animal', style: p => animals[p.animal] },
        { label: 'Numerology', subject: 'What you make time for', key: 'lifePath', style: p => paths[p.lifePath] }
    ];

    function describeProfile(profile) {
        const birth = parseBirthDate(profile.birthDate);
        if (!CHINESE_NEW_YEAR_DATES[birth.year] || profile.birthDate > readingCivilDate()) {
            throw new RangeError('Choose a birth date from 1924 up to today.');
        }
        const zone = QMEphemeris.birthZoneFor(profile);
        const issue = QMEphemeris.birthInputIssue(profile);
        if (issue) throw new RangeError(issue.message);

        const sunAt = instant => QMEphemeris.chart(instant).find(planet => planet.body === 'Sun').sign;
        let signs;
        if (profile.birthTime && zone) {
            signs = [sunAt(QMEphemeris.instant(profile.birthDate, profile.birthTime, zone))];
        } else {
            const noon = Date.parse(profile.birthDate + 'T12:00:00Z');
            // Include the whole civil date across time zones when local birth time is unavailable.
            signs = [...new Set([-26, 0, 24].map(hours => sunAt(new Date(noon + hours * 3600000))))];
        }

        const chinese = calculateChineseZodiac(profile.birthDate);
        return {
            name: profile.name,
            signs,
            western: signs.join(' or '),
            element: signs.length === 1 ? ZODIAC_SIGNS.find(sign => sign.name === signs[0]).element : null,
            animal: chinese.name,
            chineseElement: chinese.element,
            lifePath: calculateLifePath(profile.birthDate)
        };
    }

    function kind(first, second) {
        if (!first || !second) return 'unavailable';
        if (first === second) return 'shared';
        return complementary.some(pair => pair.includes(first) && pair.includes(second)) ? 'complement' : 'stretch';
    }

    function compare(first, second) {
        return lenses.map(lens => {
            const a = lens.style(first), b = lens.style(second);
            return { ...lens, firstValue: first[lens.key], secondValue: second[lens.key], firstStyle: styles[a], secondStyle: styles[b], kind: kind(a, b) };
        });
    }

    function within(profile) {
        return [...new Set(lenses.map(lens => lens.style(profile)).filter(Boolean))].map(key => styles[key]);
    }

    function topPatterns(profile, context) {
        const priorities = new Set(contexts[context].focus);
        const scores = { shared: 3, complement: 3, stretch: 2, unavailable: 0 };
        const possibilities = [];
        for (const sign of ZODIAC_SIGNS) {
            for (const animal of Object.keys(animals)) {
                for (const lifePath of Object.keys(paths).map(Number)) {
                    const candidate = { western: sign.name, element: sign.element, animal, lifePath };
                    const lines = compare(profile, candidate);
                    const known = lines.filter(line => line.kind !== 'unavailable');
                    const range = new Set(known.map(line => line.kind)).size;
                    const fit = known.reduce((total, line) => total + scores[line.kind], 0);
                    const emphasis = new Set(lenses.map(lens => lens.style(candidate)).filter(style => priorities.has(style))).size;
                    possibilities.push({ candidate, lines, order: fit + range * 2 + emphasis });
                }
            }
        }
        possibilities.sort((a, b) => b.order - a.order);
        const selected = [];
        for (const item of possibilities) {
            if (selected.some(previous => previous.candidate.western === item.candidate.western || previous.candidate.animal === item.candidate.animal)) continue;
            if (selected.filter(previous => previous.candidate.lifePath === item.candidate.lifePath).length >= 2) continue;
            selected.push(item);
            if (selected.length === 5) break;
        }
        return selected;
    }

    function signals(person) {
        return lenses.map(lens => lens.style(person) || null);
    }

    globalThis.QMConnections = { contexts, signals, styles, kind, describeProfile, compare, within, topPatterns };
})();
