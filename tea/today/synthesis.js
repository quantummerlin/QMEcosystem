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

    // Original editorial decision guides, keyed to the calculated Personal Day.
    // Each row: title, perspective, action, watch-out, decision question, evening question, affirmation.
    const guides = {
      1: [
        ['Start before the noise','An idea does not need a perfect plan before you give it a fair trial. A small beginning can tell you more than another hour of thinking.','Give one meaningful task ten uninterrupted minutes.','Mistaking preparation for progress.','What is the smallest reversible step I can take now?','What became clearer once you began?','I can begin without having every answer.'],
        ['Make your own choice','When attention is divided, it is easy to let someone else set the agenda. Notice what you would choose if nobody was waiting for your answer.','Name one priority before opening your messages.','Saying yes just because someone asked first.','Does this serve my priority or only somebody else’s urgency?','Where did you choose your direction?','I can make a thoughtful choice of my own.'],
        ['Ask instead of waiting','An unfinished conversation may be taking more energy than the conversation itself. Taking the initiative can be as simple as asking a clear question.','Send one thoughtful invitation or question.','Assuming silence means rejection or agreement.','Can I ask directly instead of guessing?','What did you learn by asking?','I can be direct and give others room to respond.'],
        ['Try a smaller launch','A new direction can be exciting without requiring a dramatic commitment. Let a trial show you what works.','Test one idea on a small scale with a clear stopping point.','Committing money, time or promises before checking the details.','What would make this worth a second step?','What evidence did the trial give you?','I can experiment without overcommitting.']
      ],
      2: [
        ['Listen for what matters','A pause is not wasted time. Someone may need space to finish a thought before either of you can make a useful decision.','Ask one clarifying question before offering your view.','Filling silence or treating politeness as consent.','Have I understood what the other person actually wants?','What did listening reveal?','I can listen without abandoning my own needs.'],
        ['Agree on the details','Two people can agree in principle and still imagine very different plans. Specificity is a kind way to protect both people’s time.','Confirm the scope, time or next step of a shared commitment.','An unclear yes that becomes an obligation.','Would we both describe this agreement the same way?','Which detail prevented confusion?','I can be considerate and clear.'],
        ['Make room for your preference','Being flexible is generous when it is a choice. Check whether you are offering flexibility or hiding what you want.','State a preference kindly before asking for theirs.','Resentment after an automatic compromise.','Is there an option that respects both people?','What did it feel like to make your preference known?','My preferences deserve room alongside others.'],
        ['Choose a calmer response','If a message lands badly, you may be reacting to the meaning you assigned to it rather than the words themselves.','Read one difficult message again before replying.','Interpreting brevity as hostility without evidence.','What is another plausible explanation?','Which response kept the conversation open?','I can pause and check my assumptions.']
      ],
      3: [
        ['Say the useful thing','A clear sentence can do more than a long explanation. Consider what you actually need the other person to understand.','Put your main point into one sentence before a conversation.','Adding detail until your point disappears.','What do I want them to remember?','Which words made a difference?','I can express myself clearly and kindly.'],
        ['Share the rough draft','Ideas often become clearer when someone else can see them. A work in progress is not a promise that every detail will stay.','Show one small draft to a trusted person and ask a specific question.','Seeking applause rather than useful feedback.','What feedback would help me make the next improvement?','What new perspective did you gain?','I can let an idea evolve.'],
        ['Make something lighter','A serious routine can leave little room for curiosity. Invite a small amount of play without dropping what needs to get done.','Try one creative variation on an ordinary task.','Starting five ideas without finishing a useful one.','Which idea can I bring to a simple finish today?','What made the day feel more alive?','I can enjoy the process and complete a small thing.'],
        ['Give appreciation a voice','People may not know what you value about them unless you tell them. Specific appreciation tends to feel more genuine.','Thank someone for one particular action.','Using praise as a way to get something in return.','Can I offer appreciation without an expectation?','What did you notice when you expressed gratitude?','I can notice and acknowledge the good.']
      ],
      4: [
        ['Remove one small obstacle','Repeated friction is easy to overlook when you are used to working around it. A small improvement can buy time every day.','Fix one recurring annoyance or document a repeatable process.','Turning a quick repair into a complete overhaul.','Will this make tomorrow easier?','What will be easier next time?','I can make progress through steady improvements.'],
        ['Build in breathing room','A schedule that looks efficient on paper can fail when ordinary interruptions arrive. Leave room for the day to be human.','Add a realistic buffer to one commitment.','Promising more than your actual available time.','What does this plan require if things run late?','Where did the buffer help?','I can make promises I have room to keep.'],
        ['Make the next step obvious','A task is easier to return to when you know where to begin. Leave a clear trail for yourself or someone else.','Write the next three steps of one unfinished job.','Keeping all the instructions in your head.','Could somebody else understand what happens next?','Which part became simpler?','I can create order without chasing perfection.'],
        ['Choose reliable over impressive','Something that works consistently may be more valuable than something that looks impressive once. Check its actual purpose.','Test one important routine or tool before relying on it.','Ignoring a known weakness because the solution looks good.','What evidence tells me this is reliable?','What did your check uncover?','I can value dependable progress.']
      ],
      5: [
        ['Change one detail','A desire for change need not mean the whole arrangement is wrong. Find the part that feels stale or restrictive.','Try a safe variation on one familiar routine.','Changing everything before seeing what actually helps.','Which small change would give me useful information?','What changed when you tried something different?','I can explore without throwing away what works.'],
        ['Use an unexpected gap','A free half-hour can be spent reacting to whatever arrives first, or used for something you have actually wanted to do.','Reserve a small gap for a choice you value.','Letting novelty consume a commitment you still care about.','What do I want this extra time to make possible?','What was worth making time for?','I can choose how I use my freedom.'],
        ['Check the attractive option','Something new can look particularly appealing beside a routine you know well. Compare the real conditions, not just the feeling.','Write one advantage, one cost and one unknown for a new option.','Treating excitement as proof that an option is better.','What would I need to verify before committing?','What did the comparison reveal?','I can be curious and discerning.'],
        ['Leave a familiar route','Sometimes a different question or environment helps you notice something that habit conceals. Keep the experiment small.','Seek one new perspective on a familiar problem.','Confusing variety with progress.','What could I learn from trying this once?','What did the change help you see?','I can welcome a new perspective.']
      ],
      6: [
        ['Give within your limits','Care is easier to sustain when the help you offer matches the capacity you actually have. Other people need a say in what helps them.','Ask what would help before volunteering more than you can give.','Taking responsibility for someone else’s entire problem.','Can I offer this without neglecting my own obligations?','Which act of care felt sustainable?','I can care without carrying everything.'],
        ['Notice the quiet need','Someone close to you may appreciate a small practical gesture more than a grand solution. Pay attention to what they say.','Ask someone what would make their day easier.','Assuming you know what somebody needs.','Am I responding to their request or my own guess?','What did you learn by checking in?','I can offer thoughtful attention.'],
        ['Protect a moment for yourself','The person who keeps everything running also needs a pause. You need not earn ordinary rest through finishing every task.','Schedule one realistic break and treat it as a commitment.','Automatically giving away the time you set aside.','What is mine to do and what can wait or be shared?','Did you protect a little time for yourself?','My needs matter as much as anyone else’s.'],
        ['Share the responsibility','A shared job becomes unfair when one person silently manages all the details. Ask for a specific contribution instead of hoping someone notices.','Request one clear, manageable piece of help.','Expecting someone to recognise an unspoken need.','What could be shared fairly?','What became easier when you asked?','I can receive help as well as offer it.']
      ],
      7: [
        ['Separate facts from guesses','When a thought keeps circling, try distinguishing what you know from what you are filling in. That distinction can make the next step clearer.','Write two columns: confirmed facts and assumptions.','Treating a strong feeling as reliable evidence.','What information would change my mind?','Which assumption did you reconsider?','I can be patient with uncertainty.'],
        ['Give yourself a pause','Not every decision benefits from an immediate answer. Sometimes a little quiet lets you identify the actual question.','Take five quiet minutes before answering a non-urgent request.','Using reflection to avoid a necessary conversation indefinitely.','When will I have enough information to act?','What became clear after the pause?','I can think carefully and still take action.'],
        ['Investigate one question','Curiosity becomes productive when it has a direction. A focused question is easier to explore than an entire subject.','Choose one useful thing to learn and check a reliable source.','Falling down a rabbit hole without checking relevance.','How will the answer help me make a better choice?','What knowledge did you actually use?','I can follow curiosity with purpose.'],
        ['Check the story you tell yourself','A familiar interpretation may feel convincing because you have rehearsed it often. Consider whether there is another explanation.','Describe one situation without judging anyone’s intentions.','Mind-reading or assuming the worst without evidence.','What did I observe, and what did I infer?','What shifted when you separated the two?','I can hold my interpretation lightly.']
      ],
      8: [
        ['Count the whole cost','A commitment takes more than its headline amount. Consider time, transport, energy and what you cannot do while you are doing it.','Review the full cost of one task or commitment.','Letting sunk effort dictate the next investment.','Would I choose this again at its current cost?','Where did you use your resources wisely?','I can spend my effort deliberately.'],
        ['Know what you can influence','Responsibility is easier to carry when you have a voice in decisions that affect it. Clarify what is yours before agreeing to an outcome.','Identify one decision you need to be involved in.','Accepting accountability without the means to deliver.','Do I have the information, authority and resources I need?','Which boundary made the work clearer?','I can own my commitments without owning every outcome.'],
        ['Use what you already have','Before seeking something new, check whether a tool, skill or relationship you already have could solve the immediate problem.','Take stock of one useful resource before spending more.','Equating a bigger investment with a better outcome.','Can I test the idea with what I have?','What turned out to be more valuable than expected?','I can recognise the resources at my disposal.'],
        ['Choose the real priority','Busy work can feel reassuring without moving the thing that matters. Look for the decision that will reduce future effort or risk.','Choose one task by its actual impact, not its urgency alone.','Letting the loudest demand decide your whole day.','Which choice will have the most useful result?','What made your effort count?','I can direct my effort toward what matters.']
      ],
      9: [
        ['Finish without perfecting','There comes a point when more polishing adds little to the result. Define what a useful finish looks like.','Complete one task to an agreed, practical standard.','Revising something simply because it is familiar.','Would another change materially improve the outcome?','What did you let be finished?','I can recognise when enough is enough.'],
        ['Close a loose end','Small unfinished obligations can keep asking for attention. A returned object or clear message may free up more space than expected.','Resolve one minor loose end or make a realistic plan to do so.','Starting something new to avoid an awkward finish.','What closure is fair to everyone involved?','What stopped asking for your attention?','I can finish thoughtfully and move forward.'],
        ['Keep the useful part','An old arrangement may contain something you appreciate even if the rest no longer fits. You can separate the useful part from the habit.','Name one lesson or practice you want to carry forward.','Discarding everything because a phase is ending.','What is worth keeping, and what has served its purpose?','What did you decide to carry forward?','I can honour the past without staying stuck.'],
        ['Release a low-value commitment','Not everything you once chose deserves the same place today. Check whether a commitment is still useful before changing it.','Review one optional obligation and consider a fair alternative.','Making an irreversible choice just to escape temporary frustration.','Can I reduce, renegotiate or finish this before walking away?','What space did you make for something more meaningful?','I can let go with care and good judgment.']
      ]
    };
    function dailyGuide(cycles) {
        const index = Math.floor(Date.parse(cycles.targetDate + 'T00:00:00Z') / 86400000);
        const choices = guides[cycles.personalDay];
        if (!choices || !Number.isFinite(index)) throw new Error('A valid date and Personal Day are required.');
        const row = choices[((index % choices.length) + choices.length) % choices.length];
        const [title, reading, action, watch, decision, evening, affirmation] = row;
        return {title, reading, action, watch, decision, evening, affirmation};
    }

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
        const guide = dailyGuide(cycles);
        const evidence = new Set([daily]);
        for (const signal of selected?.signals || []) evidence.add(signal);
        if (agreement) evidence.add(agreement);
        for (const signal of second?.signals || []) evidence.add(signal);
        if (activation) evidence.add(timing[timing.length - 1]);
        return {
            ...guide,
            secondTitle: story?.title || '',
            secondReading: story?.scene || '', 
            background: selected ? selected.signals[0].label + ' offers a familiar lens of ' + selected.signals[0].theme + '. Today’s focus is ' + daily.theme + ': notice where the two intersect rather than treating either as destiny.' : '', 
            agreement: agreement ? agreement.label + ' and ' + daily.label + ' both point to ' + daily.theme + '.' : '',
            evidence: [...evidence]
                .map(signal => signal.label + ' · ' + signal.theme)
        };
    }

    window.QMDailySynthesis = { synthesise, dailyGuide };
})();
