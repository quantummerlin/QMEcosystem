// Reusable symbolic matching adapter. No network, no medical or product claims.
(()=>{'use strict';
const e=globalThis.QM_EDITION,cat=e.catalogue,products=Object.values(cat),labels=e.copy;
const signThemes={Aries:'expressive',Taurus:'grounded',Gemini:'curious',Cancer:'caring',Leo:'expressive',Virgo:'grounded',Libra:'caring',Scorpio:'grounded',Sagittarius:'curious',Capricorn:'grounded',Aquarius:'curious',Pisces:'caring'};
const numberThemes={1:'expressive',2:'caring',3:'expressive',4:'grounded',5:'curious',6:'caring',7:'grounded',8:'grounded',9:'caring',11:'curious',22:'grounded',33:'caring'};
const prompts={expressive:'Choose one way to express an idea today.',caring:'Offer yourself or someone else a little consideration.',curious:'Try considering a familiar situation from a fresh angle.',grounded:'Choose a small commitment you can realistically keep.'};
const match=(key,role,theme,why,preference='any')=>{const selected=preference==='any'?products:products.filter(p=>p.family===preference);const options=selected.length?selected:products;return {key,role,product:options.find(p=>p.family===theme)||options[0],why,prompt:prompts[theme]||prompts.grounded}};
function recommend(r,p='any'){const s=r.astrology.sunSign.name,m=r.astrology.moonSign.name,l=r.numerology.lifePath,d=r.numerology.personalDay;return [match('signature',labels.signature,signThemes[s]||'grounded','Sun in '+s+' traditionally invites reflection through '+(signThemes[s]||'grounded')+' themes.',p),match('life',labels.life,numberThemes[l]||'grounded','Life Path '+l+' is used as a symbolic prompt.',p),recommendDaily({personalDay:d},p),match('evening',labels.evening,signThemes[m]||'grounded','Moon in '+m+' offers another symbolic perspective.',p)]}
function recommendDaily(c,p='any'){return match('today',labels.today,numberThemes[c.personalDay]||'grounded','Personal Day '+c.personalDay+' is a birthday-based numerology prompt.',p)}
function recommendPair(a,b,p='any'){return [a,b].map(x=>match('pair',x.name+'’s suggestion',Array.isArray(x.signs)&&x.signs.length>1?numberThemes[x.lifePath]||'grounded':signThemes[x.western]||'grounded','A creative reflection based on '+(Array.isArray(x.signs)&&x.signs.length>1?'Life Path '+x.lifePath:'Sun sign '+x.western)+'.',p))}
const el=(tag,t,cls)=>{const n=document.createElement(tag);if(t)n.textContent=t;if(cls)n.className=cls;return n};
function plainCard(m){const x=el('article','','tea-card');x.append(el('p',m.role,'tea-eyebrow'),el('h3',m.product.name),el('p',m.product.description,'tea-flavour'),el('p',m.why),el('p',m.prompt,'tea-practice'));if(m.product.source){const a=el('a','View product');a.href=m.product.source;a.rel='noopener noreferrer';a.target='_blank';x.append(a)}return x}

function card(m){
 const content=plainCard(m);
 if(!e.festiveMotion&&!e.worldMotion)return content;
 const front=el('div','','festive-flip-front'), back=el('div','','festive-flip-back'), inner=el('div','','festive-flip-inner'), wrapper=el('article','','festive-flip-card');
 const gift=el('span','','festive-gift');gift.setAttribute('aria-hidden','true');gift.append(el('i'),el('b'),el('em'));
 const artwork=el('img','','world-reveal-art');artwork.src='/'+e.id+'/icon-180.png?v=4';artwork.alt='';artwork.width=112;artwork.height=112;
 front.append(e.festiveMotion?gift:artwork,el('p',m.role,'festive-flip-role'),el('p','Your personal reflection awaits','festive-flip-hint'));
 const toggle=el('button','Reveal my reflection','festive-flip-toggle');toggle.type='button';toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Reveal my reflection: '+m.role);
 back.append(content);back.inert=true;back.setAttribute('aria-hidden','true');inner.append(front,back);wrapper.append(inner,toggle);
 toggle.addEventListener('click',()=>{
  if(toggle.getAttribute('aria-expanded')==='true')return;
  wrapper.classList.toggle('is-open',true);toggle.setAttribute('aria-expanded','true');
  front.inert=true;front.setAttribute('aria-hidden','true');back.inert=false;back.setAttribute('aria-hidden','false');
  // A revealed reflection stays open; do not make the reader rewrap a gift.
  content.setAttribute('tabindex','-1');content.focus?.({preventScroll:true});toggle.hidden=true;
 });
 return wrapper;
}
let revealing=false;
async function reveal(title,work,form){
 if(!e.festiveMotion&&!e.worldMotion)return work();
 if(revealing)return;
 revealing=true;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const overlay=el('div','','festive-mini-loader'),box=el('div','','festive-mini-loader-box'),img=el('img');img.src='/'+e.id+'/icon-180.png?v=4';img.alt='';img.width=180;img.height=180;
 const text=el('h2',title);box.append(img,text,el('p','A moment while your reading is prepared.'));overlay.setAttribute('role','status');overlay.setAttribute('aria-live','polite');overlay.append(box);
 form?.setAttribute('aria-busy','true');document.body.append(overlay);
 try{await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));const start=performance.now();await work();const remaining=reduce?0:850-(performance.now()-start);if(remaining>0)await new Promise(resolve=>setTimeout(resolve,remaining));}
 finally{overlay.remove();form?.removeAttribute('aria-busy');revealing=false;}
}

function panel(target,title,byPreference,chapter=false){if(!target)return;target.replaceChildren(el('h2',title),el('p',e.disclosure));const label=el('label','Preference','tea-flavour-select'),select=el('select'),grid=el('div','','tea-grid');for(const [value,text] of [['any','All suggestions'],['expressive','Expressive'],['caring','Caring'],['curious','Curious'],['grounded','Grounded']]){const o=el('option',text);o.value=value;select.append(o)}label.append(select);target.append(label,grid);const redraw=()=>{const matches=byPreference(select.value);grid.replaceChildren(...matches.map(card));if(chapter)for(const [id,section] of Object.entries(e.chapters)){const block=document.getElementById('section-'+id);if(!block)continue;block.querySelector('.tea-chapter-ritual')?.remove();const m=matches.find(x=>x.key===section.role);if(!m)continue;const header=block.querySelector('.section-header');if(!header)continue;const heading=header.querySelector('h2');if(heading){const count=heading.querySelector('.section-reading-count');heading.replaceChildren(document.createTextNode(section.heading));if(count)heading.append(count)}const description=header.querySelector('.description');if(description)description.textContent=section.description;const ritual=el('aside','','tea-chapter-ritual');ritual.append(el('p',section.title,'tea-eyebrow'),el('h3',m.product.name),el('p',section.prompt));header.insertAdjacentElement('afterend',ritual)}};select.addEventListener('change',redraw);redraw()}
function render(r){panel(document.getElementById('teaPortrait'),labels.discovery,p=>recommend(r,p),true)}
function renderDaily(n,c){
 if((e.festiveMotion||e.worldMotion)&&c.dailyStory){
  const story=c.dailyStory;
  const item={role:e.festiveMotion?'A little gift for today':e.copy.today,product:{name:story.title,description:story.action},why:'Personal Day '+c.personalDay+' is the symbolic starting point for this extra exercise.',prompt:story.evening};
  if(n)n.replaceChildren(el('h2','Your extra reflection'),el('div','','tea-grid'));if(n)n.children[1].append(card(item));return;
 }
 panel(n,labels.today,p=>[recommendDaily(c,p)])
}
function renderPair(n,a,b){if(!n)return;const x=el('section','','tea-portrait tea-pair');n.append(x);panel(x,labels.pair,p=>recommendPair(a,b,p))}
if(typeof BRAND_CONFIG!=='undefined'){Object.assign(BRAND_CONFIG,{brandName:e.name,tagline:e.tagline,resultTitle:e.resultTitle,resultSubtitle:'A portrait of',generatedBy:e.name,ctaButton:e.action,loadingMessage:'Preparing your reading…',colors:{...BRAND_CONFIG.colors,...e.colours}});Object.assign(BRAND_CONFIG.seo,e.seo);for(const [k,v] of Object.entries(e.sections))if(BRAND_CONFIG.sections[k])Object.assign(BRAND_CONFIG.sections[k],v)}
globalThis.WhiteLabelEdition={edition:e,catalogue:cat,recommend,recommendDaily,recommendPair,render,renderDaily,renderPair,reveal};
})();
