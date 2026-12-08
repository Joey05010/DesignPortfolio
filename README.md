# Andzile, design portfolio

All my work in one place, laid out like a computer desktop. Each kind of work is a folder:
Graphic design, Motion, UX & product, Web and Photography. Open a folder to see the projects
inside, and open a project to read it as a document, page by page.

A static site (plain HTML, CSS and JavaScript), so it runs on GitHub Pages with no build step.
Links can point straight at a folder (`#/f/motion`) or a document (`#/d/referral`).

## Files

- `index.html` is the page shell: header, menu, footer.
- `styles.css` holds the look.
- `app.js` runs the desktop: folders, windows you can drag, and the document viewer.
- `data.js` is where the work lives. **This is the only file you need to edit to add or change work.**
- `assets/img` and `assets/video` hold the media.

## Add a project

1. Put your images in `assets/img` (JPG, about 1800px wide) and any video in `assets/video` (MP4).
2. In `data.js`, copy one of the project blocks in `PROJECTS` and change it:
   - `slug`: a short unique name, used in the link (`#/p/your-slug`)
   - `disciplines`: any of `graphic`, `motion`, `ux`, `web`, `photography`
   - `tiles[0].cover`: the thumbnail on the document icon
   - `meta` and `body`: the first page of the document
   - `media`: the pages after it, one image, video or row of screens per page
3. The order in `PROJECTS` is the order inside each folder.

### Photography

The Photography folder says it's empty until a project has `"photography"` in its disciplines.
Make each photo series one project, with one photo per page under `media`.

## Publish

Settings → Pages → Deploy from a branch → `main`, folder `/ (root)`.
The site will be at `https://joey05010.github.io/designportfolio/`, or point a custom domain at it.

## Preview locally

```
python3 -m http.server
```

Then open http://localhost:8000.
