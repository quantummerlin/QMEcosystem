/* Group reflection, using the existing validated Connections and ephemeris engines. */
(function(root){
'use strict';
const roles={1:['The initiator','Bring an idea and invite others to shape it.'],2:['The harmoniser','Invite quieter members to contribute.'],3:['The storyteller','Explore how to express the concept.'],4:['The organiser','Turn one idea into a manageable plan.'],5:['The experimenter','Try a fresh approach together.'],6:['The supporter','Check what each person needs.'],7:['The concept researcher','Ask a thoughtful question about the direction.'],8:['The coordinator','Help agree on priorities and resources.'],9:['The big-picture creator','Connect the concept to a shared purpose.'],11:['The intuitive storyteller','Offer an imaginative interpretation and listen to others.'],22:['The project builder','Help turn the concept into practical steps.'],33:['The generous mentor','Share a skill if others welcome it.']};
const aspectDefs=[[0,'conjunction'],[60,'sextile'],[90,'square'],[120,'trine'],[180,'opposition']];
function contacts(a,b){
 if(!a||!b)return null;
 const relevant=['Sun','Moon','Mercury','Venus','Mars'], hits=[];
 for(const x of a.current.filter(p=>relevant.includes(p.body)))for(const y of b.current.filter(p=>relevant.includes(p.body))){
  const delta=Math.abs(x.longitude-y.longitude), angle=Math.min(delta,360-delta);
  for(const [exact,aspect] of aspectDefs){const orb=Math.abs(angle-exact);if(orb<=3)hits.push({first:x.body,second:y.body,aspect,orb});}
 }
 return hits.sort((x,y)=>x.orb-y.orb||x.first.localeCompare(y.first)||x.second.localeCompare(y.second));
}
function analyse(profiles){
 if(!Array.isArray(profiles)||profiles.length<2||profiles.length>6)throw Error('Choose two to six members.');
 const identities=new Set();
 const people=profiles.map(p=>{
  if(!p.name?.trim()||!p.birthDate)throw Error('Enter a name or nickname and birth date for every member.');
  if(p.birthDate< '1924-01-01'||p.birthDate>root.readingCivilDate())throw Error('Choose a birth date from 1924 through today.');
  const key=JSON.stringify([p.name.trim().toLowerCase(),p.birthDate]);if(identities.has(key))throw Error('Each member must be different.');identities.add(key);
  const profile=root.QMConnections.describeProfile(p), natal=root.QMEphemeris.natal(p);
  return {...profile,role:roles[profile.lifePath]||roles[root.reduceToSingleDigit(profile.lifePath,false)],natal};
 });
 const pairs=[],counts={shared:0,complement:0,stretch:0,unavailable:0};
 for(let i=0;i<people.length;i++)for(let j=i+1;j<people.length;j++){
  const first=people[i],second=people[j],patterns=root.QMConnections.compare(first,second);patterns.forEach(p=>counts[p.kind]++);
  pairs.push({first:first.name,second:second.name,patterns,contacts:contacts(first.natal,second.natal)});
 }
 const primary=['shared','complement','stretch'].sort((a,b)=>counts[b]-counts[a])[0];
 const concepts={shared:['Prism Echo','A unified concept with a shared creative rhythm.'],complement:['Orbit Collective','A concept combining distinct approaches into one creative direction.'],stretch:['Nova Mosaic','A concept that makes room for contrasts and experimentation.']};
 return {people,pairs,counts,concept:concepts[primary],prompt:'Choose one idea together, agree on a small first step and make space for every voice.'};
}
root.QMBand={analyse,contacts};
})(globalThis);
