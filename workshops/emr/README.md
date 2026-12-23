# EMR Workshop Series

Website for the **Workshop on Embodied Multimodal Reasoning (EMR)**, served at <https://sj-li.com/workshops/emr/>.

- `index.html` redirects to the latest edition (`2027/`).
- `2027/`: 2nd edition at CVPR 2027, *Just Enough: Resource-Adaptive Embodied Intelligence*, with the 2nd VLNVerse Challenge.
- `2026/`: archive of the 1st edition at ECCV 2026, *Embodied Multimodal Reasoning in Physical Environments*.

## Editing

- Text-only edits need no build. The top navigation is repeated in the four pages in `2027/`, so change it in all of them.
- Both editions use `2027/assets/site.css` and `2027/assets/site.js`. Keep these files if a later edition is added.
- `2027/assets/site.css` is generated. After changing `2027/src/site.css`, `2027/tailwind.config.js`, or the CSS classes used in the HTML, run this inside `2027/`:

```bash
npx tailwindcss@3.4.17 -i src/site.css -o assets/site.css --minify
```

- `2027/src/teaser.png` is the full-quality teaser. After changing it, export `2027/assets/teaser.webp` and update `2027/assets/og-image.jpg`.
- If the site moves, update the `canonical` and `og:` addresses in `2027/*.html` and `index.html`.
