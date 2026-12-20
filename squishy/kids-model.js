(function(root){
'use strict';
const themes=[
 ['A brave little beginning','Trying something new can be exciting or tricky. One tiny step is enough.','Pick one thing to try. It can be as small as opening a book.'],
 ['Two little peas','It feels good to be heard. Everyone deserves a turn, including you.','Ask someone what game they would enjoy. Tell them your idea too.'],
 ['A rainbow of ideas','Your imagination can make ordinary things fun.','Draw a squishy character with a rather silly superpower.'],
 ['One piece at a time','Big jobs feel smaller when you break them into pieces.','Choose one tiny job you can finish in five minutes.'],
 ['The curious cloud','There are often lots of ways to do a thing.','Make something with a different colour, shape or material than usual.'],
 ['A little kindness','Kindness includes looking after yourself, not just other people.','Offer a small helpful thing if you want to, or ask for help yourself.'],
 ['A cosy pause','Quiet moments can give you room to notice what you need.','Find a comfy spot and notice three sounds around you.'],
 ['My time matters','It is okay to take turns, speak up and say no kindly.','Choose one thing you want time for today. Ask a grown-up to help make room.'],
 ['Make room for something new','You don’t have to get everything right. Starting again is always allowed.','Choose one unfinished picture, game or project to finish or put away.']
];
const extra=[
 ['Try drawing the first line of something new.','Ask if someone wants to learn something together.','Make up a funny name for a new squishy.','Find a home for three things in your room.','Try making a shape you have never made before.','Tell someone one thing you appreciate about them.','Look for a shape in the clouds or a pattern nearby.','Practise saying “I would like a turn, please.”','Tell a trusted person one thing you learned today.'],
 ['Try a new way of folding or arranging paper.','Take turns choosing a song or a story.','Invent a little story about a dumpling on an adventure.','Make a tiny list of two steps for a project.','Notice something interesting you usually walk past.','Do one kind thing for yourself, too.','Take a quiet moment with a favourite toy.','Choose which of two fun activities to do first.','Give yourself permission to leave a project for another day.']
];
const focus={
 friends:['Invite someone to try a new game with you.','Ask a friend what they like and share what you like.','Make a silly drawing together.','Agree on a simple rule so everyone gets a fair turn.','If a friend likes something different, ask them about it.','Say something kind without expecting anything back.','If you need a quiet break, let a friend know.','If something feels unfair, explain how you feel to someone you trust.','If a game did not go well, think about one way to try again.'],
 feelings:['Name a feeling you have right now. It is okay if you cannot name it.','When you feel wobbly, ask a trusted grown-up to sit with you.','Draw your feeling as a colour or shape.','Choose one comforting thing you can do right now.','Try a different way to relax: draw, stretch gently or listen to music.','Remind yourself that you deserve kindness too.','Take a quiet pause. You do not have to solve everything now.','Practise saying “I need a little space.”','If something upset you, tell a trusted grown-up. You do not have to carry it alone.'],
 learning:['Ask one question about something you wonder about.','Explain an idea to someone and listen to their idea.','Make a picture to remember something you learned.','Choose the first small step in something tricky.','Try a different way to work out a puzzle.','Ask for help if you get stuck. That is part of learning.','Give your brain a little rest if you feel tired.','Choose one thing you want to practise for a few minutes.','Notice something you learned, even if you made mistakes.'],
 making:['Start a tiny new craft with materials you are allowed to use.','Make something together and share the materials.','Invent a new squishy with an unusual shape or colour.','Lay out your craft supplies before you start.','See what happens if you change one detail in a design.','Make a little drawing for someone you care about.','Sketch a cosy home for Puff the cloud.','Pick your favourite idea and give it a little time.','Put finished crafts somewhere you can enjoy them.']
};
const blueprint=['Try something new','Listen and connect','Play with ideas','Build a little at a time','Explore and discover','Care for yourself and others','Notice and wonder','Speak up kindly','Learn and try again'];
function model(birth,date,calc=root){
 const num=birth?calc.calculateTemporalCycles(birth,date,{convention:'birthday'}).personalDay:calc.reduceToSingleDigit(Number(date.replaceAll('-','').split('').reduce((x,y)=>x+Number(y),0)),false);
 const i=num-1, variant=((Math.floor(Date.parse(date+'T12:00:00Z')/86400000/9)%3)+3)%3;
 return {num,title:themes[i][0],text:themes[i][1],action:variant===0?themes[i][2]:extra[variant-1][i],focus:Object.fromEntries(Object.entries(focus).map(([k,v])=>[k,v[i]])),kindness:focus.friends[i],calm:focus.feelings[i],personal:!!birth};
}
function portrait(birth,calc=root){if(!birth)return null;const life=calc.calculateLifePath(birth);return {life,idea:blueprint[calc.reduceToSingleDigit(life,false)-1],number:calc.reduceToSingleDigit(life,false)}}
const api={model,portrait,themes};root.QMKids=api;if(typeof module!=='undefined')module.exports=api;
})(globalThis);
