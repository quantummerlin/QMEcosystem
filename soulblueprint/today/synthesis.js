/* Symbolic interpretations for A Moment Today. Calculated inputs come from the shared engines. */
(() => {
    'use strict';

    const numbers = {
        1: 'initiative', 2: 'partnership', 3: 'expression', 4: 'steadiness', 5: 'freedom',
        6: 'care', 7: 'reflection', 8: 'responsibility', 9: 'release',
        11: 'reflection', 22: 'steadiness', 33: 'care'
    };
    const signs = {
        Aries: 'initiative', Taurus: 'steadiness', Gemini: 'expression', Cancer: 'care',
        Leo: 'expression', Virgo: 'care', Libra: 'partnership', Scorpio: 'reflection',
        Sagittarius: 'freedom', Capricorn: 'responsibility', Aquarius: 'freedom', Pisces: 'release'
    };
    const animals = {
        Rat: 'initiative', Ox: 'steadiness', Tiger: 'freedom', Rabbit: 'partnership',
        Dragon: 'initiative', Snake: 'reflection', Horse: 'freedom', Goat: 'care',
        Monkey: 'expression', Rooster: 'responsibility', Dog: 'steadiness', Pig: 'care'
    };
    const planets = {
        Sun: 'expression', Moon: 'care', Mercury: 'expression', Venus: 'partnership',
        Mars: 'initiative', Jupiter: 'freedom', Saturn: 'responsibility', Uranus: 'freedom',
        Neptune: 'reflection', Pluto: 'release'
    };
    // Each entry describes a relationship between two themes. Order breaks ties.
    const pairings = [
        ['steadiness', 'release', 'Keep what still works',
            'The persistence that helped you build something can make it hard to call it finished. Think of one thing you keep tending. Does it still need your attention or has it simply been yours for a long time?',
            'Name one thing worth keeping. Then take one small step to hand over, finish or retire the rest.',
            'I can honour what I built and still decide what comes next.'],
        ['care', 'release', 'Give without losing yourself',
            'When someone counts on you, stepping back can feel like letting them down. There may be a way to stay close without owning the whole problem.',
            'Offer one thing you can comfortably follow through on. Give the other person a say in what would actually help.',
            'I can be generous with what I have to give.'],
        ['care', 'freedom', 'Change the plan and keep the company',
            'You can be fond of someone and tired of the arrangement you always fall into. A change of pace might make it easier to enjoy being together again.',
            'Suggest a shorter catch-up or a quieter place. Ask what would make it easier for both of you to say yes.',
            'I can care for someone and ask for more room.'],
        ['initiative', 'partnership', 'Make the first move and leave a pause',
            'It can feel quicker to decide and tell the other person afterwards. They might have been waiting for a chance to suggest something you hadn’t thought of.',
            'Say what you’d like to try. Ask for their version before you commit to yours.',
            'I can get things started and make room for another voice.'],
        ['expression', 'reflection', 'Give the thought a little air',
            'Talking might help you find out what you think. A quiet minute might help you hear which part of it you actually mean.',
            'Say the difficult bit in a voice note to yourself. Listen once and choose one sentence you’d be comfortable sharing.',
            'I can take time to find words that feel like mine.'],
        ['responsibility', 'release', 'Decide what still deserves your effort',
            'You’ve put time into making something work. That effort matters. If the same commitment landed on your desk today, would you choose it again at the same cost?',
            'Pick one commitment. Write down what it gives back and what it takes. Decide what would make it worth keeping.',
            'I can reconsider a promise when my circumstances change.'],
        ['steadiness', 'freedom', 'Keep a place to come back to',
            'A bit of predictability might give you enough room to try something different. You only need to know which part of the day you want to be able to count on.',
            'Keep one reliable part of your routine. Change a single detail around it and see whether you feel more at ease.',
            'I can try something new at a pace I choose.'],
        ['expression', 'care', 'Say the kindness out loud',
            'You might know exactly what you appreciate about someone and still assume they already know it. Today gives you an excuse to be specific.',
            'Tell someone one thing they did that made your day easier. Leave it at that and let them take it in.',
            'I can say the good thing while it’s still fresh.'],
        ['initiative', 'release', 'Clear a place for the next thing',
            'Something new might look especially appealing when there’s a loose end you’ve been putting off. Give the old thing a sensible finish so the new one has room.',
            'Spend ten minutes on the smallest loose end. Decide what done looks like before you start.',
            'I can finish one small thing and make room to begin.']
    ];
    const dailyAffirmations = {
        initiative: 'I can begin with a small decision.',
        partnership: 'I can listen and still say what I need.',
        expression: 'I can speak plainly about what matters to me.',
        steadiness: 'I can keep a promise small enough to stick to.',
        freedom: 'I can change one thing and see how it feels.',
        care: 'I can give at a pace I can keep up.',
        reflection: 'I can leave some time to think.',
        responsibility: 'I can choose what deserves my effort.',
        release: 'I can let something end without rushing into what’s next.'
    };

    function synthesise({ cycles, lifePath, animal, natal, aspects, story }) {
        const { personalDay, personalMonth, personalYear } = cycles;
        const daily = { label: 'Personal Day ' + personalDay, theme: numbers[personalDay] };
        const timing = [
            daily,
            { label: 'Personal Month ' + personalMonth, theme: numbers[personalMonth] },
            { label: 'Personal Year ' + personalYear, theme: numbers[personalYear] }
        ];
        const birth = [{ label: 'Life Path ' + lifePath, theme: numbers[lifePath] }];
        if (animal) birth.push({ label: animal + ' birth year', theme: animals[animal] });

        // Count personal planets only so a slow planet shared by a whole generation cannot dominate.
        const personalPlanets = (natal || []).filter(item => ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars'].includes(item.body));
        for (const sign of new Set(personalPlanets.map(item => item.sign))) {
            const placements = personalPlanets.filter(item => item.sign === sign);
            const bodies = placements.map(item => item.body);
            const label = new Intl.ListFormat('en-AU').format(bodies) + ' in ' + sign;
            birth.push({ label, theme: signs[sign], weight: placements.length > 1 ? 2 : 1 });
        }

        const activation = aspects.find(item => planets[item.natal] === daily.theme);
        if (activation) {
            timing.push({
                label: activation.transiting + ' ' + activation.aspect + ' natal ' + activation.natal,
                theme: daily.theme
            });
        }
        const matches = [];
        for (const background of birth) {
            for (const current of timing) {
                const rule = pairings.find(([left, right]) =>
                    (left === background.theme && right === current.theme) ||
                    (right === background.theme && left === current.theme));
                if (!rule) continue;
                const supportsToday = rule.includes(daily.theme);
                const score = (current === daily ? 4 : 1) + (background.weight || 1) + (supportsToday ? 2 : 0);
                matches.push({ rule, score, signals: [background, current] });
            }
        }
        matches.sort((a, b) => b.score - a.score);
        const agreement = birth.find(signal => signal.theme === daily.theme);
        const selected = matches[0];
        const second = matches.find(match => match.rule !== selected?.rule && match.signals[0].weight === 2);
        const [, , title, reading, action, affirmation] = selected?.rule ||
            [null, null, story.title, story.scene, story.action, dailyAffirmations[daily.theme]];
        const evidence = new Set([daily]);
        for (const signal of selected?.signals || []) evidence.add(signal);
        if (agreement) evidence.add(agreement);
        for (const signal of second?.signals || []) evidence.add(signal);
        if (activation) evidence.add(timing[timing.length - 1]);
        return {
            title, reading, action, affirmation,
            secondTitle: second?.rule[2] || '',
            secondReading: second?.rule[3] || '',
            agreement: agreement ? agreement.label + ' and ' + daily.label + ' both point to ' + daily.theme + '.' : '',
            evidence: [...evidence]
                .map(signal => signal.label + ' · ' + signal.theme)
        };
    }

    window.QMDailySynthesis = { synthesise };
})();
