import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const ssrEntryPath = path.join(root, '.prerender', 'entry-server.js');
const htmlPath = path.join(root, 'build', 'index.html');

const { render } = await import(pathToFileURL(ssrEntryPath).href);
const appHtml = render();

const template = fs.readFileSync(htmlPath, 'utf8');
if (!template.includes('<div id="root"></div>')) {
  throw new Error('Could not find <div id="root"></div> placeholder in build/index.html');
}

const prerendered = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
fs.writeFileSync(htmlPath, prerendered, 'utf8');

fs.rmSync(path.join(root, '.prerender'), { recursive: true, force: true });
console.log(`Pre-rendered static HTML into build/index.html (${appHtml.length} chars)`);
