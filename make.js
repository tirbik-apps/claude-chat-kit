// node make.js : writes copy/ and copy-bn/ from kit.js. node make.js --check : says whether they are up to date.
const fs = require('fs'), path = require('path'), assert = require('assert'), K = require('./kit.js');
const md = i => '# ' + i.name + '\n\n' + i.why + (/[ঀ-৿]/.test(i.name) ? '।' : '.') + '\n\n```\n' + i.text.replace(/\{(\w+)\}/g, (_, k) => { const b = i.blanks.find(x => x[0] === k); assert(b, i.id + ' ' + k); return '[' + b[1].replace(/[?？]$/, '') + ']'; }) + '\n```\n\n' + i.then + '\n' + (i.blanks.length ? '\n## ' + (i.name.match(/[ঀ-৿]/) ? 'পূরণ করা একটা উদাহরণ' : 'Filled in') + '\n\n```\n' + K.fill(i, Object.fromEntries(i.blanks.map(b => [b[0], b[2]]))) + '\n```\n' : '');
assert.deepEqual(K.en.items.map(i => i.id + i.blanks.map(b => b[0])), K.bn.items.map(i => i.id + i.blanks.map(b => b[0])), 'both languages have the same blanks');
assert.deepEqual(Object.keys(K.en.ui), Object.keys(K.bn.ui));
for (const [l, dir] of [['en', 'copy'], ['bn', 'copy-bn']]) {
  const D = path.join(__dirname, dir); fs.mkdirSync(D, { recursive: true });
  for (const i of K[l].items) { for (const b of i.blanks) assert(i.text.includes('{' + b[0] + '}'), i.id + ' uses ' + b[0]); const f = path.join(D, i.id + '.md'); if (process.argv[2] === '--check') assert.equal(fs.readFileSync(f, 'utf8').replace(/\r/g, ''), md(i), f + ' is old: run node make.js'); else fs.writeFileSync(f, md(i)); }
}
// The skill as a ZIP for the Claude chat: one folder with SKILL.md in it. No compression, a fixed date, so the same text always gives the same file.
{
  const src = fs.readFileSync(path.join(__dirname, 'skill/chat-kit/SKILL.md'), 'utf8').replace(/\r/g, ''), head = src.split('---\n')[1]; assert.match(head, /^name: chat-kit$/m); assert(head.match(/^description: (.*)$/m)[1].length <= 1024); assert.deepEqual(head.trim().split('\n').map(l => l.split(':')[0]), ['name', 'description', 'license']); assert(!/[<>]/.test(head));
  const b = Buffer.from(src), n = Buffer.from('chat-kit/SKILL.md'), crc = require('zlib').crc32(b), h = Buffer.alloc(30), d = Buffer.alloc(46), z = Buffer.alloc(22);
  h.writeUInt32LE(0x04034b50, 0); h.writeUInt16LE(20, 4); h.writeUInt16LE(0x5c21, 12); h.writeUInt32LE(crc, 14); h.writeUInt32LE(b.length, 18); h.writeUInt32LE(b.length, 22); h.writeUInt16LE(n.length, 26);
  d.writeUInt32LE(0x02014b50, 0); d.writeUInt16LE(20, 4); d.writeUInt16LE(20, 6); d.writeUInt16LE(0x5c21, 14); d.writeUInt32LE(crc, 16); d.writeUInt32LE(b.length, 20); d.writeUInt32LE(b.length, 24); d.writeUInt16LE(n.length, 28);
  z.writeUInt32LE(0x06054b50, 0); z.writeUInt16LE(1, 8); z.writeUInt16LE(1, 10); z.writeUInt32LE(46 + n.length, 12); z.writeUInt32LE(30 + n.length + b.length, 16);
  // The short text for ChatGPT's custom instructions: the free plan keeps 1,500 letters.
  const short = fs.readFileSync(path.join(__dirname, 'skill/short.md'), 'utf8').replace(/\r/g, '').trim(); assert(short.length <= 1500, 'skill/short.md has ' + short.length + ' letters');
  const js = '// Written by make.js from short.md\nconst SKILL = ' + JSON.stringify(short) + ';\n', jf = path.join(__dirname, 'skill/text.js'); if (process.argv[2] === '--check') assert.equal(fs.readFileSync(jf, 'utf8').replace(/\r/g, ''), js, 'skill/text.js is old: run node make.js'); else fs.writeFileSync(jf, js);
  const zip = Buffer.concat([h, n, b, d, n, z]), f = path.join(__dirname, 'skill/chat-kit.zip'); if (process.argv[2] === '--check') assert(zip.equals(fs.readFileSync(f)), 'the ZIP is old: run node make.js'); else fs.writeFileSync(f, zip);
}
assert.equal(K.fill(K.en.items[0], { want: ' ' }), ''); assert(!/Not:|\{/.test(K.fill(K.en.items[0], { want: 'x' })));
assert.equal(K.fill(K.en.items[0], { want: '$& {who}' }).split('\n')[0], 'I want: $& {who}');
for (const r of ['README.md', 'README.bn.md']) for (const m of fs.readFileSync(path.join(__dirname, r), 'utf8').matchAll(/\]\((?!https?:)([^)#]+)\)/g)) assert(fs.existsSync(path.join(__dirname, m[1])), r + ' links to ' + m[1]);
console.log('KIT OK');
