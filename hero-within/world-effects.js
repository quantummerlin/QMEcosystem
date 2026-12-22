(()=>{'use strict';
const root=document.documentElement, key='qm-motion:'+location.pathname.split('/')[1], media=matchMedia('(prefers-reduced-motion: reduce)');
let enabled=!media.matches;
try{const saved=localStorage.getItem(key);if(saved!==null)enabled=saved==='on'&&!media.matches}catch{}
const toggle=document.createElement('button');toggle.type='button';toggle.className='world-motion-toggle';
function apply(){root.classList.toggle('world-effects-on',enabled&&!media.matches);toggle.textContent='Animations: '+(enabled&&!media.matches?'on':'off');toggle.setAttribute('aria-pressed',String(enabled&&!media.matches));toggle.disabled=media.matches;toggle.title=media.matches?'Your device is set to reduce motion':'Turn decorative effects on or off'}
toggle.addEventListener('click',()=>{enabled=!enabled;try{localStorage.setItem(key,enabled?'on':'off')}catch{}apply()});
media.addEventListener?.('change',apply);
const target=document.querySelector('.qm-art-hero')||document.querySelector('main')||document.body;
target.insertAdjacentElement('afterend',toggle);if(!toggle.isConnected)document.body.prepend(toggle);apply();
})();
