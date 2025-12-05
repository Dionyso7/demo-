I will proceed with the cleanup of the codebase to optimize performance without impacting the visuals, as requested.

**Plan of Action:**

1.  **Replace Fonts (High Impact)**:
    *   The footer uses FontAwesome icons (Facebook, X/Twitter, Instagram, YouTube). I will replace these with standard SVG icons directly in the HTML files (`home.html`, `about-us.html`, etc.).
    *   I will then remove the `@font-face` rules in `css/sophrologie-exemple.webflow.css` and delete the heavy `.ttf` files from `fonts/`.

2.  **Remove unused HTML (HTML Cleanup)**:
    *   I will remove the `<div class="w-commerce-commercecartwrapper ...">...</div>` block from all HTML pages. This is hidden and unused.

3.  **Remove unused Image**:
    *   I will delete `images/Cta-Img.jpg` (455KB) which is not used (the site uses the `.webp` version).

4.  **Clean CSS**:
    *   I will remove the references to the deleted fonts in the CSS file.

5.  **JS (Safe Approach)**:
    *   I will NOT attempt to manually tree-shake the minified `webflow.js` as it poses a high risk of breaking the site's interactive features (slider, tabs, navbar) which are critical for the "visuals". The report mentioned this risk. I will prioritize stability here.

**Verification:**
*   I will use `python -m http.server` (already running on port 8000) to verify the site still looks correct (icons visible, layout intact) after changes.

I'm ready to execute.