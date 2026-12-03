# The world on Thursday 3 December 2026

My entry for make.fun's "Sum up 3 December's world news in one image" bounty (`news-image-20261203`).

`entry.png` is a single front page for 3 December 2026. It is drawn as HTML and hand-written SVG in
`source/front-page.html` and rendered to a 1024 x 1024 PNG with headless Chrome by `tools/render.mjs`.
`main.ts` copies the finished picture to the grader's output folder.

    node tools/render.mjs                         # redraw entry.png
    mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

Every story on the page happened, or was first reported, on 3 December 2026.

MIT licensed.
