// Render a video from the command line: bun run render <slug> [remotion render flags]
import {spawnSync} from 'node:child_process';
await import('./gen-videos.mjs');

const [slug, ...flags] = process.argv.slice(2);
if (!slug) {
  console.error('Usage: bun run render <slug> [flags]   (e.g. --frames=0-59, --codec=h264)');
  process.exit(1);
}

const result = spawnSync('remotion', ['render', 'src/index.ts', slug, `output/${slug}.mp4`, ...flags], {
  stdio: 'inherit',
});
process.exit(result.status ?? 1);
