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

    function connectionLead(title, insight, question) {
        const lead = el('section', '', 'connection-lens connection-lead');
        lead.append(el('h3', title), el('p', insight), el('h4', 'Ask each other'), el('p', question));
        return lead;
    }

    function renderComparison(first, second, context) {
        const { panel, heading } = resultPanel('comparison', context.label + ' reading');
        const lines = engine.compare(first, second);
        const shared = lines.find(line => line.kind === 'shared');
        const different = lines.find(line => line.kind === 'stretch' || line.kind === 'complement');

        let title = 'Start with a conversation';
        let insight = 'Think of a recent moment you handled together. What made it easy or difficult to understand each other?';
        if (shared && different) {
            title = 'Something you share and something to explore';
            insight = 'You may share an instinct for ' + shared.firstStyle.label + '. When it comes to ' +
                different.subject.toLowerCase() + ', ' + first.name + ' may want ' + different.firstStyle.need +
                ' while ' + second.name + ' may want ' + different.secondStyle.need + '.';
        } else if (shared || different) {
            const key = shared || different;
            title = classifications[key.kind];
            insight = describeLine(key, first.name, second.name);
        }
        panel.append(connectionLead(title, insight, context.question));

        const details = el('details', '', 'connection-breakdown');
        details.append(el('summary', 'Explore the full comparison'));
        const profiles = el('div', '', 'pair-fields');
        profiles.append(profileCard(first), profileCard(second));
        details.append(profiles);
        for (const line of lines) {
            const card = el('article', '', 'connection-lens');
            card.append(el('h3', line.label + ' · ' + line.subject), el('p', line.firstValue + ' and ' + line.secondValue, 'connection-values'),
                el('strong', classifications[line.kind]), el('p', describeLine(line, first.name, second.name)));
            details.append(card);
        }
        panel.append(details);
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

    const codes = window.QMCodes;
    const shareStatus = view('share-status');
    const codeInput = view('their-code');
    const expiry = view('expiry');
    const comparisonMode = view('compare-by');
    const inviteKey = 'qm-active-invite';
    let active;
    let revision = 0;

    async function request(action, data) {
        const response = await fetch('/api/qm-connect/' + action, {
            method: 'POST', cache: 'no-store', credentials: 'omit',
            headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data)
        });
        if (response.status === 410) throw Object.assign(new RangeError('This code has expired, been used or been revoked.'), { status: 410 });
        if (response.status === 429) throw new RangeError('Please wait a minute before trying again.');
        if (!response.ok) throw new Error();
        return response.json();
    }

    function shareURL() {
        return location.origin + '/soulblueprint/connections/#connect=' + active.code;
    }

    function showInvite(invite) {
        active = invite;
        const single = Boolean(invite?.revoke);
        expiry.disabled = single;
        if (single) {
            view('share-info').textContent = 'This one-use code belongs to the profile used when it was created. Revoke it or clear a spent code before creating another.';
            view('revoke-code').textContent = 'Revoke or clear code';
        } else {
            shareInfo();
        }
        view('make-code').disabled = single;
        view('share-result').hidden = !invite;
        view('revoke-code').hidden = !single;
        view('my-code').textContent = invite?.code || '';
        const canvas = view('code-qr');
        canvas.hidden = true;
        if (!invite) return;
        view('code-detail').textContent = single
            ? 'One use. Expires ' + new Date(invite.expires).toLocaleString() + '. Revoke on this browser.'
            : 'Shared themes · ' + codes.readBlend(invite.code).map(key => engine.styles[key].label).join(' · ');
        if (window.QMQRCode) {
            QMQRCode.toCanvas(canvas, shareURL(), { width: 208, margin: 4 })
                .then(() => { if (active === invite) canvas.hidden = false; }).catch(() => {});
        }
    }

    function shareInfo() {
        view('share-info').textContent = expiry.value === '0'
            ? 'Anyone with this reusable code can see your combined themes. It works offline and cannot be revoked.'
            : 'Three broad themes go to Quantum Merlin until first use, revocation or expiry. Anyone with your code can use it once. Keep this browser’s data to revoke it.';
    }

    async function makeCode() {
        if (!fields.aDate.reportValidity()) return;
        shareStatus.textContent = '';
        view('make-code').disabled = true;
        try {
            const signals = engine.signals(engine.describeProfile(profile('a', 'You')));
            const hours = Number(expiry.value);
            if (!hours) {
                showInvite({ code: codes.createBlend(signals) });
                return;
            }
            const existing = JSON.parse(localStorage.getItem(inviteKey));
            if (existing?.revoke && existing.expires > Date.now()) {
                showInvite(existing);
                shareStatus.textContent = 'An active code already exists in this browser. Revoke it to create another.';
                return;
            }
            const invite = await request('create', { signals, hours });
            showInvite(invite);
            localStorage.setItem(inviteKey, JSON.stringify(invite));
        } catch (error) {
            shareStatus.textContent = error instanceof RangeError ? error.message :
                'Check your connection and browser storage. Keep this tab open to manage any code shown.';
        } finally {
            view('make-code').disabled = Boolean(active?.revoke);
        }
    }

    async function revokeCode() {
        view('revoke-code').disabled = true;
        try {
            await request('revoke', { code: codes.normalise(active.code), secret: active.revoke });
            shareStatus.textContent = 'Code revoked.';
        } catch (error) {
            shareStatus.textContent = error instanceof RangeError ? error.message : 'Could not confirm revocation. Try again online.';
            if (error.status !== 410) return;
        } finally {
            view('revoke-code').disabled = false;
        }
        const previous = active;
        showInvite(null);
        if (localStorage.getItem(inviteKey) === JSON.stringify(previous)) localStorage.removeItem(inviteKey);
    }

    async function share(link) {
        try {
            if (link && navigator.share) {
                await navigator.share({ title: 'Quantum Merlin Connections', url: shareURL() });
                return;
            }
            await navigator.clipboard.writeText(link ? shareURL() : active.code);
            shareStatus.textContent = link ? 'Link copied.' : 'Code copied.';
        } catch (error) {
            if (error.name !== 'AbortError') shareStatus.textContent = 'Press and hold the code to copy it.';
        }
    }

    function compareBlend(signals, other, context) {
        const mine = [...new Set(signals.filter(Boolean))];
        const shared = mine.filter(key => other.includes(key));
        const { panel, heading } = resultPanel('comparison', context.label + ' · Combined themes');
        const labels = keys => keys.map(key => engine.styles[key].label).join(', ');
        const pairs = mine.flatMap(a => other.map(b => [a, b]));
        const different = pairs.find(([a, b]) => a !== b && (!shared.includes(a) || !shared.includes(b)));
        let insight = shared.length
            ? 'You may both value ' + labels(shared) + '. Think of a time you each showed it differently.'
            : 'You may bring different instincts to the same moment.';
        if (different) {
            const [a, b] = different.map(key => engine.styles[key]);
            insight += ' You may want ' + a.need + ' while they want ' + b.need + '.';
        }
        panel.append(connectionLead(shared.length ? 'What you might have in common' : 'What you might bring to each other', insight, context.question));
        const details = el('details', '', 'connection-breakdown');
        details.append(el('summary', 'Explore both sets of themes'));
        details.append(el('p', 'Your themes · ' + labels(mine), 'connection-values'),
            el('p', 'Their themes · ' + labels(other), 'connection-values'));
        for (const type of ['complement', 'stretch']) {
            const pair = pairs.find(([a, b]) => engine.kind(a, b) === type &&
                (!shared.includes(a) || !shared.includes(b)));
            if (!pair) continue;
            const [a, b] = pair.map(key => engine.styles[key]);
            const card = el('article', '', 'connection-lens');
            card.append(el('h3', classifications[type]), el('p', 'You may want ' + a.need +
                ' while the other person wants ' + b.need + '. ' + (type === 'stretch'
                    ? 'What could you agree on before either of you feels pushed?'
                    : 'How could you make room for both in your next plan?')));
            details.append(card);
        }
        panel.append(details);
        heading.focus();
    }

    async function compareCode(first, context) {
        const code = codes.normalise(codeInput.value);
        const signals = engine.signals(first);
        const blend = codes.readBlend(code);
        if (blend) return compareBlend(signals, blend, context);
        if (!/^QC[2-9A-HJ-NP-Z]{16}$/.test(code)) {
            codeInput.focus();
            throw new RangeError('Check the connection code and try again.');
        }
        const current = revision;
        const submit = form.querySelector('[type="submit"]');
        submit.disabled = true;
        status.textContent = 'Comparing your themes…';
        try {
            const { results } = await request('compare', { code, signals });
            if (current !== revision) {
                status.textContent = 'Details changed. This code has been used. Request another to compare again.';
                return;
            }
            const { panel, heading } = resultPanel('comparison', context.label + ' reading');
            const prompts = [
                ['Everyday pace', 'How quickly do you each like to make plans?'],
                ['Change', 'What helps each of you adapt when plans shift?'],
                ['Priorities', 'What would each of you protect time for this week?']
            ];
            const primary = results.findIndex(type => type === 'shared');
            const secondary = results.findIndex(type => type === 'complement' || type === 'stretch');
            const index = primary >= 0 ? primary : secondary;
            if (index >= 0) {
                panel.append(connectionLead(classifications[results[index]], 'Start with ' + prompts[index][0].toLowerCase() + '.', prompts[index][1]));
            } else {
                panel.append(connectionLead('Start with a conversation', 'Think of one thing you’d like to understand about each other.', context.question));
            }
            results.forEach((type, i) => {
                const card = el('article', '', 'connection-lens');
                card.append(el('h3', prompts[i][0]), el('strong', classifications[type]), el('p', prompts[i][1]));
                panel.append(card);
            });
            status.textContent = 'Code used.';
            heading.focus();
        } catch (error) {
            throw error instanceof RangeError ? error : new RangeError('Could not confirm the comparison. Check your connection. You may need a fresh code.');
        } finally {
            submit.disabled = false;
        }
    }

    function selectMode() {
        const usingCode = comparisonMode.value === 'code';
        view('other-details').hidden = usingCode;
        view('code-field').hidden = !usingCode;
        for (const input of view('other-details').querySelectorAll('input')) input.disabled = usingCode;
        codeInput.disabled = !usingCode;
        codeInput.required = usingCode;
        view('compare-submit').textContent = usingCode ? 'Compare with code' : 'Compare two people';
    }

    function openComparisonCode() {
        comparisonMode.value = 'code';
        selectMode();
        codeInput.focus();
    }

    view('start-share').addEventListener('click', () => {
        view('share-panel').open = true;
        const target = fields.aDate.value ? view('make-code') : fields.aDate;
        target.focus();
    });
    view('start-compare').addEventListener('click', openComparisonCode);
    codeInput.addEventListener('input', () => {
        const entered = codeInput.value.trim();
        const link = /^https?:\/\/[^\s#]+\/soulblueprint\/connections\/(?:\?[^#]*)?#connect=([\w-]+)$/i.exec(entered);
        if (link) codeInput.value = link[1];
    });

    expiry.addEventListener('change', shareInfo);
    comparisonMode.addEventListener('change', selectMode);
    view('make-code').addEventListener('click', makeCode);
    view('copy-code').addEventListener('click', () => share(false));
    view('send-code').addEventListener('click', () => share(true));
    view('revoke-code').addEventListener('click', revokeCode);
    form.addEventListener('input', event => {
        revision++;
        view('comparison').hidden = true;
        view('patterns').hidden = true;
        status.textContent = '';
        if (event.target.name?.startsWith('a') || event.target === expiry) {
            if (!active?.revoke) showInvite(null);
            shareStatus.textContent = active?.revoke ? 'The existing code still uses its original themes. Revoke it to create a new one.' : '';
        }
    });
    if (location.hash.startsWith('#connect=')) {
        comparisonMode.value = 'code';
        codeInput.value = location.hash.slice(9, 57);
        history.replaceState(null, '', location.pathname);
    }
    selectMode();
    try {
        const invite = JSON.parse(localStorage.getItem(inviteKey));
        if (invite?.revoke && invite.expires > Date.now()) showInvite(invite);
    } catch { /* Reusable codes also work without browser storage. */ }
    fetch('/api/qm-connect/status', { cache: 'no-store', credentials: 'omit' })
        .then(response => response.ok ? response.json() : null)
        .then(data => { if (data?.version === 1) view('code-type').hidden = false; })
        .catch(() => { /* Only show reusable codes offline. */ });

    async function run(patternsOnly) {
        revision++;
        const usingCode = comparisonMode.value === 'code';
        status.textContent = '';
        view('comparison').hidden = true;
        view('patterns').hidden = true;
        const mode = fields.context.value;
        if (!fields.aDate.reportValidity()) return;
        if (!patternsOnly && !usingCode && !fields.bDate.value) {
            status.textContent = 'Enter the other person’s birth date to compare.';
            fields.bDate.focus();
            return;
        }
        try {
            const first = engine.describeProfile(profile('a', 'You'));
            if (patternsOnly) renderPatterns(first, mode);
            else if (usingCode) await compareCode(first, engine.contexts[mode]);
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
