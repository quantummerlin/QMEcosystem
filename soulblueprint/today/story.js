/* Reviewed symbolic prompts. No chart-derived claims about someone's circumstances. */
window.QMStory=(data,m,context)=>{
 const c=data.cycles,d=c.personalDay,u=c.universalDay,y=reduceToSingleDigit(c.personalYear,false),month=c.personalMonth;
 const seed=Math.floor(Date.parse(m.date)/86400000)+m.life;
 const choose=a=>a[((seed%a.length)+a.length)%a.length];
 const verbs=['','begin','listen','express an idea','put a plan in order','experiment','offer care','look more closely','set a limit','finish'];
 // Each row starts with an everyday situation and ends with a question someone can answer.
 const scenes=[null,
 ["Starting can feel hard when you think you need a whole plan.","If you keep putting off a call, write down the first thing you want to say.","What could you start in five minutes?"],
 ["Two people can agree on a plan and still be waiting for each other to start.","If a job is nearly done, ask who can help with the last part.","Who could make the last step easier?"],
 ["An idea can sound clear in your head and get tangled when you say it.","Imagine a friend asking what you mean. Give them one example from your day.","What do you wish someone understood?"],
 ["A small decision now can save you from making it again tomorrow.","If you keep looking for the same thing, give it a home near the place you use it.","What would make tomorrow morning easier?"],
 ["A familiar routine can hide a better way to do something.","If an errand always feels rushed, try it at a different time once.","What would you like to try just once?"],
 ["It can be hard to tell what someone needs when you care about them.","If a friend has had a rough day, ask whether they want company or ideas.","What help could you offer and still have time for yourself?"],
 ["It is easy to mistake a quick answer for a good one.","If a message catches you off guard, read it again after a short break.","What do you want to know before you answer?"],
 ["Every yes takes up time you may have promised elsewhere.","If someone asks for a favour, look at your calendar before you reply.","What would you have to move to fit that in?"],
 ["An almost finished job can stay on your mind all day.","If you keep editing a message, check the facts once and decide whether it is ready to send.","What can you call finished today?"]
 ];
 const prompts=['','What is the first step?','Who else needs a say?','How would you explain it in one sentence?','When will you do it?','What else could you try?','Who might need a hand?','What would you like to check first?','How much time can you spare?','What can you leave out?'];
 const cards=['','The Magician','The High Priestess','The Empress','The Emperor','The Hierophant','The Lovers','The Chariot','Strength','The Hermit'];
 const motifs=['','Use a skill you already have before seeking another tool.','Leave a little silence after a question. The second answer may be the one worth hearing.','Give a rough idea enough attention to become something you can share.','A clear agreement can give everyone more freedom.','Find a teacher or a method, then test the lesson for yourself.','Check whether your choice reflects a value you want to live by.','Decide which direction matters before committing more effort.','Try a calm boundary before a forceful response.','Step back long enough to tell what you want to keep.'];
 const link={pair:'This pairing is one of the Six Harmonies, a traditional symbol of teamwork. Think of two people with different skills. One might come up with an idea while the other spots what it needs to work.',clash:'These animals sit opposite each other on the zodiac wheel. Treat the contrast as a chance to ask for a different view before settling on a plan.',trio:'These two animals belong to a group of three in this tradition. If two people already agree, who could offer a fresh view?',mirror:'The animal repeats. Look for a familiar response and decide whether it still serves you.',distinct:'There is no direct pairing or opposition here. Compare a habit you grew up with to what you need today. Would you keep it?',unknown:'The lunar birth sign could not be resolved on this device.'}[data.relation];
 const chapter=y===9&&month===1&&d===2&&u===4&&Number(c.targetDate.slice(-2))<=9;
 const voice=QMCompanion.synthesise(m,context,{});
 const tension=m.aspects.find(x=>['square','opposition'].includes(x.aspect));
 const title=chapter?'Between Two Chapters':voice.title;
 const quote=chapter?'You do not need to become someone new today. You need to make room for who you are becoming.':motifs[d];
 const [opening,example,reflect]=scenes[d];
 const frame=chapter?opening:choose([opening,voice.paragraphs[0]]);
 const bridge=chapter?'You may be ready to start something new while an old job still needs you. Pick one loose end you can tie up with someone else.':example;
 const insight=(context.goal?'Think about your goal, “'+context.goal+'”. ':'')+(chapter?'Try asking, “I can finish the draft today. Could you check it before we send it?”':d===u?'If you only have a few minutes, start here. '+prompts[d]:choose(['Before you decide, ask yourself one more question. ','Here’s a way to check your plan. ','One detail might change your choice. '])+prompts[u]);
 const journey=chapter?'Your Personal Year 9 is about finishing things. Your Personal Month 1 is about starting them. A handover can do both. Personal Day 2 suggests working together and Universal Day 4 suggests agreeing on a plan.':(y===month?'Your year and month share a theme. Both suggest taking time to '+verbs[y]+'. ':'Your year gives you time to '+verbs[y]+'. This month asks you to '+verbs[month]+'. ')+(d===u?'Both day numbers suggest you '+verbs[d]+'.':'Your personal number suggests you '+verbs[d]+'. The shared number adds another idea. Make time to '+verbs[u]+'.');
 const sun=data.now[0],element=sun?['Fire','Earth','Air','Water'][Math.floor(sun.longitude/30)%4]:null;
 const skyIdea=element?('Astrologers group '+sun.sign+' with the '+element+' signs. '+{
 Fire:['Use a burst of interest to start a rough draft.','Try the first part before planning the whole thing.','Say what you want to try while the idea is fresh.'],
 Earth:['Turn a vague promise like “soon” into a day you can both agree on.','Put what you need for tomorrow by the door tonight.','If an idea feels too big, name one thing you can do before lunch.'],
 Air:['Say the idea aloud. Which part needs a clearer example?','Ask a friend how they would explain the problem.','Read a message from the other person’s point of view before sending it.'],
 Water:['Notice how you feel once a conversation is over.','If a reply feels rushed, take a breath before you send it.','Name the feeling behind a choice before you make it.']
 }[element][(d-1)%3]):'';
 const pair=data.relation==='pair'||data.relation==='trio';
 const evening=['','What helped you get started?','When did someone surprise you by listening?','Which words came easily today?','What saved you time today?','What surprised you when you tried a different way?','When did you feel cared for?','What did you notice when you slowed down?','What felt worth your time today?','What are you glad you finished?'];
 const question=chapter?reflect:choose([reflect,evening[d]]);
 const lesson=['','What do you already have that could help you start?','Give someone a few seconds to think. They may have more to say.','Let someone see the first sketch while there is still room to play.','One shared rule can save a dozen reminders.','Which rule still helps you and which one have you outgrown?','Think of someone you admire. Which of their habits would you like to keep?','Pick a destination before you decide how fast to go.','A quiet “I can do Friday” can be enough.','Spend a few minutes alone with a choice before asking for opinions.'][d];
 const counter=tension&&pair?' Even when you work well together, you may want different things. What matters most to each of you?':'';
 const intention=chapter?'I can make space for the next chapter by finishing one thing with care.':['','I can start before I have every answer.','I can listen and still say what I need.','I can say what I mean in my own words.','I can make one part of my day easier.','I can try something once and see how it feels.','I can care for myself as well as others.','I can take time to think before I answer.','I can choose how much time to give.','I can let a finished task stay finished.'][d];
 return {title,quote,frame,journey,skyIdea,bridge,insight,question,intention,link:link+counter,card:cards[d],lesson,closing:choose(['Let the part you have done be enough for tonight.','There is room to revise a thoughtful choice.','Keep what helped you today. Leave the rest on the page.','A small change you can repeat is worth noticing.'])};
};
