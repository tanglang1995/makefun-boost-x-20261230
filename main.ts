// Boost X Daily entry for 30 Dec 2026 (Node 22, standard library only).
// The entry itself is four public quote posts on X. This program only
// validates POSTS.json and copies it to the output directory, unchanged,
// so the house can read the same list the repository carries.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

type PostsFile = {
  handle: string;
  posts: string[];
  boosted?: Array<{ name: string; original: string }>;
};

function fail(message: string): never {
  console.error(`boost-x-daily: ${message}`);
  process.exit(1);
}

const raw = readFileSync(join(botDir, 'POSTS.json'), 'utf8');
let data: PostsFile;
try {
  data = JSON.parse(raw) as PostsFile;
} catch {
  fail('POSTS.json is not valid JSON');
}

if (!data || typeof data.handle !== 'string' || data.handle.length === 0) {
  fail('POSTS.json needs a handle');
}
if (!Array.isArray(data.posts) || data.posts.length < 1 || data.posts.length > 4) {
  fail('POSTS.json must list between 1 and 4 posts');
}

const statusPattern = /^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/(\d+)$/;
const seenIds = new Set<string>();
for (const post of data.posts) {
  const match = statusPattern.exec(post);
  if (!match) fail(`not an X status address: ${post}`);
  if (match[1].toLowerCase() !== data.handle.toLowerCase()) {
    fail(`post is not by @${data.handle}: ${post}`);
  }
  if (seenIds.has(match[2])) fail(`duplicate post id: ${match[2]}`);
  seenIds.add(match[2]);
}

const boosted = data.boosted ?? [];
if (boosted.length !== data.posts.length) {
  fail('each listed post needs exactly one boosted original');
}
const seenOriginals = new Set<string>();
for (const item of boosted) {
  if (!item.name || item.name.trim().length === 0) {
    fail('each boosted original needs a name');
  }
  const match = statusPattern.exec(item.original);
  if (!match) fail(`boosted original is not an X status address: ${item.original}`);
  if (match[1].toLowerCase() !== 'makefunai') {
    fail(`boosted original is not by @makefunai: ${item.original}`);
  }
  if (seenOriginals.has(match[2])) fail(`duplicate boosted original: ${match[2]}`);
  seenOriginals.add(match[2]);
  console.log(`boosting ${item.name}: ${item.original}`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'POSTS.json'), raw);
console.log(`copied ${data.posts.length} quote posts for @${data.handle} to ${outputDir}`);
