// Scaffold a new video: npm run new-video -- <slug>
import {cpSync, existsSync, readdirSync, readFileSync, statSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';

const slug = process.argv[2];
if (!slug || !/^[a-z0-9][a-z0-9-]*$/.test(slug)) {
  console.error('Usage: npm run new-video -- <slug>   (lowercase letters, digits, dashes)');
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

console.log(`Created ${dest}. Run npm start and pick it in the project list.`);
