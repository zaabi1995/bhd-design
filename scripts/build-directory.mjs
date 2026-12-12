import { build } from 'esbuild';
import { createParser } from '@openuidev/lang-core';
import portfolio from './portfolio.json' with { type: 'json' };
const parser = createParser({
  $defs: { Directory: { type: 'object', properties: { items: { type: 'array' } } } },
});
const { root, meta } = parser.parse('root = Directory(' + JSON.stringify(portfolio) + ')');
if (meta.errors.length || meta.incomplete || root?.typeName !== 'Directory' ||
    JSON.stringify(root.props.items) !== JSON.stringify(portfolio) ||
    !portfolio.every(row => row.length === 5 && row.every(x => typeof x === 'string' && x.trim()) &&
      new URL(row[2]).protocol === 'https:')) throw new Error('Invalid OpenUI directory');
await build({
  entryPoints: ['scripts/openui-directory.js'], bundle: true, minify: true,
  define: { DIRECTORY_ITEMS: JSON.stringify(root.props.items) },
  outfile: 'src/openui-directory.js'
});
