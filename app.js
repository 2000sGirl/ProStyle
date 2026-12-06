const steps = [
  'The brief',
  'Choose a style',
  'Choose a dress code',
  'Build your outfit',
  'Make it your own',
  'Review your look',
  'Your results'
];

const state = {
  step: 0,
  style: 'Gender-neutral styling',
  category: 'Business casual',
  top: null,
  bottom: null,
  layer: null,
  shoes: null,
  palette: null,
  accessories: null,
  bag: null
};

const categories = [
  ['Business formal', '◆', 'A matching suit or equivalent, formal shoes, and restrained finishing touches.'],
  ['Business professional', '▤', 'Tailored, coordinated pieces for traditional workplaces and interviews.'],
  ['Business casual', '▧', 'Polished separates without the full formality of a suit.'],
  ['Smart casual', '✳', 'A relaxed but intentional mix of polished and casual pieces.'],
  ['Workplace casual', '⌂', 'Neat everyday clothing; norms vary from one team to another.']
];

const choices = {
  top: [
    ['Formal shirt', 'Crisp and structured'],
    ['Silk blouse', 'Dressy, fluid fabric'],
    ['Fine-knit top', 'A smooth, refined knit'],
    ['Knit top', 'Comfortable and neat'],
    ['Polo shirt', 'Collared and relaxed'],
    ['Plain T-shirt', 'Simple, clean, no graphics'],
    ['Graphic T-shirt', 'A visible print or logo'],
    ['Sheath dress', 'Tailored, usually knee-length'],
    ['Midi dress', 'A polished hem below the knee'],
    ['Wrap dress', 'A softly draped, defined waist'],
    ['Shirt dress', 'A collared, structured one-piece']
  ],
  bottom: [
    ['Suit trousers', 'Made to match a suit jacket'],
    ['Pencil skirt', 'Tailored and knee-length'],
    ['Midi skirt', 'A polished longer skirt'],
    ['Chinos', 'Neat cotton trousers'],
    ['Skinny jeans', 'Close-fitting legs in a clean, dark wash'],
    ['Wide-leg jeans', 'A roomier leg with an easy, lighter wash'],
    ['Joggers', 'Soft, elastic-waist pants'],
    ['No separate bottom (dress)', 'Completes a one-piece dress outfit']
  ],
  layer: [
    ['Matching suit jacket', 'Designed to match suit trousers'],
    ['Structured blazer', 'Adds a polished shape'],
    ['Fine-knit cardigan', 'A refined, lightweight layer'],
    ['Cardigan', 'A relaxed soft layer'],
    ['Denim jacket', 'Casual and structured'],
    ['Hoodie', 'A very relaxed layer'],
    ['No layer', 'Keep the outfit simple']
  ],
  shoes: [
    ['Oxfords', 'Traditional polished dress shoes'],
    ['Formal heels', 'Dressy and refined'],
    ['Leather loafers', 'Polished and walkable'],
    ['Ballet flats', 'Simple, neat flats'],
    ['Dress boots', 'Clean leather ankle boots'],
    ['Clean sneakers', 'Minimal, fresh sneakers'],
    ['Casual sneakers', 'Sportier everyday sneakers'],
    ['Sandals', 'Open and relaxed']
  ],
  palette: [
    ['Classic neutrals', 'Navy · cream · charcoal'],
    ['Soft contrast', 'Sage · ivory · taupe'],
    ['Bright accent', 'One lively color, grounded neutrals'],
    ['Bold mix', 'Several confident colors'],
    ['Clashing mix', 'Colors compete without a plan']
  ],
  accessories: [
    ['Subtle jewelry', 'One or two understated pieces'],
    ['Classic watch', 'A simple, polished detail'],
    ['Simple tie', 'A traditional finishing touch'],
    ['Statement jewelry', 'A noticeable focal point'],
    ['No accessories', 'Keep the look minimal']
  ],
  bag: [
    ['Structured briefcase', 'A formal work bag'],
    ['Structured tote', 'Polished with room for essentials'],
    ['Compact satchel', 'A neat everyday bag'],
    ['Canvas backpack', 'Practical and relaxed'],
    ['No bag', 'Travel light']
  ]
};

const icons = {
  top: ['▤', '◫', '▧'],
  bottom: ['▥', '▱', '▤'],
  layer: ['▧', '◩', '◫'],
  shoes: ['⌁', '◡', '▱'],
  palette: ['◐', '◒', '◉'],
  accessories: ['✧', '◷', '○'],
  bag: ['▰', '▱', '▣']
};

const colorMap = {
  'Classic neutrals': ['#e6e2d9', '#34443c', '#303a35'],
  'Soft contrast': ['#e9eadf', '#788b78', '#7c8174'],
  'Bright accent': ['#fff0c5', '#2f6dcc', '#26364a'],
  'Bold mix': ['#f1e7dd', '#d83f78', '#31445a'],
  'Clashing mix': ['#f27445', '#602c91', '#149b83']
};

const weights = {
  top: 15,
  bottom: 15,
  layer: 15,
  shoes: 20,
  palette: 15,
  accessories: 10,
  bag: 10
};

const dressNames = ['Sheath dress', 'Midi dress', 'Wrap dress', 'Shirt dress'];

const rubric = {
  'Business formal': {
    top: [['Formal shirt', 'Silk blouse', 'Sheath dress', 'Midi dress'], ['Wrap dress', 'Shirt dress']],
    bottom: [['Suit trousers', 'No separate bottom (dress)'], []],
    layer: [['Matching suit jacket'], ['Structured blazer']],
    shoes: [['Oxfords', 'Formal heels'], ['Leather loafers']],
    palette: [['Classic neutrals'], ['Soft contrast']],
    accessories: [['Subtle jewelry', 'Classic watch', 'Simple tie'], ['No accessories']],
    bag: [['Structured briefcase', 'Structured tote'], ['Compact satchel', 'No bag']]
  },
  'Business professional': {
    top: [['Formal shirt', 'Silk blouse', 'Sheath dress', 'Midi dress'], ['Wrap dress', 'Shirt dress', 'Fine-knit top', 'Knit top']],
    bottom: [['Suit trousers', 'Pencil skirt', 'No separate bottom (dress)'], ['Midi skirt']],
    layer: [['Matching suit jacket', 'Structured blazer'], ['Fine-knit cardigan', 'Cardigan']],
    shoes: [['Oxfords', 'Formal heels', 'Leather loafers'], ['Ballet flats', 'Dress boots']],
    palette: [['Classic neutrals', 'Soft contrast'], ['Bright accent']],
    accessories: [['Subtle jewelry', 'Classic watch', 'Simple tie'], ['Statement jewelry', 'No accessories']],
    bag: [['Structured briefcase', 'Structured tote', 'Compact satchel'], ['Canvas backpack', 'No bag']]
  },
  'Business casual': {
    top: [['Fine-knit top', 'Knit top', 'Polo shirt', 'Midi dress', 'Wrap dress', 'Shirt dress'], ['Formal shirt', 'Silk blouse', 'Plain T-shirt', 'Sheath dress']],
    bottom: [['Midi skirt', 'Chinos', 'No separate bottom (dress)'], ['Suit trousers', 'Pencil skirt', 'Skinny jeans']],
    layer: [['Structured blazer', 'Fine-knit cardigan', 'Cardigan', 'No layer'], ['Matching suit jacket', 'Denim jacket']],
    shoes: [['Leather loafers', 'Ballet flats', 'Clean sneakers'], ['Oxfords', 'Formal heels', 'Dress boots']],
    palette: [['Classic neutrals', 'Soft contrast', 'Bright accent'], ['Bold mix']],
    accessories: [['Subtle jewelry', 'Classic watch', 'Statement jewelry', 'No accessories'], ['Simple tie']],
    bag: [['Structured tote', 'Compact satchel', 'Canvas backpack', 'No bag'], ['Structured briefcase']]
  },
  'Smart casual': {
    top: [['Fine-knit top', 'Knit top', 'Polo shirt', 'Midi dress', 'Wrap dress', 'Shirt dress'], ['Silk blouse', 'Plain T-shirt', 'Sheath dress']],
    bottom: [['Chinos', 'Skinny jeans', 'Midi skirt', 'No separate bottom (dress)'], ['Suit trousers', 'Pencil skirt', 'Wide-leg jeans']],
    layer: [['Structured blazer', 'Fine-knit cardigan', 'Cardigan', 'Denim jacket', 'No layer'], ['Matching suit jacket']],
    shoes: [['Leather loafers', 'Ballet flats', 'Dress boots', 'Clean sneakers'], ['Oxfords', 'Formal heels', 'Casual sneakers']],
    palette: [['Soft contrast', 'Bright accent', 'Bold mix'], ['Classic neutrals']],
    accessories: [['Subtle jewelry', 'Classic watch', 'Statement jewelry', 'No accessories'], ['Simple tie']],
    bag: [['Compact satchel', 'Structured tote', 'Canvas backpack', 'No bag'], ['Structured briefcase']]
  },
  'Workplace casual': {
    top: [['Knit top', 'Polo shirt', 'Plain T-shirt', 'Shirt dress', 'Midi dress'], ['Formal shirt', 'Silk blouse', 'Fine-knit top', 'Graphic T-shirt', 'Sheath dress', 'Wrap dress']],
    bottom: [['Chinos', 'Skinny jeans', 'Wide-leg jeans', 'No separate bottom (dress)'], ['Suit trousers', 'Midi skirt', 'Joggers']],
    layer: [['Fine-knit cardigan', 'Cardigan', 'Denim jacket', 'No layer', 'Hoodie'], ['Structured blazer', 'Matching suit jacket']],
    shoes: [['Leather loafers', 'Ballet flats', 'Clean sneakers', 'Casual sneakers'], ['Oxfords', 'Formal heels', 'Dress boots']],
    palette: [['Classic neutrals', 'Soft contrast', 'Bright accent', 'Bold mix'], []],
    accessories: [['Subtle jewelry', 'Classic watch', 'Statement jewelry', 'No accessories'], ['Simple tie']],
    bag: [['Canvas backpack', 'Compact satchel', 'Structured tote', 'No bag'], ['Structured briefcase']]
  }
};

const screen = document.querySelector('#screen');
let toastTimer;

function availableChoices(key) {
  let options = choices[key];
  if (key === 'dress') {
    return choices.top.filter(([name]) => dressNames.includes(name));
  }
  if (key === 'bottom') {
    options = options.filter(([name]) => dressNames.includes(state.top)
      ? name === 'No separate bottom (dress)'
      : name !== 'No separate bottom (dress)');
  }
  if (state.style === 'Masculine styling') {
    const excluded = {
      top: ['Silk blouse', ...dressNames],
      bottom: ['Pencil skirt', 'Midi skirt', 'No separate bottom (dress)'],
      shoes: ['Formal heels', 'Ballet flats']
    };
    options = options.filter(([name]) => !(excluded[key] || []).includes(name));
  }
  return options;
}

function nav() {
  document.querySelector('#step-nav').innerHTML = steps.map((step, index) => `
    <button class="nav-item ${state.step === index ? 'active' : ''} ${state.step > index ? 'done' : ''}" data-step="${index}">
      <span class="nav-num">${state.step > index ? '✓' : String(index + 1).padStart(2, '0')}</span>
      <span>${step}</span>
    </button>
  `).join('');

  document.querySelectorAll('.nav-item').forEach(button => {
    button.onclick = () => {
      const destination = Number(button.dataset.step);
      if (destination <= state.step) go(destination);
      else toast('Finish the current step to continue.');
    };
  });
}

function progress() {
  const labels = [
    'Your starting point', 'Choose your styling direction', 'Choose your dress code',
    'Build the foundation', 'Add your personal touch', 'A closer look', 'Your style results'
  ];
  document.querySelector('#step-kicker').textContent = `STEP ${String(state.step + 1).padStart(2, '0')} OF 07`;
  document.querySelector('#progress-label').textContent = labels[state.step];
  document.querySelector('#progress-fill').style.width = `${((state.step + 1) / steps.length) * 100}%`;
  document.querySelector('#crumb-step').textContent = steps[state.step].toUpperCase();
  nav();
}

function go(step) {
  state.step = step;
  progress();
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toast(message) {
  const element = document.querySelector('#toast');
  element.textContent = message;
  element.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => element.classList.remove('show'), 2200);
}

function intro() {
  return `<div class="intro">
    <div class="intro-copy">
      <div class="eyebrow">A LITTLE MORE CONFIDENCE, EVERY DAY</div>
      <h1 class="title">Dress for the<br>room you're walking into.</h1>
      <p class="lede">Learn how to make thoughtful outfit choices for interviews, networking events, and the everyday workplace. No guesswork. Just practical guidance you can use.</p>
      <div class="btn-row"><button class="btn btn-primary" onclick="go(1)">Start your first lesson <span aria-hidden="true">→</span></button></div>
      <div class="micro-note">A quick, hands-on lesson · About 5 minutes</div>
    </div>
    <div class="intro-art"><div class="art-sun"></div><div class="intro-product-collage">${collagePiece('TOP', 'Plain T-shirt', 'hero-item')}${collagePiece('BOTTOM', 'Suit trousers', 'hero-item')}${collagePiece('SHOES', 'Leather loafers', 'hero-item')}</div><div class="art-rail"><span>✳</span><span>◒</span><span>⌑</span></div><div class="art-caption">Learn it. Try it. Make it yours.</div></div>
  </div>`;
}

function styleScreen() {
  const options = [
    ['Masculine styling', '◒'],
    ['Feminine styling', '◓'],
    ['Gender-neutral styling', '◉']
  ];
  return `<div class="eyebrow">PERSONALIZE YOUR LESSON</div>
    <div class="section-head"><div><h1 class="title">How would you like to explore the looks?</h1></div></div>
    <div class="category-grid">${options.map(([name, icon]) => `
      <button class="category-card ${state.style === name ? 'selected' : ''}" onclick="pick('style','${name}')">
        <span class="card-check">✓</span><span class="category-icon">${icon}</span><h3>${name}</h3>
      </button>`).join('')}
    </div>
    <div class="bottom-actions"><button class="text-btn" onclick="go(0)">← Back</button><button class="btn btn-primary" onclick="go(2)">Choose a dress code <span>→</span></button></div>`;
}

function categoryScreen() {
  return `<div class="eyebrow">CHOOSE WHAT TO PRACTICE</div>
    <div class="section-head"><div><h1 class="title">Pick a dress code.</h1><p class="lede">Learn what fits each level of formality, then build a look and see how your choices score.</p></div><span class="scenario-tag">5 dress codes</span></div>
    <div class="category-grid">${categories.map(([name, icon, description]) => `
      <button class="category-card ${state.category === name ? 'selected' : ''}" onclick="pick('category','${name}')">
        <span class="card-check">✓</span><span class="category-icon">${icon}</span><h3>${name}</h3><p>${description}</p>
      </button>`).join('')}
    </div>
    <div class="scenario-band"><b>Dress code note</b> · Workplace expectations vary. The lesson scores against common guidelines; when in doubt, check your team’s norms.</div>
    <div class="bottom-actions"><button class="text-btn" onclick="go(1)">← Change styling</button><button class="btn btn-primary" onclick="go(3)">Build an outfit <span>→</span></button></div>`;
}

function group(label, key, options, hint) {
  const iconList = icons[key] || ['◦'];
  return `<div class="choice-group">
    <div class="group-label"><b>${label}</b><span>${hint || 'Choose one'}</span></div>
    <div class="choice-row">${options.map(([name, description], index) => `
      <button class="choice ${state[key] === name ? 'selected' : ''}" aria-pressed="${state[key] === name}" onclick="pick('${key}','${name}')">
        <span class="choice-emoji">${iconList[index % iconList.length]}</span>
        <span class="choice-name">${name}</span>
        <span class="choice-desc">${description}</span>
      </button>`).join('')}
    </div>
  </div>`;
}

function imagePath(name) {
  const uploadedPhotos = {
    'Formal shirt': 'Formal Shirt.jpeg',
    'Silk blouse': 'Silk Blouse.jpeg',
    'Fine-knit top': 'Fine-Knit Top.jpeg',
    'Knit top': 'Fine-Knit Top.jpeg',
    'Polo shirt': 'Polo Shirt.jpeg',
    'Plain T-shirt': 'Plain T-Shirt.jpeg',
    'Graphic T-shirt': 'Graphic T-Shirt.jpeg',
    'Pencil skirt': 'Pencil Skirt.jpeg',
    'Sheath dress': 'Sheath Dress.jpeg',
    'Midi dress': 'Midi Dress.jpeg',
    'Wrap dress': 'Wrap Dress.jpeg',
    'Shirt dress': 'Shirt Dress.jpeg'
  };

  if (name === 'Suit trousers') {
    if (state.style === 'Feminine styling') {
      return encodeURI("Clothing Images/Women's Suit Trousers.jpeg");
    }
    return 'assets/clothing/tailored-trousers.jpg';
  }

  if (uploadedPhotos[name]) return encodeURI(`Clothing Images/${uploadedPhotos[name]}`);

  const existingPhotos = {
    'Leather loafers': 'penny-loafer.jpg',
    'Dress boots': 'ankle-boots.jpg',
    'Compact satchel': 'handbag-cc0.jpg'
  };
  return existingPhotos[name] ? `assets/clothing/${existingPhotos[name]}` : '';
}

function collagePiece(label, name, className = '') {
  if (!name) return '';
  const photo = imagePath(name);
  return `<figure class="outfit-piece ${className}">
    <div class="piece-photo ${photo ? '' : 'photo-missing'}">${photo ? `<img src="${photo}" alt="${name}" onerror="this.style.display='none'; this.parentElement.classList.add('photo-missing')">` : ''}<span class="photo-placeholder" aria-hidden="true">Photo coming soon</span></div>
    <figcaption><small>${label}</small><b>${name}</b></figcaption>
  </figure>`;
}

function preview() {
  const isDress = dressNames.includes(state.top);
  const pieces = [
    collagePiece(isDress ? 'DRESS' : 'TOP', state.top, isDress ? 'piece-dress' : 'piece-top'),
    !isDress && state.bottom !== 'No separate bottom (dress)' ? collagePiece('BOTTOM', state.bottom, 'piece-bottom') : '',
    state.layer !== 'No layer' ? collagePiece('LAYER', state.layer, 'piece-layer') : '',
    collagePiece('SHOES', state.shoes, 'piece-shoes'),
    state.accessories !== 'No accessories' ? collagePiece('ACCESSORY', state.accessories, 'piece-accessory') : '',
    state.bag !== 'No bag' ? collagePiece('BAG', state.bag, 'piece-bag') : ''
  ].filter(Boolean).join('');
  const palette = state.palette ? colorMap[state.palette] : null;
  const swatches = palette ? `<div class="collage-palette"><small>COLOR STORY · ${state.palette}</small><div>${palette.map(color => `<i style="background:${color}"></i>`).join('')}</div></div>` : '';

  return `<aside class="preview-card">
    <div class="preview-top"><span>YOUR OUTFIT</span><span class="live-badge">LIVE COLLAGE</span></div>
    <div class="outfit-collage">${pieces || '<div class="collage-empty">Choose clothing pieces to start your collage.</div>'}${swatches}</div>
    <div class="look-caption"><b>${state.category}</b>${state.style}</div>
    <div class="style-tip"><b>Dress-code guide</b><br>${tip()}</div>
  </aside>`;
}

function tip() {
  const tips = {
    'Business formal': 'Choose a matching suit or coordinated formal set, crisp layers, and polished shoes.',
    'Business professional': 'Keep the silhouette tailored and coordinated. A blazer and refined shoes are reliable choices.',
    'Business casual': 'Use polished separates. A blazer is optional; clean fit and shoes matter.',
    'Smart casual': 'Mix a polished piece with a relaxed one, such as a blazer with dark denim.',
    'Workplace casual': 'Keep casual pieces clean and intentional. Follow your team’s denim and sneaker norms.'
  };
  return tips[state.category];
}

function build() {
  return `<div class="eyebrow">STEP 1 OF 3 · CLOTHING AND SHOES</div>
    <div class="section-head"><div><h1 class="title">Build the outfit.</h1><p class="lede">Choose a top, or choose a one-piece dress from its own section. Some answers fit better than others; your review will explain why.</p></div></div>
    <div class="builder-layout"><div class="builder-panel">
      ${group('TOPS', 'top', availableChoices('top').filter(([name]) => !dressNames.includes(name)), 'Choose one')}
      ${state.style !== 'Masculine styling' ? group('DRESSES', 'top', availableChoices('dress'), 'One-piece option') : ''}
      ${group('BOTTOM', 'bottom', availableChoices('bottom'), 'Choose one')}
      ${group('OPTIONAL LAYER', 'layer', availableChoices('layer'), 'Choose one')}
      ${group('SHOES', 'shoes', availableChoices('shoes'), 'Choose one')}
    </div>${preview()}</div>
    <div class="bottom-actions"><button class="text-btn" onclick="go(2)">← Change dress code</button><button class="btn btn-primary" onclick="continueToPersonal()">Make it your own <span>→</span></button></div>`;
}

function continueToPersonal() {
  const missing = ['top', 'bottom', 'layer', 'shoes'].filter(key => !state[key]);
  if (missing.length) {
    toast('Choose an option for each clothing and shoe group first.');
    return;
  }
  go(4);
}

function personal() {
  return `<div class="eyebrow">STEP 2 OF 3 · COLOR AND FINISHING TOUCHES</div>
    <div class="section-head"><div><h1 class="title">Finish your look.</h1><p class="lede">Colors, accessories, and bags also affect how well the outfit fits the dress code.</p></div></div>
    <div class="builder-layout"><div class="builder-panel">
      ${group('COLOR DIRECTION', 'palette', availableChoices('palette'), 'Choose one')}
      ${group('ACCESSORIES', 'accessories', availableChoices('accessories'), 'Choose one')}
      ${group('BAG', 'bag', availableChoices('bag'), 'Choose one')}
    </div>${preview()}</div>
    <div class="bottom-actions"><button class="text-btn" onclick="go(3)">← Back to clothing</button><button class="btn btn-primary" onclick="continueToReview()">Review my look <span>→</span></button></div>`;
}

function continueToReview() {
  const missing = ['palette', 'accessories', 'bag'].filter(key => !state[key]);
  if (missing.length) {
    toast('Choose a color direction, accessory, and bag option first.');
    return;
  }
  go(5);
}

function review() {
  const rows = [
    ['◎', 'Styling direction', state.style, 1],
    ['◆', 'Dress code', state.category, 2],
    ['▤', 'Top', state.top, 3],
    ['▥', 'Bottom', state.bottom, 3],
    ['▧', 'Layer', state.layer, 3],
    ['⌁', 'Shoes', state.shoes, 3],
    ['◐', 'Color direction', state.palette, 4],
    ['✧', 'Accessories', state.accessories, 4],
    ['▰', 'Bag', state.bag, 4]
  ];
  return `<div class="eyebrow">STEP 3 OF 3 · BEFORE YOUR FEEDBACK</div>
    <div class="section-head"><div><h1 class="title">Review your choices.</h1><p class="lede">Check your outfit before scoring it against ${state.category.toLowerCase()} guidelines.</p></div></div>
    <div class="review-grid"><div class="review-list">${rows.map(([icon, label, value, destination]) => `
      <div class="review-row"><div class="review-icon">${icon}</div><div><label>${label}</label><b>${value}</b></div><button class="edit-btn" onclick="go(${destination})">Edit</button></div>`).join('')}
    </div><div>${preview()}</div></div>
    <div class="bottom-actions"><button class="text-btn" onclick="go(4)">← Keep styling</button><button class="btn btn-primary" onclick="go(6)">Score my outfit <span>→</span></button></div>`;
}

function evaluate() {
  const profile = rubric[state.category];
  return Object.keys(weights).map(key => {
    const [ideal, acceptable] = profile[key];
    const choice = state[key];
    let level = 'wrong';
    let points = 0;
    let status = 'Not a fit';
    let mark = '×';

    if (ideal.includes(choice)) {
      level = 'correct';
      points = weights[key];
      status = 'Right for this dress code';
      mark = '✓';
    } else if (acceptable.includes(choice)) {
      level = 'partial';
      points = Math.round(weights[key] * 0.55);
      status = 'Could work';
      mark = '△';
    }

    const explanation = level === 'correct'
      ? `Strong match for ${state.category.toLowerCase()}.`
      : level === 'partial'
        ? `This can work in some workplaces, but ${ideal[0]} is a more typical choice here.`
        : `Usually outside the expected range. Try ${ideal[0]} instead.`;

    return { key, choice, level, points, weight: weights[key], status, mark, explanation };
  });
}

function results() {
  const evaluations = evaluate();
  const score = evaluations.reduce((total, item) => total + item.points, 0);
  const dressKeys = ['top', 'bottom', 'layer', 'shoes'];
  const finishKeys = ['palette', 'accessories', 'bag'];
  const dressScore = evaluations.filter(item => dressKeys.includes(item.key)).reduce((sum, item) => sum + item.points, 0);
  const finishScore = evaluations.filter(item => finishKeys.includes(item.key)).reduce((sum, item) => sum + item.points, 0);
  const flagged = evaluations.filter(item => item.level !== 'correct').length;
  const title = score === 100 ? 'Every choice fits the dress code.' : 'Here’s what to adjust.';
  const nextStep = evaluations.find(item => item.level !== 'correct');
  const nextPractice = score === 100
    ? `You matched every choice to ${state.category.toLowerCase()}. Try another dress code and see what changes.`
    : `Start with your ${nextStep.key}: try ${rubric[state.category][nextStep.key][0][0]}. Then review the remaining flagged choices.`;

  return `<div class="eyebrow">LESSON COMPLETE · YOUR FEEDBACK</div>
    <div class="score-head"><div class="score-ring" style="--score-deg:${score * 3.6}deg"><div><strong>${score}</strong><span>OUT OF 100</span></div></div>
      <div><h1 class="title">${title}</h1><p class="lede">Each outfit choice was checked against ${state.category.toLowerCase()} guidelines. A perfect score requires every choice to be a strong fit.</p></div>
    </div>
    <div class="score-grid">
      <article class="score-card"><div class="score-card-top"><h3>Clothing and shoes</h3><span class="score-mark">${dressScore === 65 ? '✓' : '↗'}</span></div><strong>${dressScore} / 65</strong><p>Fit of your top, bottom, layer, and shoes.</p></article>
      <article class="score-card"><div class="score-card-top"><h3>Color and finishing touches</h3><span class="score-mark">${finishScore === 35 ? '✓' : '↗'}</span></div><strong>${finishScore} / 35</strong><p>Palette, accessories, and bag for this dress code.</p></article>
      <article class="score-card"><div class="score-card-top"><h3>Choices to revisit</h3><span class="score-mark">${flagged === 0 ? '✓' : '!'}</span></div><strong>${flagged}</strong><p>${evaluations.filter(item => item.level === 'wrong').length} not a fit · ${evaluations.filter(item => item.level === 'partial').length} could work</p></article>
    </div>
    <div class="feedback-list" aria-label="Feedback for each outfit choice">
      ${evaluations.map(item => `<div class="feedback-row">
        <span class="feedback-mark ${item.level}">${item.mark}</span>
        <div class="feedback-copy"><label>${item.key}</label><b>${item.choice}</b><p>${item.explanation}</p></div>
        <span class="feedback-status ${item.level}">${item.status}</span>
      </div>`).join('')}
    </div>
    <div class="feedback-box"><div class="feedback-icon">✦</div><div><b>Your next practice idea</b><p>${nextPractice}</p></div></div>
    <div class="score-actions"><button class="btn btn-primary" onclick="restart()">Practice another dress code <span>→</span></button><button class="btn btn-quiet" onclick="go(5)">Review my outfit</button></div>`;
}

function restart() {
  state.step = 2;
  state.category = 'Business casual';
  state.top = null;
  state.bottom = null;
  state.layer = null;
  state.shoes = null;
  state.palette = null;
  state.accessories = null;
  state.bag = null;
  progress();
  render();
}

function pick(key, value) {
  const previousTop = state.top;
  state[key] = value;
  if (key === 'style') {
    for (const field of ['top', 'bottom', 'shoes']) {
      const available = availableChoices(field).map(([name]) => name);
      if (state[field] && !available.includes(state[field])) state[field] = null;
    }
  }
  if (key === 'top' && value !== previousTop && (dressNames.includes(value) || state.bottom === 'No separate bottom (dress)')) {
    state.bottom = null;
  }
  render();
}

function render() {
  const screens = [intro, styleScreen, categoryScreen, build, personal, review, results];
  screen.innerHTML = screens[state.step]();
}

progress();
render();
