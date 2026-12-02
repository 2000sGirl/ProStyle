const steps=['The brief','Choose a style','Choose a setting','Build your outfit','Make it your own','Review your look','Your results'];
const state={step:0,style:'Gender-neutral styling',category:'Everyday office',top:'White blouse',bottom:'Tailored trousers',layer:'Structured blazer',palette:'Classic neutrals',shoes:'Loafers',accessories:'Simple jewelry',bag:'Structured tote'};
const choices={
 category:[['Interview','◉','A first impression that feels polished and confident.'],['Networking event','◌','Professional, approachable, and comfortable to move in.'],['Everyday office','⌂','A dependable look for a typical workday.']],
 top:[['White blouse','A crisp, versatile foundation'],['Knit top','Soft structure for a relaxed office'],['Button-down','A classic with a clean collar']],
 bottom:[['Tailored trousers','A polished, reliable choice'],['Midi skirt','Refined and easy to style'],['Dark denim','Only when the setting allows']],
 layer:[['Structured blazer','Adds shape and formality'],['Cardigan','A softer layer for relaxed settings'],['No layer','Keep it simple and light']],
 palette:[['Classic neutrals','Navy · cream · camel'],['Soft contrast','Sage · ivory · taupe'],['A little color','Burgundy · navy · white']],
 shoes:[['Loafers','Polished & walkable'],['Low heels','A little extra formality'],['Clean flats','Comfort-first classic']],
 accessories:[['Simple jewelry','A subtle finishing touch'],['Watch','Understated and useful'],['Keep it minimal','Let the outfit lead']],
 bag:[['Structured tote','Room for your workday'],['Compact satchel','A neat, hands-free option'],['No bag','Travel light']]
};
const topIcons=['▤','◫','▤'], bottomIcons=['▥','▱','▤'], layerIcons=['▧','◩','○'];
const colorMap={'Classic neutrals':['#e6e2d9','#34443c','#303a35'],'Soft contrast':['#e9eadf','#788b78','#7c8174'],'A little color':['#f1e7dd','#31445a','#3c4148']};
const screen=document.querySelector('#screen');let toastTimer;
function nav(){document.querySelector('#step-nav').innerHTML=steps.map((s,i)=>`<button class="nav-item ${state.step===i?'active':''} ${state.step>i?'done':''}" data-step="${i}"><span class="nav-num">${state.step>i?'✓':String(i+1).padStart(2,'0')}</span><span>${s}</span></button>`).join('');document.querySelectorAll('.nav-item').forEach(b=>b.onclick=()=>{const dest=+b.dataset.step;if(dest<=state.step)go(dest);else toast('Finish the current step to continue.')});}
function progress(){document.querySelector('#step-kicker').textContent=`STEP ${String(state.step+1).padStart(2,'0')} OF 07`;document.querySelector('#progress-label').textContent=['Your starting point','Choose your styling direction','Choose your setting','Build the foundation','Add your personal touch','A closer look','Your style results'][state.step];document.querySelector('#progress-fill').style.width=`${(state.step+1)/7*100}%`;document.querySelector('#crumb-step').textContent=steps[state.step].toUpperCase();nav()}
function go(n){state.step=n;progress();render();window.scrollTo({top:0,behavior:'smooth'})}
function toast(msg){const el=document.querySelector('#toast');el.textContent=msg;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2200)}
function intro(){return `<div class="intro"><div class="intro-copy"><div class="eyebrow">A LITTLE MORE CONFIDENCE, EVERY DAY</div><h1 class="title">Dress for the<br>room you're walking into.</h1><p class="lede">Learn how to make thoughtful outfit choices for interviews, networking events, and the everyday workplace. No guesswork. Just practical guidance you can use.</p><div class="btn-row"><button class="btn btn-primary" onclick="go(1)">Start your first lesson <span aria-hidden="true">→</span></button></div><div class="micro-note">A quick, hands-on lesson · About 5 minutes</div></div><div class="intro-art"><div class="art-sun"></div><div class="mannequin"><div class="head"></div><div class="neck"></div><div class="jacket"></div><div class="shirt"></div><div class="pants"><span></span><span></span></div><div class="shoe"></div></div><div class="art-rail"><span>✳</span><span>◒</span><span>⌑</span></div><div class="art-caption">Learn it. Try it. Make it yours.</div></div></div>`}
function styleScreen(){const options=[['Masculine styling','◒'],['Feminine styling','◓'],['Gender-neutral styling','◉']];return `<div class="eyebrow">PERSONALIZE YOUR LESSON</div><div class="section-head"><div><h1 class="title">How would you like to explore the looks?</h1></div></div><div class="category-grid">${options.map(([name,icon])=>`<button class="category-card ${state.style===name?'selected':''}" onclick="pick('style','${name}')"><span class="card-check">✓</span><span class="category-icon">${icon}</span><h3>${name}</h3></button>`).join('')}</div><div class="bottom-actions"><button class="text-btn" onclick="go(0)">← Back</button><button class="btn btn-primary" onclick="go(2)">Choose a setting <span>→</span></button></div>`}
function categoryScreen(){return `<div class="eyebrow">FIRST, THE OCCASION</div><div class="section-head"><div><h1 class="title">Where are you headed?</h1><p class="lede">The right outfit starts with the setting. Choose one to see what the situation calls for.</p></div><span class="scenario-tag">A 3-step lesson</span></div><div class="category-grid">${choices.category.map(([name,icon,desc])=>`<button class="category-card ${state.category===name?'selected':''}" onclick="pick('category','${name}')"><span class="card-check">✓</span><span class="category-icon">${icon}</span><h3>${name}</h3><p>${desc}</p></button>`).join('')}</div><div class="bottom-actions"><button class="text-btn" onclick="go(1)">← Change styling</button><button class="btn btn-primary" onclick="go(3)">Choose clothing <span>→</span></button></div>`}
function scenarioText(){return state.category==='Interview'?'an interview at a growing company':state.category==='Networking event'?'an after-work networking event':'a typical day at your office'}
function group(label,key,list,ico,sub){return `<div class="choice-group"><div class="group-label"><b>${label}</b><span>${sub||'Choose one'}</span></div><div class="choice-row">${list.map(([name,desc],i)=>`<button class="choice ${state[key]===name?'selected':''}" onclick="pick('${key}','${name}')"><span class="choice-emoji">${ico[i%ico.length]}</span><span class="choice-name">${name}</span><span class="choice-desc">${desc}</span></button>`).join('')}</div></div>`}
function preview(){let cols=colorMap[state.palette]||colorMap['Classic neutrals'];return `<aside class="preview-card"><div class="preview-top"><span>YOUR OUTFIT</span><span class="live-badge">LIVE PREVIEW</span></div><div class="look-figure"><div class="mini-figure"><div class="mini-head"></div><div class="mini-neck"></div><div class="mini-top" style="background:${cols[0]}"><span class="mini-layer" style="background:${cols[1]};${state.layer==='No layer'?'display:none':''}"></span></div><div class="mini-bottom"><span style="background:${cols[2]}"></span><span style="background:${cols[2]}"></span></div><div class="mini-shoes"><span></span><span></span></div></div><div class="mini-bag" style="display:${state.bag==='No bag'?'none':'block'}"></div></div><div class="look-caption"><b>${state.category} · ${state.palette}</b>${state.top} · ${state.bottom}<br>${state.layer} · ${state.shoes}</div><div class="style-tip"><b>Style note</b><br>${tip()}</div></aside>`}
function tip(){if(state.category==='Interview')return 'For an interview, aim for one level more polished than the day-to-day dress code. A structured layer helps.';if(state.category==='Networking event')return 'Choose pieces you can move and mingle in comfortably. One polished detail makes the look feel intentional.';return 'For an everyday office, match your team’s norms. A clean, well-fitting foundation goes a long way.'}
function build(){return `<div class="eyebrow">STEP 1 OF 3 · THE FOUNDATION</div><div class="section-head"><div><h1 class="title">Build the outfit.</h1><p class="lede">Start with the main pieces. Think about fit, comfort, and how formal the setting feels.</p></div></div><div class="builder-layout"><div class="builder-panel">${group('TOP','top',choices.top,topIcons,'The first layer')}${group('BOTTOM','bottom',choices.bottom,bottomIcons,'Set the tone')}${group('OPTIONAL LAYER','layer',choices.layer,layerIcons,'Add structure if useful')}${group('SHOES','shoes',choices.shoes,['▱','⌁','◡'],'Comfort matters')}</div>${preview()}</div><div class="bottom-actions"><button class="text-btn" onclick="go(2)">← Change setting</button><button class="btn btn-primary" onclick="go(4)">Make it your own <span>→</span></button></div>`}
function personal(){return `<div class="eyebrow">STEP 2 OF 3 · YOUR PERSONAL TOUCH</div><div class="section-head"><div><h1 class="title">Make it feel like you.</h1><p class="lede">Choose a color direction, then add an accessory and a bag to complete your look.</p></div></div><div class="builder-layout"><div class="builder-panel">${group('COLOR DIRECTION','palette',choices.palette,['◐','◒','◉'],'Build a coordinated look')}${group('ACCESSORIES','accessories',choices.accessories,['✧','◷','○'],'One thoughtful detail')}${group('BAG','bag',choices.bag,['▰','▱','○'],'Optional')}</div>${preview()}</div><div class="bottom-actions"><button class="text-btn" onclick="go(3)">← Back to clothing</button><button class="btn btn-primary" onclick="go(5)">Review my look <span>→</span></button></div>`}
function review(){let rows=[['◎','Styling direction',state.style],['◎','Setting',state.category],['▤','Top',state.top],['▥','Bottom',state.bottom],['▧','Layer',state.layer],['◐','Color direction',state.palette],['⌁','Shoes & finishing touches',`${state.shoes} · ${state.accessories} · ${state.bag}`]];return `<div class="eyebrow">STEP 3 OF 3 · BEFORE YOUR FEEDBACK</div><div class="section-head"><div><h1 class="title">Take a look at your choices.</h1><p class="lede">A quick review before we walk through what’s working and what you could try next.</p></div></div><div class="review-grid"><div class="review-list">${rows.map(([ico,label,val],i)=>`<div class="review-row"><div class="review-icon">${ico}</div><div><label>${label}</label><b>${val}</b></div><button class="edit-btn" onclick="go(${i===0?1:i===1?2:i<=4?3:4})">Edit</button></div>`).join('')}</div><div>${preview()}</div></div><div class="bottom-actions"><button class="text-btn" onclick="go(4)">← Keep styling</button><button class="btn btn-primary" onclick="go(6)">See my feedback <span>→</span></button></div>`}
function calc() {
    const rubric = {
        'Interview': {
            top: {
                'White blouse': 20,
                'Knit top': 10,
                'Button-down': 20
            },
            bottom: {
                'Tailored trousers': 25,
                'Midi skirt': 25,
                'Dark denim': 5
            },
            layer: {
                'Structured blazer': 20,
                'Cardigan': 10,
                'No layer': 5
            },
            shoes: {
                'Loafers': 15,
                'Low heels': 15,
                'Clean flats': 15
            }
        },

        'Networking event': {
            top: {
                'White blouse': 20,
                'Knit top': 15,
                'Button-down': 20
            },
            bottom: {
                'Tailored trousers': 25,
                'Midi skirt': 25,
                'Dark denim': 15
            },
            layer: {
                'Structured blazer': 20,
                'Cardigan': 20,
                'No layer': 15
            },
            shoes: {
                'Loafers': 15,
                'Low heels': 15,
                'Clean flats': 15
            }
        },

        'Everyday office': {
            top: {
                'White blouse': 20,
                'Knit top': 20,
                'Button-down': 20
            },
            bottom: {
                'Tailored trousers': 25,
                'Midi skirt': 25,
                'Dark denim': 20
            },
            layer: {
                'Structured blazer': 20,
                'Cardigan': 20,
                'No layer': 20
            },
            shoes: {
                'Loafers': 15,
                'Low heels': 15,
                'Clean flats': 15
            }
        }
    };

    const criteria = rubric[state.category];

    if (!criteria) return 0;

    let score = 0;

    score += criteria.top[state.top] ?? 0;
    score += criteria.bottom[state.bottom] ?? 0;
    score += criteria.layer[state.layer] ?? 0;
    score += criteria.shoes[state.shoes] ?? 0;

    score += choices.palette.some(
        item => item[0] === state.palette
    ) ? 10 : 0;

    score += choices.accessories.some(
        item => item[0] === state.accessories
    ) ? 5 : 0;

    score += choices.bag.some(
        item => item[0] === state.bag
    ) ? 5 : 0;

    return score;
}
function results(){let score=calc(),formal=state.category==='Interview'?'A structured blazer and tailored trousers give this interview look a clear, professional shape.':state.category==='Networking event'?'Your outfit balances polish with comfort, which works well for an event where you’ll be moving and meeting people.':'You’ve built a versatile office look with a strong foundation and practical finishing touches.';let pieces=state.bottom==='Dark denim'?`Dark denim can work in a relaxed office, but check the team’s dress norms first.`:`Your ${state.bottom.toLowerCase()} gives the look an appropriately polished foundation.`;let coord=state.palette==='Classic neutrals'?'The neutral palette is easy to coordinate and keeps the outfit cohesive.':state.palette==='Soft contrast'?'The softer colors feel approachable while still looking intentional.':'The richer accent gives the look personality; keep the other pieces quiet to balance it.';return `<div class="eyebrow">LESSON COMPLETE · YOUR FEEDBACK</div><div class="score-head"><div class="score-ring" style="--score-deg:${score*3.6}deg"><div><strong>${score}</strong><span>OUT OF 100</span></div></div><div><h1 class="title">You’re building good instincts.</h1><p class="lede">Here’s how your outfit fits the setting, and one idea to keep practicing.</p></div></div><div class="score-grid"><article class="score-card"><div class="score-card-top"><h3>Dress code fit</h3><span class="score-mark">✓</span></div><strong>${state.category==='Interview'?'Strong':'On track'}</strong><p>${formal}</p></article><article class="score-card"><div class="score-card-top"><h3>Clothing choices</h3><span class="score-mark">${state.bottom==='Dark denim'?'↗':'✓'}</span></div><strong>${state.bottom==='Dark denim'?'Worth checking':'Well matched'}</strong><p>${pieces}</p></article><article class="score-card"><div class="score-card-top"><h3>Colors & finishing touches</h3><span class="score-mark">✓</span></div><strong>Coordinated</strong><p>${coord} ${state.accessories==='Keep it minimal'?'Keeping accessories minimal also lets the outfit speak.':'Your finishing touches complete the look without competing with it.'}</p></article></div><div class="feedback-box"><div class="feedback-icon">✦</div><div><b>Your next practice idea</b><p>${state.layer==='No layer'?'Try adding a structured layer and notice how it changes the formality of the same outfit.':state.shoes==='Clean flats'?'Try the same outfit with loafers or low heels and compare how the overall formality changes.':'Try this same outfit for a more casual setting. Which one piece would you swap first, and why?'}</p></div></div><div class="score-actions"><button class="btn btn-primary" onclick="restart()">Practice another setting <span>→</span></button><button class="btn btn-quiet" onclick="go(5)">Review my choices</button></div>`}
function restart(){state.step=2;state.style='Gender-neutral styling';state.category='Everyday office';state.top='White blouse';state.bottom='Tailored trousers';state.layer='Structured blazer';state.palette='Classic neutrals';state.shoes='Loafers';state.accessories='Simple jewelry';state.bag='Structured tote';progress();render()}
function pick(k,v){state[k]=v;render()}
function render(){screen.innerHTML=[intro,styleScreen,categoryScreen,build,personal,review,results][state.step]()}
progress();render();
