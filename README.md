# ProStyle

ProStyle is a browser-based styling lesson that helps people practice choosing outfits for common workplace dress codes. It is a static app built with HTML, CSS, and JavaScript; it does not need a package manager, backend, or account.

## Open the app

To run it locally, open `index.html` in a modern browser. The app uses relative paths for its stylesheet, JavaScript, logo, and clothing photos, so keep those files and folders together.

To publish with GitHub Pages, set the Pages source to the branch and folder containing `index.html`. That published folder should also contain `app.js`, `styles.css`, `ProStyle Logo.png`, and the `Clothing Images/` folder.

## Lesson flow

The lesson has eight screens:

1. **The Brief** — introduces the lesson.
2. **Choose a Style** — select masculine, feminine, or gender-neutral styling.
3. **Choose a Dress Code** — choose Business Formal, Business Professional, Business Casual, Smart Casual, or Workplace Casual. Each option includes event examples.
4. **Build Your Outfit** — choose tops or a dress, bottoms, an optional layer, and shoes. A dress can be selected without choosing separate pants or a skirt. Selecting a bottom after a dress removes the dress.
5. **Make It Your Own** — add multiple accessories, optionally add a bag, and recolor outfit pieces. Click outside a selected piece to close its color controls; use **Reset** to restore that piece's original color.
6. **Review Your Look** — review choices and return to edit them.
7. **Your Results** — see the score and feedback for the outfit.
8. **Mastered Styles** — revisit dress codes completed with a perfect score, along with the outfits used.

The step header can be collapsed to make more room for the outfit preview. The step navigation restricts skipping ahead; The Brief, Choose a Dress Code, and Mastered Styles remain directly accessible.

## Scoring and saved progress

The score is out of 100 points: clothing and shoes contribute up to 58 points, and finishing touches and color contribute up to 42 points. Results explain choices that fit, could work, or should be reconsidered. A perfect score records that dress code as mastered and saves an example of the outfit.

Mastered dress codes and their outfit examples are stored in the browser's `localStorage` on the current device. Current outfit selections are held in memory and reset when the page reloads. There is no account or server-side storage.

## Images and files

- `index.html` — app page and entry point.
- `styles.css` — layout, colors, and responsive styles.
- `app.js` — lesson content, outfit choices, interactions, and scoring.
- `ProStyle Logo.png` — brand logo used in the app.
- `Clothing Images/` — product images used in the outfit choices and previews.

If an image does not load, check that its filename matches the mapping in `app.js` and that its relative path and capitalization match exactly. GitHub Pages paths are case-sensitive.
