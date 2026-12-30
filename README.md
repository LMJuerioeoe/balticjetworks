# BalticJetWorks

The BalticJetWorks site: progress on 3D-printable RC aircraft designed in Tallinn.

Plain HTML, CSS and one script, no build step. GitHub Pages serves the files from the `main` branch as they are.

- New log entry: copy an `<li>` in the `#log` section of `index.html` to the top of the list.
- Stage change: move the `done` and `now` classes in the `#progress` section and change the small label.
- After either, change the date under "Progress".
- The hero scene, where the printed parts assemble as you scroll, is `scroll.js`. The beats and the part labels are listed at the top. On phones the view moves in on each group of parts; that path is `TOUR`.
- `menu.js` folds the section links into a menu on phones.
- Posters: `img/posters/` holds a 640 px and a 1400 px WebP of each; the list is in the `#posters` section.

The font is Archivo, under the SIL Open Font License (`fonts/OFL.txt`).
