(function () {
  'use strict';
  const $ = id => document.getElementById(id), vals = {};
  let lang = /^bn/.test(navigator.language || '') ? 'bn' : 'en', now = K.en.items.some(i => '#' + i.id === location.hash) ? location.hash.slice(1) : 'ask';
  const el = (t, p, ...k) => { const n = document.createElement(t); Object.assign(n, p); n.append(...k); return n; };
  const ICON = { ask: 'M4 5h16v11H11l-5 4v-4H4z', study: 'M12 6c-2-2-5-2-8-2v14c3 0 6 0 8 2 2-2 5-2 8-2V4c-3 0-6 0-8 2zM12 6v14', code: 'M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14', broken: 'M12 4l9 16H3zM12 10v4M12 17v.1', check: 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-5', handover: 'M4 4h9v5M4 4v14h7M10 14h11M17 10l4 4-4 4', project: 'M3 6h7l2 3h9v10H3z', 'about-me': 'M12 4a4 4 0 1 0 .1 0M4 20c1-5 4-6 8-6s7 1 8 6' };
  const icon = id => { const N = 'http://www.w3.org/2000/svg', s = document.createElementNS(N, 'svg'), p = document.createElementNS(N, 'path'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); p.setAttribute('d', ICON[id]); s.append(p); return s; };
  // What was typed is marked inside the text, so that one sees what is one's own.
  function show(item) {
    const v = vals[now] || {}, t = K.fill(item, v), box = $('text'); box.replaceChildren(); box.className = t ? '' : 'none'; $('copy').disabled = !t;
    if (!t) { box.textContent = K[lang].ui.empty; return; }
    const lines = item.text.split('\n').filter(l => (l.match(/\{\w+\}/g) || []).every(x => (v[x.slice(1, -1)] || '').trim()));
    lines.forEach((l, i) => { if (i) box.append('\n'); l.split(/(\{\w+\})/).forEach(s => box.append(/^\{\w+\}$/.test(s) ? el('mark', { textContent: v[s.slice(1, -1)].trim() }) : s)); });
  }
  async function toClip(t) { try { await navigator.clipboard.writeText(t); return true; } catch (e) { const a = el('textarea', { value: t }); document.body.append(a); a.select(); const ok = document.execCommand('copy'); a.remove(); return ok; } }
  async function copy(item) {
    const ok = await toClip(K.fill(item, vals[now] || {})); $('copy').focus();
    $('said').textContent = ok ? K[lang].ui.copied : K[lang].ui.byhand;
  }
  function draw() {
    const u = K[lang].ui, item = K[lang].items.find(i => i.id === now), v = vals[now] = vals[now] || {}; document.documentElement.lang = lang;
    for (const k of ['sub', 'pick', 'safe', 'not']) $(k).textContent = u[k];
    const SRC = 'https://github.com/tirbik-apps/claude-chat-kit';
    const say = 'Install the skill chat-kit from ' + SRC + ' (folder skill/chat-kit) into my personal skills. Show me the SKILL.md first. If you are Codex, also add the text of skill/short.md to ~/.codex/AGENTS.md and keep what is there.', take = (id, name, text) => el('button', { type: 'button', id, textContent: name, onclick: async e => { const b = e.currentTarget, ok = await toClip(text); b.textContent = ok ? u.skillDone : u.byhand; b.focus(); } });
    const does = [[el('a', { id: 'get', className: 'main', href: 'skill/chat-kit.zip', download: 'chat-kit.zip', textContent: u.skillGet }), el('a', { id: 'up', className: 'also', href: 'https://claude.ai/plugins', target: '_blank', rel: 'noopener noreferrer', textContent: u.skillPage })], [el('p', { className: 'say', lang: 'en', textContent: say }), take('say', u.skillSay, say)], [take('take', u.skillCopy, SKILL)]];
    $('skill').replaceChildren(el('h2', { id: 'skillname', textContent: u.skill }), el('p', { textContent: u.skillWhy }), el('div', { id: 'ways' }, ...u.skillHow.map(([name, what, steps], i) => el('div', {}, el('h3', { textContent: name }), el('p', { textContent: what }), el('ol', {}, ...steps.map(t => el('li', { textContent: t }))), el('div', { className: 'do' }, ...does[i])))), el('p', { textContent: u.skillTry }), el('a', { id: 'read', className: 'also', href: SRC + '/blob/main/skill/chat-kit/SKILL.md', textContent: u.skillText }));
    $('lang').textContent = lang === 'en' ? 'বাংলা' : 'English'; $('guide').textContent = u.open; $('guide').href = 'https://github.com/tirbik-apps/claude-chat-kit/blob/main/' + (lang === 'bn' ? 'README.bn.md' : 'README.md');
    $('list').replaceChildren(...K[lang].items.map(i => { const b = el('button', { type: 'button', id: 'i-' + i.id, onclick: () => { now = i.id; try { history.replaceState(null, '', '#' + now); } catch (e) {} draw(); $('i-' + now).focus({ preventScroll: true }); if (innerWidth <= 700) $(i.blanks.length ? 'work' : 'msg').scrollIntoView(); } }, icon(i.id), i.name); b.setAttribute('aria-pressed', i.id === now); return b; }));
    const put = f => { for (const b of item.blanks) v[b[0]] = f(b); draw(); };
    $('work').hidden = !item.blanks.length;
    $('work').replaceChildren(el('h2', { textContent: item.name }), el('p', { className: 'why', textContent: item.why }), ...item.blanks.flatMap(b => [el('label', { htmlFor: 'b-' + b[0], textContent: b[1] }), el('textarea', { id: 'b-' + b[0], rows: 1, value: v[b[0]] || '', placeholder: b[2], oninput: e => { v[b[0]] = e.target.value; $('said').textContent = ''; show(item); } })]),
      el('div', { id: 'small' }, el('button', { type: 'button', id: 'example', textContent: u.example, onclick: () => { put(b => b[2]); $('example').focus(); } }), el('button', { type: 'button', id: 'clear', textContent: u.clear, onclick: () => { put(() => ''); $('b-' + item.blanks[0][0]).focus(); } })));
    $('msg').replaceChildren(el('h2', { textContent: item.blanks.length ? u.text : item.name }), el('p', { className: 'why', textContent: item.blanks.length ? u.live : item.why }), el('div', { id: 'text' }),
      el('div', { className: 'go' }, el('button', { type: 'button', id: 'copy', textContent: u.copy, onclick: () => copy(item) }), el('a', { id: 'claude', href: 'https://claude.ai/new', target: '_blank', rel: 'noopener noreferrer', textContent: u.go })), el('span', { id: 'said' }), el('div', { className: 'then' }, el('h2', { textContent: u.then }), el('p', { textContent: item.then })));
    $('said').setAttribute('role', 'status'); show(item);
  }
  $('lang').onclick = () => { lang = lang === 'en' ? 'bn' : 'en'; draw(); };
  draw();
})();
