# YouTube videos

Source for animated videos. This README covers the
[Canvas Commons](https://github.com/canvas-commons/canvas-commons) videos at the
repo root; the repo also holds other tooling (Python/manim scripts at the root,
`js-animations/motion-canvas/`, `slidev/`).

## Run

```bash
npm install
npm start          # editor at http://localhost:9000, pick a video from the list
```

In the editor, pick an exporter under **Video Settings → Rendering**
(WebCodecs for a video file, or Image sequence) and press **Render**. Output
lands in `output/`, named after the video's `makeProject({name})`.

## Layout

```
src/
├── shared/                 # used by more than one video
│   ├── theme.ts            # base palette and fonts
│   └── components.tsx      # setup/caption, heading, Stat, Bullet, pop
└── videos/
    └── <slug>/             # one folder per video
        ├── project.ts      # makeProject({name: '<slug>', scenes})
        ├── project.meta    # render settings (written by the editor)
        ├── theme.ts        # extends the shared palette
        └── scenes/*.tsx    # each with a .meta file next to it
templates/video/            # copied by `npm run new-video`
```

`vite.config.ts` loads every `src/videos/*/project.ts`, so a new folder shows
up in the editor without touching the config.

## Add a video

```bash
npm run new-video -- attention   # creates src/videos/attention
```

Guidelines:

- Keep a video's code inside its folder. Move something into `src/shared/`
  only once a second video needs it.
- Commit each scene's `.meta` file together with its `.tsx`.
- Give each video a unique `name` in `project.ts`; it decides the output path.

## Videos

| Video                                         | Source                                               |
| --------------------------------------------- | ---------------------------------------------------- |
| [tokenisation](src/videos/tokenisation/)      | [Tokenisation](https://montepy.in/posts/tokenisation/) |
