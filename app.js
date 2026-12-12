const steps = [
  'The brief',
  'Choose a style',
  'Choose a dress code',
  'Build your outfit',
  'Make it your own',
  'Review your look',
  'Your results',
  'Mastered Styles'
];

const masteredStyles = (() => {
  try {
    return new Set(JSON.parse(localStorage.getItem('prostyle-mastered-styles') || '[]'));
  } catch {
    return new Set();
  }
})();

function saveMasteredStyle(name) {
  masteredStyles.add(name);
  try {
    localStorage.setItem('prostyle-mastered-styles', JSON.stringify([...masteredStyles]));
  } catch {
    // Keep the current-session record if browser storage is unavailable.
  }
}

const state = {
  step: 0,
  style: 'Gender-neutral styling',
  category: 'Business casual',
  top: null,
  bottom: null,
  layer: null,
  shoes: null,
  accessories: [],
  bag: null,
  pieceColors: {},
  activeColorPiece: null,
  accessoriesIndex: 0,
  bagIndex: 0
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
    ['Formal sweater', 'A polished sweater for a dressier setting'],
    ['Knit top', 'Comfortable and neat'],
    ['Polo shirt', 'Collared and relaxed'],
    ['Plain T-shirt', 'Simple, clean, no graphics'],
    ['Graphic T-shirt', 'A visible print or logo'],
    ['Sheath dress', 'Tailored, usually knee-length'],
    ['Midi dress', 'A polished hem below the knee'],
    ['Maxi dress', 'A polished ankle-length option'],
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
    ['Fine-knit cardigan', 'A refined, lightweight layer'],
    ['Cardigan', 'A relaxed soft layer'],
    ['Denim jacket', 'Casual and structured'],
    ['Hoodie', 'A very relaxed layer']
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
  accessories: [
    ['Diamond Necklace', 'A classic jewelry accent'],
    ['Formal Dress Belt', 'A refined finishing detail'],
    ['Leather Bracelet', 'A simple leather accent'],
    ['Leather Dress Belt', 'A polished leather belt'],
    ["Men's Leather Watch", 'A classic leather-strap watch'],
    ['Pearl Earrings', 'A timeless jewelry accent'],
    ['Pink Lightning Earrings', 'A bold statement accessory'],
    ['Pizza and Taco Tie', 'A playful printed tie'],
    ['Smiley Bracelet', 'A colorful casual accent'],
    ['Sports Watch', 'A practical everyday watch'],
    ['Sterling Silver Cuff Links and Tie Bar', 'A coordinated formal set'],
    ['Tie', 'A classic necktie'],
    ["Women's Leather Watch", 'A classic leather-strap watch']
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
  accessories: ['✧', '◷', '○'],
  bag: ['▰', '▱', '▣']
};

const weights = {
  top: 15,
  bottom: 15,
  layer: 15,
  shoes: 20,
  accessories: 17,
  bag: 18
};

const dressNames = ['Sheath dress', 'Midi dress', 'Maxi dress', 'Wrap dress', 'Shirt dress'];

const rubric = {
  'Business formal': {
    top: [['Formal shirt', 'Silk blouse', 'Sheath dress', 'Midi dress'], ['Wrap dress', 'Shirt dress', 'Maxi dress', 'Formal sweater']],
    bottom: [['Suit trousers', 'No separate bottom (dress)'], []],
    layer: [['Matching suit jacket'], []],
    shoes: [['Oxfords', 'Formal heels'], ['Leather loafers']],
    accessories: [['Diamond Necklace', 'Formal Dress Belt', 'Leather Dress Belt', "Men's Leather Watch", 'Pearl Earrings', 'Sterling Silver Cuff Links and Tie Bar', 'Tie', "Women's Leather Watch"], ['Leather Bracelet', 'Sports Watch', 'No accessories']],
    bag: [['Structured briefcase', 'Structured tote'], ['Compact satchel', 'No bag']]
  },
  'Business professional': {
    top: [['Formal shirt', 'Silk blouse', 'Sheath dress', 'Midi dress'], ['Wrap dress', 'Shirt dress', 'Maxi dress', 'Fine-knit top', 'Knit top', 'Formal sweater']],
    bottom: [['Suit trousers', 'Pencil skirt', 'No separate bottom (dress)'], ['Midi skirt']],
    layer: [['Matching suit jacket'], ['Fine-knit cardigan', 'Cardigan']],
    shoes: [['Oxfords', 'Formal heels', 'Leather loafers'], ['Ballet flats', 'Dress boots']],
    accessories: [['Diamond Necklace', 'Formal Dress Belt', 'Leather Dress Belt', "Men's Leather Watch", 'Pearl Earrings', 'Sterling Silver Cuff Links and Tie Bar', 'Tie', "Women's Leather Watch"], ['Leather Bracelet', 'Sports Watch', 'Pink Lightning Earrings', 'Smiley Bracelet', 'No accessories']],
    bag: [['Structured briefcase', 'Structured tote', 'Compact satchel'], ['Canvas backpack', 'No bag']]
  },
  'Business casual': {
    top: [['Fine-knit top', 'Knit top', 'Formal sweater', 'Polo shirt', 'Midi dress', 'Wrap dress', 'Shirt dress'], ['Formal shirt', 'Silk blouse', 'Plain T-shirt', 'Sheath dress', 'Maxi dress']],
    bottom: [['Midi skirt', 'Chinos', 'No separate bottom (dress)'], ['Suit trousers', 'Pencil skirt', 'Skinny jeans', 'Straight-leg jeans']],
    layer: [['Fine-knit cardigan', 'Cardigan', 'No layer'], ['Matching suit jacket', 'Denim jacket']],
    shoes: [['Leather loafers', 'Ballet flats', 'Clean sneakers'], ['Oxfords', 'Formal heels', 'Dress boots']],
    accessories: [['Diamond Necklace', 'Formal Dress Belt', 'Leather Bracelet', 'Leather Dress Belt', "Men's Leather Watch", 'Pearl Earrings', 'Sports Watch', "Women's Leather Watch", 'No accessories'], ['Pink Lightning Earrings', 'Smiley Bracelet', 'Sterling Silver Cuff Links and Tie Bar', 'Tie']],
    bag: [['Structured tote', 'Compact satchel', 'Canvas backpack', 'No bag'], ['Structured briefcase']]
  },
  'Smart casual': {
    top: [['Fine-knit top', 'Knit top', 'Formal sweater', 'Polo shirt', 'Midi dress', 'Wrap dress', 'Shirt dress', 'Maxi dress'], ['Silk blouse', 'Plain T-shirt', 'Sheath dress']],
    bottom: [['Chinos', 'Skinny jeans', 'Midi skirt', 'No separate bottom (dress)'], ['Suit trousers', 'Pencil skirt', 'Wide-leg jeans', 'Straight-leg jeans']],
    layer: [['Fine-knit cardigan', 'Cardigan', 'Denim jacket', 'No layer'], ['Matching suit jacket']],
    shoes: [['Leather loafers', 'Ballet flats', 'Dress boots', 'Clean sneakers'], ['Oxfords', 'Formal heels', 'Casual sneakers']],
    accessories: [['Diamond Necklace', 'Formal Dress Belt', 'Leather Bracelet', 'Leather Dress Belt', "Men's Leather Watch", 'Pearl Earrings', 'Pink Lightning Earrings', 'Smiley Bracelet', 'Sports Watch', "Women's Leather Watch", 'No accessories'], ['Sterling Silver Cuff Links and Tie Bar', 'Tie']],
    bag: [['Compact satchel', 'Structured tote', 'Canvas backpack', 'No bag'], ['Structured briefcase']]
  },
  'Workplace casual': {
    top: [['Knit top', 'Formal sweater', 'Polo shirt', 'Plain T-shirt', 'Shirt dress', 'Midi dress'], ['Formal shirt', 'Silk blouse', 'Fine-knit top', 'Graphic T-shirt', 'Sheath dress', 'Wrap dress', 'Maxi dress']],
    bottom: [['Chinos', 'Skinny jeans', 'Wide-leg jeans', 'Straight-leg jeans', 'No separate bottom (dress)'], ['Suit trousers', 'Midi skirt', 'Joggers']],
    layer: [['Fine-knit cardigan', 'Cardigan', 'Denim jacket', 'No layer', 'Hoodie'], ['Matching suit jacket']],
    shoes: [['Leather loafers', 'Ballet flats', 'Clean sneakers', 'Casual sneakers'], ['Oxfords', 'Formal heels', 'Dress boots']],
    accessories: [['Diamond Necklace', 'Formal Dress Belt', 'Leather Bracelet', 'Leather Dress Belt', "Men's Leather Watch", 'Pearl Earrings', 'Sports Watch', "Women's Leather Watch", 'No accessories'], ['Pink Lightning Earrings', 'Smiley Bracelet', 'Sterling Silver Cuff Links and Tie Bar', 'Tie']],
    bag: [['Canvas backpack', 'Compact satchel', 'Structured tote', 'No bag'], ['Structured briefcase']]
  }
};

const screen = document.querySelector('#screen');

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
  if (key === 'accessories' && state.style === 'Masculine styling') {
    options = options.filter(([name]) => !['Diamond Necklace', 'Pearl Earrings', 'Pink Lightning Earrings', "Women's Leather Watch"].includes(name));
  }
  if (key === 'accessories' && state.style === 'Feminine styling') {
    options = options.filter(([name]) => name !== "Men's Leather Watch");
  }
  if (state.style === 'Masculine styling') {
    const excluded = {
      top: ['Silk blouse', 'Knit top', ...dressNames],
      bottom: ['Pencil skirt', 'Midi skirt', 'No separate bottom (dress)'],
      shoes: ['Formal heels', 'Ballet flats']
    };
    options = options.filter(([name]) => !(excluded[key] || []).includes(name));
    if (key === 'bottom') {
      options = options.map(([name, description]) => name === 'Wide-leg jeans'
        ? ['Straight-leg jeans', 'Classic straight fit in black denim']
        : [name, description]);
    }
  } else if (key === 'top') {
    options = options.filter(([name]) => name !== 'Formal sweater');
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
      if (destination <= state.step || destination === 7) go(destination);
    };
  });
}

function progress() {
  document.querySelector('#progress-label')?.remove();
  document.querySelector('#step-kicker').textContent = `STEP ${String(state.step + 1).padStart(2, '0')} OF ${String(steps.length).padStart(2, '0')}`;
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

function goToMasteredStyles() {
  go(7);
}

function intro() {
  return `<div class="intro">
    <div class="intro-copy">
      <div class="eyebrow">A LITTLE MORE CONFIDENCE, EVERY DAY</div>
      <h1 class="title">Dress for the<br>room you're walking into.</h1>
      <p class="lede">Learn how to make thoughtful outfit choices for interviews, networking events, and the everyday workplace. No guesswork. Just practical guidance you can use.</p>
      <div class="btn-row"><button class="btn btn-primary" onclick="go(1)">Start <span aria-hidden="true">→</span></button></div>
    </div>
    <div class="intro-art"><div class="intro-product-collage">${collagePiece('Formal shirt', 'hero-item')}${collagePiece('Pencil skirt', 'hero-item')}${collagePiece('Sheath dress', 'hero-item')}</div><div class="art-caption">Learn it. Try it. Make it yours.</div></div>
  </div>`;
}

function masteredScreen() {
  const mastered = categories.filter(([name]) => masteredStyles.has(name));
  return `<section id="mastered-styles" class="mastered-section" aria-labelledby="mastered-heading">
    <div class="mastered-heading"><div><span class="eyebrow">YOUR PROGRESS</span><h2 id="mastered-heading">Mastered Styles</h2></div><span class="mastered-count">${mastered.length} of ${categories.length}</span></div>
    ${mastered.length
      ? `<div class="mastered-list">${mastered.map(([name, icon]) => `<div class="mastered-style"><span class="mastered-check">✓</span><span class="mastered-icon">${icon}</span><b>${name}</b></div>`).join('')}</div>`
      : '<p class="mastered-empty">No styles have been mastered yet. Keep styling to become an expert!</p>'}
  </section>
  <div class="bottom-actions"><button class="text-btn" onclick="go(6)">← Back to Results</button><button class="btn btn-primary" onclick="restart()">Practice another dress code <span>→</span></button></div>`;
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
  const showItemImages = ['top', 'bottom', 'layer', 'shoes', 'accessories', 'bag'].includes(key);
  const hasSelection = Boolean(state[key]);
  return `<div class="choice-group">
    <div class="group-label"><b>${label}</b><span>${hint || 'Choose one'}</span><button class="clear-choice" type="button" onclick="clearChoice('${key}')" ${hasSelection ? '' : 'disabled'}>Clear</button></div>
    <div class="choice-row">${options.map(([name, description], index) => {
      const photo = showItemImages ? imagePath(name) : '';
      const photoClass = `outfit-photo-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;
      const imageClass = showItemImages ? `choice-with-image ${photo ? '' : 'choice-image-missing'}` : '';
      const visual = showItemImages
        ? `${photo ? `<img class="choice-image ${photoClass}" src="${photo}" alt="" onerror="this.hidden=true; this.closest('.choice').classList.add('choice-image-missing')">` : ''}<span class="choice-image-placeholder" aria-hidden="true">${iconList[index % iconList.length]}</span>`
        : `<span class="choice-emoji">${iconList[index % iconList.length]}</span>`;
      return `<button class="choice ${imageClass} ${state[key] === name ? 'selected' : ''}" aria-pressed="${state[key] === name}" onclick="pick('${key}','${name}')">
        ${visual}
        <span class="choice-name">${name}</span>
        ${showItemImages ? '' : `<span class="choice-desc">${description}</span>`}
      </button>`;
    }).join('')}
    </div>
  </div>`;
}

function imagePath(name) {
  const uploadedPhotos = {
    'Formal shirt': 'Formal Shirt Background Removed.png',
    'Silk blouse': 'Silk Blouse Background Removed.png',
    'Fine-knit top': 'Fine-Knit Top Background Removed.png',
    'Knit top': 'Fine-Knit Top Background Removed.png',
    'Polo shirt': 'Polo Shirt Background Removed.png',
    'Plain T-shirt': 'Plain T-Shirt Background Removed.png',
    'Graphic T-shirt': 'Graphic T-Shirt Background Removed.png',
    'Pencil skirt': 'Pencil Skirt Background Removed.png',
    'Midi skirt': 'Midi Skirt Background Removed.png',
    Chinos: 'Chinos Background Removed.png',
    'Skinny jeans': 'Skinny Jeans Background Removed.png',
    'Wide-leg jeans': 'Wide-Leg Jeans Background Removed.png',
    Joggers: 'Joggers Background Removed.png',
    'Sheath dress': 'Sheath Dress Background Removed.png',
    'Midi dress': 'Midi Dress Background Removed.png',
    'Maxi dress': 'Women\'s Maxi Dress Background Removed.png',
    'Wrap dress': 'Wrap Dress Background Removed.png',
    'Shirt dress': 'Shirt Dress Background Removed.png',
    Hoodie: 'Hoodie Background Removed.png',
    'Oxfords': 'Oxfords Background Removed.png',
    'Formal heels': 'Formal Heels Background Removed.png',
    'Leather loafers': 'Leather Loafers Background Removed.png',
    'Ballet flats': 'Ballet Flats Background Removed.png',
    'Dress boots': 'Dress Boots Background Removed.png',
    'Clean sneakers': 'Clean Sneakers Background Removed.png',
    'Diamond Necklace': 'Diamond Necklace Background Removed.png',
    'Formal Dress Belt': 'Formal Dress Belt Background Removed.png',
    'Leather Bracelet': 'Leather Bracelet Background Removed.png',
    'Leather Dress Belt': 'Leather Dress Belt Background Removed.png',
    "Men's Leather Watch": "Men's Leather Watch Background Removed.png",
    'Pearl Earrings': 'Pearl Earrings Background Removed.png',
    'Pink Lightning Earrings': 'Pink Lightning Earrings Background Removed.png',
    'Pizza and Taco Tie': 'Pizza and Taco Tie Background Removed.png',
    'Smiley Bracelet': 'Smiley Bracelet Background Removed.png',
    'Sports Watch': 'Sports Watch Background Removed.png',
    'Sterling Silver Cuff Links and Tie Bar': 'Sterling Silver Cuff Links and Tie Bar Background Removed.png',
    'Tie': 'Tie Background Removed.png',
    "Women's Leather Watch": "Women's Leather Watch Background Removed.png"
  };

  if (name === 'Matching suit jacket') {
    const file = state.style === 'Feminine styling'
      ? "Women's Blazer Background Removed.png"
      : "Men's Suit Jacket Background Removed.png";
    return encodeURI(`Clothing Images/${file}`);
  }

  if (name === 'Casual sneakers') {
    const file = state.style === 'Feminine styling'
      ? "Women's Sporty Sneakers Background Removed.png"
      : "Men's Sporty Sneakers Background Removed.png";
    return encodeURI(`Clothing Images/${file}`);
  }

  if (name === 'Oxfords' && state.style === 'Feminine styling') {
    return encodeURI("Clothing Images/Women's Oxfords Background Removed.png");
  }

  if (name === 'Formal sweater' && state.style === 'Masculine styling') {
    return encodeURI("Clothing Images/Men's Sweater Background Removed.png");
  }

  if (name === 'Fine-knit top') {
    if (state.style === 'Feminine styling') {
      return encodeURI("Clothing Images/Women's Fine-Knit Sweater Background Removed.png");
    }
  }

  if (name === 'Knit top') {
    if (state.style === 'Feminine styling') {
      return encodeURI("Clothing Images/Women's Knit-Top Background Removed.png");
    }
    return encodeURI('Clothing Images/Fine-Knit Top Background Removed.png');
  }

  if (name === 'Leather loafers' && state.style === 'Feminine styling') {
    return encodeURI("Clothing Images/Women's Leather Loafers Background Removed.png");
  }

  if (name === 'Sandals') {
    const file = state.style === 'Feminine styling'
      ? "Women's Sandals Background Removed.png"
      : "Men's Sandals Background Removed.png";
    return encodeURI(`Clothing Images/${file}`);
  }

  if (name === 'Suit trousers') {
    const file = state.style === 'Feminine styling'
      ? "Women's Suit Trousers Generated Background Removed.png"
      : "Men's Suit Trousers Background Removed.png";
    return encodeURI(`Clothing Images/${file}`);
  }

  if (name === 'Chinos' && state.style === 'Feminine styling') {
    return encodeURI("Clothing Images/Women's Chinos Background Removed.png");
  }

  if (name === 'Fine-knit cardigan') {
    const file = state.style === 'Feminine styling'
      ? "Women's Cardigan Background Removed.png"
      : "Men's Fine-Knit Cardigan Background Removed.png";
    return encodeURI(`Clothing Images/${file}`);
  }

  if (name === 'Cardigan') {
    const file = state.style !== 'Masculine styling'
      ? "Women's Cardigan Background Removed 2.png"
      : "Men's Cardigan Background Removed.png";
    return encodeURI(`Clothing Images/${file}`);
  }

  if (name === 'Knit top' && state.style === 'Feminine styling') {
    return encodeURI("Clothing Images/Women's Knit-Top Background Removed.png");
  }

  if (name === 'Denim jacket') {
    const file = state.style === 'Feminine styling'
      ? "Women's Denim Jacket Background Removed.png"
      : "Men's Denim Jacket Background Removed.png";
    return encodeURI(`Clothing Images/${file}`);
  }

  if (name === 'Straight-leg jeans' && state.style === 'Masculine styling') {
    return encodeURI("Clothing Images/Men's Straight Leg Jeans Background Removed.png");
  }

  if (name === 'Skinny jeans' && state.style === 'Masculine styling') {
    return encodeURI("Clothing Images/Men's Skinny Jeans Background Removed.png");
  }

  if (uploadedPhotos[name]) return encodeURI(`Clothing Images/${uploadedPhotos[name]}`);

  return '';
}

function collagePiece(name, className = '', colorKey = '') {
  if (!name) return '';
  const photo = imagePath(name);
  const photoClass = `outfit-photo-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;
  const color = state.pieceColors[colorKey];
  const imageStyle = color ? `style="filter:url(#tint-${colorKey})"` : '';
  const filter = color ? `<svg class="tint-filter-defs" aria-hidden="true"><defs><filter id="tint-${colorKey}" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="${tintMatrix(color)}" /></filter></defs></svg>` : '';
  return `<div class="outfit-piece ${className} ${photoClass} ${photo ? '' : 'photo-missing'}">${photo
    ? `<img class="${photoClass}" src="${photo}" alt="${name}" ${imageStyle} onerror="this.style.display='none'; this.parentElement.classList.add('photo-missing')">`
    : ''}<span class="photo-placeholder" ${color ? `style="color:${color}"` : ''} aria-hidden="true">Photo coming soon</span>${filter}</div>`;
}

function accessoryColorKey(name) {
  return `accessory-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
}

function preview() {
  const isDress = dressNames.includes(state.top);
  const pieces = [
    state.layer !== 'No layer' ? collagePiece(state.layer, 'piece-layer', 'layer') : '',
    collagePiece(state.top, isDress ? 'piece-dress' : 'piece-top', 'top'),
    !isDress && state.bottom !== 'No separate bottom (dress)' ? collagePiece(state.bottom, 'piece-bottom', 'bottom') : '',
    collagePiece(state.shoes, 'piece-shoes', 'shoes'),
    ...(state.accessories || []).map(name => collagePiece(name, 'piece-accessory', accessoryColorKey(name))),
    state.bag !== 'No bag' ? collagePiece(state.bag, 'piece-bag', 'bag') : ''
  ].filter(Boolean).join('');
  return `<aside class="preview-card">
    <div class="preview-top"><span>YOUR OUTFIT</span></div>
    <div class="outfit-collage">${pieces || '<div class="collage-empty">Choose clothing pieces to start your collage.</div>'}</div>
    <div class="look-caption"><b>${state.category}</b>${state.style}</div>
  </aside>`;
}

function tintMatrix(hex) {
  const value = hex.replace('#', '');
  const rgb = [0, 2, 4].map(index => parseInt(value.slice(index, index + 2), 16) / 255);
  const luminance = [0.2126, 0.7152, 0.0722];
  return [
    ...rgb.flatMap(channel => [...luminance.map(weight => (channel * weight).toFixed(4)), '0', '0']),
    '0', '0', '0', '1', '0'
  ].join(' ');
}

function personalPiece(key, name, className = '') {
  if (!name) return '';
  const photo = imagePath(name);
  const photoClass = `outfit-photo-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;
  const color = state.pieceColors[key];
  const selected = state.activeColorPiece === key ? ' is-active' : '';
  const image = photo
    ? `<img id="piece-image-${key}" class="${photoClass}" src="${photo}" alt="" ${color ? `style="filter:url(#tint-${key})"` : ''} onerror="this.hidden=true; this.nextElementSibling.hidden=false">`
    : '';
  const placeholder = `<span id="piece-placeholder-${key}" class="personal-piece-placeholder" ${photo ? 'hidden' : ''} ${color ? `style="color:${color}"` : ''}>${choiceIcon(key, name)}</span>`;
  const filter = `<filter id="tint-${key}" color-interpolation-filters="sRGB"><feColorMatrix id="tint-matrix-${key}" type="matrix" values="${tintMatrix(color || '#ffffff')}" /></filter>`;
  const picker = state.activeColorPiece === key
    ? `<div class="inline-color-picker"><label for="color-input-${key}">COLOR</label><input id="color-input-${key}" type="color" value="${color || '#f4ca62'}" aria-label="Choose any color for ${name}" oninput="changePieceColor('${key}',this.value)"><code id="piece-color-value">${(color || '#f4ca62').toUpperCase()}</code></div>`
    : '';
  return `<div class="personal-piece-row ${className}${selected}">
    <button class="personal-piece${selected}" type="button" aria-label="Change color of ${name}" aria-pressed="${Boolean(selected)}" onclick="selectColorPiece('${key}')">
      ${image}${placeholder}<span class="personal-piece-name">${name}</span>
      <svg class="tint-filter-defs" aria-hidden="true"><defs>${filter}</defs></svg>
    </button>${picker}
  </div>`;
}

function personalOutfit() {
  const isDress = dressNames.includes(state.top);
  return [
    personalPiece('top', state.top, isDress ? 'piece-dress' : 'piece-top'),
    !isDress && state.bottom !== 'No separate bottom (dress)' ? personalPiece('bottom', state.bottom, 'piece-bottom') : '',
    state.layer && state.layer !== 'No layer' ? personalPiece('layer', state.layer, 'piece-layer') : '',
    personalPiece('shoes', state.shoes, 'piece-shoes'),
    ...(state.accessories || []).map(name => personalPiece(accessoryColorKey(name), name, 'piece-accessory')),
    state.bag && state.bag !== 'No bag' ? personalPiece('bag', state.bag, 'piece-bag') : ''
  ].filter(Boolean).join('');
}

function selectColorPiece(key) {
  state.activeColorPiece = key;
  render();
}

function personalRail(key, title) {
  const options = availableChoices(key);
  if (!options.length) return '';
  const indexKey = `${key}Index`;
  const savedIndex = Number.isInteger(state[indexKey]) ? state[indexKey] : 0;
  const index = Math.min(savedIndex, options.length - 1);
  const [name] = options[index];
  const selected = key === 'accessories'
    ? (state.accessories || []).includes(name)
    : state[key] === name;
  const photo = imagePath(name);
  const hasSelection = key === 'accessories'
    ? (state.accessories || []).length > 0
    : Boolean(state[key]);
  const selectedAccessories = key === 'accessories' && state.accessories?.length
    ? `<div class="selected-accessories"><b>In your outfit</b><span>${state.accessories.map(name => `<span class="selected-accessory">${name}</span>`).join('')}</span></div>`
    : '';
  const railValue = name.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
  return `<aside class="personal-rail">
    <div class="personal-rail-head"><h2>${title}</h2><button class="clear-choice" type="button" onclick="clearChoice('${key}')" ${hasSelection ? '' : 'disabled'}>Clear</button></div>
    <button class="rail-arrow" type="button" aria-label="Previous ${title.toLowerCase()} choice" data-rail-action="scroll" data-rail-key="${key}" data-rail-direction="-1">⌃</button>
    <button class="rail-option ${selected ? 'selected' : ''}" type="button" aria-pressed="${selected}" data-rail-action="select" data-rail-key="${key}" data-rail-value="${railValue}">
      <span class="rail-option-image ${photo ? 'has-photo' : ''}">${photo ? `<img src="${photo}" alt="${name}">` : choiceIcon(key, name)}</span>
      <span class="rail-option-name">${name}</span>
      <small>${key === 'accessories' && selected ? 'Remove from outfit' : selected ? 'On your outfit' : 'Add to outfit'}</small>
    </button>
    <button class="rail-arrow" type="button" aria-label="Next ${title.toLowerCase()} choice" data-rail-action="scroll" data-rail-key="${key}" data-rail-direction="1">⌄</button>
    <span class="rail-count">${index + 1} / ${options.length}</span>
    ${selectedAccessories}
  </aside>`;
}

function choiceIcon(key, name) {
  const iconList = icons[key] || ['◦'];
  const index = Math.max(0, availableChoices(key).findIndex(([option]) => option === name));
  return iconList[index % iconList.length];
}

function scrollPersonalChoices(key, direction) {
  const options = availableChoices(key);
  const indexKey = `${key}Index`;
  const current = Number.isInteger(state[indexKey]) ? state[indexKey] : 0;
  state[indexKey] = (current + direction + options.length) % options.length;
  render();
}

function changePieceColor(key, color) {
  state.pieceColors[key] = color;
  const matrix = document.querySelector(`#tint-matrix-${key}`);
  if (matrix) matrix.setAttribute('values', tintMatrix(color));
  const image = document.querySelector(`#piece-image-${key}`);
  if (image) image.style.filter = `url(#tint-${key})`;
  const placeholder = document.querySelector(`#piece-placeholder-${key}`);
  if (placeholder) placeholder.style.color = color;
  const value = document.querySelector('#piece-color-value');
  if (value) value.textContent = color.toUpperCase();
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
  if (missing.length) return;
  go(4);
}

function personal() {
  const pieces = [
    ['top', state.top], ['bottom', state.bottom], ['layer', state.layer],
    ['shoes', state.shoes],
    ...(state.accessories || []).map(name => [accessoryColorKey(name), name]),
    ['bag', state.bag]
  ].filter(([key, name]) => name && (key !== 'bottom' || !dressNames.includes(state.top)) && !['No separate bottom (dress)', 'No layer', 'No accessories', 'No bag'].includes(name));
  if (state.activeColorPiece && !pieces.some(([key]) => key === state.activeColorPiece)) state.activeColorPiece = null;
  return `<div class="eyebrow">STEP 2 OF 3 · COLOR AND FINISHING TOUCHES</div>
    <div class="section-head"><div><h1 class="title">Make it your own.</h1><p class="lede">Choose an accessory or bag, then click an outfit piece to change its color.</p></div></div>
    <div class="personal-layout">
      ${personalRail('accessories', 'ACCESSORIES')}
      <section class="personal-stage" aria-label="Your outfit. Select a piece to change its color.">
        <div class="personal-stage-label">YOUR OUTFIT <span>SELECT A PIECE TO RECOLOR</span></div>
        <div class="personal-outfit">${personalOutfit()}</div>
      </section>
      ${personalRail('bag', 'BAGS')}
    </div>
    <div class="bottom-actions"><button class="text-btn" onclick="go(3)">← Back to clothing</button><button class="btn btn-primary" onclick="continueToReview()">Review my look <span>→</span></button></div>`;
}

function continueToReview() {
  const missing = ['accessories', 'bag'].filter(key => !state[key]);
  if (missing.length) return;
  go(5);
}

function review() {
  const rows = [
    ['◎', 'Styling direction', state.style, 1],
    ['◆', 'Dress code', state.category, 2],
    ['▤', 'Top', state.top, 3],
    ['▥', 'Bottom', state.bottom, 3],
    ['▧', 'Layer', state.layer || 'None selected', 3],
    ['⌁', 'Shoes', state.shoes, 3],
    ['✧', 'Accessories', state.accessories?.length ? state.accessories.join(', ') : 'None selected', 4],
    ['▰', 'Bag', state.bag, 4]
  ];
  const customColors = Object.entries(state.pieceColors)
    .map(([key, color]) => `${key}: ${color.toUpperCase()}`)
    .join(' · ');
  if (customColors) rows.splice(6, 0, ['◉', 'Custom piece colors', customColors, 4]);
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
    if (key === 'accessories' && state.accessories?.length) {
      const selections = state.accessories;
      const fractions = selections.map(name => ideal.includes(name) ? 1 : acceptable.includes(name) ? 0.55 : 0);
      const points = Math.round(weights[key] * fractions.reduce((sum, fraction) => sum + fraction, 0) / fractions.length);
      const level = fractions.every(fraction => fraction === 1) ? 'correct'
        : fractions.every(fraction => fraction > 0) ? 'partial' : 'wrong';
      const status = level === 'correct' ? 'Right for this dress code' : level === 'partial' ? 'Could work' : 'Not a fit';
      const mark = level === 'correct' ? '✓' : level === 'partial' ? '△' : '×';
      const explanation = level === 'correct'
        ? `Each accessory is a strong match for ${state.category.toLowerCase()}.`
        : level === 'partial'
          ? `These accessories can work, though ${ideal[0]} is a more typical choice here.`
          : `One or more accessories are outside the expected range. Try ${ideal[0]} instead.`;
      return { key, choice: selections.join(', '), level, points, weight: weights[key], status, mark, explanation };
    }
    const scoringChoice = key === 'layer' && !state.layer
      ? 'No layer'
      : key === 'accessories' && !(state.accessories || []).length ? 'No accessories' : state[key];
    const choice = key === 'layer' && !state.layer
      ? 'No layer'
      : key === 'accessories' && !(state.accessories || []).length ? 'No accessories' : state[key] || 'Nothing selected';
    let level = 'wrong';
    let points = 0;
    let status = 'Not a fit';
    let mark = '×';

    if (ideal.includes(scoringChoice)) {
      level = 'correct';
      points = weights[key];
      status = 'Right for this dress code';
      mark = '✓';
    } else if (acceptable.includes(scoringChoice)) {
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
  const finishKeys = ['accessories', 'bag'];
  const dressScore = evaluations.filter(item => dressKeys.includes(item.key)).reduce((sum, item) => sum + item.points, 0);
  const finishScore = evaluations.filter(item => finishKeys.includes(item.key)).reduce((sum, item) => sum + item.points, 0);
  const flagged = evaluations.filter(item => item.level !== 'correct').length;
  if (score === 100) saveMasteredStyle(state.category);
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
      <article class="score-card"><div class="score-card-top"><h3>Finishing touches</h3><span class="score-mark">${finishScore === 35 ? '✓' : '↗'}</span></div><strong>${finishScore} / 35</strong><p>Accessories and bag for this dress code.</p></article>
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
    <div class="score-actions"><button class="btn btn-primary" onclick="restart()">Practice another dress code <span>→</span></button><button class="btn btn-quiet" onclick="go(5)">Review my outfit</button><button class="btn btn-quiet" onclick="goToMasteredStyles()">Mastered Styles</button></div>`;
}

function restart() {
  state.step = 2;
  state.category = 'Business casual';
  state.top = null;
  state.bottom = null;
  state.layer = null;
  state.shoes = null;
  state.accessories = [];
  state.bag = null;
  state.pieceColors = {};
  state.activeColorPiece = null;
  state.accessoriesIndex = 0;
  state.bagIndex = 0;
  progress();
  render();
}

function pick(key, value) {
  if (key === 'accessories') {
    toggleAccessory(value);
    return;
  }
  const previousTop = state.top;
  if (key === 'style') state.pieceColors = {};
  if (['top', 'bottom', 'layer', 'shoes', 'accessories', 'bag'].includes(key) && state[key] !== value) delete state.pieceColors[key];
  state[key] = value;
  if (key === 'accessories' || key === 'bag') {
    const index = availableChoices(key).findIndex(([name]) => name === value);
    if (index >= 0) state[`${key}Index`] = index;
  }
  if (key === 'style') {
    for (const field of ['top', 'bottom', 'shoes', 'accessories']) {
      const available = availableChoices(field).map(([name]) => name);
      if (field === 'accessories') {
        state.accessories = (state.accessories || []).filter(name => available.includes(name));
      } else if (state[field] && !available.includes(state[field])) {
        state[field] = null;
      }
    }
  }
  if (key === 'top' && value !== previousTop && (dressNames.includes(value) || state.bottom === 'No separate bottom (dress)')) {
    state.bottom = null;
  }
  render();
}

function toggleAccessory(name) {
  const accessories = Array.isArray(state.accessories) ? state.accessories : [];
  const colorKey = accessoryColorKey(name);
  const nextAccessories = new Set(accessories);
  if (nextAccessories.has(name)) {
    nextAccessories.delete(name);
    delete state.pieceColors[colorKey];
    if (state.activeColorPiece === colorKey) state.activeColorPiece = null;
  } else {
    nextAccessories.add(name);
  }
  state.accessories = [...nextAccessories];
  render();
}

function clearChoice(key) {
  if (key === 'accessories') {
    for (const name of state.accessories || []) delete state.pieceColors[accessoryColorKey(name)];
    if (state.activeColorPiece?.startsWith('accessory-')) state.activeColorPiece = null;
    state.accessories = [];
  } else {
    state[key] = null;
    delete state.pieceColors[key];
    if (state.activeColorPiece === key) state.activeColorPiece = null;
  }
  if (key === 'top' && state.bottom === 'No separate bottom (dress)') state.bottom = null;
  render();
}

function render() {
  const screens = [intro, styleScreen, categoryScreen, build, personal, review, results, masteredScreen];
  screen.classList.toggle('wide-personal', state.step === 4);
  screen.innerHTML = screens[state.step]();
  screen.querySelectorAll('[data-rail-action]').forEach(button => {
    button.addEventListener('click', () => {
      const { railAction, railKey, railValue, railDirection } = button.dataset;
      if (railAction === 'scroll') {
        scrollPersonalChoices(railKey, Number(railDirection));
      } else if (railKey === 'accessories') {
        toggleAccessory(railValue);
      } else {
        pick(railKey, railValue);
      }
    });
  });
}

progress();
render();
