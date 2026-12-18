// Partner-owned configuration point. This independent prototype is not affiliated with T2.
// Product descriptions are paraphrases of linked product pages checked Dec 19, 2026.
globalThis.QM_EDITION = {
  id:'steeped-tea', name:'Steeped in Time', tagline:'Find yourself in a cup.',
  resultTitle:'Your tea portrait', catalogueName:'T2', action:'Discover my tea portrait',
  seo:{title:'Steeped in Time | A personal tea journey',description:'Discover your personal tea rituals through astrology and numerology.'},
  colours:{primary:'#17655e',secondary:'#33584c',accent:'#9b245b',background:'#fffcf5',backgroundDark:'#182820'},
  disclosure:'Independent concept featuring references to T2 products. Not affiliated with T2.',
  sections:{
    celestial:{name:'The flavours of your nature',description:'Explore your natal chart, from your Sun to your planetary placements.'},
    numbers:{name:'The rhythm of your ritual',description:'Discover the symbolic patterns calculated from your birth date and name.'},
    soul:{name:'What gives life meaning',description:'Reflect on the qualities you want to cultivate.'},
    forecasts:{name:'Seasons of your story',description:'Explore the changing numerology cycles.'}
  },
  catalogue:{
    breakfast:{name:'Melbourne Breakfast',flavour:'Malty black tea, soft vanilla',family:'malty',caffeine:true,brew:'2–4 min · freshly boiled water',source:'https://www.t2tea.com/products/melbourne-breakfast-loose-leaf-cube-100g'},
    floral:{name:'French Earl Grey',flavour:'Black tea, bergamot, fruit and petals',family:'floral',caffeine:true,brew:'2–3 min · freshly boiled water',source:'https://www.t2tea.com/products/french-earl-grey-loose-leaf-cube-100g'},
    chai:{name:'Chai',flavour:'Black tea with warm spices',family:'spiced',caffeine:true,brew:'2–4 min · freshly boiled water',source:'https://www.t2tea.com/products/chai-loose-leaf-refill-250g'},
    ginger:{name:'Lemongrass and Ginger',flavour:'Bright citrus and warming ginger',family:'spiced',caffeine:false,brew:'3–5 min · freshly boiled water',source:'https://www.t2tea.com/products/lemongrass-and-ginger-loose-leaf-tin-250g'},
    sleep:{name:'Sleep Tight',flavour:'Lemon balm, lavender and rose',family:'floral',caffeine:false,brew:'3–5 min · freshly boiled water',source:'https://www.t2tea.com/products/sleep-tight-loose-leaf-refill-120g'},
    rooibos:{name:'Red (Rooibos)',flavour:'Woody, naturally sweet, honey-like notes',family:'malty',caffeine:false,brew:'3–5 min · freshly boiled water',source:'https://www.t2tea.com/products/red-rooibos-loose-leaf-cube-100g'},
    jasmine:{name:'China Jasmine',flavour:'Green tea with fragrant jasmine',family:'floral',caffeine:true,brew:'2–3 min · 80°C water',source:'https://www.t2tea.com/products/china-jasmine-loose-leaf-refill-250g'},
    chamomile:{name:'Just Chamomile',flavour:'Sweet floral chamomile',family:'floral',caffeine:false,brew:'3–5 min · freshly boiled water',source:'https://www.t2tea.com/products/just-chamomile-loose-leaf-refill-120g'},
    peppermint:{name:'Just Peppermint',flavour:'Cool, sweet mint',family:'fresh',caffeine:false,brew:'2–3 min · 80°C water',source:'https://www.t2tea.com/products/just-peppermint-loose-leaf-cube-50g'}
  },
  signs:{
    Aries:['chai','boldness and initiative','Take the first small step you have been putting off.'],
    Taurus:['breakfast','grounded comfort and sensory pleasure','Notice which small pleasure makes an ordinary day feel richer.'],
    Gemini:['peppermint','curiosity and variety','Make room for one new idea without abandoning the last one.'],
    Cancer:['chamomile','familiarity and gentle reflection','Consider where you feel at home, and what makes that possible.'],
    Leo:['chai','warmth and expression','Ask how you can express yourself generously today.'],
    Virgo:['ginger','clarity and attention to detail','Pick one detail to improve, then allow the rest to be imperfect.'],
    Libra:['floral','balance and appreciation of beauty','Notice what a fair exchange looks like in one relationship.'],
    Scorpio:['rooibos','depth and intensity','Pause before reacting and ask what is underneath the feeling.'],
    Sagittarius:['ginger','adventure and discovery','Explore an unfamiliar flavour or a different route.'],
    Capricorn:['breakfast','steadiness and intention','Choose a small commitment worth repeating.'],
    Aquarius:['jasmine','originality and fresh perspectives','Write down an idea you would normally dismiss.'],
    Pisces:['sleep','imagination and sensitivity','Notice an image, feeling or idea without needing to explain it.']
  },
  numbers:{
    1:['chai','initiative','Choose a single action to begin.'],
    2:['floral','cooperation','Ask a question and listen without planning your reply.'],
    3:['jasmine','expression','Write or say one thing you have been holding back.'],
    4:['breakfast','consistency','Choose a simple routine you can actually repeat.'],
    5:['peppermint','curiosity','Try an unfamiliar way of doing one ordinary thing.'],
    6:['chamomile','care','Offer yourself the same consideration you give other people.'],
    7:['rooibos','reflection','Spend a moment noticing what you have learned recently.'],
    8:['breakfast','responsibility','Choose one practical step towards what matters to you.'],
    9:['ginger','completion','Decide what you are ready to put down or finish.'],
    11:['jasmine','inspiration','Capture an idea and think of one practical way to test it.'],
    22:['rooibos','building','Break a large aspiration into one manageable action.'],
    33:['sleep','compassion','Find one sustainable way to give without overextending yourself.']
  },
  // The editorial layer reframes all available chapters without discarding the detailed source reading.
  chapters:{
    celestial:{role:'signature',heading:'The flavours of your nature',description:'Your natal chart as a starting point for reflection, not a definition of who you are.',title:'A cup to begin with',prompt:'Before you read on, notice the aroma before the first sip. Which qualities in your chart actually feel familiar?'},
    numbers:{role:'life',heading:'The rhythm of your ritual',description:'The numerical patterns calculated from your birth date and name.',title:'A small ritual to repeat',prompt:'Choose one moment for this cup each day. Use it to notice a habit you want to strengthen or change.'},
    soul:{role:'evening',heading:'What gives life meaning',description:'Symbolic reflections on the values you choose to cultivate.',title:'A quieter moment',prompt:'With the cup beside you, choose one value you want to bring into your decisions this week.'},
    angular:{role:'signature',heading:'Four corners of your world',description:'The four chart angles, when your birth time and place are known.',title:'Where you feel at home',prompt:'Think about the different versions of yourself at home, at work and with people you trust. Where do you feel most like yourself?'},
    vertex:{role:'today',heading:'Moments that change direction',description:'Explore the Vertex as a symbolic lens on encounters and turning points.',title:'Something unexpected',prompt:'Think about a meeting or chance experience that changed your perspective. What did you learn from it?'},
    'nodes-houses':{role:'life',heading:'Where you have room to grow',description:'The lunar nodes and the life areas associated with them in traditional astrology.',title:'A familiar flavour, a new direction',prompt:'Choose one skill that comes naturally and one you would like to practise. How might they support each other?'},
    'age-timeline':{role:'today',heading:'Seasons of your story',description:'Illustrative age-based reflections, not calculated transit dates or predictions.',title:'A changing rhythm',prompt:'Consider which parts of your life are changing and which you want to carry forward.'},
    synthesis:{role:'signature',heading:'Bring your story together',description:'Explore themes across your relationships, decisions and everyday life.',title:'A balanced blend',prompt:'Find one recurring theme in the readings and test it against a recent experience.'},
    'identity-compression':{role:'signature',heading:'Your familiar way of being',description:'One symbolic synthesis of themes that appear in several readings.',title:'Your signature, not a label',prompt:'What do people recognise in you across different situations? What part of you might they miss?'},
    'archetypal-role':{role:'life',heading:'The roles you enjoy',description:'Archetypes as optional ways to reflect on how you contribute.',title:'What comes naturally',prompt:'Think of a time when helping or creating felt effortless. What made that experience satisfying?'},
    'cognitive-tendencies':{role:'today',heading:'The way you think things through',description:'Reflect on decisions and patterns of thought through symbolic lenses.',title:'A pause before choosing',prompt:'While the tea steeps, consider a decision you are facing. What do you know, what are you assuming and what might you ask?'},
    'name-analysis':{role:'life',heading:'The story in your name',description:'Explore traditional letter-number associations and symbolic name readings.',title:'A name, many meanings',prompt:'What associations do you have with your own name? Think about which come from your experience rather than a number.'},
    'biological-timing':{role:'evening',heading:'A time to take stock',description:'Life-stage and Saturn-cycle symbolism, not a biological or medical assessment.',title:'An unhurried moment',prompt:'Compare what mattered to you five years ago with what matters now. What has stayed consistent?'},
    'probability-windows':{role:'today',heading:'Possible themes over time',description:'Symbolic age and cycle reflections, not probabilities or forecasts of events.',title:'Plan with flexibility',prompt:'Choose an experience you would like to make possible. What practical step can you take regardless of the timing?'},
    'location-strategy':{role:'signature',heading:'Places that feel meaningful',description:'Symbolic location reflections, not evidence about which place is best for you.',title:'A taste of elsewhere',prompt:'Remember a place where you felt welcome or inspired. What qualities of that place could you seek out closer to home?'},
    wrapup:{role:'evening',heading:'The last sip',description:'A chance to reflect across the whole reading without reducing yourself to one label.',title:'What will you take with you?',prompt:'Choose one insight to keep and one you are comfortable leaving behind.'}
  }
};
