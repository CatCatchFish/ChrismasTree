// Package a single, offline HTML file with all five milk-frog portraits embedded.
import { readFile, writeFile } from 'node:fs/promises';
const root = new URL('./', import.meta.url);
let html = await readFile(new URL('index.html', root), 'utf8');
const files = [
  'milk-frog-person-1.png',
  'milk-frog-person-2.png',
  'milk-frog-person-3.png',
  'milk-frog-person-4.png',
  'milk-frog-group.png'
];
for (const filename of files) {
  const image = await readFile(new URL(filename, root));
  html = html.replaceAll(filename, `data:image/png;base64,${image.toString('base64')}`);
}
const output = new URL('奶蛙圣诞树.html', root);
await writeFile(output, html);
console.log(`Created ${decodeURIComponent(output.pathname)} (${(Buffer.byteLength(html) / 1024 / 1024).toFixed(1)} MB)`);
