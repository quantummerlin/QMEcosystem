(() => {
    'use strict';
    const edition = location.pathname.split('/')[1];
    const prefix = edition === 'soulblueprint' ? '' : (edition === 'tea' ? 'steeped' : edition) + '-';

    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/'+edition+'/sw.js').catch(error => {
            console.warn('Soul Blueprint offline setup failed.', error);
        });
    }

    const form = document.getElementById('daily-form');
    const fields = form.elements;
    const byId = id => document.getElementById(id);
    // Format only displayed prose. Keep the original model and saved journal untouched.
    function sentenceLines(text) {
        return text.replace(/([.!?][”"’')\]]*)[ \t]+(?=\S)/gu, (match, end, index) => {
            const before = text.slice(0, index + 1);
            if (/(?:\b(?:Mr|Mrs|Ms|Dr|Prof|St|vs|e\.g|i\.e|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)\.)$/i.test(before) || /(?:^|\s)[A-Z]\.$/.test(before)) return match;
            if (/\b(?:a|p)\.m\.$/i.test(before) && /^[a-z]/.test(text.slice(index+match.length))) return match;
            return end + '\n';
        });
    }

    function formatText(node) {
        const host = node.parentElement;
        if (!host || !host.closest('p,blockquote,li,small,figcaption,.deep-mission span,.deep-row span,.deep-house-detail,.daily-prose,.tea-portrait') ||
            host.closest('textarea,select,input,svg,script,style,[contenteditable],#reader,#reading-date')) return;
        const lines = sentenceLines(node.data);
        if (!lines.includes('\n') || !/[.!?][”"’')\]]*\n/.test(lines)) return;
        const fragment = document.createDocumentFragment();
        lines.split('\n').forEach((line,i)=>{
            if(i) fragment.append(document.createElement('br'));
            fragment.append(document.createTextNode(line));
        });
        node.replaceWith(fragment);
    }
    function formatProse(root) {
        if (root.nodeType===3) return formatText(root);
        const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
        const nodes=[];
        while(walker.nextNode()) nodes.push(walker.currentNode);
        nodes.forEach(formatText);
    }
    const readingRoot=byId('reading');
    formatProse(readingRoot);
    new MutationObserver(records=>{
        const changed=new Set();
        for(const record of records){
            if(record.type==='characterData') changed.add(record.target);
            else for(const node of record.addedNodes) changed.add(node);
        }
        for(const node of changed) if(readingRoot.contains(node)) formatProse(node);
    }).observe(readingRoot,{childList:true,subtree:true,characterData:true});

    function set(id, value) {
        const element = byId(id);
        element.textContent = value;
    }
    const deviceZone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
    // Each Personal Day has three scenes. Rotate the scene on successive nine-day cycles.
    const stories = [
        [
            {
                title: "The first ten minutes",
                scene: "Some jobs are exhausting before you even start them. You’ve pictured the whole afternoon disappearing and you haven’t even cleared the table. What if you were allowed to stop while it was still a small job?",
                action: "Give it ten minutes. Leave the next step somewhere obvious when you stop.",
                evening: "Was starting as hard as you expected?"
            },
            {
                title: "Be the one who asks",
                scene: "You might be waiting for a sign that someone wants to hear from you. There’s a fair chance the last conversation ended with both of you saying you should catch up sometime. Someone has to give “sometime” a date.",
                action: "Offer a time and a place. Give them room to suggest something else.",
                evening: "How did it feel to make the invitation?"
            },
            {
                title: "Before the day fills up",
                scene: "There’s a small window before everyone else starts asking things of you. It might be on the way home if the morning has already gone. What’s the thing you’d choose to do in that gap?",
                action: "Give one of your own ideas the first free stretch of time you get.",
                evening: "What did you make time for without being asked?"
            }
        ],
        [
            {
                title: "A pause in the conversation",
                scene: "When someone stops halfway through a story, it’s tempting to fill the gap with a similar thing that happened to you. Give it a breath. The part they’re working up to might be the part they most want you to hear.",
                action: "Leave a little silence before you answer someone today.",
                evening: "What did you hear once you stopped planning your reply?"
            },
            {
                title: "Two different versions of yes",
                scene: "You’ve agreed to help. In your head that means an hour. In someone else’s head it means the whole afternoon. It’s surprisingly easy to agree with someone and walk away with different plans.",
                action: "Check one detail of a shared plan while it’s still easy to change.",
                evening: "Where did being specific make things kinder?"
            },
            {
                title: "The easy answer",
                scene: "“Whatever suits you” can be a generous answer. It can also mean you’ve given up trying to get a word in. You’ll probably know which it was by how you feel when the other person chooses.",
                action: "Offer your preference before you ask what everyone else wants.",
                evening: "Which choice felt like yours?"
            }
        ],
        [
            {
                title: "Say the lovely thing",
                scene: "A compliment can spend years in your head. Someone has a way of putting people at ease or making a dull job funny. You’ve noticed it a hundred times. Have you ever told them?",
                action: "Tell someone about one particular moment you appreciated.",
                evening: "Which detail made them smile?"
            },
            {
                title: "The rough version",
                scene: "There’s a point in making something when you can still see what it might become and all anyone else can see is the mess. It’s a vulnerable moment. It can also be the most interesting part to share.",
                action: "Show a work in progress to someone you trust. Tell them what you’re still playing with.",
                evening: "What did they notice that you’d stopped seeing?"
            },
            {
                title: "The joke that tells the truth",
                scene: "You can get a laugh out of something that actually hurt. That doesn’t mean the joke was false. It might just be the first half of what you wanted to say.",
                action: "Try finishing the thought in private. “The funny part was … The hard part was …”",
                evening: "Was there a second half you wanted someone to hear?"
            }
        ],
        [
            {
                title: "The thing you keep stepping over",
                scene: "A tiny inconvenience can become part of the furniture. You work around it every day until someone else tries to do the same job and asks why it’s so awkward.",
                action: "Fix one thing you’ll use again tomorrow. Stop there before it turns into a whole project.",
                evening: "What will be a little easier in the morning?"
            },
            {
                title: "Make the handover easy",
                scene: "You can know a job so well that you’ve forgotten how much of it lives in your head. That’s fine until you need a break and nobody else knows where to start.",
                action: "Write down the three steps you usually have to explain twice.",
                evening: "Which part could somebody else take on?"
            },
            {
                title: "A promise you can keep",
                scene: "A full calendar can feel reassuring when you’re making plans. Living through it is another matter. Look at the space between two things you’ve agreed to do.",
                action: "Allow for the trip, the tidy-up or the five minutes you need to yourself.",
                evening: "Where did a little breathing room make a difference?"
            }
        ],
        [
            {
                title: "A small rebellion",
                scene: "You might feel like throwing the whole plan out when it’s only one part that’s wearing thin. Think of the last time you enjoyed it. What were you free to do differently then?",
                action: "Keep the commitment. Change one detail you usually take for granted.",
                evening: "Did you need a change of direction or just a change of pace?"
            },
            {
                title: "The unexpected hour",
                scene: "Imagine someone cancelled a plan and gave you an hour back. The first thing you’d want to do with it might tell you something about what you’ve been missing lately.",
                action: "Find a ten-minute version of that hour and take it today.",
                evening: "What did you wish you could have done for longer?"
            },
            {
                title: "Leave the usual route",
                scene: "A familiar routine makes it easy to get through a busy day without noticing much of it. A tiny detour can be enough to remind you how much goes on just outside your usual view.",
                action: "Take a different turn somewhere familiar or ask a question you’ve never asked an old friend.",
                evening: "What surprised you in a place or person you know well?"
            }
        ],
        [
            {
                title: "Who’s looking after you?",
                scene: "Being the person who remembers everything can feel good right up until you realise nobody knows what you’d like for dinner. You can enjoy caring for people and still want a turn being cared for.",
                action: "Let someone take a whole task off your hands, including deciding how to do it.",
                evening: "What was harder, asking for help or letting them do it their way?"
            },
            {
                title: "The help they actually want",
                scene: "Someone tells you about a difficult day and you’re already rearranging tomorrow to help. They may be hoping for ten minutes on the couch with you tonight.",
                action: "Ask “Would you like a hand with it or would you like me to listen?”",
                evening: "Did their answer match what you expected?"
            },
            {
                title: "A corner of home",
                scene: "There’s probably a spot you’d love to sit in if it weren’t covered in things waiting to be put away. It’s funny how the place you’d rest can end up holding all the work you still have to do.",
                action: "Clear just enough space to sit down. Use it before you start on anything else.",
                evening: "What helped you settle?"
            }
        ],
        [
            {
                title: "The question underneath",
                scene: "You’ve checked the same thing a few times and the answer hasn’t changed. Perhaps the information you’re looking for is how you feel about the answer you already have.",
                action: "Put the screen down for a few minutes. Finish the sentence “What I was hoping to hear was …”",
                evening: "What did you learn about what you wanted?"
            },
            {
                title: "Room for a second thought",
                scene: "An answer can come quickly because you’ve given it so many times before. Take a moment with a question you usually answer automatically. Does the old answer still fit?",
                action: "Try “Let me think about it” on a small decision today.",
                evening: "What came to you after the first answer?"
            },
            {
                title: "What the quiet brings back",
                scene: "It can take a while for your own thoughts to surface after a day of other people’s voices. The idea that comes back when you’re doing the washing up might be worth a closer look.",
                action: "Leave one ordinary task free of background noise. Jot down what keeps coming back.",
                evening: "Which thought would you like to follow tomorrow?"
            }
        ],
        [
            {
                title: "The hidden cost of a favour",
                scene: "A quick favour can include a trip across town, a phone call and half an hour waiting around. You might still be glad to do it. You deserve to know what you’re agreeing to.",
                action: "Count the time either side of a promise before you make it.",
                evening: "What did you decide was worth your time?"
            },
            {
                title: "Who gets to decide?",
                scene: "You can end up responsible for the result of something you had very little say in. If that sounds familiar, think back to the moment the decision was made. Who was in the room?",
                action: "Name one decision you need a say in before you take on the work.",
                evening: "Where did you feel able to influence the outcome?"
            },
            {
                title: "What’s already in your hands",
                scene: "Before you spend another afternoon chasing something you’re missing, take stock of what’s already available. A tool you forgot you had or someone who’s done it before could change the size of the job.",
                action: "Use one thing you already have to solve a problem you’ve been putting off.",
                evening: "What turned out to be more useful than you expected?"
            }
        ],
        [
            {
                title: "A good place to stop",
                scene: "A project can be finished for everyone except the person who made it. You know exactly where the rough edges are. Would another hour on them change what someone can do with it?",
                action: "Decide what counts as finished before you make one more adjustment.",
                evening: "What did you let be good enough?"
            },
            {
                title: "The last loose end",
                scene: "Sometimes a job is over but there’s still a borrowed thing by the door or a thank-you you meant to send. That little reminder keeps bringing the whole job back into the room.",
                action: "Return the thing, send the thanks or make a time to do it.",
                evening: "What stopped asking for your attention?"
            },
            {
                title: "Something worth taking with you",
                scene: "You can be ready for a chapter to end and still miss the best bit of it. Maybe it was the person you saw every Tuesday or the walk you took to get there.",
                action: "Choose one small part of an old routine you’d like to keep. Give it a place in the next one.",
                evening: "What are you glad you kept?"
            }
        ]
    ];

    const yearFocus = {
        1: 'choosing a direction of your own', 2: 'finding a rhythm with someone else',
        3: 'letting people hear what you have to say', 4: 'building something you can rely on',
        5: 'giving yourself more freedom', 6: 'looking after the people and places you love',
        7: 'understanding what matters to you in private', 8: 'deciding where your effort is worth spending',
        9: 'deciding what you’re ready to leave behind', 11: 'learning when to trust a hunch',
        22: 'turning a big idea into something people can use', 33: 'caring for others without losing your own footing'
    };
    const monthFocus = [
        'trying something for the first time', 'giving someone else a say', 'saying what you mean',
        'keeping a routine', 'leaving space for a change of plan', 'making time for people who count on you',
        'getting some time to yourself', 'taking charge of a commitment', 'finishing something you started'
    ];
    const dayFocus = [
        'make the first move', 'wait for another person’s answer', 'let someone in on your thinking',
        'put a practical detail in place', 'break a familiar pattern', 'give someone your attention',
        'take a little time alone', 'decide what your time is worth', 'let something go'
    ];

    const phases = {
        'New Moon': 'If you could begin again quietly, what would you do before telling anyone?',
        'Waxing Crescent': 'Look for the first small sign that something you’ve started is taking shape. What would help it along?',
        'First Quarter': 'Which part of the plan has got harder now you’re actually doing it? Try changing that part first.',
        'Waxing Gibbous': 'Before adding anything more, ask someone to try what you’ve made. Where do they pause?',
        'Full Moon': 'What’s easier to see now than it was a fortnight ago? Give yourself a moment to take it in.',
        'Waning Gibbous': 'Someone a few steps behind you might appreciate hearing how you got through the awkward bit.',
        'Last Quarter': 'What could you leave out of your next attempt? Think of the step you only took out of habit.',
        'Waning Crescent': 'Let one thing stay undecided overnight. See how it looks after a little rest.'
    };
    const transitThemes = {
        Sun: 'what you’re proud of', Moon: 'the way you feel right now', Mercury: 'what you’re trying to say',
        Venus: 'what you enjoy', Mars: 'the urge to act', Jupiter: 'the possibilities you can see',
        Saturn: 'the promises you’ve made', Uranus: 'a wish for change', Neptune: 'what you hope might happen',
        Pluto: 'the things you find hard to let go of'
    };
    const natalQuestions = {
        Sun: 'What would you choose if you didn’t have to explain yourself?',
        Moon: 'What would help you feel at home in this situation?',
        Mercury: 'What would you say if you had a second go at that conversation?',
        Venus: 'What small gesture would mean a lot to you?',
        Mars: 'Where do you want to put your effort before the day is over?',
        Jupiter: 'Which possibility would you like to know more about?',
        Saturn: 'Which part of this is actually yours to take care of?',
        Uranus: 'Which rule would you change if you could?',
        Neptune: 'Which detail are you filling in with your imagination?',
        Pluto: 'What could you let someone else decide?'
    };

    function skyReflection(aspects) {
        // Prefer the Moon for a short-lived contact, always from the displayed list.
        const contact = aspects.find(item => item.transiting === 'Moon') || aspects[0];
        if (!contact) return '';
        const angles = {
            conjunction: 'a meeting point', square: 'a possible sticking point',
            opposition: 'a pull in two directions', trine: 'an easy connection',
            sextile: 'an opening you could act on'
        };
        const { transiting, aspect, natal } = contact;
        const subject = transitThemes[transiting];
        const link = transiting === natal
            ? 'Compare ' + subject + ' today with how it usually feels.'
            : 'Consider the link between ' + subject + ' and ' + transitThemes[natal] + '.';
        return transiting + ' ' + aspect + ' natal ' + natal + ' suggests ' + angles[aspect] +
            '. ' + link + ' ' + natalQuestions[natal];
    }

    // Editorial contrasts for each Personal Day. These are prompts, not scores.
    const encounters = {
        1: [8, 2, 'You may click with someone who can turn your first move into a firm plan.', 'If someone wants to check with everyone first, give them a chance to tell you whose voice is missing.', 'decide who gets the final say before you get too far'],
        2: [6, 1, 'Notice who remembers the little thing you mentioned last week. That kind of attention might draw you in.', 'Someone quick to decide might think your silence means yes. Say what you’re still weighing up.', 'ask for a minute to think before you agree'],
        3: [5, 7, 'You might be drawn to someone who takes a throwaway remark and runs with it. See where the conversation goes.', 'A quiet reply can feel like a flat one. Leave a little space before you change the subject.', 'give the other person time to find their words'],
        4: [8, 5, 'There’s a particular relief in hearing someone say when they’ll be there and what they’ll bring.', 'A last-minute suggestion might sound like more work for you. Ask who’s going to sort out the details.', 'agree on the one part of the plan that needs to stay put'],
        5: [3, 4, 'You might find yourself drawn to whoever makes you laugh halfway through a serious conversation.', 'Someone asking for a firm time might feel like they’re boxing you in. They may just need to know when to leave home.', 'settle on a meeting time and leave the rest open'],
        6: [2, 5, 'Look for the person who notices you’re still clearing the table and quietly picks up a tea towel.', 'If someone changes plans while you’re already getting ready, tell them what it took to make the time.', 'ask how much notice you can give each other'],
        7: [2, 3, 'The easiest company today might be someone you can sit beside without having to fill the quiet.', 'A stream of questions can feel like pressure when you’re still thinking. Pick the one you actually want to answer.', 'say when you’d like to pick up the conversation again'],
        8: [4, 9, 'You may warm to the person who spots the missing piece and offers to take care of it.', 'If you’re keen to finish and someone wants to walk away, ask what changed for them. They might have spotted a cost you missed.', 'compare what finishing would cost you both'],
        9: [6, 1, 'You might be grateful for the person who stays for the last awkward job after everyone else has gone.', 'A fresh idea might land badly when you still have loose ends. Tell them what you’d like to finish first.', 'make room for a proper goodbye before starting something new']
    };
    const oppositePrompts = [
        'One of you might want a backup plan while the other is already out the door. What could you safely decide on the way?',
        'A routine that feels reassuring to one person can feel restrictive to the other. Which part could you change for a day?',
        'A joke can take the heat out of a disagreement or make someone feel dismissed. Check how it landed.',
        'One of you may go straight to the detail that needs fixing. Ask whether the other person wants suggestions yet.',
        'A big idea and a blunt question about what could go wrong can belong in the same conversation. Give each a hearing.',
        'One person might be ready to talk about something the other still considers private. Check before you share it.'
    ];

    function birthdayList(number) {
        const dates = [];
        for (let day = number; day <= 31; day += 9) {
            const suffix = day >= 11 && day <= 13 ? 'th' : ({1:'st', 2:'nd', 3:'rd'}[day % 10] || 'th');
            dates.push(day + suffix);
        }
        const last = dates.pop();
        return dates.join(', ') + ' or ' + last;
    }

    function writeEncounters(birthDate, personalDay) {
        const [draw, contrast, ease, friction, bridge] = encounters[personalDay];
        set('draw-number', 'A quality to welcome · ' + draw);
        set('contrast-number', 'A quality to navigate · ' + contrast);
        set('draw-dates', 'Born on the ' + birthdayList(draw));
        set('contrast-dates', 'Born on the ' + birthdayList(contrast));
        set('draw-note', ease);
        set('contrast-note', friction);
        set('encounter-method', 'For Personal Day ' + personalDay + ' we’ve picked a quality that might feel welcome and one that could test your patience. Add the digits of a birthday until you get one number, e.g. 29 becomes 11 then 2. Only the day of the month counts here.');
        const supported = Boolean(CHINESE_NEW_YEAR_DATES[parseBirthDate(birthDate).year]);
        byId('animal-pairings').hidden = !supported;
        if (!supported) return;
        const animal = calculateChineseZodiac(birthDate).name;
        const index = CHINESE_ZODIAC.findIndex(item => item.name === animal);
        const sign = offset => CHINESE_ZODIAC[(index + offset) % 12].name;
        const partner = CHINESE_ZODIAC[(13 - index) % 12].name;
        const opposite = sign(6);
        set('animal-heading', 'Your Chinese zodiac · ' + animal);
        set('animal-ease', 'Your traditional harmony partner is ' + partner + '. You also share a group of three with ' + sign(4) + ' and ' + sign(8) + '.');
        set('animal-contrast', opposite + ' sits opposite ' + animal + ' on the zodiac wheel. ' + oppositePrompts[index % 6]);
        set('mixed-signals', 'If a conversation feels difficult today, try to ' + bridge + '. Judge the person by their behaviour and the specifics of the situation, not their birthday.');
    }

    const focusPrompts = {
    "work": [
        "Pick one task you can start without waiting for anyone else.",
        "Ask a colleague which part of a shared job needs attention.",
        "Explain one idea clearly to the person who needs to hear it.",
        "Put one overdue practical task on your schedule and finish it.",
        "Try a different approach to a task that keeps getting stuck.",
        "Make one commitment to someone you can actually keep.",
        "Take ten quiet minutes to review what is working before acting.",
        "Review one job where the time spent and the result do not match.",
        "Close a task that is no longer worth pursuing, or agree its next step."
    ],
    "money": [
        "Choose one small financial task you have put off and begin it.",
        "If a shared expense needs discussion, ask what the other person expects.",
        "Write down one question about a purchase before deciding.",
        "Check one bill or recurring cost against your records.",
        "Compare two options before making an unplanned purchase.",
        "Check whether one upcoming expense fits commitments you have already made.",
        "Pause on an impulse purchase and review whether you need it.",
        "Look at what you are exchanging for your time: cost, effort and benefit.",
        "Review one unused subscription or expense and decide whether to keep it."
    ],
    "relationships": [
        "Make the first move with a simple, honest message if it feels appropriate.",
        "Listen to one person without rushing to supply an answer.",
        "Say one thing you appreciate in your own words.",
        "Follow through on one small promise or clarify what you can offer.",
        "Ask an open question rather than assume you know what someone means.",
        "Offer a little practical help without taking over.",
        "Take space to think before replying to a difficult message.",
        "Notice where your time and energy feel fairly shared, then discuss one boundary if needed.",
        "Let go of one expectation that is not serving the relationship, without ignoring real concerns."
    ],
    "family": [
        "Suggest one simple plan that would make the day easier together.",
        "Ask what someone at home needs before deciding for them.",
        "Share a small story or memory and invite someone to share theirs.",
        "Sort one household detail that has been causing friction.",
        "Try a different way of spending a few minutes together.",
        "Offer help with one task without promising more than you can do.",
        "Make room for quiet time and respect other people’s need for it.",
        "Review how household responsibilities are shared and discuss one fair adjustment.",
        "Finish one lingering household task or let go of a nonessential expectation."
    ],
    "creativity": [
        "Open a blank page and make a rough first version.",
        "Ask for one piece of specific feedback from someone you trust.",
        "Make a small experiment with colour, language or form.",
        "Organise the materials you need for one project and complete one step.",
        "Try an unusual tool or approach for ten minutes.",
        "Make something small that someone else might enjoy.",
        "Look at your unfinished ideas and choose one worth returning to.",
        "Decide which creative project deserves your limited time today.",
        "Finish, archive or set aside one idea so you can make room for the next."
    ],
    "wellbeing": [
        "Choose one manageable action that supports how you want to feel today.",
        "Ask for help with one thing you do not need to manage alone.",
        "Take a few minutes for an activity you genuinely enjoy.",
        "Set aside a realistic break in your routine.",
        "Change one ordinary routine in a way that feels comfortable and safe.",
        "Give yourself the same reasonable consideration you offer other people.",
        "Find a quiet moment to notice what you need without judging it.",
        "Consider whether one commitment is taking more energy than you can spare.",
        "Release one unnecessary demand on yourself and plan a practical next step."
    ],
    "growth": [
        "Choose one small step toward a goal you have been avoiding.",
        "Ask someone for a perspective you have not considered.",
        "Put one thought into words and see whether it still makes sense.",
        "Practise one useful habit at a specific time today.",
        "Question one assumption and test it with a low-risk experiment.",
        "Choose a value you can express through one ordinary action.",
        "Reflect on one recurring pattern and what actually happens when it appears.",
        "Review one boundary or commitment against the time and energy available.",
        "Identify one habit or belief you can reconsider without abandoning what matters."
    ]
};
    let focusDay = null;
    const focus = byId('daily-focus');
    const focusKey = prefix+'qm-today-focus';
    function updateFocus() {
        const prompt = focusDay && focusPrompts[focus.value]?.[focusDay - 1] || '';
        set('focus-prompt', prompt ? 'Personal Day ' + focusDay + ' · A practical action\n' + prompt : '');
        byId('focus-prompt').hidden = !prompt;
    }
    focus.value = window.QMReadingStorage.storage.getItem(focusKey) || '';
    updateFocus();
    focus.addEventListener('change', () => {
        window.QMReadingStorage.storage.setItem(focusKey, focus.value);
        updateFocus();
    });

    function writeOutlook(birthDate, date, zone) {
        const start = Date.parse(date + 'T00:00:00Z');
        const label = new Intl.DateTimeFormat('en-AU', { timeZone: 'UTC', weekday: 'short', day: 'numeric', month: 'short' });
        const lines = [];
        for (let offset = 1; offset <= 7; offset++) {
            const next = new Date(start + offset * 86400000);
            const { personalDay } = calculateTemporalCycles(birthDate, next.toISOString().slice(0, 10), { convention: 'birthday', timeZone: zone });
            const item = document.createElement('li');
            const heading = document.createElement('div');
            heading.className = 'week-date';
            const dayLabel = document.createElement('time');
            dayLabel.dateTime = next.toISOString().slice(0, 10);
            dayLabel.textContent = label.format(next);
            heading.append(dayLabel, ' · Day ' + personalDay);
            const description = document.createElement('span');
            description.className = 'week-guidance';
            description.textContent = 'A day to ' + dayFocus[personalDay - 1];
            item.append(heading, description);
            lines.push(item);
        }
        byId('week-ahead').replaceChildren(...lines);
    }

    function shiftDate(date, days) {
        return new Date(Date.parse(date + 'T12:00:00Z') + days * 86400000).toISOString().slice(0, 10);
    }

    function writeChanges(cycles, observations, birthDate, zone) {
        const yesterday = shiftDate(cycles.targetDate, -1);
        const lines = [];
        if (yesterday >= birthDate) {
            const prior = calculateTemporalCycles(birthDate, yesterday, { convention: 'birthday', timeZone: zone });
            const guide = window.QMDailySynthesis.dailyGuide(prior);
            lines.push('Personal Day: ' + prior.personalDay + ' → ' + cycles.personalDay + '. Yesterday’s focus: ' + guide.title + '.');
            if (prior.personalMonth !== cycles.personalMonth || prior.personalYear !== cycles.personalYear)
                lines.push('Your longer cycle changed: Personal Year ' + prior.personalYear + ' → ' + cycles.personalYear + ', Month ' + prior.personalMonth + ' → ' + cycles.personalMonth + '.');
            if (observations.sky) {
                try {
                    const previousSky = window.QMEphemeris.sky({}, yesterday, zone);
                    previousSky.phase=QMCalendar.phase(previousSky.phaseAngle);const before = previousSky.current.find(p => p.body === 'Moon');
                    const now = observations.sky.current.find(p => p.body === 'Moon');
                    if (before && now) lines.push('Moon: ' + before.sign + ' ' + before.degree.toFixed(1) + '° → ' + now.sign + ' ' + now.degree.toFixed(1) + '° at local noon.');
                    if (previousSky.phase !== observations.sky.phase) lines.push('Lunar phase: ' + previousSky.phase + ' → ' + observations.sky.phase + '.');
                    if (observations.natal) {
                        const priorAspects = window.QMEphemeris.transits(observations.natal, previousSky.current);
                        const currentAspects = window.QMEphemeris.transits(observations.natal, observations.sky.current);
                        const key = a => a.transiting + '/' + a.aspect + '/' + a.natal;
                        const oldKeys = new Set(priorAspects.map(key));
                        const entered = currentAspects.filter(a => !oldKeys.has(key(a)));
                        if (entered.length) {
                            const a = entered[0];
                            lines.push('New within the 2° comparison window: ' + a.transiting + ' ' + a.aspect + ' natal ' + a.natal + ' (' + a.orb.toFixed(2) + '° orb).');
                        } else lines.push('No new major natal contacts within the 2° window at the two noon samples.');
                    }
                } catch { lines.push('Yesterday’s sky comparison was unavailable.'); }
            }
        } else lines.push('This is the first date available for this birth profile.');
        setList('daily-changes', lines);
    }

    function writeDay(cycles, { sky, aspects, natal }, birthDate) {
        const { personalYear, personalMonth, personalDay, universalDay, targetDate } = cycles;
        const dayIndex = Math.floor(Date.parse(targetDate + 'T00:00:00Z') / 86400000);
        const variant = ((Math.floor(dayIndex / 9) % 3) + 3) % 3;
        const story = stories[personalDay - 1][variant];
        const animal = CHINESE_NEW_YEAR_DATES[parseBirthDate(birthDate).year]
            ? calculateChineseZodiac(birthDate).name : null;
        const synthesis = window.QMDailySynthesis.synthesise({
            cycles, lifePath: calculateLifePath(birthDate), animal, natal, aspects, story
        });
        set('theme', synthesis.title);
        set('reflection', synthesis.reading);
        set('action', synthesis.action);
        set('affirmation', synthesis.affirmation);
        set('second-title', synthesis.secondTitle);
        set('second-reading', synthesis.secondReading);
        byId('second-theme').hidden = !synthesis.secondTitle;
        set('agreement', synthesis.agreement);
        byId('agreement').hidden = !synthesis.agreement;
        setList('synthesis-evidence', synthesis.evidence);
        set('evening', synthesis.evening);
        set('watch-out', synthesis.watch);
        set('decision-check', synthesis.decision);
        set('daily-background', synthesis.background);
        byId('daily-background').hidden = !synthesis.background;
        const contact = aspects.find(a => a.transiting === 'Moon') || aspects[0];
        const skyAdvice = {
            conjunction:'Give this theme focused attention and check how it affects your actual priorities.',
            square:'If two priorities conflict, identify the trade-off before choosing.',
            opposition:'Hear both sides and avoid treating the choice as all-or-nothing.',
            trine:'Notice an approach that already works; use it deliberately rather than assuming success.',
            sextile:'Look for a small, practical opportunity to act and check whether it is worth pursuing.'
        };
        set('daily-sky-note', contact ? skyReflection([contact]) + ' ' + (skyAdvice[contact.aspect] || '') :
            sky ? sky.phase + ' in ' + sky.current.find(p => p.body === 'Moon').sign + '. ' + phases[sky.phase] :
            'Sky details are unavailable. Use the practical prompts on their own.');
        byId('daily-sky').hidden = !sky;
        const year = yearFocus[personalYear];
        const month = monthFocus[personalMonth - 1];
        const today = dayFocus[personalDay - 1];
        const shared = dayFocus[universalDay - 1];
        set('long-view', 'In a Personal Year ' + personalYear + ', the bigger question is about ' + year +
            '. For this month, try ' + month + '.');
        set('crossroads', personalDay === universalDay
            ? 'Your Personal Day and the Universal Day both land on ' + personalDay +
              '. They point to the same invitation today. Where could you ' + today + '?'
            : 'Your Personal Day ' + personalDay + ' invites you to ' + today +
              '. The Universal Day ' + universalDay + ' offers a different cue. Can you ' + shared + ' as well?');
        const tensions = {
            '1/2': 'You could wait all day for someone else to bring it up. What if you started the conversation and let them choose where it goes?',
            '2/1': 'If you’ve been waiting for an answer, give yourself a time to decide. What can you get started on while you wait?',
            '3/4': 'It’s easy to talk about a good idea until the excitement wears off. Before you hang up, put a date in the calendar.',
            '4/5': 'Which part of your routine would you miss if it disappeared? Keep that bit and try a different way of doing the rest.',
            '5/6': 'You might want a change of pace just as someone is counting on you to show up. Is it the company you need a break from or the usual plan? A walk together might suit you both better than a big dinner.',
            '6/7': 'You can miss someone and still want a quiet evening. Try telling them both things in the same message.',
            '7/8': 'Someone wants a decision. You want time to think. What’s the one thing you need to know before you can give them an answer?',
            '8/9': 'It can be hard to walk away from something you’ve put real effort into. If it landed on your desk for the first time today, would you take it on?',
            '9/1': 'A new opportunity can make an old promise feel like a burden. What would a fair handover look like?'
        };
        const tension = tensions[personalDay + '/' + universalDay];
        if (tension) set('crossroads', tension);
        byId('lunar-reading').hidden = !sky;
        if (sky) {
            const moon = sky.current.find(planet => planet.body === 'Moon');
            const near = ['New Moon', 'First Quarter', 'Full Moon', 'Last Quarter'].includes(sky.phase);
            set('moon-heading', (near ? 'Near ' : '') + sky.phase + ' in ' + moon.sign);
            set('moon-note', phases[sky.phase]);
            set('contact', skyReflection(aspects));
            byId('contact').hidden = !aspects.length;
        }
        return story;
    }

    const fromBlueprint = location.hash === '#from-blueprint';
    const { readJSON, todayHandoff } = window.QMReadingStorage;
    const handoff = fromBlueprint ? todayHandoff() : null;

    function savedProfile() {
        const selected = handoff?.userData;
        if (selected?.birthDate) {
            return {
                name: selected.name,
                birthDate: selected.birthDate,
                birthTime: selected.birthTime,
                birthPlace: selected.birthPlace || '',
                birthZone: window.QMEphemeris.birthZoneFor(selected),
                source: selected.name ? 'Using the Soul Blueprint for ' + selected.name + '.' : 'Using the selected Soul Blueprint.'
            };
        }

        try {
            const lastReading = readJSON(prefix+'lastReading');
            if (lastReading?.birthDate) {
                return {
                    name: lastReading.name,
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
                    name: active.name,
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
        const observations = { sky: null, aspects: [], natal: null };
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
            sky.phase=QMCalendar.phase(sky.phaseAngle); observations.sky = sky;
            set('sky-time', 'Local noon in ' + zone + ' (' + sky.timestamp + ').');
            set('phase', 'Lunar phase · ' + sky.phase + ' (' + sky.phaseAngle.toFixed(1) + '°)');
        } catch {
            set('sky-status', 'The sky calculation was unavailable for this date and time zone.');
            return observations;
        }

        if (!profile.birthTime || !profile.birthZone) {
            set('sky-status', 'Add your birth time and a recognised birthplace to calculate natal transits.');
            return observations;
        }

        const issue = window.QMEphemeris.birthInputIssue(profile);
        if (issue) {
            set('sky-status', issue.message);
            return observations;
        }

        try {
            const natal = window.QMEphemeris.natal(profile).current;
            observations.natal = natal;
            setList('natal-placements', natal.map(planet => planet.body + ' · ' + planet.sign + ' ' + planet.degree.toFixed(2) + '°'));
            byId('natal-details').hidden = false;
            const aspects = window.QMEphemeris.transits(natal, sky.current);
            if (!aspects.length) {
                set('sky-status', 'No major planet-to-planet aspects within 2° at local noon.');
                return observations;
            }
            set('sky-status', 'Up to six closest major aspects within 2° at local noon.');
            observations.aspects = aspects.slice(0, 6);
            setList('transits', observations.aspects.map(aspect =>
                aspect.transiting + ' ' + aspect.aspect + ' natal ' + aspect.natal +
                ' · ' + aspect.orb.toFixed(2) + '° orb'
            ));
            byId('transits').hidden = false;
        } catch {
            set('sky-status', 'Natal transits could not be calculated for these birth details.');
        }
        return observations;
    }

    let viewDate = null, followsToday = true;
    function renderReading(generatedAt, automatic = false, requestedDate = null) {
        byId('reading').hidden = true;
        set('form-status', '');
        const birthDate = fields.birthDate.value;
        const zone = deviceZone;
        const birthPlace = fields.birthPlace.value.trim();
        const birthZone = window.QMEphemeris.birthZoneFor({ birthPlace })
            || (birthPlace === (profile.birthPlace || '') ? profile.birthZone : null);
        const localToday = readingCivilDate(generatedAt, zone);
        const date = requestedDate || localToday;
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
        const prettyDate = new Intl.DateTimeFormat('en-AU', {
            timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
        });
        set('reading-date', prettyDate.format(new Date(date + 'T12:00:00Z')));
        byId('pick').value=date;byId('pick').min=birthDate;viewDate = date; followsToday = date === localToday;
        byId('daily-date-previous').disabled = date <= birthDate;
        byId('daily-date-today').disabled = followsToday;
        set('personal', 'Personal Year ' + cycles.personalYear + ' · Month ' + cycles.personalMonth + ' · Day ' + cycles.personalDay);
        set('universal', 'Universal Year ' + cycles.universalYear + ' · Month ' + cycles.universalMonth + ' · Day ' + cycles.universalDay);
        set('cycle', 'Birthday to birthday · ' + cycles.cycleStart + ' to ' + cycles.cycleEnd);
        setList('formulas', [
            'Personal Year · ' + cycles.calculation.formula,
            'Personal Month · ' + cycles.calculation.monthFormula,
            'Personal Day · ' + cycles.calculation.dayFormula
        ]);
        const observations = showSky({ birthDate, birthTime: fields.birthTime.value, birthZone }, date, zone);
        const dailyStory = writeDay(cycles, observations, birthDate);
        if(byId('daily-tea') && window.WhiteLabelEdition?.renderDaily){
            try { WhiteLabelEdition.renderDaily(byId('daily-tea'), { ...cycles, dailyStory }); }
            catch(error){console.warn('Edition activity unavailable',error);byId('daily-tea').replaceChildren();}
        }
        focusDay = cycles.personalDay;
        updateFocus();
        writeChanges(cycles, observations, birthDate, zone);
        try {
            const detailsProfile = { name:fields.readerName.value.trim(), birthDate, birthTime: fields.birthTime.value, birthPlace, birthZone };
            const deep = window.QMDeepDaily.build({ cycles, profile: detailsProfile, observations });
            deep.book=QMCalendar.build(cycles,detailsProfile,observations);window.QMDeepDailyView.render(byId('deep-daily'), deep, detailsProfile);
        } catch (error) {
            console.warn('Detailed daily reading unavailable.', error);
            byId('deep-daily').textContent = 'The detailed reading is unavailable. Your daily essentials are still available below.';
        }
        writeOutlook(birthDate, date, zone);
        writeEncounters(birthDate, cycles.personalDay);
        byId('profile-panel').open = false;
        byId('reading').hidden = false;
        if (!automatic) {
            byId('theme').focus({ preventScroll: true });
            byId('reading').scrollIntoView({ block: 'start' });
        }
    }

    const profile = savedProfile();
    fields.readerName.value=profile.name||'';
    byId('pick').onchange=e=>{const f=e.target;if(f.value&&f.validity.valid)renderReading(new Date(),true,f.value);else f.value=viewDate};
    byId('daily-date-previous').addEventListener('click', () => { if (viewDate) renderReading(new Date(), true, shiftDate(viewDate, -1)); });
    byId('daily-date-next').addEventListener('click', () => { if (viewDate) renderReading(new Date(), true, shiftDate(viewDate, 1)); });
    byId('daily-date-today').addEventListener('click', () => renderReading(new Date(), true));
    function refreshIfNewDay() {
        if (followsToday && viewDate && !byId('reading').hidden && readingCivilDate(new Date(), deviceZone) !== viewDate) renderReading(new Date(), true);
    }
    document.addEventListener('visibilitychange', () => { if (!document.hidden) refreshIfNewDay(); });
    window.addEventListener('focus', refreshIfNewDay);
    setInterval(refreshIfNewDay, 60000);
    fields.birthDate.value = profile.birthDate || '';
    fields.birthTime.value = profile.birthTime || '';
    fields.birthPlace.value = profile.birthPlace || '';
    window.QMEphemeris.populateBirthplaces(byId('dailyBirthplaces'));
    if (profile.source) {
        set('profile-source', profile.source);
        byId('profile-source').hidden = false;
    }
    form.addEventListener('input', () => {
        byId('profile-source').hidden = true;
        byId('reading').hidden = true;
        byId('return-to-reading').hidden = true;
        set('profile-label', 'Birth details');
    });
    const returnLink = byId('return-to-reading');
    if (handoff?.readingId) {
        returnLink.href = '/'+edition+'/#resume-reading';
        returnLink.hidden = false;
    }
    if (profile.birthDate && fields.birthDate.value && fields.birthDate.validity.valid) {
        set('profile-label', profile.name ? 'Birth details for ' + profile.name : 'Your birth details');
        renderReading(new Date(), true);
    }
    form.addEventListener('submit', event => {
        event.preventDefault();
        if(window.WhiteLabelEdition?.reveal && edition!=='tea') WhiteLabelEdition.reveal(edition==='christmas'?'Preparing today’s spark':'Preparing your daily reflection',()=>renderReading(new Date()),form);
        else renderReading(new Date());
    });
})();
