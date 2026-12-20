// Reusable presentation adapter. The brand file owns product names, URLs and symbolic mapping.
(() => {
  'use strict';
  const edition=globalThis.QM_EDITION;
  if(!edition)throw new Error('Edition configuration not loaded');
  const catalogue=edition.catalogue;
  const defaultId=Object.keys(catalogue)[0];
  const fallback=(id,caffeineFree=false,family='any')=>{
    const requested=catalogue[id]||catalogue[defaultId];
    const options=Object.entries(catalogue).filter(([_,p])=>!caffeineFree||!p.caffeine);
    if(!options.length)throw new Error('No suitable products in catalogue');
    if((!caffeineFree||!requested.caffeine)&&(family==='any'||requested.family===family))return requested;
    return (options.find(([_,p])=>family!=='any'&&p.family===family)||options.find(([_,p])=>p.family===requested.family)||options[0])[1];
  };
  function preferences(value){return typeof value==='boolean'?{caffeineFree:value,family:'any'}:{caffeineFree:false,family:'any',...value};}
  const signFor=name=>edition.signs[name]||[defaultId,'self-discovery','Notice what feels relevant to your own experience.'];
  const numberFor=value=>edition.numbers[value]||[defaultId,'reflection','Choose one thing to reflect on.'];
  function match(role,label,mapping,why,settings,evening=false){
    const opts=preferences(settings);
    return {role,key:label,tea:fallback(mapping[0],evening||opts.caffeineFree,opts.family),why,prompt:mapping[2]};
  }
  function recommend(readings,settings={}){
    const sun=readings.astrology.sunSign.name, moon=readings.astrology.moonSign.name;
    const life=readings.numerology.lifePath, day=readings.numerology.personalDay;
    const s=signFor(sun),m=signFor(moon),l=numberFor(life),d=numberFor(day);
    return [
      match('Your signature cup','signature',s,'Sun in '+sun+' is associated symbolically with '+s[1]+'.',settings),
      match('Your personal ritual','life',l,'Life Path '+life+' is traditionally linked with '+l[1]+'.',settings),
      match('Your cup today','today',d,'Personal Day '+day+' (birthday-based numerology) offers a prompt for '+d[1]+'.',settings),
      match('Your evening cup','evening',m,'Moon in '+moon+' offers a reflection on '+m[1]+'.',settings,true)
    ];
  }
  function recommendDaily(cycles,settings={}){
    const mapping=numberFor(cycles.personalDay);
    return match('Your cup today','today',mapping,'Personal Day '+cycles.personalDay+' symbolically suggests '+mapping[1]+'.',settings);
  }
  function recommendPair(first,second,settings={}){
    return [first,second].map(p=>{
      const uncertain=Array.isArray(p.signs)&&p.signs.length>1;
      const mapping=uncertain?numberFor(p.lifePath):signFor(p.western);
      const why=uncertain?'Your Sun sign is uncertain near a sign boundary, so this pairing uses Life Path '+p.lifePath+' and its theme of '+mapping[1]+'.':'Sun in '+p.western+' is symbolically associated with '+mapping[1]+'.';
      return match(p.name+'’s cup','pair',mapping,why,settings);
    });
  }
  const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n};
  const cardFor=(m)=>{const card=el('article','','tea-card');
    card.append(el('p',m.role,'tea-eyebrow'),el('h3',m.tea.name),el('p',m.tea.flavour,'tea-flavour'),el('p',m.why),el('p',m.tea.caffeine?'Contains caffeine':'Caffeine-free infusion','tea-meta'),el('p',m.tea.brew,'tea-meta'));
    if(m.prompt)card.append(el('p',m.prompt,'tea-practice'));
    if(m.tea.source){const link=el('a','View blend at '+edition.catalogueName);link.href=m.tea.source;link.target='_blank';link.rel='noopener noreferrer';card.append(link);}
    return globalThis.QMFlipCard ? QMFlipCard.wrap(card,{role:m.role,slug:'tea'}) : card;};
  function controls(panel,refresh){
    const form=el('div','','tea-preferences');
    const label=el('label','Caffeine-free only','tea-option'), check=el('input');check.type='checkbox';label.prepend(check);
    const flavour=el('label','Flavour preference','tea-flavour-select'),select=el('select');
    for(const [value,text] of [['any','All flavours'],['malty','Rich and malty'],['floral','Floral and fragrant'],['spiced','Warming and spiced'],['fresh','Fresh and minty']]){
      const opt=el('option',text);opt.value=value;select.append(opt);
    }
    flavour.append(select);form.append(label,flavour);panel.append(form);
    const update=()=>refresh({caffeineFree:check.checked,family:select.value});
    check.addEventListener('change',update);select.addEventListener('change',update);update();
  }
  function renderChapters(matches){
    for(const [id,chapter] of Object.entries(edition.chapters||{})){
      const section=document.getElementById('section-'+id);
      if(!section)continue;
      section.querySelector('.tea-chapter-ritual')?.remove();
      const m=matches.find(x=>x.key===chapter.role);if(!m)continue;
      const ritual=el('aside','','tea-chapter-ritual');
      ritual.append(el('p',chapter.title,'tea-eyebrow'),el('h3',m.tea.name),el('p',chapter.prompt));
      const first=section.querySelector('.section-header');
      if(first){
        const heading=first.querySelector('h2');
        if(heading&&chapter.heading){
          const count=heading.querySelector('.section-reading-count');
          heading.replaceChildren(document.createTextNode(chapter.heading));
          if(count)heading.append(count);
        }
        const description=first.querySelector('.description');
        if(description&&chapter.description)description.textContent=chapter.description;
        first.insertAdjacentElement('afterend',ritual);
      }
    }
  }
  function render(readings){
    const panel=document.getElementById('teaPortrait');if(!panel)return;
    panel.replaceChildren(el('p','YOUR PERSONALISED TEA DISCOVERY','tea-eyebrow'),el('h2','Four cups, four moments'),el('p','Pairings are creative prompts inspired by your chart and numerology, not predictions or health advice. Your tastes come first.'));
    const grid=el('div','','tea-grid');
    controls(panel,settings=>{const matches=recommend(readings,settings);grid.replaceChildren(...matches.map(cardFor));renderChapters(matches);});
    panel.append(grid,el('p',edition.disclosure,'tea-disclosure'));
  }
  function renderDaily(panel,cycles){
    if(!panel)return;
    panel.replaceChildren(el('h2','Your tea moment today'),el('p','Choose a flavour you enjoy and use the brewing time as a small pause.'));
    const grid=el('div','','tea-grid');controls(panel,settings=>grid.replaceChildren(cardFor(recommendDaily(cycles,settings))));panel.append(grid);
  }
  function renderPair(panel,first,second){
    if(!panel)return;
    const block=el('section','','tea-portrait tea-pair');
    block.append(el('h2','Two people, two cups'),el('p','These symbolic flavour suggestions are conversation starters, not a test of compatibility. Share a tea and ask what helps each of you feel understood.'));
    const grid=el('div','','tea-grid');controls(block,settings=>grid.replaceChildren(...recommendPair(first,second,settings).map(cardFor)));block.append(grid);
    panel.append(block);
  }
  if(typeof BRAND_CONFIG!=='undefined'){
    Object.assign(BRAND_CONFIG,{brandName:edition.name,tagline:edition.tagline,resultTitle:edition.resultTitle,resultSubtitle:'A portrait of',generatedBy:'Independent white-label concept',ctaButton:edition.action,loadingMessage:'Steeping your story…',colors:{...BRAND_CONFIG.colors,...edition.colours}});
    for(const [key,data] of Object.entries(edition.sections))if(BRAND_CONFIG.sections[key])Object.assign(BRAND_CONFIG.sections[key],data);
    Object.assign(BRAND_CONFIG.seo,edition.seo);
  }
  globalThis.WhiteLabelEdition={edition,catalogue,recommend,recommendDaily,recommendPair,render,renderDaily,renderPair};
})();
