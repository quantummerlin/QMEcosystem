/* Fictional heroic archetypes and practical reflection. Numerology is symbolic. */
(function(root){
'use strict';
const powers={
1:['Dawn Vanguard','The First Spark','Initiative','Rushing ahead without asking','Take the first small step and invite someone else’s input.'],
2:['Echo Warden','Harmonic Shield','Listening','Overlooking your own needs','Ask what would help, then state one need of your own.'],
3:['Lumen Weaver','Storylight','Expression','Mistaking attention for connection','Tell one honest story or share a useful creative idea.'],
4:['Iron Haven','Foundation Field','Reliability','Holding onto a plan that no longer fits','Create a simple structure and leave room to adapt.'],
5:['Horizon Runner','Pathfinding','Adaptability','Starting more than you finish','Try one new approach and finish a manageable part.'],
6:['Ember Sentinel','Shelterlight','Care','Taking responsibility for everyone','Offer support without taking over another person’s choices.'],
7:['Quiet Meridian','Insight Lens','Discernment','Getting stuck in analysis','Check one assumption, then decide what you can test.'],
8:['Aureate Atlas','Momentum Forge','Organisation','Confusing control with progress','Set one fair priority and ask for consent before delegating.'],
9:['Beacon Keeper','Bridge of Light','Perspective','Trying to solve everything at once','Choose a single helpful contribution rather than carrying everything.'],
11:['Aurora Listener','Signal Sense','Imagination','Treating impressions as facts','Write down an insight and look for evidence before acting.'],
22:['Citadel Architect','Worldbuilding','Practical vision','Expecting perfection immediately','Draw a plan with one attainable first milestone.'],
33:['Kindred Torch','Guiding Light','Encouragement','Forgetting your own limits','Offer encouragement and make time for your own needs.']
};
const missions=[
null,['Begin','Start one small task that matters.','What did you begin without waiting for perfect conditions?'],
['Connect','Ask someone a thoughtful question and listen.','What did you learn by listening?'],
['Express','Give an idea a clear, creative form.','What was easier to communicate after practising?'],
['Build','Finish one practical step and prepare for tomorrow.','Which simple structure helped?'],
['Explore','Try a different safe approach to a routine task.','What did the experiment teach you?'],
['Care','Make one kind gesture without overcommitting.','Where did you balance kindness and boundaries?'],
['Reflect','Take five minutes to separate a fact from an assumption.','What became clearer when you paused?'],
['Organise','Choose one priority and one thing that can wait.','How did that choice help?'],
['Release','Set aside one habit or task that no longer serves you.','What useful lesson will you carry forward?']
];
function analyse(profiles,date=root.readingCivilDate()){
 if(!Array.isArray(profiles)||profiles.length<1||profiles.length>6)throw Error('Choose one to six heroes.');
 const seen=new Set(),people=profiles.map(p=>{
  if(!p.name?.trim()||!p.birthDate||p.birthDate<'1924-01-01'||p.birthDate>root.readingCivilDate())throw Error('Enter a nickname and valid birth date for every hero.');
  const id=JSON.stringify([p.name.trim().toLowerCase(),p.birthDate]);if(seen.has(id))throw Error('Each hero must be different.');seen.add(id);
  const chart=root.QMConnections.describeProfile(p),cycles=root.calculateTemporalCycles(p.birthDate,date,{convention:'birthday'});
  const role=powers[chart.lifePath]||powers[root.reduceToSingleDigit(chart.lifePath,false)];
  return {...chart,role,cycles,mission:missions[cycles.personalDay]};
 });
 const group=profiles.length>1?root.QMBand.analyse(profiles):null;
 const names={shared:['Beacon Alliance','Build a dependable shared rhythm.'],complement:['The Compass Collective','Let different approaches support one another.'],stretch:['Horizon Assembly','Make room for different viewpoints and agree on one shared goal.']};
 const theme=group?['shared','complement','stretch'].sort((a,b)=>group.counts[b]-group.counts[a])[0]:null;
 return {people,date,group,team:theme?names[theme]:null};
}
root.QMHero={analyse,powers,missions};
})(globalThis);
