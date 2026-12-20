"use strict";
let brand,installPrompt;
window.addEventListener('beforeinstallprompt',event=>{
  event.preventDefault();installPrompt=event;
  const button=document.getElementById('install');
  if(button)button.hidden=false;
});
async function boot(){
  const res=await fetch('./manifest.webmanifest');
  if(!res.ok)throw Error('Missing manifest');
  brand=await res.json();
  document.getElementById('publisher').textContent=brand.publisher;
  document.getElementById('name').textContent=brand.short_name;
  document.querySelector('meta[name=theme-color]').content=brand.theme_color;
  document.querySelector('meta[name=description]').content=brand.description;
  for(const [name,value] of Object.entries({gold:brand.accent,paper:brand.background_color,panel:brand.panel,highlight:brand.highlight}))
    document.documentElement.style.setProperty('--'+name,value);
  const script=document.createElement('script');
  script.src='./app.js';script.onerror=fail;document.body.append(script);
}
function fail(){document.getElementById('status').textContent='Could not open the lessons. Reconnect to the internet and reload.'}
boot().catch(fail);
if('serviceWorker' in navigator){
 navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).then(reg=>{
   const update=()=>{if(typeof offlineStatus==='function')offlineStatus()};
   if(reg.installing)reg.installing.addEventListener('statechange',update);
   navigator.serviceWorker.addEventListener('controllerchange',update);
   reg.addEventListener('updatefound',()=>reg.installing?.addEventListener('statechange',update));
 }).catch(()=>{document.getElementById('status').textContent='Offline setup failed. You can still study online. Reload to try again.'});
}