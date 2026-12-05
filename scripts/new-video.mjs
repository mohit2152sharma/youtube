// Scaffold a new video: bun run new-video <slug>
import {cpSync, existsSync, readdirSync, readFileSync, statSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';

const slug = process.argv[2];
if (!slug || !/^[a-z0-9][a-z0-9-]*$/.test(slug)) {
  console.error('Usage: bun run new-video <slug>   (lowercase letters, digits, dashes)');
  process.exit(1);
}

const dest = join('src', 'videos', slug);
if (existsSync(dest)) {
  console.error(`${dest} already exists`);
  process.exit(1);
}

cpSync(join('templates', 'video'), dest, {recursive: true});

const fill = dir => {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) fill(path);
    else writeFileSync(path, readFileSync(path, 'utf8').replaceAll('__NAME__', slug));
  }
};
fill(dest);

await import('./gen-videos.mjs');
console.log(`Created ${dest}. Run bun start to open it in Remotion Studio, or bun run render ${slug}.`);
