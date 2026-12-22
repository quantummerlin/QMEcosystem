/* A fictional casebook for reflective thinking; not evidence of supernatural events. */
(function(root){'use strict';
const roles={
1:['The Pathfinder','Initiative','You notice where a first step could make a difference.','Ask what is known before acting.'],
2:['The Signal Listener','Listening','You can make space for different accounts of the same situation.','Check whether you understood before interpreting.'],
3:['The Storykeeper','Expression','You can connect and explain ideas in memorable ways.','A compelling story is not necessarily a true one.'],
4:['The Mapmaker','Structure','You can organise details and spot gaps in a plan.','Remain willing to redraw the map.'],
5:['The Trail Seeker','Curiosity','You can explore alternatives when a familiar approach stalls.','Finish a small test before starting another.'],
6:['The Lantern Keeper','Care','You can help a group feel listened to and supported.','Respect your own boundaries as well.'],
7:['The Pattern Reader','Discernment','You can sit with an unanswered question and examine it.','Patterns can occur by coincidence.'],
8:['The Archivist','Priorities','You can decide which details deserve time and attention.','Control is not the same as clarity.'],
9:['The Bridge Walker','Perspective','You can consider a wider context before making a judgment.','You do not need to solve everything.'],
11:['The Lens Keeper','Imagination','You can see possibilities others may not have considered.','Test imaginative ideas against evidence.'],
22:['The Architect','Practical vision','You can turn a complex possibility into a workable plan.','Start with an achievable experiment.'],
33:['The Hearth Guide','Encouragement','You can make thoughtful ideas easier to share.','Help without taking on everyone’s problems.']};
const cases=[null,
['The unopened door','Something you have postponed keeps returning to mind.','What is the smallest safe first step?','Try a five-minute start and note what you learned.'],
['The missing message','A message has not arrived when you expected it.','What ordinary reasons might explain the delay?','Avoid assuming intent; ask kindly if clarification is useful.'],
['The different accounts','Two people describe the same event differently.','Which points do their accounts actually share?','Separate direct observations from interpretations.'],
['The scattered map','Your plans contain several unfinished details.','Which detail is needed before the next step?','Write down one dependency and complete it.'],
['The unexpected turn','A routine plan has changed.','Which alternatives are still available?','Try a manageable adjustment and review the outcome.'],
['The quiet lantern','Someone may appreciate your attention.','What do they actually want, rather than what you imagine?','Ask before offering help and keep a reasonable boundary.'],
['The repeating symbol','You keep noticing a similar idea, number or pattern.','How might attention, chance or habit explain it?','List what you observed, then one ordinary explanation.'],
['The locked cabinet','Several priorities compete for your time.','Which has a real deadline or consequence?','Choose one essential task and one that can wait.'],
['The last page','A project or habit may have reached a natural conclusion.','What is worth carrying forward?','Keep one useful lesson and leave the rest open.']];
const lenses=[['Observation','What did you directly see or hear? Write only the observable facts.'],['Alternative','Name two ordinary explanations; what evidence would distinguish them?'],['Action','Choose a small, reversible next step. If the facts are unclear, leave the question open.']];
function analyse(profiles,date=root.readingCivilDate()){
 if(!Array.isArray(profiles)||profiles.length<1||profiles.length>6)throw Error('Choose one to six investigators.');
 const seen=new Set(),people=profiles.map(p=>{
  if(!p.name?.trim()||!p.birthDate||p.birthDate<'1924-01-01'||p.birthDate>root.readingCivilDate())throw Error('Enter a nickname and valid birth date for each member.');
  const id=JSON.stringify([p.name.trim().toLowerCase(),p.birthDate]);if(seen.has(id))throw Error('Each investigator must be different.');seen.add(id);
  const chart=root.QMConnections.describeProfile(p),cycles=root.calculateTemporalCycles(p.birthDate,date,{convention:'birthday'});
  return {...chart,cycles,role:roles[chart.lifePath]||roles[root.reduceToSingleDigit(chart.lifePath,false)],case:cases[cycles.personalDay]};
 });
 const group=profiles.length>1?root.QMBand.analyse(profiles):null;
 const counts=group?.counts;const kind=counts?['shared','complement','stretch'].sort((a,b)=>counts[b]-counts[a])[0]:null;
 return {date,people,group,crew:kind?{shared:'The Lantern Circle',complement:'The Crossroads Society',stretch:'The Open Door Collective'}[kind]:null,lenses};
}
root.QMVeil={analyse,roles,cases,lenses};
})(globalThis);
