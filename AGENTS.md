# AGENTS.md

Animated videos made with [Remotion](https://www.remotion.dev/) (React + TypeScript).

## Package manager: Bun

This project uses **Bun** (`packageManager: bun@1.4.5`). The lockfile is `bun.lock`.

- Use `bunx <tool>` instead of `npx <tool>`.
- Add dependencies with `bun add <pkg>` (or `bun add -d <pkg>` for dev deps); remove with `bun remove <pkg>`. Commit `package.json` and `bun.lock` together.

## Commands

```bash
bun install                      # install dependencies (CI: bun install --frozen-lockfile)
bun start                        # Remotion Studio at http://localhost:3000 (next free port if taken)
bun run render <slug> [flags]    # render to output/<slug>.mp4; flags go to `remotion render`, e.g. --frames=0-59
bun run new-video <slug>         # scaffold src/videos/<slug> from templates/video
bun run lint                     # oxlint (config: .oxlintrc.json); lint:fix to auto-fix
bun run typecheck                # regenerate src/videos.generated.ts, then tsc --noEmit
```

`bun run render` needs no Studio. The first render downloads a headless Chrome. You can also render from Studio's **Render** button.

## Layout

```
src/
├── index.ts                # registerRoot(Root): the Remotion entry point
├── Root.tsx                # renders every video's compositions
├── videos.generated.ts     # generated list of videos (git-ignored, do not edit)
├── shared/                 # used by more than one video
│   ├── theme.ts            # base palette and fonts
│   └── components.tsx      # Background, Heading, Caption
└── videos/
    └── <slug>/             # one folder per video
        ├── index.tsx       # default export: the video's <Composition>, scene order and lengths
        ├── theme.ts        # extends the shared palette
        └── scenes/*.tsx    # one React component per scene
templates/video/            # copied by `bun run new-video`
```

`scripts/gen-videos.mjs` writes `src/videos.generated.ts` from every `src/videos/*/index.tsx`. `bun start`, `bun run render`, `bun run typecheck` and `bun run new-video` run it, so a new folder shows up in Studio without editing any config. Run it yourself (`bun scripts/gen-videos.mjs`) after adding or deleting a video folder by hand while Studio is running.

## Add a video

```bash
bun run new-video attention   # creates src/videos/attention
```

Guidelines:

- Keep a video's code inside its folder.
- Animate from `useCurrentFrame()` with `interpolate`/`spring`; never from timers or CSS animations, which do not render.
- The composition `id` in `index.tsx` is the folder slug; keep it unique, as it decides the render command and output path.

## Remotion skills

The Remotion skills in `.agents/skills/` (linked into `.claude/skills/`) cover writing videos: `remotion-markup`, `remotion-interactivity`, `remotion-elements`, `remotion-captions`, `remotion-multimedia` and `remotion-maps`. They are written for a generic Remotion project. When following them in this repo:

- Never use `npx`; run the same command with `bunx` instead (e.g. `bunx remotion compositions src/index.ts`).
- To render, use `bun run render <slug> [flags]`, not `npx remotion render`. It refreshes the video list and writes to `output/<slug>.mp4`.
- To create a video, use `bun run new-video <slug>`, not `npx create-video` or a hand-written composition. It follows the `src/videos/<slug>/` layout and registers the video.
- The other Remotion skills are not installed. If a skill says to load one, use: `remotion-studio` → `bun start`; `remotion-render` → `bun run render`; `remotion-create` → `bun run new-video`; `remotion-best-practices`, `remotion-upgrade` → skip, or ask the user.

## Scope

- `archive/` holds earlier projects kept unchanged; Those are kept for archival purposes; Not required to be run; Ignore them. Do not migrate or edit them unless asked.

