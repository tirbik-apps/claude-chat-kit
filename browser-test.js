// Uses the page like a visitor: every text, both languages, three widths. Needs playwright-core and Chrome.
// On Windows a fresh Chrome profile makes one empty sign-in try, and ten of them lock the account; the note in the profile stops that.
const { chromium } = require(process.env.PW || 'playwright-core'), assert = require('assert'), fs = require('fs'), os = require('os'), path = require('path'), url = require('url'), K = require('./kit.js');
(async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'quiet-browser-'));
  fs.writeFileSync(path.join(dir, 'Local State'), '{"password_manager":{"os_password_blank":false,"os_password_last_changed":"15000000000000000"}}');
  const c = await chromium.launchPersistentContext(dir, { channel: 'chrome', headless: true, permissions: ['clipboard-read', 'clipboard-write'] }), errs = []; c.setDefaultTimeout(20000);
  try {
    const p = await c.newPage(); p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text())); p.on('request', r => /^http/.test(r.url()) && errs.push('asked the net: ' + r.url()));
    await p.goto(url.pathToFileURL(path.join(__dirname, 'index.html')).href);
    for (const l of ['en', 'bn']) for (const W of [320, 390, 1200]) {
      await p.setViewportSize({ width: W, height: 800 }); if (await p.getAttribute('html', 'lang') !== l) await p.click('#lang');
      for (const i of K[l].items) {
        await p.click('#i-' + i.id); assert.equal(await p.getAttribute('#i-' + i.id, 'aria-pressed'), 'true');
        if (i.blanks.length) { for (const b of i.blanks) await p.fill('#b-' + b[0], ''); assert(await p.locator('#copy').isDisabled()); assert.equal(await p.textContent('#text'), K[l].ui.empty); }
        if (i.blanks.length) { await p.click('#example'); assert.equal(await p.textContent('#text'), K.fill(i, Object.fromEntries(i.blanks.map(b => [b[0], b[2]])))); await p.click('#clear'); assert(await p.locator('#copy').isDisabled()); }
        const v = {}; for (const b of i.blanks) { v[b[0]] = b[2] + ' <b>$&</b>'; await p.fill('#b-' + b[0], v[b[0]]); }
        assert.equal(await p.textContent('#text'), K.fill(i, v)); assert.equal(await p.locator('#text b').count(), 0); assert.equal(await p.locator('#text mark').count(), i.blanks.length);
        await p.click('#copy'); await p.waitForFunction(t => document.getElementById('said').textContent === t, K[l].ui.copied);
        const o = await p.evaluate(() => ({ wide: document.documentElement.scrollWidth - innerWidth, small: [...document.querySelectorAll('button,textarea,.main,.also')].filter(e => e.offsetParent && e.getBoundingClientRect().height < 43).length, left: /\{\w+\}|undefined/.test(document.body.innerText) }));
        assert.deepEqual([o.wide <= 0, o.small, o.left], [true, 0, false], l + W + i.id);
      }
      if (W === 1200) { const i = K[l].items[0]; await p.click('#i-ask'); for (const b of i.blanks) await p.fill('#b-' + b[0], b[2]); await p.setViewportSize({ width: 1280, height: 860 }); await p.mouse.move(0, 0); await p.screenshot({ path: process.env.PICS ? path.join(__dirname, 'docs', l === 'bn' ? 'page-bn.png' : 'page.png') : path.join(dir, 'x.png'), fullPage: true }); }
    }
    assert(fs.existsSync(path.join(__dirname, await p.getAttribute('#get', 'href')))); assert.equal(await p.locator('#ways ol').count(), 3);
    for (const [id, want] of [['say', /^Install the skill chat-kit from https:\/\/github\.com\/tirbik-apps\/claude-chat-kit /], ['take', /^Answer in the language I just wrote in[\s\S]*tell me to change it\.$/]]) { const was = await p.textContent('#' + id); await p.click('#' + id); await p.waitForFunction(([i, w]) => document.getElementById(i).textContent !== w, [id, was]); assert.equal(await p.textContent('#' + id), K.bn.ui.skillDone); assert.match(await p.evaluate(async () => { const t = document.createElement('textarea'); document.body.append(t); t.focus(); document.execCommand('paste'); const v = t.value; t.remove(); return v || navigator.clipboard.readText(); }), want); }
    assert.deepEqual(errs, []); console.log('ALL KIT PAGE TESTS PASSED');
  } finally { await c.close(); try { fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 }); } catch (e) {} }
})().catch(e => { console.error(e); process.exit(1); });
