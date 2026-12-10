(() => {
    const form = document.getElementById('connections-form');
    const fields = form.elements;
    const view = id => document.getElementById(id);
    const engine = window.QMConnections;
    const status = view('form-status');
    const classifications = {
        shared: 'Shared ground', complement: 'Different strengths that can work together',
        stretch: 'A difference worth exploring', unavailable: 'More birth detail needed'
    };

    function el(tag, text, className) {
        const node = document.createElement(tag);
        if (text) node.textContent = text;
        if (className) node.className = className;
        return node;
    }

    function profile(prefix, fallback) {
        return {
            name: fields[prefix + 'Name'].value.trim() || fallback,
            birthDate: fields[prefix + 'Date'].value,
            birthTime: fields[prefix + 'Time'].value,
            birthPlace: fields[prefix + 'Place'].value.trim()
        };
    }

    function profileSummary(person) {
        const chinese = typeof person.chineseElement === 'string' ? person.chineseElement + ' ' : '';
        return person.western + ' Sun · ' + chinese + person.animal + ' · Life Path ' + person.lifePath;
    }

    function profileCard(person) {
        const card = el('div', '', 'connection-profile');
        card.append(el('h3', person.name), el('p', profileSummary(person)));
        const traits = engine.within(person);
        if (traits.length > 1) {
            const labels = new Intl.ListFormat('en', { type: 'conjunction' }).format(traits.map(style => style.label));
            card.append(el('p', 'These lenses suggest ' + labels + ' can all show up together. For example, you can want ' + traits[0].need + ' and still want ' + traits[1].need + ', depending on the moment.'));
        }
        if (person.signs.length > 1) card.append(el('p', 'The Sun crossed a sign boundary near this date. A birth time and recognised birthplace can narrow it.', 'connection-note'));
        return card;
    }

    function describeLine(line, first, second) {
        if (line.kind === 'unavailable') return 'This lens can shift with birth time. The other lenses remain available.';
        if (line.kind === 'shared') return 'You may both be drawn to ' + line.firstStyle.move + '. Ask where you want to express that shared tendency differently.';
        return first + ' may lean towards ' + line.firstStyle.move + ', while ' + second + ' may lean towards ' + line.secondStyle.move + '. Both approaches can be useful in the same situation.';
    }

    function resultPanel(id, title) {
        const panel = view(id);
        const heading = el('h2', title);
        heading.tabIndex = -1;
        panel.replaceChildren(heading);
        panel.hidden = false;
        return { panel, heading };
    }

    function renderComparison(first, second, context) {
        const { panel, heading } = resultPanel('comparison', context.label + ' reading');
        const profiles = el('div', '', 'pair-fields');
        profiles.append(profileCard(first), profileCard(second));
        panel.append(profiles);
        const lines = engine.compare(first, second);
        for (const line of lines) {
            const card = el('article', '', 'connection-lens');
            card.append(el('h3', line.label + ' · ' + line.subject), el('p', line.firstValue + ' and ' + line.secondValue, 'connection-values'),
                el('strong', classifications[line.kind]), el('p', describeLine(line, first.name, second.name)));
            panel.append(card);
        }
        const different = lines.filter(line => line.kind === 'stretch' || line.kind === 'complement');
        const overlap = lines.find(line => line.kind === 'shared');
        const close = el('div', '', 'connection-lens');
        close.append(el('h3', 'What can be true at the same time'));
        if (overlap && different.length) {
            const contrast = different[0];
            close.append(el('p', 'You may share an instinct for ' + overlap.firstStyle.label + ' and still need different things in another moment. ' + first.name + ' may want ' + contrast.firstStyle.need + ', while ' + second.name + ' may want ' + contrast.secondStyle.need + '.'));
        } else if (different.length) {
            close.append(el('p', 'You may bring different needs to the same moment. Try giving each person a turn to say what they need and one thing they are willing to adjust.'));
        } else {
            close.append(el('p', 'Even when the lenses point in a similar direction, each of you has your own way of expressing it. Try sharing an example of what it looks like for you in real life.'));
        }
        close.append(el('h4', 'A question to take with you'), el('p', context.question));
        panel.append(close);
        heading.focus();
    }

    function renderPatterns(first, mode) {
        const { panel, heading } = resultPanel('patterns', 'Five ' + engine.contexts[mode].label.toLowerCase() + ' patterns');
        panel.append(el('p', profileSummary(first), 'connection-values'));
        panel.append(el('p', 'These are combinations to reflect on. Each includes a possible strength and differences to explore together.', 'connection-note'));
        const list = el('ol', '', 'connection-patterns');
        for (const { candidate, lines } of engine.topPatterns(first, mode)) {
            const item = el('li', '', 'connection-lens');
            item.append(el('h3', profileSummary(candidate)));
            const summary = el('ul');
            for (const line of lines.filter(line => line.kind !== 'unavailable')) {
                const phrase = line.kind === 'shared' ? 'Shared ' + line.secondStyle.label :
                    line.firstStyle.label + ' alongside ' + line.secondStyle.label;
                summary.append(el('li', line.label + ' · ' + phrase));
            }
            item.append(summary);
            list.append(item);
        }
        panel.append(list);
        heading.focus();
    }

    function run(patternsOnly) {
        status.textContent = '';
        view('comparison').hidden = true;
        view('patterns').hidden = true;
        const mode = fields.context.value;
        if (!fields.aDate.reportValidity()) return;
        if (!patternsOnly && !fields.bDate.value) {
            status.textContent = 'Enter the other person’s birth date to compare.';
            fields.bDate.focus();
            return;
        }
        try {
            const first = engine.describeProfile(profile('a', 'You'));
            if (patternsOnly) renderPatterns(first, mode);
            else renderComparison(first, engine.describeProfile(profile('b', 'The other person')), engine.contexts[mode]);
        } catch (error) {
            status.textContent = error instanceof RangeError ? error.message : 'The reading could not be generated. Check the birth details and try again.';
        }
    }

    let saved = null;
    if (location.hash === '#from-reading') {
        try { saved = QMReadingStorage.readJSON('sb-connections-profile', sessionStorage); } catch { /* Use last reading if available. */ }
    }
    saved ||= QMReadingStorage.readJSON('lastReading');
    if (saved?.birthDate) {
        fields.aName.value = saved.name || '';
        fields.aDate.value = saved.birthDate;
        fields.aTime.value = saved.birthTime || '';
        fields.aPlace.value = saved.birthPlace || '';
        view('profile-note').textContent = 'Your birth details were filled from Soul Blueprint. You can edit them here.';
        view('profile-note').hidden = false;
    }
    QMEphemeris.populateBirthplaces(view('known-places'));
    for (const field of [fields.aDate, fields.bDate]) field.max = readingCivilDate();
    form.addEventListener('submit', event => {
        event.preventDefault();
        run(false);
    });
    view('find-patterns').addEventListener('click', () => run(true));
})();
