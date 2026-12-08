# Andzile, design portfolio

All my work in one place: graphic design, motion, UX and product, web and photography.
A static site (plain HTML, CSS and JavaScript), so it runs on GitHub Pages with no build step.

## Files

- `index.html` is the page shell: header, menu, footer.
- `styles.css` holds the look.
- `app.js` draws the pages: home, work by discipline, project pages and about.
- `data.js` is where the work lives. **This is the only file you need to edit to add or change work.**
- `assets/img` and `assets/video` hold the media.

## Add a project

1. Put your images in `assets/img` (JPG, about 1800px wide) and any video in `assets/video` (MP4).
2. In `data.js`, copy one of the project blocks in `PROJECTS` and change it:
   - `slug`: a short unique name, used in the link (`#/p/your-slug`)
   - `disciplines`: any of `graphic`, `motion`, `ux`, `web`, `photography`
   - `tiles`: what shows in the grid. `cover` is the image, `hover` swaps in on mouse-over, `video` plays a muted loop instead
   - `meta`, `body`, `media`: the project page. See the comment at the top of `data.js` for the media types
3. The order in `PROJECTS` is the order in the grid.

### Photography

The Photography section shows a "coming soon" message until a project has `"photography"` in its disciplines.
For a photo series, use tall images as tiles and list the rest under `media`.

### Short video loops

Grid and hero videos should be small, silent loops. With ffmpeg:

```
ffmpeg -i in.mp4 -t 10 -an -vf scale=540:-2 -c:v libx264 -crf 30 -movflags +faststart assets/video/name-loop.mp4
```

## Publish

Settings → Pages → Deploy from a branch → `main`, folder `/ (root)`.
The site will be at `https://joey05010.github.io/designportfolio/`, or point a custom domain at it.

## Preview locally

```
python3 -m http.server
```

Then open http://localhost:8000.
