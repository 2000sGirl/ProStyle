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

const masteredOutfits = (() => {
  try {
    return JSON.parse(localStorage.getItem('prostyle-mastered-outfits') || '{}');
  } catch {
    return {};
  }
})();

function captureMasteredOutfit() {
  const selections = [
    ['top', state.top],
    ['bottom', state.bottom],
    ['layer', state.layer && state.layer !== 'No layer' ? state.layer : null],
    ['shoes', state.shoes],
    ...(state.accessories || []).map(name => [accessoryColorKey(name), name]),
    ['bag', state.bag && state.bag !== 'No bag' ? state.bag : null]
  ].filter(([, name]) => name && name !== 'No separate bottom (dress)');

  return {
    style: state.style,
    items: selections.map(([key, name]) => ({
      name: choiceDisplayName(name),
      image: imagePath(name),
      color: state.pieceColors[key] || null
    }))
  };
}

function saveMasteredStyle(name) {
  masteredStyles.add(name);
  masteredOutfits[name] = captureMasteredOutfit();
  try {
    localStorage.setItem('prostyle-mastered-styles', JSON.stringify([...masteredStyles]));
    localStorage.setItem('prostyle-mastered-outfits', JSON.stringify(masteredOutfits));
  } catch {
    // Keep the current-session record if browser storage is unavailable.
  }
}

const state = {
  step: 0,
  style: null,
  category: null,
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
  ['Business formal', 'For formal board meetings, executive presentations, and industry award ceremonies.'],
  ['Business professional', 'For job interviews, client meetings, and conferences in traditional workplaces.'],
  ['Business casual', 'For a typical office day, team meetings, and lunch with a client.'],
  ['Smart casual', 'For networking mixers, creative-industry events, and after-work gatherings.'],
  ['Workplace casual', 'For everyday work in a relaxed office or an informal team event.']
];

const choices = {
  top: [
    ['Formal shirt', 'Crisp and structured'],
    ['Silk blouse', 'Dressy, fluid fabric'],
    ['Fine-knit sweater', 'A smooth, refined knit'],
    ["Men's Formal Sweater", 'A polished sweater for a dressier setting'],
    ["Women's Formal Sweater", 'A polished sweater for a dressier setting'],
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
    ['Joggers', 'Soft, elastic-waist pants']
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
    ['Structured Briefcase', 'A polished work bag'],
    ['Executive Briefcase', 'A professional document bag'],
    ['Structured Leather Tote', 'A refined everyday tote'],
    ['Minimalist Leather Tote', 'A streamlined leather tote'],
    ['Top-Handle Bag', 'A compact, structured carryall'],
    ['Everyday Canvas Tote', 'A lightweight everyday tote'],
    ['Canvas Tote', 'A relaxed carryall with room for essentials'],
    ['Slim Messenger Bag', 'A streamlined crossbody work bag'],
    ['Canvas Messenger Bag', 'A casual messenger-style bag'],
    ['Portfolio Bag', 'A slim bag for documents and a laptop'],
    ['Professional Laptop Backpack', 'A polished backpack for work essentials'],
    ['Minimalist Backpack', 'A clean, simple everyday backpack'],
    ['Casual Backpack', 'A relaxed backpack for daily use'],
    ['Structured Laptop Bag', 'A structured bag designed for work essentials'],
    ['Crossbody Bag', 'A compact shoulder-to-hip bag'],
    ['Crossbody Sling Bag', 'A casual hands-free sling bag']
  ]
};

const weights = {
  top: 14,
  bottom: 14,
  layer: 13,
  shoes: 17,
  accessories: 14,
  bag: 14,
  colorHarmony: 14
};

const bagAudience = {
  'Structured Briefcase': 'feminine',
  'Executive Briefcase': 'masculine',
  'Structured Leather Tote': 'feminine',
  'Minimalist Leather Tote': 'neutral',
  'Top-Handle Bag': 'feminine',
  'Everyday Canvas Tote': 'feminine',
  'Canvas Tote': 'neutral',
  'Slim Messenger Bag': 'neutral',
  'Canvas Messenger Bag': 'masculine',
  'Portfolio Bag': 'masculine',
  'Professional Laptop Backpack': 'masculine',
  'Minimalist Backpack': 'neutral',
  'Casual Backpack': 'masculine',
  'Structured Laptop Bag': 'neutral',
  'Crossbody Bag': 'feminine',
  'Crossbody Sling Bag': 'neutral'
};

const dressNames = ['Sheath dress', 'Midi dress', 'Maxi dress', 'Wrap dress', 'Shirt dress'];

const rubric = {
  'Business formal': {
    top: [
      ['Formal shirt', 'Silk blouse', 'Sheath dress', 'Midi dress'],
      ['Wrap dress', 'Shirt dress', 'Maxi dress', 'Formal sweater'],
      ['Fine-knit sweater', 'Polo shirt', 'Plain T-shirt', 'Graphic T-shirt']
    ],
    bottom: [
      ['Suit trousers', 'No separate bottom (dress)'],
      ['Pencil skirt'],
      ['Midi skirt', 'Chinos', 'Skinny jeans', 'Wide-leg jeans', 'Straight-leg jeans', 'Joggers']
    ],
    layer: [
      ['Matching suit jacket'],
      ['Fine-knit cardigan'],
      ['Cardigan', 'No layer', 'Denim jacket', 'Hoodie']
    ],
    shoes: [
      ['Oxfords', 'Formal heels'],
      ['Leather loafers', 'Dress boots'],
      ['Ballet flats', 'Clean sneakers', 'Casual sneakers', 'Sandals']
    ],
    accessories: [
      ['Diamond Necklace', 'Formal Dress Belt', 'Leather Dress Belt', "Men's Leather Watch", 'Pearl Earrings', 'Sterling Silver Cuff Links and Tie Bar', 'Tie', "Women's Leather Watch"],
      ['Leather Bracelet', 'No accessories'],
      ['Sports Watch', 'Pink Lightning Earrings', 'Smiley Bracelet', 'Pizza and Taco Tie']
    ],
    bag: [
      ['Structured Briefcase', 'Executive Briefcase', 'Structured Laptop Bag', 'Structured Leather Tote'],
      ['Minimalist Leather Tote', 'Top-Handle Bag', 'Slim Messenger Bag', 'Portfolio Bag', 'No bag'],
      ['Everyday Canvas Tote', 'Canvas Tote', 'Canvas Messenger Bag', 'Professional Laptop Backpack', 'Minimalist Backpack', 'Casual Backpack', 'Crossbody Bag', 'Crossbody Sling Bag']
    ]
  },
  'Business professional': {
    top: [
      ['Formal shirt', 'Silk blouse', 'Sheath dress', 'Midi dress'],
      ['Wrap dress', 'Shirt dress', 'Maxi dress', 'Fine-knit sweater', 'Formal sweater'],
      ['Polo shirt', 'Plain T-shirt', 'Graphic T-shirt']
    ],
    bottom: [
      ['Suit trousers', 'Pencil skirt', 'No separate bottom (dress)'],
      ['Midi skirt'],
      ['Chinos', 'Skinny jeans', 'Wide-leg jeans', 'Straight-leg jeans', 'Joggers']
    ],
    layer: [
      ['Matching suit jacket'],
      ['Fine-knit cardigan', 'Cardigan'],
      ['No layer', 'Denim jacket', 'Hoodie']
    ],
    shoes: [
      ['Oxfords', 'Formal heels', 'Leather loafers'],
      ['Ballet flats', 'Dress boots'],
      ['Clean sneakers', 'Casual sneakers', 'Sandals']
    ],
    accessories: [
      ['Diamond Necklace', 'Formal Dress Belt', 'Leather Dress Belt', "Men's Leather Watch", 'Pearl Earrings', 'Sterling Silver Cuff Links and Tie Bar', 'Tie', "Women's Leather Watch"],
      ['Leather Bracelet', 'Sports Watch', 'No accessories'],
      ['Pink Lightning Earrings', 'Smiley Bracelet', 'Pizza and Taco Tie']
    ],
    bag: [
      ['Structured Briefcase', 'Executive Briefcase', 'Structured Laptop Bag', 'Structured Leather Tote', 'Minimalist Leather Tote'],
      ['Top-Handle Bag', 'Slim Messenger Bag', 'Portfolio Bag', 'No bag'],
      ['Everyday Canvas Tote', 'Canvas Tote', 'Canvas Messenger Bag', 'Professional Laptop Backpack', 'Minimalist Backpack', 'Casual Backpack', 'Crossbody Bag', 'Crossbody Sling Bag']
    ]
  },
  'Business casual': {
    top: [
      ['Fine-knit sweater', 'Formal sweater', 'Polo shirt', 'Midi dress', 'Wrap dress', 'Shirt dress'],
      ['Formal shirt', 'Silk blouse', 'Plain T-shirt', 'Sheath dress', 'Maxi dress'],
      ['Graphic T-shirt']
    ],
    bottom: [
      ['Midi skirt', 'Chinos', 'No separate bottom (dress)'],
      ['Suit trousers', 'Pencil skirt', 'Skinny jeans', 'Straight-leg jeans'],
      ['Wide-leg jeans', 'Joggers']
    ],
    layer: [
      ['Fine-knit cardigan', 'Cardigan', 'No layer'],
      ['Matching suit jacket', 'Denim jacket'],
      ['Hoodie']
    ],
    shoes: [
      ['Leather loafers', 'Ballet flats', 'Clean sneakers'],
      ['Oxfords', 'Formal heels', 'Dress boots'],
      ['Casual sneakers', 'Sandals']
    ],
    accessories: [
      ['Diamond Necklace', 'Formal Dress Belt', 'Leather Bracelet', 'Leather Dress Belt', "Men's Leather Watch", 'Pearl Earrings', 'Sports Watch', "Women's Leather Watch", 'No accessories'],
      ['Pink Lightning Earrings', 'Smiley Bracelet', 'Sterling Silver Cuff Links and Tie Bar', 'Tie'],
      ['Pizza and Taco Tie']
    ],
    bag: [
      ['Structured Leather Tote', 'Minimalist Leather Tote', 'Everyday Canvas Tote', 'Canvas Tote', 'Top-Handle Bag', 'Crossbody Bag', 'Crossbody Sling Bag', 'Minimalist Backpack', 'No bag'],
      ['Structured Briefcase', 'Executive Briefcase', 'Structured Laptop Bag', 'Slim Messenger Bag', 'Canvas Messenger Bag'],
      ['Professional Laptop Backpack', 'Casual Backpack', 'Portfolio Bag']
    ]
  },
  'Smart casual': {
    top: [
      ['Fine-knit sweater', 'Formal sweater', 'Polo shirt', 'Midi dress', 'Wrap dress', 'Shirt dress', 'Maxi dress'],
      ['Silk blouse', 'Formal shirt', 'Plain T-shirt', 'Sheath dress'],
      ['Graphic T-shirt']
    ],
    bottom: [
      ['Chinos', 'Skinny jeans', 'Straight-leg jeans', 'Midi skirt', 'No separate bottom (dress)'],
      ['Suit trousers', 'Pencil skirt', 'Wide-leg jeans'],
      ['Joggers']
    ],
    layer: [
      ['Fine-knit cardigan', 'Cardigan', 'Denim jacket', 'No layer'],
      ['Matching suit jacket'],
      ['Hoodie']
    ],
    shoes: [
      ['Leather loafers', 'Ballet flats', 'Dress boots', 'Clean sneakers'],
      ['Oxfords', 'Formal heels', 'Casual sneakers'],
      ['Sandals']
    ],
    accessories: [
      ['Diamond Necklace', 'Formal Dress Belt', 'Leather Bracelet', 'Leather Dress Belt', "Men's Leather Watch", 'Pearl Earrings', 'Pink Lightning Earrings', 'Smiley Bracelet', 'Sports Watch', "Women's Leather Watch", 'No accessories'],
      ['Pizza and Taco Tie', 'Tie'],
      ['Sterling Silver Cuff Links and Tie Bar']
    ],
    bag: [
      ['Structured Leather Tote', 'Minimalist Leather Tote', 'Everyday Canvas Tote', 'Canvas Tote', 'Top-Handle Bag', 'Crossbody Bag', 'Crossbody Sling Bag', 'Minimalist Backpack', 'No bag'],
      ['Structured Briefcase', 'Executive Briefcase', 'Structured Laptop Bag', 'Slim Messenger Bag', 'Canvas Messenger Bag'],
      ['Professional Laptop Backpack', 'Casual Backpack', 'Portfolio Bag']
    ]
  },
  'Workplace casual': {
    top: [
      ['Formal sweater', 'Polo shirt', 'Plain T-shirt', 'Shirt dress', 'Midi dress'],
      ['Formal shirt', 'Silk blouse', 'Fine-knit sweater', 'Graphic T-shirt', 'Sheath dress', 'Wrap dress', 'Maxi dress'],
      []
    ],
    bottom: [
      ['Chinos', 'Skinny jeans', 'Wide-leg jeans', 'Straight-leg jeans', 'No separate bottom (dress)'],
      ['Suit trousers', 'Midi skirt', 'Joggers'],
      ['Pencil skirt']
    ],
    layer: [
      ['Fine-knit cardigan', 'Cardigan', 'Denim jacket', 'No layer', 'Hoodie'],
      ['Matching suit jacket'],
      []
    ],
    shoes: [
      ['Leather loafers', 'Ballet flats', 'Clean sneakers', 'Casual sneakers'],
      ['Oxfords', 'Formal heels', 'Dress boots', 'Sandals'],
      []
    ],
    accessories: [
      ['Diamond Necklace', 'Formal Dress Belt', 'Leather Bracelet', 'Leather Dress Belt', "Men's Leather Watch", 'Pearl Earrings', 'Pink Lightning Earrings', 'Pizza and Taco Tie', 'Smiley Bracelet', 'Sports Watch', "Women's Leather Watch", 'No accessories'],
      ['Tie'],
      ['Sterling Silver Cuff Links and Tie Bar']
    ],
    bag: [
      ['Everyday Canvas Tote', 'Canvas Tote', 'Canvas Messenger Bag', 'Professional Laptop Backpack', 'Minimalist Backpack', 'Casual Backpack', 'Crossbody Bag', 'Crossbody Sling Bag', 'No bag'],
      ['Structured Leather Tote', 'Minimalist Leather Tote', 'Top-Handle Bag', 'Slim Messenger Bag', 'Portfolio Bag'],
      ['Structured Briefcase', 'Executive Briefcase', 'Structured Laptop Bag']
    ]
  }
};

const screen = document.querySelector('#screen');

function availableChoices(key) {
  let options = choices[key];
  if (key === 'dress') {
    return choices.top.filter(([name]) => dressNames.includes(name));
  }
  if (key === 'bag' && state.style !== 'Gender-neutral styling') {
    const direction = state.style === 'Masculine styling' ? 'masculine' : 'feminine';
    options = options.filter(([name]) => ['neutral', direction].includes(bagAudience[name]));
  }
  if (key === 'accessories' && state.style === 'Masculine styling') {
    options = options.filter(([name]) => !['Diamond Necklace', 'Pearl Earrings', 'Pink Lightning Earrings', "Women's Leather Watch"].includes(name));
  }
  if (key === 'accessories' && state.style === 'Feminine styling') {
    options = options.filter(([name]) => name !== "Men's Leather Watch");
  }
  if (state.style === 'Masculine styling') {
    const excluded = {
      top: ['Silk blouse', "Women's Formal Sweater", ...dressNames],
      bottom: ['Pencil skirt', 'Midi skirt', 'No separate bottom (dress)'],
      shoes: ['Formal heels', 'Ballet flats']
    };
    options = options.filter(([name]) => !(excluded[key] || []).includes(name));
    if (key === 'bottom') {
      options = options.map(([name, description]) => name === 'Wide-leg jeans'
        ? ['Straight-leg jeans', 'Classic straight fit in black denim']
        : [name, description]);
    }
  }
  if (key === 'top' && state.style === 'Feminine styling') {
    options = options.filter(([name]) => name !== "Men's Formal Sweater");
  }
  return options;
}

function nav() {
  document.querySelector('#step-nav').innerHTML = steps.map((step, index) => `
    <button class="nav-item ${state.step === index ? 'active' : ''} ${state.step > index ? 'done' : ''}" data-step="${index}" ${state.step !== index && ![0, 2, 7].includes(index) ? 'disabled aria-disabled="true"' : ''}>
      <span class="nav-num">${index + 1}</span>
      <span>${step}</span>
    </button>
  `).join('');

  document.querySelectorAll('.nav-item').forEach(button => {
    button.onclick = () => {
      const destination = Number(button.dataset.step);
      if (destination === state.step || [0, 2, 7].includes(destination)) go(destination);
    };
  });
}

function progress() {
  document.querySelector('#progress-label')?.remove();
  document.querySelector('#step-kicker').textContent = `STEP ${state.step + 1} OF ${steps.length}`;
  document.querySelector('#progress-fill').style.width = `${((state.step + 1) / steps.length) * 100}%`;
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
      <h1 class="title">Dress for the<br>room you're walking into.</h1>
      <p class="lede">Learn how to make thoughtful outfit choices for interviews, networking events, and the everyday workplace. No guesswork. Just practical guidance you can use.</p>
      <div class="btn-row"><button class="btn btn-primary" onclick="go(1)">Start <span aria-hidden="true">→</span></button></div>
    </div>
    <div class="intro-art"><div class="intro-product-collage">${collagePiece('Formal shirt', 'hero-item')}${collagePiece('Pencil skirt', 'hero-item')}${collagePiece('Sheath dress', 'hero-item')}</div></div>
  </div>`;
}

function masteredScreen() {
  const mastered = categories.filter(([name]) => masteredStyles.has(name));
  return `<section id="mastered-styles" class="mastered-section" aria-labelledby="mastered-heading">
    <div class="mastered-heading"><div><h2 id="mastered-heading">Mastered Styles</h2></div><span class="mastered-count">${mastered.length}/${categories.length}</span></div>
    ${mastered.length
      ? `<div class="mastered-list">${mastered.map(([name]) => {
        const outfit = masteredOutfits[name];
        const items = outfit?.items || [];
        const outfitContent = items.length
          ? `<div class="mastered-outfit">${items.map((item, index) => {
            const filterId = `mastered-${categories.findIndex(([categoryName]) => categoryName === name)}-${index}`;
            const imageFilter = item.color ? `style="filter:url(#${filterId})"` : '';
            const filterDef = item.color
              ? `<svg class="tint-filter-defs" aria-hidden="true"><defs><filter id="${filterId}" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="${tintMatrix(item.color)}"></feColorMatrix></filter></defs></svg>`
              : '';
            return `<div class="mastered-outfit-piece">${item.image ? `<img src="${item.image}" alt="${item.name}" ${imageFilter}>` : ''}<span>${item.name}</span>${filterDef}</div>`;
          }).join('')}</div>`
          : '<p class="mastered-no-outfit">Outfit example not saved for this earlier mastery.</p>';
        return `<article class="mastered-style"><div class="mastered-style-heading"><b>${name}</b><span class="mastered-status">Mastered</span></div>${outfitContent}</article>`;
      }).join('')}</div>`
      : '<p class="mastered-empty">No styles have been mastered yet. Keep styling to become an expert!</p>'}
  </section>
  <div class="bottom-actions"><button class="text-btn" onclick="go(6)">← Back to Results</button><button class="btn btn-primary" onclick="restart()">Practice another dress code <span>→</span></button></div>`;
}

function styleScreen() {
  const options = [
    'Masculine styling',
    'Feminine styling',
    'Gender-neutral styling'
  ];
  return `<div class="section-head"><div><h1 class="title">How would you like to explore the looks?</h1></div></div>
    <div class="category-grid">${options.map(name => `
      <button class="category-card style-direction-card ${state.style === name ? 'selected' : ''}" type="button" aria-pressed="${state.style === name}" onclick="pick('style','${name}')">
        <h3>${name}</h3>
      </button>`).join('')}
    </div>
    <div class="bottom-actions"><button class="text-btn" onclick="go(0)">← Back</button><button class="btn btn-primary" type="button" onclick="continueToCategory()" ${state.style ? '' : 'disabled'}>Choose a dress code <span>→</span></button></div>`;
}

function continueToCategory() {
  if (!state.style) return;
  go(2);
}

function categoryScreen() {
  return `<div class="section-head"><div><h1 class="title">Pick a dress code.</h1></div></div>
    <div class="category-grid">${categories.map(([name, description]) => `
      <button class="category-card dress-code-card ${state.category === name ? 'selected' : ''}" type="button" aria-pressed="${state.category === name}" onclick="pick('category','${name}')">
        <h3>${name}</h3><p>${description}</p>
      </button>`).join('')}
    </div>
    <div class="scenario-band"><b>Dress Code Note:</b> Workplace expectations vary. The lesson scores against common guidelines; when in doubt, check your team’s norms.</div>
    <div class="bottom-actions"><button class="text-btn" onclick="go(1)">← Change styling</button><button class="btn btn-primary" type="button" onclick="continueToBuild()" ${state.category ? '' : 'disabled'}>Build an outfit <span>→</span></button></div>`;
}

function continueToBuild() {
  if (!state.category) return;
  go(3);
}

function group(label, key, options, hint) {
  const showItemImages = ['top', 'bottom', 'layer', 'shoes', 'accessories', 'bag'].includes(key);
  const hasSelection = Boolean(state[key]);
  return `<div class="choice-group choice-group-${key}">
    <div class="group-label"><b>${label}</b><button class="clear-choice" type="button" onclick="clearChoice('${key}')" ${hasSelection ? '' : 'disabled'}>Clear</button></div>
    <div class="choice-row">${options.map(([name, description]) => {
      const hasPhotoChoice = showItemImages;
      const photo = hasPhotoChoice ? imagePath(name) : '';
      const displayName = choiceDisplayName(name);
      const photoClass = `outfit-photo-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;
      const productImageClass = name === 'Sandals' && state.style !== 'Feminine styling' ? 'mens-sandal-choice' : '';
      const imageClass = hasPhotoChoice ? `choice-with-image ${photo ? '' : 'choice-image-missing'}` : '';
      const visual = hasPhotoChoice
        ? `${photo ? `<img class="choice-image ${photoClass} ${productImageClass}" src="${photo}" alt="" onerror="this.hidden=true; this.closest('.choice').classList.add('choice-image-missing')">` : ''}<span class="choice-image-placeholder" aria-hidden="true">Image unavailable</span>`
        : '';
      const choiceValue = name.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
      return `<button class="choice ${imageClass} ${state[key] === name ? 'selected' : ''}" aria-pressed="${state[key] === name}" data-choice-key="${key}" data-choice-value="${choiceValue}">
        ${visual}
        <span class="choice-name">${displayName}</span>
        ${showItemImages ? '' : `<span class="choice-desc">${description}</span>`}
      </button>`;
    }).join('')}
    </div>
  </div>`;
}

function choiceDisplayName(name) {
  if (name === "Men's Formal Sweater") return 'Classic Cable-Knit Sweater';
  if (name === "Women's Formal Sweater") return 'Braided Cable-Knit Sweater';
  if (name === "Women's Leather Watch") return 'Leather Watch';
  return name;
}

function imagePath(name) {
  const uploadedPhotos = {
    'Formal shirt': 'Formal Shirt Background Removed.png',
    'Silk blouse': 'Silk Blouse Background Removed.png',
    'Fine-knit sweater': 'Fine-Knit Top Background Removed.png',
    "Men's Formal Sweater": "Men's Sweater Background Removed.png",
    "Women's Formal Sweater": "Women's Knit-Top Background Removed.png",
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
    'Maxi dress': "Women's Maxi Dress Background Removed.png",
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
    "Women's Leather Watch": "Women's Leather Watch Background Removed.png",
    'Slim Messenger Bag': 'Gender-Neutral Slim Messenger Bag Background Removed.png',
    'Professional Laptop Backpack': "Men's Professional Laptop Backpack Background Removed.png",
    'Crossbody Bag': "Women's Crossbody Bag Background Removed.png",
    'Canvas Messenger Bag': "Men's Canvas Messenger Bag Background Removed.png",
    'Minimalist Backpack': 'Gender-Neutral Minimalist Backpack Background Removed.png',
    'Crossbody Sling Bag': 'Gender-Neutral Crossbody Sling Bag Background Removed.png',
    'Portfolio Bag': "Men's Portfolio Bag Background Removed.png",
    'Structured Briefcase': "Women's Structured Briefcase Background Removed.png",
    'Structured Leather Tote': "Women's Stuctured Leather Tote Background Removed.png",
    'Canvas Tote': 'Gender-Neutral Canvas Tote Background Removed.png',
    'Minimalist Leather Tote': 'Gender-Neutral Minimalist Leather Tote Background Removed.png',
    'Executive Briefcase': "Men's Structured Briefcase Background Removed.png",
    'Top-Handle Bag': "Women's Top-Handle Bag Background Removed.png",
    'Everyday Canvas Tote': "Women's Canvas Tote Background Removed.png",
    'Casual Backpack': "Men's Casual Backpack Background Removed.png",
    'Structured Laptop Bag': 'Gender-Neutral Structured Laptop Bag Background Removed.png'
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

  if (name === "Men's Formal Sweater") {
    return encodeURI("Clothing Images/Men's Sweater Background Removed.png");
  }

  if (name === "Women's Formal Sweater") {
    return encodeURI("Clothing Images/Women's Knit-Top Background Removed.png");
  }

  if (name === 'Fine-knit sweater') {
    if (state.style === 'Feminine styling') {
      return encodeURI("Clothing Images/Women's Fine-Knit Sweater Background Removed.png");
    }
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
    ? `<img class="${photoClass}" src="${photo}" alt="${choiceDisplayName(name)}" ${imageStyle} onerror="this.style.display='none'; this.parentElement.classList.add('photo-missing')">`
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
    state.bottom && state.bottom !== 'No separate bottom (dress)' ? collagePiece(state.bottom, 'piece-bottom', 'bottom') : '',
    collagePiece(state.shoes, 'piece-shoes', 'shoes'),
    ...(state.accessories || []).map(name => collagePiece(name, 'piece-accessory', accessoryColorKey(name))),
    state.bag !== 'No bag' ? collagePiece(state.bag, 'piece-bag', 'bag') : ''
  ].filter(Boolean);
  const extras = (state.accessories || []).length + (state.bag && state.bag !== 'No bag' ? 1 : 0);
  const previewRows = isDress
    ? Math.max(state.shoes ? 2 : 1, 2 + Math.ceil(extras / 2))
    : Math.max(3, 3 + Math.ceil(extras / 2));
  const compactViewport = window.innerWidth <= 600;
  const boardHeight = Math.min(window.innerHeight * (compactViewport ? 0.62 : 0.68), compactViewport ? 480 : 600);
  const imageHeight = Math.max(54, Math.min(180, Math.floor((boardHeight / previewRows) * 0.88)));
  const layerClass = state.layer && state.layer !== 'No layer' ? 'has-layer' : '';
  const dressClass = isDress ? 'has-dress' : '';
  const styleClass = state.style === 'Masculine styling' ? 'mens-style' : '';
  return `<aside class="preview-card">
    <div class="preview-top"><span>YOUR OUTFIT</span></div>
    <div class="outfit-collage ${layerClass} ${dressClass} ${styleClass}" style="--preview-rows:${previewRows};--preview-image-height:${imageHeight}px">${pieces.join('') || '<div class="collage-empty">Choose clothing pieces to start your collage.</div>'}</div>
    <div class="look-caption"><b>${state.category.replace(/\b\w/g, letter => letter.toUpperCase())}</b></div>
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
  const displayName = choiceDisplayName(name);
  const photo = imagePath(name);
  const photoClass = `outfit-photo-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;
  const color = state.pieceColors[key];
  const selected = state.activeColorPiece === key ? ' is-active' : '';
  const image = photo
    ? `<img id="piece-image-${key}" class="${photoClass}" src="${photo}" alt="" ${color ? `style="filter:url(#tint-${key})"` : ''} onerror="this.hidden=true; this.nextElementSibling.hidden=false">`
    : '';
  const placeholder = `<span id="piece-placeholder-${key}" class="personal-piece-placeholder" ${photo ? 'hidden' : ''} ${color ? `style="color:${color}"` : ''} aria-hidden="true"></span>`;
  const filter = `<filter id="tint-${key}" color-interpolation-filters="sRGB"><feColorMatrix id="tint-matrix-${key}" type="matrix" values="${tintMatrix(color || '#ffffff')}" /></filter>`;
  const picker = state.activeColorPiece === key
    ? `<div class="inline-color-picker"><label for="color-input-${key}">COLOR</label><input id="color-input-${key}" type="color" value="${color || '#f4ca62'}" aria-label="Choose any color for ${name}" oninput="changePieceColor('${key}',this.value)"><code id="piece-color-value">${(color || '#f4ca62').toUpperCase()}</code><button class="color-reset" type="button" onclick="resetPieceColor('${key}')">Reset</button></div>`
    : '';
  return `<div class="personal-piece-row ${className}${selected}">
    <button class="personal-piece${selected}" type="button" aria-label="Change color of ${name}" aria-pressed="${Boolean(selected)}" onclick="selectColorPiece('${key}')">
      ${image}${placeholder}<span class="personal-piece-name">${displayName}</span>
      <svg class="tint-filter-defs" aria-hidden="true"><defs>${filter}</defs></svg>
    </button>${picker}
  </div>`;
}

function personalOutfit() {
  const isDress = dressNames.includes(state.top);
  return [
    personalPiece('top', state.top, isDress ? 'piece-dress' : 'piece-top'),
    state.bottom && state.bottom !== 'No separate bottom (dress)' ? personalPiece('bottom', state.bottom, 'piece-bottom') : '',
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
  const displayName = choiceDisplayName(name);
  const selected = key === 'accessories'
    ? (state.accessories || []).includes(name)
    : state[key] === name;
  const photo = imagePath(name);
  const hasSelection = key === 'accessories'
    ? (state.accessories || []).length > 0
    : Boolean(state[key]);
  const selectedAccessories = key === 'accessories' && state.accessories?.length
    ? `<div class="selected-accessories"><b>In your outfit</b><span>${state.accessories.map(itemName => `<span class="selected-accessory">${itemName}</span>`).join('')}</span></div>`
    : '';
  const railValue = name.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
  return `<aside class="personal-rail">
    <div class="personal-rail-head"><h2>${title}</h2></div>
    <div class="rail-picker-controls">
      <button class="rail-arrow" type="button" aria-label="Previous ${title.toLowerCase()} choice" data-rail-action="scroll" data-rail-key="${key}" data-rail-direction="-1">⌃</button>
      <button class="rail-option ${selected ? 'selected' : ''}" type="button" aria-pressed="${selected}" data-rail-action="select" data-rail-key="${key}" data-rail-value="${railValue}">
        <span class="rail-option-image ${photo ? 'has-photo' : ''}">${photo ? `<img src="${photo}" alt="${name}">` : ''}</span>
        <span class="rail-option-name">${displayName}</span>
      </button>
      <button class="rail-arrow" type="button" aria-label="Next ${title.toLowerCase()} choice" data-rail-action="scroll" data-rail-key="${key}" data-rail-direction="1">⌄</button>
      <span class="rail-count">${index + 1} / ${options.length}</span>
    </div>
    <div class="personal-rail-footer">${selectedAccessories}<button class="clear-choice" type="button" onclick="clearChoice('${key}')" ${hasSelection ? '' : 'disabled'}>Clear</button></div>
  </aside>`;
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

function resetPieceColor(key) {
  delete state.pieceColors[key];
  render();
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
  return `<div class="section-head"><div><h1 class="title">Build the outfit.</h1></div></div>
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
  const missing = ['top', 'shoes'].filter(key => !state[key]);
  if (!dressNames.includes(state.top) && !state.bottom) missing.push('bottom');
  if (missing.length) return;
  go(4);
}

function personal() {
  const pieces = [
    ['top', state.top],
    ['bottom', state.bottom],
    ['layer', state.layer],
    ['shoes', state.shoes],
    ...(state.accessories || []).map(name => [accessoryColorKey(name), name]),
    ['bag', state.bag]
  ].filter(([, name]) => name && !['No separate bottom (dress)', 'No layer', 'No accessories', 'No bag'].includes(name));
  if (state.activeColorPiece && !pieces.some(([key]) => key === state.activeColorPiece)) state.activeColorPiece = null;
  return `<div class="section-head"><div><h1 class="title">Make it your own.</h1></div></div>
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
  go(5);
}

function hexToHsl(hex) {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
        break;
      case g:
        h = ((b - r) / d + 2) / 6;
        break;
      default:
        h = ((r - g) / d + 4) / 6;
    }
  }
  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100)
  };
}

function hueDistance(a, b) {
  const diff = Math.abs(a - b) % 360;
  return diff > 180 ? 360 - diff : diff;
}

function activeOutfitPieces() {
  return [
    ['top', state.top],
    ['bottom', dressNames.includes(state.top) ? null : state.bottom],
    ['layer', state.layer && state.layer !== 'No layer' ? state.layer : null],
    ['shoes', state.shoes],
    ...(state.accessories || []).map(name => [accessoryColorKey(name), name]),
    ['bag', state.bag && state.bag !== 'No bag' ? state.bag : null]
  ].filter(([, name]) => name && name !== 'No separate bottom (dress)');
}

function formatColorKeyLabel(key) {
  if (key.startsWith('accessory-')) {
    const match = (state.accessories || []).find(name => accessoryColorKey(name) === key);
    return match || key.replace('accessory-', '');
  }
  const labels = {
    top: choiceDisplayName(state.top) || 'Top',
    bottom: state.bottom || 'Bottom',
    layer: state.layer || 'Layer',
    shoes: state.shoes || 'Shoes',
    bag: state.bag || 'Bag'
  };
  return labels[key] || key;
}

function review() {
  const rows = [
    ['Styling direction', state.style, 1],
    ['Dress code', state.category, 2],
    ['Top', choiceDisplayName(state.top), 3],
    ['Bottom', dressNames.includes(state.top) && !state.bottom ? 'Included in dress' : state.bottom, 3],
    ['Layer', state.layer || 'None selected', 3],
    ['Shoes', state.shoes, 3],
    ['Accessories', state.accessories?.length ? state.accessories.join(', ') : 'None selected', 4],
    ['Bag', state.bag || 'None selected', 4]
  ];
  const customColors = Object.entries(state.pieceColors)
    .map(([key, color]) => `${formatColorKeyLabel(key)}: ${color.toUpperCase()}`)
    .join(' · ');
  if (customColors) rows.splice(6, 0, ['Custom piece colors', customColors, 4]);
  return `<div class="section-head"><div><h1 class="title">Review your choices.</h1></div></div>
    <div class="review-grid"><div class="review-list">${rows.map(([label, value, destination]) => `
      <div class="review-row"><div><label>${label}</label><b>${value}</b></div><button class="edit-btn" onclick="go(${destination})">Edit</button></div>`).join('')}
    </div><div>${preview()}</div></div>
    <div class="bottom-actions"><button class="text-btn" onclick="go(4)">← Keep styling</button><button class="btn btn-primary" onclick="go(6)">Score my outfit <span>→</span></button></div>`;
}

function evaluateAccessories(ideal, acceptable) {
  const selections = state.accessories || [];
  if (!selections.length) {
    const baseLevel = ideal.includes('No accessories') ? 'correct' : acceptable.includes('No accessories') ? 'partial' : 'wrong';
    const basePoints = baseLevel === 'correct' ? weights.accessories : baseLevel === 'partial' ? Math.round(weights.accessories * 0.55) : 0;
    return {
      key: 'accessories',
      choice: 'No accessories',
      level: baseLevel,
      points: basePoints,
      weight: weights.accessories,
      status: baseLevel === 'correct' ? 'Right for this dress code' : baseLevel === 'partial' ? 'Could work' : 'Not a fit',
      explanation: baseLevel === 'correct'
        ? `Keeping accessories minimal works well for ${state.category.toLowerCase()}.`
        : `Adding a simple piece like ${ideal[0]} elevates ${state.category.toLowerCase()}.`
    };
  }

  const fractions = selections.map(name => (ideal.includes(name) ? 1 : acceptable.includes(name) ? 0.55 : 0));
  let multiplier = 1;
  const notes = [];

  if (selections.length > 3) {
    multiplier -= 0.25;
    notes.push('More than 3 accessories can feel cluttered—try editing down to 2 or 3.');
  }

  const watchCount = selections.filter(name => name.includes('Watch')).length;
  const beltCount = selections.filter(name => name.includes('Belt')).length;
  const earringCount = selections.filter(name => name.includes('Earrings')).length;
  const tieCount = selections.filter(name => name.includes('Tie') && !name.includes('Tie Bar')).length;

  if (watchCount > 1 || beltCount > 1 || earringCount > 1 || tieCount > 1) {
    multiplier -= 0.35;
    notes.push('Avoid doubling up on the same accessory type (such as two watches or two belts).');
  }

  const hasTie = selections.some(name => ['Tie', 'Pizza and Taco Tie'].includes(name));
  const collaredTops = ['Formal shirt', 'Polo shirt', 'Shirt dress'];
  if (hasTie && !collaredTops.includes(state.top)) {
    multiplier -= 0.35;
    notes.push('A tie needs a collared shirt (like a Formal shirt or Polo shirt) to sit properly.');
  }

  if (selections.includes('Sterling Silver Cuff Links and Tie Bar') && state.top !== 'Formal shirt') {
    multiplier -= 0.3;
    notes.push('Cuff links and a tie bar are designed for a formal button-down shirt.');
  }

  const rawAvg = fractions.reduce((sum, f) => sum + f, 0) / fractions.length;
  const finalFraction = Math.max(0, Math.min(1, rawAvg * Math.max(0.25, multiplier)));
  const points = Math.round(weights.accessories * finalFraction);

  let level = 'wrong';
  if (finalFraction >= 0.92 && fractions.every(f => f === 1)) level = 'correct';
  else if (finalFraction >= 0.45) level = 'partial';

  const status = level === 'correct' ? 'Right for this dress code' : level === 'partial' ? 'Could work' : 'Not a fit';
  const defaultTip = level === 'correct'
    ? `Your accessories are well-balanced and fit ${state.category.toLowerCase()}.`
    : level === 'partial'
      ? `These accessories can work, though ${ideal[0]} is a more typical choice here.`
      : `One or more accessories clash with ${state.category.toLowerCase()}. Try ${ideal[0]} instead.`;

  return {
    key: 'accessories',
    choice: selections.join(', '),
    level,
    points,
    weight: weights.accessories,
    status,
    explanation: notes.length ? notes.join(' ') : defaultTip
  };
}

function evaluateColorHarmony() {
  const pieces = activeOutfitPieces();
  const coloredPieces = pieces
    .filter(([key]) => state.pieceColors[key])
    .map(([key, name]) => ({
      key,
      name,
      label: formatColorKeyLabel(key),
      hex: state.pieceColors[key],
      hsl: hexToHsl(state.pieceColors[key])
    }));

  if (!coloredPieces.length) {
    return {
      key: 'colorHarmony',
      choice: 'Original catalog palette',
      level: 'correct',
      points: weights.colorHarmony,
      weight: weights.colorHarmony,
      status: 'Right for this dress code',
      explanation: 'Balanced, classic tones with no clashing accents.'
    };
  }

  let penalty = 0;
  const notes = [];
  const isFormal = ['Business formal', 'Business professional'].includes(state.category);

  // 1. Suit jacket & suit trousers color match check
  if (state.layer === 'Matching suit jacket' && state.bottom === 'Suit trousers') {
    const jacketHex = state.pieceColors.layer;
    const trouserHex = state.pieceColors.bottom;
    if (Boolean(jacketHex) !== Boolean(trouserHex)) {
      penalty += 0.45;
      notes.push('A matching suit jacket and suit trousers should stay the same color—recolor both or reset one.');
    } else if (jacketHex && trouserHex) {
      const j = hexToHsl(jacketHex);
      const t = hexToHsl(trouserHex);
      if (hueDistance(j.h, t.h) > 15 || Math.abs(j.l - t.l) > 12 || Math.abs(j.s - t.s) > 18) {
        penalty += 0.45;
        notes.push('Your suit jacket and suit trousers have mismatched colors; keep a matching suit uniform in hue and tone.');
      }
    }
  }

  // 2. Formality vs. saturation check
  const brightGarments = coloredPieces.filter(item => {
    const isAccessory = item.key.startsWith('accessory-');
    return !isAccessory && item.hsl.s > 60 && item.hsl.l >= 30 && item.hsl.l <= 78;
  });

  if (isFormal && brightGarments.length > 0) {
    penalty += 0.45 * brightGarments.length;
    notes.push(`${brightGarments[0].label} is too bright for ${state.category.toLowerCase()}—stick to muted neutrals or deep, low-saturation tones.`);
  } else if (!isFormal && brightGarments.length >= 3) {
    penalty += 0.35;
    notes.push('Three or more bright colors compete with each other—anchor the look with neutrals and keep 1–2 accent pieces.');
  }

  // 3. Hue cohesion across all colored pieces (S > 28% counts as a chromatic hue)
  const chromatic = coloredPieces.filter(item => item.hsl.s > 28 && item.hsl.l > 14 && item.hsl.l < 90);
  const distinctHueGroups = [];
  for (const item of chromatic) {
    if (!distinctHueGroups.some(groupHue => hueDistance(groupHue, item.hsl.h) <= 35)) {
      distinctHueGroups.push(item.hsl.h);
    }
  }
  if (distinctHueGroups.length >= 3) {
    penalty += 0.4;
    notes.push('Too many competing hues across your pieces—stick to one main color family plus neutrals.');
  }

  // 4. Low-contrast identical top & bottom (non-suit)
  if (state.pieceColors.top && state.pieceColors.bottom && state.bottom !== 'Suit trousers') {
    const topHsl = hexToHsl(state.pieceColors.top);
    const botHsl = hexToHsl(state.pieceColors.bottom);
    if (hueDistance(topHsl.h, botHsl.h) <= 12 && Math.abs(topHsl.l - botHsl.l) <= 8 && Math.abs(topHsl.s - botHsl.s) <= 12) {
      penalty += 0.25;
      notes.push('Your top and bottom are nearly identical in tone—vary their lightness for cleaner visual contrast.');
    }
  }

  const ratio = Math.max(0, 1 - penalty);
  const points = Math.round(weights.colorHarmony * ratio);
  const level = ratio >= 0.9 ? 'correct' : ratio >= 0.45 ? 'partial' : 'wrong';
  const status = level === 'correct' ? 'Right for this dress code' : level === 'partial' ? 'Could work' : 'Not a fit';
  const choiceSummary = coloredPieces.map(item => `${item.label} (${item.hex.toUpperCase()})`).join(', ');

  return {
    key: 'colorHarmony',
    choice: choiceSummary,
    level,
    points,
    weight: weights.colorHarmony,
    status,
    explanation: notes.length
      ? notes.join(' ')
      : `Your custom colors harmonize well and fit ${state.category.toLowerCase()} expectations.`
  };
}

function evaluate() {
  const profile = rubric[state.category];
  const slotEvaluations = ['top', 'bottom', 'layer', 'shoes', 'accessories', 'bag'].map(key => {
    const [ideal, acceptable] = profile[key];

    if (key === 'accessories') {
      return evaluateAccessories(ideal, acceptable);
    }

    const rawScoringChoice = state[key];
    const scoringChoice = key === 'top' && ["Men's Formal Sweater", "Women's Formal Sweater"].includes(rawScoringChoice)
      ? 'Formal sweater'
      : key === 'bottom' && dressNames.includes(state.top) && !state.bottom
        ? 'No separate bottom (dress)'
        : key === 'layer' && !state.layer
          ? 'No layer'
          : key === 'bag' && !state.bag
            ? 'No bag'
          : state[key];

    const choice = key === 'bottom' && dressNames.includes(state.top) && !state.bottom
      ? 'Included in dress'
      : key === 'layer' && !state.layer
        ? 'No layer'
        : state[key] || 'Nothing selected';

    let level = 'wrong';
    let points = 0;
    let status = 'Not a fit';

    if (ideal.includes(scoringChoice)) {
      level = 'correct';
      points = weights[key];
      status = 'Right for this dress code';
    } else if (acceptable.includes(scoringChoice)) {
      level = 'partial';
      points = Math.round(weights[key] * 0.55);
      status = 'Could work';
    }

    const explanation = level === 'correct'
      ? `Strong match for ${state.category.toLowerCase()}.`
      : level === 'partial'
        ? `This can work in some workplaces, but ${ideal[0]} is a more typical choice here.`
        : `Usually outside the expected range for ${state.category.toLowerCase()}. Try ${ideal[0]} instead.`;

    return {
      key,
      choice: choiceDisplayName(choice),
      level,
      points,
      weight: weights[key],
      status,
      explanation
    };
  });

  return [...slotEvaluations, evaluateColorHarmony()];
}

function results() {
  const evaluations = evaluate();
  const score = evaluations.reduce((total, item) => total + item.points, 0);
  const dressKeys = ['top', 'bottom', 'layer', 'shoes'];
  const finishKeys = ['accessories', 'bag', 'colorHarmony'];
  const dressScore = evaluations.filter(item => dressKeys.includes(item.key)).reduce((sum, item) => sum + item.points, 0);
  const finishScore = evaluations.filter(item => finishKeys.includes(item.key)).reduce((sum, item) => sum + item.points, 0);
  const flagged = evaluations.filter(item => item.level !== 'correct').length;

  if (score === 100) saveMasteredStyle(state.category);

  const title = score === 100 ? 'Every choice and color fits the dress code.' : 'Here’s what to adjust.';
  const nextStep = evaluations.find(item => item.level !== 'correct');
  const nextPractice = score === 100
    ? `You matched every piece and color to ${state.category.toLowerCase()}. Try another dress code and see what changes.`
    : nextStep.key === 'colorHarmony'
      ? `Review your color palette: ${nextStep.explanation}`
      : `Start with your ${nextStep.key}: try ${rubric[state.category][nextStep.key][0][0]}. Then review the remaining flagged choices.`;

  const keyLabels = {
    top: 'Top',
    bottom: 'Bottom',
    layer: 'Layer',
    shoes: 'Shoes',
    accessories: 'Accessories',
    bag: 'Bag',
    colorHarmony: 'Color harmony'
  };

  return `<div class="score-head"><div class="score-ring" style="--score-deg:${score * 3.6}deg"><div><strong>${score}</strong><span>OUT OF 100</span></div></div>
      <div><h1 class="title">${title}</h1><p class="lede">Each outfit piece and custom color was checked against ${state.category.toLowerCase()} guidelines. A perfect score requires every choice and color to fit.</p></div>
    </div>
    <div class="score-grid">
      <article class="score-card"><div class="score-card-top"><h3>Clothing and shoes</h3></div><strong>${dressScore} / 58</strong><p>Fit of your top, bottom, layer, and shoes.</p></article>
      <article class="score-card"><div class="score-card-top"><h3>Finishing &amp; color</h3></div><strong>${finishScore} / 42</strong><p>Accessories, bag, and color harmony.</p></article>
      <article class="score-card"><div class="score-card-top"><h3>Choices to revisit</h3></div><strong>${flagged}</strong><p>${evaluations.filter(item => item.level === 'wrong').length} not a fit · ${evaluations.filter(item => item.level === 'partial').length} could work</p></article>
    </div>
    <div class="feedback-list" aria-label="Feedback for each outfit choice">
      ${evaluations.map(item => `<div class="feedback-row">
        <div class="feedback-copy"><label>${keyLabels[item.key] || item.key}</label><b>${item.choice}</b><p>${item.explanation}</p></div>
        <span class="feedback-status ${item.level}">${item.status}</span>
      </div>`).join('')}
    </div>
    <div class="feedback-box"><div><b>Your next practice idea</b><p>${nextPractice}</p></div></div>
    <div class="score-actions"><button class="btn btn-primary" onclick="restart()">Practice another dress code <span>→</span></button><button class="btn btn-quiet" onclick="go(5)">Review my outfit</button><button class="btn btn-quiet" onclick="goToMasteredStyles()">Mastered Styles</button></div>`;
}

function restart() {
  state.step = 2;
  state.category = null;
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
  if (key === 'bottom' && dressNames.includes(state.top)) {
    state.top = null;
    delete state.pieceColors.top;
    if (state.activeColorPiece === 'top') state.activeColorPiece = null;
  }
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
  screen.querySelectorAll('[data-choice-key]').forEach(button => {
    button.addEventListener('click', () => pick(button.dataset.choiceKey, button.dataset.choiceValue));
  });
}

document.addEventListener('click', event => {
  if (state.step !== 4 || !state.activeColorPiece) return;
  if (event.target.closest('.personal-piece-row')) return;
  state.activeColorPiece = null;
  render();
});

document.querySelector('#step-nav-toggle').addEventListener('click', event => {
  const button = event.currentTarget;
  const topbar = document.querySelector('.topbar');
  const collapsed = topbar.classList.toggle('is-collapsed');
  topbar.classList.remove('is-revealed');
  button.setAttribute('aria-expanded', String(!collapsed));
  button.textContent = collapsed ? 'Show Header' : 'Hide Header';
});

document.addEventListener('pointerdown', event => {
  const topbar = document.querySelector('.topbar');
  if (event.pointerType === 'touch' && topbar.classList.contains('is-collapsed') && event.clientY <= 16) {
    topbar.classList.add('is-revealed');
  }
});

progress();
render();
