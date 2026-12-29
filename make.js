// node make.js : writes copy/ and copy-bn/ from kit.js. node make.js --check : says whether they are up to date.
const fs = require('fs'), path = require('path'), assert = require('assert'), K = require('./kit.js');
const md = i => '# ' + i.name + '\n\n' + i.why + (/[ঀ-৿]/.test(i.name) ? '।' : '.') + '\n\n```\n' + i.text.replace(/\{(\w+)\}/g, (_, k) => { const b = i.blanks.find(x => x[0] === k); assert(b, i.id + ' ' + k); return '[' + b[1].replace(/[?？]$/, '') + ']'; }) + '\n```\n\n' + i.then + '\n' + (i.blanks.length ? '\n## ' + (i.name.match(/[ঀ-৿]/) ? 'পূরণ করা একটা উদাহরণ' : 'Filled in') + '\n\n```\n' + K.fill(i, Object.fromEntries(i.blanks.map(b => [b[0], b[2]]))) + '\n```\n' : '');
assert.deepEqual(K.en.items.map(i => i.id + i.blanks.map(b => b[0])), K.bn.items.map(i => i.id + i.blanks.map(b => b[0])), 'both languages have the same blanks');
assert.deepEqual(Object.keys(K.en.ui), Object.keys(K.bn.ui));
for (const [l, dir] of [['en', 'copy'], ['bn', 'copy-bn']]) {
  const D = path.join(__dirname, dir); fs.mkdirSync(D, { recursive: true });
  for (const i of K[l].items) { for (const b of i.blanks) assert(i.text.includes('{' + b[0] + '}'), i.id + ' uses ' + b[0]); const f = path.join(D, i.id + '.md'); if (process.argv[2] === '--check') assert.equal(fs.readFileSync(f, 'utf8').replace(/\r/g, ''), md(i), f + ' is old: run node make.js'); else fs.writeFileSync(f, md(i)); }
}
assert.equal(K.fill(K.en.items[0], { want: ' ' }), ''); assert(!/Not:|\{/.test(K.fill(K.en.items[0], { want: 'x' })));
assert.equal(K.fill(K.en.items[0], { want: '$& {who}' }).split('\n')[0], 'I want: $& {who}');
for (const r of ['README.md', 'README.bn.md']) for (const m of fs.readFileSync(path.join(__dirname, r), 'utf8').matchAll(/\]\((?!https?:)([^)#]+)\)/g)) assert(fs.existsSync(path.join(__dirname, m[1])), r + ' links to ' + m[1]);
console.log('KIT OK');
