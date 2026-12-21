(function(){
'use strict';
const select=document.getElementById('profile-select'),status=document.getElementById('profile-status'),links=[...document.querySelectorAll('[data-world]')];let profiles=[];
function refresh(){const previous=select.value===''?null:profiles[Number(select.value)]?.profile;profiles=QMBirthLibrary.list();select.replaceChildren(new Option('Enter details in a world',''));profiles.forEach((r,i)=>select.add(new Option(QMBirthLibrary.caption(r.profile),String(i))));const same=previous&&profiles.findIndex(r=>QMBirthLibrary.identity(r.profile)===QMBirthLibrary.identity(previous));if(previous&&same>=0)select.value=String(same);else select.value='';update();}
function update(){const row=select.value===''?null:profiles[Number(select.value)];for(const a of links)a.href='/'+a.dataset.world+'/'+(row?'#shared-profile':'');status.textContent=row?'Ready to load '+row.profile.name+' when you enter a world.':profiles.length?profiles.length+' saved birth '+(profiles.length===1?'profile':'profiles')+' available.':'No saved profiles yet. Create a reading in any adult world to begin.';}
select.addEventListener('change',update);
for(const a of links)a.addEventListener('click',event=>{if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||select.value==='')return;const row=profiles[Number(select.value)];if(row&&!QMBirthLibrary.stage('/'+a.dataset.world+'/',row.profile)){event.preventDefault();status.textContent='This browser could not transfer the profile. Open the world and enter details manually or choose from its saved profiles.';}});
window.addEventListener('storage',refresh);window.addEventListener('pageshow',refresh);refresh();
})();
