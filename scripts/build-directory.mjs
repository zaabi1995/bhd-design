import { createHash } from 'node:crypto';
import { copyFileSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { build } from 'esbuild';
import { createParser } from '@openuidev/lang-core';
import services from './directory-services.json' with { type: 'json' };
import portfolio from './portfolio.json' with { type: 'json' };
const parser = createParser({
  $defs: { Directory: { type: 'object', properties: { items: { type: 'array' } } } },
});
const { root, meta } = parser.parse('root = Directory(' + JSON.stringify(portfolio) + ')');
if (meta.errors.length || meta.incomplete || root?.typeName !== 'Directory' ||
    JSON.stringify(root.props.items) !== JSON.stringify(portfolio) ||
    !portfolio.every(row => services[row[0]]?.length === 3 && row.length === 5 && row.every(x => typeof x === 'string' && x.trim()) &&
      new URL(row[2]).protocol === 'https:')) throw new Error('Invalid OpenUI directory');
await build({
  entryPoints: ['scripts/openui-directory.js'], bundle: true, minify: true,
  define: { DIRECTORY_ITEMS: JSON.stringify(root.props.items) },
  outfile: 'src/openui-directory.js'
});
// The sites keep this file for up to a year, so each content gets its own name:
// openui-directory.<first 8 of its sha256>.js. Copy that file, never edit a copy.
const hash = createHash('sha256').update(readFileSync('src/openui-directory.js')).digest('hex').slice(0, 8);
for (const f of readdirSync('src')) if (/^openui-directory\.[0-9a-f]{8}\.js$/.test(f)) rmSync('src/' + f);
copyFileSync('src/openui-directory.js', `src/openui-directory.${hash}.js`);
console.log(`src/openui-directory.${hash}.js`);
