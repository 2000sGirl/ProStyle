# ProStyle

ProStyle uses the Sunshine & Sky palette: warm vanilla surfaces, bright blue navigation, tangerine accents, and lemon highlights. It is a responsive, browser-based learning prototype for practicing what to wear in common business settings. It currently runs without a framework, package manager, or backend so the learning flow can be reviewed before choosing a production stack.

## Run locally

Open `index.html` in a modern browser. The prototype uses plain HTML, CSS, and JavaScript; the only external request is Google Fonts, with system sans-serif fallbacks included.

## Learning flow

1. Welcome and lesson introduction.
2. Choose a styling direction for the outfit examples (masculine, feminine, or gender-neutral).
3. Choose business formal, business professional, business casual, smart casual, or workplace casual.
4. Build an outfit from styling-direction-aware tops, bottoms, layers, and shoes. Feminine and gender-neutral styling show sheath, midi, wrap, and shirt dresses in their own Dresses section; masculine styling uses a trouser-focused selection.
5. Personalize the color direction, accessories, and bag.
6. Review and edit each choice.
7. Receive a score and a fit rating for every choice.

Each dress code has a scoring rubric with strong-fit, workable, and mismatched choices. Partial credit is available, but a score of 100 requires every selection to be a strong fit. The feedback explains mismatches and suggests a better option. Workplace norms can vary, especially for casual dress codes.

Selections update the outfit preview and feedback. Lesson progress and outfit data are held in browser memory and reset when the page reloads. There is no account, persistence, or server-side scoring yet.

## Clothing photo sources

The outfit collage uses the matching photos in `Clothing Images/` when available. Uploaded tops, skirts, dresses, and feminine-style suit trousers are matched to their image files. Other choices show a “Photo coming soon” placeholder until a matching photo is added. The fallback photos in `assets/clothing/` are openly licensed and do not use a paid image API.

When adding more Gemini images, save them in `Clothing Images/` with the item name in the filename (for example, `Structured blazer.jpeg`) and tell Codex which option they represent if the filename differs from the app label.

- [White T-shirt](https://commons.wikimedia.org/wiki/File:White-tshirt.jpg) by Paulinaela — CC0 1.0.
- [Penny loafer](https://commons.wikimedia.org/wiki/File:A_Penny_Loafer.jpg) by Wikipedia-ce — CC0 1.0.
- [Clothing flat lay](https://commons.wikimedia.org/wiki/File:Clothing_flatlay_(Unsplash).jpg) by NordWood Themes — CC0 1.0. The trousers and ankle boots in the collage are crops from this photo.
- [Tooled leather handbag](https://commons.wikimedia.org/wiki/File:Tooled_leather_handbag_by_N._Raddi,_late_1930s-early_1940s_01.jpg), RISD Museum photographer — CC0 1.0.
