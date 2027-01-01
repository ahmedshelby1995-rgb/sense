(() => {
'use strict';
const API = 'https://script.google.com/macros/s/AKfycbwlrxCjyVf3fgk3vHQNy8QHA1Hfim_A2Y0P0pwxXoIFeP1kIxIJeVBs81T_AvjA5zHi5A/exec';
const $ = (id) => document.getElementById(id), LS = {get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} }};
const h = (tag, cls, ...kids) => { const e = document.createElement(tag); if (cls) e.className = cls; e.append(...kids.flat(9).filter((x) => x != null && x !== false)); return e; };
const btn = (cls, go, ...kids) => { const b = h('button', cls, ...kids); b.type = 'button'; b.onclick = go; return b; };
const P = {me: '<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>', where: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>', quiz: '<path d="M9 9.2a3 3 0 1 1 4.3 2.7c-.9.5-1.3 1-1.3 2.1M12 17.4v.1"/><circle cx="12" cy="12" r="9"/>', reqs: '<path d="M6 3h9l4 4v14H6zM9 12h7M9 16h5"/>', terms: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11"/>', crew: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 5a3.3 3.3 0 0 1 0 6.3M18 14.2a6 6 0 0 1 3.5 5.8"/>', chk: '<path d="m4 6 1.5 1.5L8 5M4 12l1.5 1.5L8 11M4 18l1.5 1.5L8 17M12 6.500h8M12 12.500h8M12 18.500h8"/>', bank: '<path d="M9 9.2a3 3 0 1 1 4.3 2.7c-.9.5-1.3 1-1.3 2.1M12 17.4v.1"/><circle cx="12" cy="12" r="9"/>', bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.500 2h-15zM10 21h4"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', ok: '<path d="m5 12.500 4.500 4.500L19 7.500"/>', go: '<path d="m14.500 6-6 6 6 6"/>', cam: '<path d="M4 8h3.500L9 5.500h6L16.500 8H20v11H4z"/><circle cx="12" cy="13" r="3.500"/>'};
const ic = (n, s) => { const t = document.createElement('template'); t.innerHTML = `<svg width="${s || 22}" height="${s || 22}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`; return t.content.firstChild; };
const num = (x) => Math.round(x).toLocaleString('en-US'), pct = (x) => (Math.round(x * 10) / 10) + '%', n = (x) => h('span', 'n', String(x)), nm = (x) => h('bdi', '', x);
const MON = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'], DAY = ['الأحد', 'الاتنين', 'التلات', 'الأربع', 'الخميس', 'الجمعة', 'السبت'];
const dt = (d, w) => { const x = new Date(d + 'T00:00:00Z'); return (w ? DAY[x.getUTCDay()] + ' ' : '') + x.getUTCDate() + ' ' + MON[x.getUTCMonth()]; }, mon = (m) => MON[Number(m.slice(5)) - 1], plus = (d, k) => { const x = new Date(d + 'T00:00:00Z'); x.setUTCDate(x.getUTCDate() + k); return x.toISOString().slice(0, 10); };
const cnt = (k, one, two, few, many) => k === 1 ? one : k === 2 ? two : k > 2 && k < 11 ? k + ' ' + few : k + ' ' + many;
const today = () => new Date(Date.now() - 216e5).toLocaleDateString('en-CA', {timeZone: 'Africa/Cairo'});
let tok = LS.get('sense_t'), U = null, T = null, sw = null, tab = '';
if (LS.get('sense_th')) document.documentElement.dataset.theme = LS.get('sense_th');
if (!tok) { location.replace('../'); return; }

async function api(fn, a) {
  const c = new AbortController(), t = setTimeout(() => c.abort(), 9e4);
  try {
    const r = await (await fetch(API, {method: 'POST', redirect: 'follow', credentials: 'omit', signal: c.signal, body: JSON.stringify({fn, token: tok, ...a})})).json();
    if (r.auth === false) { await out(false); return new Promise(() => {}); }
    return r;
  } catch (e) { return {error: 'مفيش اتصال. اتأكد من النت وجرّب تاني.', net: true}; } finally { clearTimeout(t); }
}
async function session() { try { const c = await caches.open('sense-session'); tok ? await c.put('/session', new Response(JSON.stringify({api: API, token: tok}))) : await c.delete('/session'); } catch {} }
async function out(tell) {
  try { const s = sw && await sw.pushManager.getSubscription(); if (s) { if (tell) await api('unsubscribe', {endpoint: s.endpoint}); await s.unsubscribe(); } } catch {}
  tok = null; LS.set('sense_t', null); LS.set('sense_role', null); await session(); location.replace('../');
}
/* ---------- شباك من تحت ---------- */
let pop = null;
function sheet(title, ...kids) {
  if (pop) pop.el.remove(); else history.pushState({sheet: 1}, '');
  const from = pop ? pop.from : document.activeElement, x = btn('ic', shut, ic('x')); x.setAttribute('aria-label', 'اقفل');
  const el = h('div', 'pop', h('div', 'box', h('header', '', h('h2', '', title), x), h('div', 'in', kids)));
  el.firstChild.setAttribute('role', 'dialog'); el.firstChild.setAttribute('aria-modal', 'true'); el.firstChild.setAttribute('aria-label', title); el.onclick = (e) => { if (e.target === el) shut(); };
  document.body.append(el); document.body.style.overflow = 'hidden'; pop = {el, from}; x.focus({preventScroll: true}); return el;
}
function drop() { if (!pop) return; const p = pop; pop = null; p.el.remove(); document.body.style.overflow = ''; p.from && p.from.isConnected && p.from.focus({preventScroll: true}); }
function shut() { if (pop) history.back(); }
addEventListener('popstate', () => { if (pop) drop(); });
addEventListener('keydown', (e) => { if (e.key === 'Escape') shut(); });
let tt; function toast(m, bad) { const t = $('toast'); t.textContent = m; t.className = bad ? 'on bad' : 'on'; clearTimeout(tt); tt = setTimeout(() => { t.className = ''; }, bad ? 5500 : 3200); }
const load = () => h('div', 'none', 'بيحمّل…'), fail = (m, again) => h('div', 'none', h('p', '', m), btn('b2', again, 'جرّب تاني'));
const seg = (cur, list, go) => h('div', 'seg', list.map(([k, t]) => { const b = btn('', () => go(k), t); b.setAttribute('aria-pressed', k === cur); return b; }));
const field = (label, el, hint) => h('label', 'fl', label, el, hint ? h('small', '', hint) : null);
const inp = (type, v, ph) => { const i = h('input'); i.type = type; if (v != null) i.value = v; if (ph) i.placeholder = ph; return i; };
async function busy(b, f) { if (b.disabled) return; b.disabled = true; try { return await f(); } finally { b.disabled = false; } }
/* ---------- الصور ---------- */
const TH = {}; let want = new Set(), wt;
function thumb(code, cls) { const p = h('span', 'ph ' + (cls || '')); const put = () => { if (TH[code]) { const i = h('img'); i.alt = ''; i.src = 'data:image/jpeg;base64,' + TH[code]; p.replaceChildren(i); } else p.classList.add('no'); }; if (code in TH) put(); else { want.add(code); (thumb.w = thumb.w || []).push([code, put]); clearTimeout(wt); wt = setTimeout(flush, 30); } return p; }
async function flush() { const all = [...want], w = thumb.w || []; want = new Set(); thumb.w = []; for (let i = 0; i < all.length; i += 20) { const c = all.slice(i, i + 20), r = await api('thumbs', {codes: c}); c.forEach((x) => { if (r.thumbs) TH[x] = r.thumbs[x] || ''; }); w.forEach(([k, f]) => { if (c.includes(k)) f(); }); } }
/* بيصغّر الصورة لحد ما تبقى خفيفة */
async function shrink(file) {
  const u = URL.createObjectURL(file), im = new Image(); im.src = u; try { await im.decode(); } catch { URL.revokeObjectURL(u); return null; }
  let best = null; for (const [m, q] of [[1000, .6], [900, .5], [800, .45], [700, .4], [600, .35], [480, .3]]) { const k = Math.min(1, m / Math.max(im.width, im.height)), c = h('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); const d = c.toDataURL('image/jpeg', q).split(',')[1]; if (d.length <= 48500) { best = d; break; } }
  URL.revokeObjectURL(u); return best;
}
function picker(text, got) { const i = inp('file'); i.accept = 'image/*'; i.hidden = true; const t = h('span', '', text), l = h('label', 'b3', ic('cam', 20), t, i); i.onchange = async () => { const f = i.files[0]; i.value = ''; if (!f) return; t.textContent = 'بيجهّز الصورة…'; const d = await shrink(f); t.textContent = text; d ? got(d, l, t) : toast('الصورة ما فتحتش. جرّب صورة تانية.', true); }; return l; }
async function showPic(id) { const b = h('div', 'pv', 'بيحمّل الصورة…'); sheet('الصورة', b); const r = await api('pic', {id}); if (!r.data) { b.textContent = r.error; return; } const i = h('img'); i.alt = 'الصورة المرفقة'; i.src = 'data:image/jpeg;base64,' + r.data; b.replaceChildren(i); }

/* ---------- الصفحات ---------- */
const PG = {};
const bar = (a, me) => { const b = h('span', 'rb'), i = h('i'); i.style.width = Math.min(100, a / 1.5) + '%'; b.append(i, h('u')); return b; };
const ranks = (l, br, tap) => h('ol', 'rk', l.map((x, i) => h('li', (x.me ? 'me ' : '') + (i && l[i - 1].r !== x.r - 1 ? 'gp' : ''), h('span', 'rn n', String(x.r)), h('span', 'rw', h('b', '', nm(x.n), x.me ? h('em', '', 'إنت') : null), br ? h('small', '', 'فرع ' + x.b) : null, bar(x.a)), h('span', 'ra n ' + (x.a >= 100 ? 'g' : ''), pct(x.a)))));
const brRows = (l) => h('ol', 'rk', l.map((x, i) => h('li', x.b === U.branch ? 'me' : '', h('span', 'rn n', String(i + 1)), h('span', 'rw', h('b', '', 'فرع ' + x.b, x.b === U.branch ? h('em', '', 'فرعك') : null), bar(x.a)), h('span', 'ra n ' + (x.a >= 100 ? 'g' : ''), pct(x.a)))));
let prev = false, scope = 'branch', T1 = {};
async function getTeam(p, fresh) { const k = p ? 1 : 0; if (T1[k] && !fresh) return T1[k]; const r = await api('team', {prev: k}); if (r.error) return r; T1[k] = r; if (!k) T = r; U = r.user; return r; }
const noT = (r) => prev ? h('div', 'note', h('b', '', 'مفيش تارجت سيلز متسجل لشهر ' + mon(r.month)), h('p', '', 'عشان كده الترتيب مش ظاهر.')) : h('div', 'note', h('b', '', 'تارجت ' + mon(r.month) + ' لسه ما اتحطش'), h('p', '', 'الترتيب بيظهر أول ما التارجت يتحط. لحد ما يتحط، شوف الشهر اللي فات.'));
PG.me = {t: 'أنا فين', i: 'me', async draw(pg) {
  const r = await getTeam(prev); if (r.error) return pg(fail(r.error, go));
  const m = r.me, o = [seg(prev ? 1 : 0, [[0, 'الشهر ده'], [1, 'الشهر اللي فات']], (k) => { prev = !!k; go(); })];
  if (!m) o.push(h('div', 'card none', 'مفيش مبيعات باسمك في ' + mon(r.month) + ' لحد دلوقتي.'));
  else {
    const a = m.ach == null ? null : Math.round(m.ach * 10) / 10;
    o.push(h('section', 'hero', h('div', 'hl', h('small', '', (prev ? 'شهر ' + mon(r.month) : 'من أول ' + mon(r.month) + ' لحد ' + dt(r.last))), a == null ? [h('b', 'big n', num(m.net)), h('span', '', 'جنيه مبيعات')] : [h('b', 'big n', a + '%'), h('span', '', 'من تارجتك')]),
      a == null ? null : h('div', 'hb', (() => { const i = h('i'); i.style.width = Math.min(100, a) + '%'; return i; })()),
      a == null ? null : h('div', 'h3', h('span', '', h('small', '', 'مبيعاتك'), h('b', 'n', num(m.net))), m.target ? h('span', '', h('small', '', 'التارجت'), h('b', 'n', num(m.target))) : null, prev || a == null ? null : h('span', '', h('small', '', m.net >= m.target ? 'زيادة عن التارجت' : r.left > 0 ? 'محتاج كل يوم' : 'الباقي'), h('b', 'n', num(m.net >= m.target ? m.net - m.target : r.left > 0 ? m.need : m.target - m.net))))));
    o.push(h('div', 'k4' + (prev ? ' t3' : ''), [['آخر يوم', num(m.now), dt(r.last)], ['القطع في الفاتورة', m.upt == null ? '–' : m.upt.toFixed(2), 'UPT'], ['متوسط الفاتورة', m.atv == null ? '–' : num(m.atv), 'ATV'], ['المرتجع', m.ret == null ? '–' : pct(m.ret), 'من البيع']].filter((x, i) => !(prev && !i)).map((x) => h('div', '', h('small', '', x[0]), h('b', 'n', x[1]), h('small', 'q', x[2])))));
  }
  if (!r.hasT) o.push(noT(r));
  else {
    const list = scope === 'branch' ? ranks(r.branch) : scope === 'all' ? ranks(r.all, true) : brRows(r.branches);
    o.push(h('section', 'card', h('div', 'pos', h('div', '', h('b', 'n', r.brank || '–'), h('span', '', 'من ' + r.branch.length + ' في فرعك')), h('div', '', h('b', 'n', r.rank || '–'), h('span', '', 'من ' + r.of + ' في كل الفروع'))), r.rank ? null : h('p', 'mut', 'اسمك لسه مش متربط بتارجت الشهر ده. كلّم مدير الفرع.'), seg(scope, [['branch', 'فرعي'], ['all', 'كل السيلز'], ['br', 'الفروع']], (k) => { scope = k; go(); }), list, h('p', 'mut', 'الترتيب بنسبة التحقيق. زمايلك بيشوفوا نسبتك وترتيبك، ومش بيشوفوا مبيعاتك.')));
  }
  pg(...o);
}};
let cb = '', ct = 'rank', MK = {};
PG.crew = {t: 'الفريق', i: 'crew', async draw(pg) {
  const r = await getTeam(prev); if (r.error) return pg(fail(r.error, go)); const o = [], br = U.role === 'branch';
  if (U.role === 'admin') o.push(h('div', 'lk', btn('', () => { location.hash = 'acc'; }, ic('user'), h('span', '', h('b', '', 'حسابات السيلز'), h('small', '', 'اعمل يوزر لكل سيلز أو وقفه')), ic('go', 18)), btn('', () => { location.hash = 'terms'; }, ic('terms'), h('span', '', h('b', '', 'القاموس'), h('small', '', 'ضيف أو عدّل المصطلحات')), ic('go', 18))));
  o.push(seg(ct, [['rank', 'ترتيب السيلز'], ['br', 'الفروع'], ['quiz', 'نتايج الأسئلة']], (k) => { ct = k; go(); }));
  if (ct === 'quiz') o.push(await marksCard()); else {
    o.push(seg(prev ? 1 : 0, [[0, 'الشهر ده'], [1, 'الشهر اللي فات']], (k) => { prev = !!k; go(); }));
    if (!r.hasT) o.push(noT(r)); else if (ct === 'br') o.push(h('section', 'card', h('h2', '', 'تحقيق سيلز كل فرع'), brRows(r.branches)));
    else { let l = br ? r.branch : r.all; const s = h('select'); if (!br) { s.append(new Option('كل الفروع', '')); [...new Set(l.map((x) => x.b))].forEach((b) => s.append(new Option('فرع ' + b, b))); s.value = cb; s.setAttribute('aria-label', 'الفرع'); s.onchange = () => { cb = s.value; go(); }; if (cb) l = l.filter((x) => x.b === cb).map((x, i) => ({...x, r: i + 1})); } o.push(h('section', 'card', h('div', 'ch', h('h2', '', br ? 'سيلز فرع ' + U.branch : cnt(l.length, 'سيلز واحد', 'اتنين سيلز', 'سيلز', 'سيلز')), br ? null : s), ranks(l, !br && !cb), h('p', 'mut', 'المبيعات والتفاصيل في صفحات السيلز في التقارير.'))); }
  }
  pg(...o);
}};
let mkm = '';
async function marksCard() {
  const r = await api('marks', {month: mkm}); if (r.error) return fail(r.error, go); const l = r.list.filter((x) => x.q || x.days), no = r.list.length - l.length, pm = plus(today().slice(0, 7) + '-01', -1).slice(0, 7), cm = today().slice(0, 7);
  const c = h('section', 'card', h('div', 'ch', h('h2', '', 'درجة الأسئلة من 10'), seg(r.month, [[cm, mon(cm)], [pm, mon(pm)]], (k) => { mkm = k; go(); })));
  if (!r.on) c.append(h('div', 'note', h('b', '', 'الأسئلة لسه مش شغالة'), h('p', '', U.role === 'admin' ? 'راجعها من صفحة الأسئلة وشغّلها.' : 'هتبدأ لما الإدارة تراجعها وتشغلها.')));
  if (!r.list.length) c.append(h('div', 'none', 'مفيش حسابات سيلز لسه.'));
  else c.append(h('div', 'tw', h('table', '', h('thead', '', h('tr', '', ['السيلز', 'الدرجة', 'الصح', 'الأيام', 'النقط'].map((x) => h('th', '', x)))), h('tbody', '', l.map((x) => h('tr', '', h('td', '', h('b', '', nm(x.n)), U.role === 'branch' ? null : h('small', '', x.b)), h('td', 'n', h('b', '', x.mark == null ? '–' : x.mark)), h('td', 'n', x.pct == null ? '–' : x.pct + '%'), h('td', 'n', x.days), h('td', 'n', x.pts)))))), h('p', 'mut', 'الدرجة = نسبة الصح × الانتظام. ' + r.min + ' يوم في الشهر يكفوا للانتظام الكامل، فاللي في إجازة مش بيتظلم.' + (no ? ' ' + cnt(no, 'حساب واحد لسه ما جاوبش.', 'حسابين لسه ما جاوبوش.', 'حسابات لسه ما جاوبوش.', 'حساب لسه ما جاوبوش.') : '')));
  return c;
}
/* ---------- موجود فين ---------- */
let wq = '', wl = null, wn = 0, wseq = 0, wtm;
PG.where = {t: 'موجود فين؟', i: 'where', draw(pg) {
  const i = inp('search', wq, 'كود الموديل أو رقمه'); i.dir = 'ltr'; i.autocomplete = 'off'; i.spellcheck = false; i.enterKeyHint = 'search'; i.setAttribute('aria-label', 'كود الموديل'); const res = h('div', 'res');
  const show = () => { res.replaceChildren(); if (!wl) { res.append(h('div', 'none', 'اكتب رقم الموديل من البطاقة، زي 6688، وشوف مقاساته موجودة في أنهي فرع.')); return; } if (wl.error) { res.append(h('div', 'none', wl.error)); return; } if (!wl.length) { res.append(h('div', 'none', 'مفيش موديل بالرقم ده في موسم 26 و27. راجع البطاقة.')); return; } res.append(h('p', 'mut', wn > wl.length ? 'أول ' + wl.length + ' من ' + wn + '. كمّل الرقم عشان تلاقيه أسرع.' : cnt(wn, 'موديل واحد', 'موديلين', 'موديلات', 'موديل')), h('div', 'gal', wl.map((m) => btn('', () => item(m), thumb(m.code), h('b', '', nm(m.model)), h('small', '', m.group))))); };
  const run = async () => { const q = i.value.trim(); wq = q; if (q.length < 2) { wl = null; return show(); } const s = ++wseq; res.replaceChildren(load()); const r = await api('where', {q}); if (s !== wseq) return; wl = r.list || {error: r.error}; wn = r.n; show(); };
  i.oninput = () => { clearTimeout(wtm); wtm = setTimeout(run, 450); }; const f = h('form', 'sr', ic('where', 20), i); f.onsubmit = (e) => { e.preventDefault(); clearTimeout(wtm); i.blur(); run(); }; show(); pg(f, res);
}};
async function item(m) {
  const b = h('div', 'it', load()); sheet(m.model, b); const r = await api('where', {code: m.code}); if (r.error) return b.replaceChildren(h('div', 'none', r.error));
  const d = r.item, im = h('img', 'bp'); im.alt = d.model; if (d.img) { im.src = d.img; im.onerror = () => im.replaceWith(thumb(d.code, 'bp')); }
  const ZO = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL', '4XL', '5XL', '6XL'], zk = (s) => { const k = String(s).trim().toUpperCase().replace(/^2XL$/, 'XXL').replace(/^3XL$|^XXXXL$/, (x) => x === '3XL' ? 'XXXL' : '4XL'), i = ZO.indexOf(k); return i >= 0 ? i : 100 + (parseFloat(k) || 900); }; r.colors.forEach((x) => x.sizes.sort((p, q) => zk(p.s) - zk(q.s) || (p.s < q.s ? -1 : 1)));
  let c = 0; const body = h('div', 'im'), draw = () => {
    const x = r.colors[c]; if (!x) return body.replaceChildren(h('div', 'none', 'تفاصيل الستوك للموديل ده لسه ما وصلتش.'));
    const has = {}; x.sizes.forEach((s) => Object.keys(s.at).forEach((k) => { has[k] = 1; })); const bs = Object.keys(has).sort((p, q) => (q === r.mine) - (p === r.mine) || x.sizes.filter((s) => s.at[q]).length - x.sizes.filter((s) => s.at[p]).length), dc = x.sizes.some((s) => s.dc);
    body.replaceChildren(r.colors.length > 1 ? h('div', 'cs', r.colors.map((k, i) => { const z = btn('', () => { c = i; draw(); }, k.c); z.setAttribute('aria-pressed', i === c); return z; })) : h('p', 'mut', 'اللون: ' + x.c),
      bs.length || dc ? h('div', 'tw', h('table', 'wm', h('thead', '', h('tr', '', h('th', '', 'الفرع'), x.sizes.map((s) => h('th', 'n', s.s)))), h('tbody', '', bs.map((k) => h('tr', k === r.mine ? 'me' : '', h('td', '', h('b', '', k)), x.sizes.map((s) => { const v = s.at[k]; return h('td', 'n', !v ? h('span', 'z', '–') : r.full || k === r.mine ? h('b', '', v) : v === 1 ? h('span', 'l1', '1') : (() => { const y = h('span', 'dot', ic('ok', 16)); y.setAttribute('aria-label', 'موجود'); return y; })()); }))), dc ? h('tr', 'dc', h('td', '', h('b', '', 'المخزن')), x.sizes.map((s) => h('td', 'n', s.dc ? h('span', 'dot', ic('ok', 16)) : h('span', 'z', '–')))) : null))) : h('div', 'none', 'اللون ده خلصان في كل الفروع.'),
      h('p', 'mut', r.full ? 'العدد الموجود في كل فرع.' : 'الرقم في فرعك هو العدد عندك. في الفروع التانية: علامة صح يعني موجود، و1 يعني آخر قطعة. كلّم الفرع قبل ما تبعت العميل.'));
  }; draw();
  b.replaceChildren(h('div', 'ih', d.img ? im : thumb(d.code, 'bp'), h('dl', '', [['النوع', d.group], ['الفيت', d.fit], ['الخامة', d.fabric], ['السعر قبل أي عرض', Number(String(d.price).replace(/,/g, '')) ? num(String(d.price).replace(/,/g, '')) : '']].filter((x) => x[1] && x[1] !== '-').map((x) => h('div', '', h('dt', '', x[0]), h('dd', '', nm(x[1])))))), body);
}
/* ---------- القاموس ---------- */
let TE = null, tq = '', tc = '';
PG.terms = {t: 'القاموس', i: 'terms', async draw(pg) {
  if (!TE) { const r = await api('terms'); if (r.error) return pg(fail(r.error, go)); TE = r.list; }
  const i = inp('search', tq, 'ابحث بالعربي أو الإنجليزي'); i.setAttribute('aria-label', 'ابحث'); const box = h('div', 'dl'), cs = h('div', 'cs sc'), cats = [...new Set(TE.map((x) => x.c))];
  const show = () => { const q = tq.trim().toLowerCase(), l = TE.filter((x) => (!tc || x.c === tc) && (!q || (x.e + ' ' + x.a + ' ' + x.m).toLowerCase().includes(q))); cs.replaceChildren(...['', ...cats].map((c) => { const b = btn('', () => { tc = c; show(); }, c || 'الكل'); b.setAttribute('aria-pressed', c === tc); return b; })); box.replaceChildren(...(l.length ? l.map((x) => { const e = h(U.role === 'admin' ? 'button' : 'div', 'te' + (x.on ? '' : ' off'), h('span', 'tp', h('b', '', x.a), h('bdi', '', x.e)), h('span', 'mm', x.m), x.on ? null : h('em', '', 'مخفي')); if (U.role === 'admin') { e.type = 'button'; e.onclick = () => termForm(x, cats); } return e; }) : [h('div', 'none', 'مفيش مصطلح بالكلمة دي.')])); };
  i.oninput = () => { tq = i.value; show(); }; show(); const f = h('form', 'sr', ic('where', 20), i); f.onsubmit = (e) => { e.preventDefault(); i.blur(); };
  pg(f, cs, U.role === 'admin' ? btn('b2', () => termForm(null, cats), 'ضيف مصطلح') : null, box);
}};
function termForm(x, cats) {
  const e = inp('text', x ? x.e : ''), a = inp('text', x ? x.a : ''), m = h('textarea'), c = h('select'), on = inp('checkbox'), g = h('button', 'b1', 'احفظ'); e.dir = 'ltr'; m.rows = 3; m.value = x ? x.m : ''; cats.forEach((k) => c.append(new Option(k, k))); if (x) c.value = x.c; on.checked = !x || x.on;
  const f = h('form', 'fm', field('بالإنجليزي', e), field('بالعربي', a), field('معناه في كلمتين', m), field('القسم', c), h('label', 'ck', on, h('span', '', 'ظاهر للسيلز')), g); [e, a, m].forEach((k) => { k.required = true; });
  f.onsubmit = (ev) => { ev.preventDefault(); busy(g, async () => { const r = await api('saveTerm', {x: {old: x ? x.e : '', e: e.value, a: a.value, m: m.value, c: c.value, on: on.checked}}); if (!r.ok) return toast(r.error, true); TE = null; shut(); toast('اتحفظ.'); go(); }); }; sheet(x ? 'تعديل مصطلح' : 'مصطلح جديد', f);
}
/* ---------- الطلبات ---------- */
const RT = {annual: ['سنوي', 'بيتطلب قبلها بيوم على الأقل'], casual: ['عارضة', 'ظرف مفاجئ، لحد يومين'], sick: ['مرضي', 'وممكن ترفق صورة الشهادة'], advance: ['سلفة', 'مبلغ من المرتب']};
const ST = {mgr: ['عند مدير الفرع', 'w'], adm: ['عند الإدارة', 'w'], ok: ['اتوافق عليه', 'g'], no: ['اترفض', 'r'], off: ['اتلغى', 'z']};
const span = (r) => r.type === 'advance' ? num(r.amount) + ' جنيه' : r.from === r.to ? dt(r.from, true) : 'من ' + dt(r.from) + ' لـ ' + dt(r.to) + ' · ' + cnt(r.days, 'يوم', 'يومين', 'أيام', 'يوم');
let RQ = null;
PG.reqs = {t: 'الطلبات', i: 'reqs', async draw(pg) {
  const r = await api('reqs'); if (r.error) return pg(fail(r.error, go)); RQ = r.list; const can = U.role === 'seller' || U.role === 'branch', act = RQ.filter((x) => x.act), rest = RQ.filter((x) => !x.act);
  const row = (x) => btn('rq', () => reqView(x), h('span', 'rm', h('b', '', U.role === 'seller' ? (x.type === 'advance' ? 'سلفة' : 'إجازة ' + RT[x.type][0]) : [nm(x.name), h('i', '', ' · ' + (x.type === 'advance' ? 'سلفة' : 'إجازة ' + RT[x.type][0]))]), h('small', '', span(x), U.role === 'admin' ? ' · فرع ' + x.branch : '')), h('em', 'st ' + ST[x.status][1], ST[x.status][0]));
  const wait = T ? (T.wait = act.length, nav(), 1) : 0;
  pg(can ? btn('b1 wide', reqForm, 'طلب جديد') : null, act.length ? h('section', 'card', h('h2', '', 'مستنية ردك (' + act.length + ')'), h('div', 'ls', act.map(row))) : null, h('section', 'card', h('h2', '', U.role === 'seller' ? 'طلباتك' : act.length ? 'باقي الطلبات' : 'الطلبات'), rest.length ? h('div', 'ls', rest.map(row)) : h('div', 'none', U.role === 'seller' ? 'لسه ما بعتّش أي طلب.' : 'مفيش طلبات' + (act.length ? ' تانية.' : ' لسه.'))), h('p', 'mut', U.role === 'seller' ? 'الطلب بيروح لمدير الفرع وبعده الإدارة. زمايلك مش بيشوفوه.' : U.role === 'branch' ? 'بتشوف طلبات فرعك بس. موافقتك بتبعت الطلب للإدارة.' : 'موافقتك نهائية، حتى لو مدير الفرع لسه ما ردش.'));
}};
function reqForm() {
  let t = 'annual', pic = ''; const d1 = inp('date', plus(today(), 1)), d2 = inp('date', plus(today(), 1)), am = inp('number'), why = h('textarea'), g = h('button', 'b1 wide', 'ابعت الطلب'), dd = h('p', 'mut'); why.rows = 3; am.inputMode = 'numeric'; am.min = 50; am.max = 100000;
  const lf = h('div', 'g2', field('من يوم', d1), field('لحد يوم', d2)), af = field('المبلغ بالجنيه', am), pv = h('div', 'pv0'), pf = h('div', 'pfx', picker('صورة الشهادة (لو موجودة)', (d) => { pic = d; const i = h('img'); i.alt = 'الشهادة'; i.src = 'data:image/jpeg;base64,' + d; pv.replaceChildren(i, btn('b3', () => { pic = ''; pv.replaceChildren(); }, 'شيلها')); }), pv, h('small', '', 'بيشوفها مدير الفرع والإدارة بس.')), wl = h('span', '', 'السبب');
  const sync = () => { lf.hidden = dd.hidden = t === 'advance'; af.hidden = t !== 'advance'; pf.hidden = t !== 'sick'; am.required = why.required = t === 'advance'; d1.required = d2.required = t !== 'advance'; am.disabled = t !== 'advance'; d1.disabled = d2.disabled = t === 'advance'; wl.textContent = t === 'advance' ? 'السبب' : 'السبب (اختياري)'; d1.min = t === 'annual' ? plus(today(), 1) : plus(today(), -7); if (d1.value < d1.min) d1.value = d1.min; if (d2.value < d1.value) d2.value = d1.value; d2.min = d1.value; const k = Math.round((new Date(d2.value) - new Date(d1.value)) / 864e5) + 1; dd.textContent = k > 0 ? 'يعني ' + cnt(k, 'يوم واحد', 'يومين', 'أيام', 'يوم') + '.' : ''; };
  d1.onchange = d2.onchange = sync; const ty = h('div', 'ty', Object.keys(RT).map((k) => { const i = inp('radio'); i.name = 'rt'; i.value = k; i.checked = k === t; i.onchange = () => { t = k; if (k === 'casual' || k === 'sick') { d1.min = ''; d1.value = d2.value = today(); } sync(); }; return h('label', '', i, h('span', '', h('b', '', k === 'advance' ? 'سلفة' : 'إجازة ' + RT[k][0]), h('small', '', RT[k][1]))); }));
  const f = h('form', 'fm', ty, lf, dd, af, h('label', 'fl', wl, why), pf, g); sync();
  f.onsubmit = (e) => { e.preventDefault(); busy(g, async () => { g.textContent = 'بيتبعت…'; const r = await api('reqNew', {x: {type: t, from: d1.value, to: d2.value, amount: am.value, why: why.value, pic: t === 'sick' ? pic : ''}}); g.textContent = 'ابعت الطلب'; if (!r.ok) return toast(r.net ? 'مفيش اتصال. اتأكد من القايمة قبل ما تبعت تاني.' : r.error, true); shut(); toast('الطلب اتبعت.'); go(); }); }; sheet('طلب جديد', f);
}
function reqView(x) {
  const no = h('textarea'), step = (t, who, at, note, st) => h('li', st, h('b', '', t), who ? h('small', '', nm(who), ' · ', n(at)) : null, note ? h('p', '', note) : null), b = h('div', 'rv', h('p', 'rs', h('em', 'st ' + ST[x.status][1], ST[x.status][0])), h('dl', 'dd', [['الاسم', x.name + ' · فرع ' + x.branch], ['الطلب', x.type === 'advance' ? 'سلفة' : 'إجازة ' + RT[x.type][0]], [x.type === 'advance' ? 'المبلغ' : 'الأيام', span(x)], ['السبب', x.why], ['اتبعت', x.at]].filter((k) => k[1]).map((k) => h('div', '', h('dt', '', k[0]), h('dd', '', k[1])))), x.pic ? btn('b3', () => showPic(x.pic), 'شوف الصورة') : null, h('ol', 'tl', x.mgr ? step('مدير الفرع ' + (x.status === 'no' && !x.adm ? 'رفض' : 'وافق'), x.mgr, x.mgrAt, x.mgrNote, 'd') : null, x.adm ? step('الإدارة ' + (x.status === 'ok' ? 'وافقت' : 'رفضت'), x.adm, x.admAt, x.admNote, 'd') : null));
  const send = (bt, yes) => busy(bt, async () => { const r = await api('reqAct', {id: x.id, yes, note: no.value}); if (!r.ok) return toast(r.error, true); shut(); toast(yes === 'cancel' ? 'الطلب اتلغى.' : yes ? 'وافقت على الطلب.' : 'رفضت الطلب.'); go(); });
  if (x.act) { no.rows = 2; const a = btn('b1', () => send(a, true), 'وافق'), z = btn('b2 rd', () => { if (!no.value.trim()) { no.focus(); return toast('اكتب سبب الرفض الأول.', true); } send(z, false); }, 'ارفض'); b.append(field('ملاحظة (لازم لو هترفض)', no), h('div', 'g2', a, z)); }
  if (x.mine && (x.status === 'mgr' || x.status === 'adm')) { const z = btn('b2', () => send(z, 'cancel'), 'الغي الطلب'); b.append(z); }
  sheet('تفاصيل الطلب', b);
}
/* ---------- الأسئلة للسيلز ---------- */
let QZ = null, qi = 0;
PG.quiz = {t: 'أسئلة النهارده', i: 'quiz', async draw(pg) {
  if (!QZ || QZ.day !== today()) { const r = await api('quiz'); if (r.error) return pg(fail(r.error, go)); QZ = r; if (!r.off) { qi = r.list.findIndex((x) => x.pick === undefined); if (qi < 0) qi = r.list.length; } }
  const r = QZ; if (r.off || !r.list.length) return pg(h('div', 'card none', h('b', '', 'الأسئلة لسه ما بدأتش'), h('p', '', 'أول ما الإدارة تشغلها هتلاقي 3 أسئلة كل يوم هنا.')));
  if (qi >= r.list.length) return pg(...qDone(r)); const q = r.list[qi], done = q.pick !== undefined, box = h('div', 'qo');
  q.o.forEach((o, i) => { const b = btn(done ? (q.right === i ? 'ok' : q.pick === i ? (q.poll ? 'pk' : 'no') : '') : '', async () => { [...box.children].forEach((c) => { c.disabled = true; }); b.classList.add('pk'); const a = await api('answer', {id: q.id, pick: i}); if (a.error) { [...box.children].forEach((c) => { c.disabled = false; }); b.classList.remove('pk'); if (!a.net) QZ = null; toast(a.error, true); return; } Object.assign(q, {pick: i, ok: a.ok, right: a.right, why: a.why, pts: a.pts}); go(); }, o, done && q.right === i ? ic('ok', 20) : done && q.pick === i && !q.poll ? ic('x', 18) : null); b.disabled = done; box.append(b); });
  pg(h('div', 'qs', r.list.map((x, i) => h('i', i === qi ? 'c' : x.pick !== undefined ? 'd' : ''))), h('section', 'card qc', h('small', '', 'سؤال ' + (qi + 1) + ' من ' + r.list.length + ' · ' + (q.poll ? 'رأيك' : q.cat)), q.code ? thumb(q.code, 'qp') : null, h('h2', '', q.q), box, done ? h('div', 'wy ' + (q.poll ? '' : q.ok ? 'g' : 'r'), h('b', '', (q.poll ? 'وصل رأيك' : q.ok ? 'إجابة صح' : 'مش دي') + ' · +' + q.pts + ' نقط'), q.why ? h('p', '', q.why) : null) : null, done ? btn('b1 wide', () => { qi = r.list.findIndex((x) => x.pick === undefined); if (qi < 0) { qi = r.list.length; QZ = null; } go(); }, r.list.some((x) => x.pick === undefined) ? 'السؤال اللي بعده' : 'شوف نتيجتك') : null)); if (done) { const e = $('page').querySelector('.qc .b1'); e && e.scrollIntoView({block: 'nearest', behavior: 'smooth'}); }
}};
function qDone(r) {
  const p = r.list.reduce((a, x) => a + (x.pts || 0), 0), good = r.list.filter((x) => x.ok === 1).length, of = r.list.filter((x) => !x.poll).length;
  return [h('section', 'hero', h('div', 'hl', h('small', '', 'خلصت أسئلة النهارده'), h('b', 'big n', '+' + p), h('span', '', 'نقطة')), h('div', 'h3', h('span', '', h('small', '', 'صح'), h('b', '', good + ' من ' + of)), h('span', '', h('small', '', 'أيام ورا بعض'), h('b', 'n', r.streak)), h('span', '', h('small', '', 'درجة الشهر من 10'), h('b', 'n', r.me.mark == null ? '–' : r.me.mark)))),
    h('p', 'mut', 'الدرجة = نسبة الصح × الانتظام. ' + r.min + ' يوم في الشهر يكفوا، فالإجازة مش بتأثر عليك. اللي غلطت فيه بيرجعلك بعد يومين.'),
    h('section', 'card', h('h2', '', 'أسئلة النهارده'), h('div', 'ls', r.list.map((x) => h('div', 'qr', h('i', x.poll ? 'z' : x.ok ? 'g' : 'r', x.poll || x.ok ? ic('ok', 16) : ic('x', 15)), h('span', '', h('b', '', x.q), h('small', '', x.poll ? 'رأيك: ' + x.o[x.pick] : x.o[x.right])))))),
    h('section', 'card', h('h2', '', 'الشارات'), h('div', 'bd', r.badges.map((b) => { const i = h('i'); i.style.width = b.v / b.of * 100 + '%'; return h('div', b.v >= b.of ? 'on' : '', h('b', '', b.t), h('span', 'mb', i), h('small', 'n', b.v + '/' + b.of)); }))),
    h('section', 'card', h('h2', '', 'الترتيب بالنقط الشهر ده'), h('ol', 'rk', r.board.map((x) => h('li', x.me ? 'me' : '', h('span', 'rn n', x.r), h('span', 'rw', h('b', '', nm(x.n), x.me ? h('em', '', 'إنت') : null), h('small', '', 'فرع ' + x.b)), h('span', 'ra n', x.pts))))),
    h('section', 'card', h('h2', '', 'تحدي الفروع الأسبوع ده'), h('p', 'mut', 'متوسط النقط لكل سيلز من ' + dt(r.week.from, true)), h('ol', 'rk', r.week.list.map((x, i) => h('li', x.b === U.branch ? 'me' : '', h('span', 'rn n', i + 1), h('span', 'rw', h('b', '', 'فرع ' + x.b)), h('span', 'ra n', x.v)))))];
}
/* ---------- بنك الأسئلة (أدمن) ---------- */
let QB = null, qc = '', qf = '';
PG.bank = {t: 'الأسئلة', i: 'bank', async draw(pg) {
  if (!QB) { const r = await api('qList'); if (r.error) return pg(fail(r.error, go)); QB = r; }
  const all = QB.list, cats = ['بيع', 'موديلات', 'تشغيل', 'مصطلحات', 'رأي', ...new Set(all.map((x) => x.cat))].filter((c, i, a) => a.indexOf(c) === i && all.some((x) => x.cat === c)), l = all.filter((x) => (!qc || x.cat === qc) && (!qf || (qf === 'on') === x.on)), on = all.filter((x) => x.on).length;
  const save = async (x, m) => { const r = await api('qSave', {x}); if (!r.ok) { toast(r.error, true); return false; } if (m) toast(m); return true; };
  const ms = btn(QB.on ? 'b2 rd' : 'b1', () => busy(ms, async () => { if (await save({quiz: !QB.on}, QB.on ? 'الأسئلة وقفت.' : 'الأسئلة اشتغلت للسيلز.')) { QB.on = !QB.on; go(); } }), QB.on ? 'وقّف الأسئلة' : 'شغّل الأسئلة للسيلز');
  const sel = h('div', 'cs sc', ['', ...cats].map((c) => { const b = btn('', () => { qc = c; go(); }, (c || 'الكل') + ' ' + all.filter((x) => !c || x.cat === c).length); b.setAttribute('aria-pressed', c === qc); return b; }));
  const many = l.some((x) => !x.on), ab = btn('b3', () => busy(ab, async () => { const ids = l.filter((x) => x.on !== many).map((x) => x.id); if (await save({ids, on: many}, many ? 'اتفعّلوا.' : 'اتقفلوا.')) { all.forEach((x) => { if (ids.includes(x.id)) x.on = many; }); go(); } }), many ? 'فعّل اللي ظاهر (' + l.filter((x) => !x.on).length + ')' : 'اقفل اللي ظاهر');
  const gn = btn('b3', () => busy(gn, async () => { const r = await api('qGen'); if (!r.ok) return toast(r.error, true); QB = null; qc = 'موديلات'; toast(r.n ? 'نزل ' + cnt(r.n, 'سؤال واحد', 'سؤالين', 'أسئلة', 'سؤال') + ' بالصور، مقفولين لحد ما تفعّلهم.' : 'مفيش موديلات جديدة لأسئلة تانية.'); go(); }), 'أسئلة بالصور من الموديلات');
  pg(h('section', 'card', h('div', 'sw', h('div', '', h('b', '', QB.on ? 'الأسئلة شغالة' : 'الأسئلة واقفة'), h('small', '', on + ' مفعّل من ' + all.length + ' · ' + QB.sellers + ' حساب سيلز')), ms), h('p', 'mut', 'راجع كل سؤال وفعّله. السيلز بيجيله 3 أسئلة في اليوم من المفعّل بس.')), sel, h('div', 'tb', btn('b2', () => qForm(null, cats), 'سؤال جديد'), gn, l.length ? ab : null),
    l.length ? h('div', 'ql', l.map((x) => { const t = inp('checkbox'); t.checked = x.on; t.setAttribute('aria-label', 'مفعّل'); t.onchange = async () => { t.disabled = true; const v = t.checked; if (await save({ids: [x.id], on: v})) { x.on = v; } else t.checked = !v; t.disabled = false; }; const wr = x.st.n && x.ok ? Math.round(x.st.c / x.st.n * 100) : null; return h('article', '', h('label', 'tg', t, h('i')), btn('qb', () => qForm(x, cats), x.code ? thumb(x.code, 'qm') : null, h('span', '', h('small', '', x.cat + (x.st.n ? ' · ' + (x.ok ? wr + '% صح من ' : '') + cnt(x.st.n, 'إجابة', 'إجابتين', 'إجابات', 'إجابة') : '')), h('b', '', x.q), h('small', 'an', x.ok ? 'الصح: ' + x.o[x.ok - 1] : x.o.map((o, i) => o + (x.st.p[i] ? ' (' + x.st.p[i] + ')' : '')).join(' · '))))); })) : h('div', 'none', 'مفيش أسئلة هنا.'));
}};
function qForm(x, cats) {
  const q = h('textarea'), c = h('select'), why = h('textarea'), on = inp('checkbox'), g = h('button', 'b1 wide', 'احفظ'), os = [0, 1, 2, 3].map((i) => inp('text', x ? x.o[i] || '' : '')), rs = [0, 1, 2, 3].map((i) => { const r = inp('radio'); r.name = 'ok'; r.checked = x ? x.ok === i + 1 : i === 0; r.setAttribute('aria-label', 'الإجابة الصح رقم ' + (i + 1)); return r; }), po = inp('checkbox'); q.rows = 3; why.rows = 2; q.required = true; q.value = x ? x.q : ''; why.value = x ? x.why : ''; on.checked = !!x && x.on; po.checked = !!x && !x.ok;
  [...new Set(['بيع', 'موديلات', 'تشغيل', 'مصطلحات', 'رأي', ...cats])].forEach((k) => c.append(new Option(k, k))); c.value = x ? x.cat : qc || 'بيع'; const sync = () => rs.forEach((r) => { r.disabled = po.checked; }); po.onchange = sync; sync();
  const f = h('form', 'fm', x && x.code ? thumb(x.code, 'qp') : null, field('السؤال', q), field('النوع', c), h('fieldset', '', h('legend', '', 'الاختيارات، وعلّم على الصح'), os.map((o, i) => h('div', 'op', rs[i], o))), h('label', 'ck', po, h('span', '', 'سؤال رأي، من غير إجابة صح')), field('الشرح بعد الإجابة', why), h('label', 'ck', on, h('span', '', 'مفعّل للسيلز')), g);
  f.onsubmit = (e) => { e.preventDefault(); const k = rs.findIndex((r) => r.checked), v = os.map((o) => o.value.trim()); if (!po.checked && !v[k]) return toast('الإجابة الصح فاضية.', true); const o = v.filter(Boolean); busy(g, async () => { const r = await api('qSave', {x: {id: x ? x.id : '', cat: c.value, q: q.value, o, ok: po.checked ? 0 : o.indexOf(v[k]) + 1, why: why.value, on: on.checked}}); if (!r.ok) return toast(r.error, true); QB = null; shut(); toast('اتحفظ.'); go(); }); }; sheet(x ? 'تعديل السؤال' : 'سؤال جديد', f);
}
/* ---------- التشيك ليست ---------- */
let CK = null, cd = '', cbr = '', pend = {on: {}, off: {}}, ctm, csv = '';
async function flushChk() {
  clearTimeout(ctm); if (flushChk.b) return; const on = Object.keys(pend.on), off = Object.keys(pend.off), nt = pend.note; if (!on.length && !off.length && nt === undefined) return; flushChk.b = 1; pend = {on: {}, off: {}}; saved('بيحفظ…');
  const r = await api('chkSave', {x: {on, off, note: nt}}); flushChk.b = 0;
  if (!r.ok) { on.forEach((k) => { if (!pend.off[k]) pend.on[k] = 1; }); off.forEach((k) => { if (!pend.on[k]) pend.off[k] = 1; }); if (pend.note === undefined && nt !== undefined) pend.note = nt; saved(r.net ? 'مش محفوظ، بيجرب تاني…' : r.error); ctm = setTimeout(flushChk, 6000); return; }
  if (Object.keys(pend.on).length || Object.keys(pend.off).length || pend.note !== undefined) return flushChk(); saved('محفوظ');
}
function saved(t) { csv = t; const e = $('csv'); if (e) e.textContent = t; }
addEventListener('beforeunload', (e) => { if (flushChk.b || Object.keys(pend.on).length || Object.keys(pend.off).length || pend.note !== undefined) e.preventDefault(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) flushChk(); });
PG.chk = {t: 'التشيك ليست', i: 'chk', async draw(pg) {
  const br = U.role === 'branch', dy = cd || today(), key = dy + '|' + cbr; if (!CK || CK.key !== key) { const r = await api('chk', {day: dy, branch: cbr}); if (r.error) return pg(fail(r.error, go)); CK = r; CK.key = key; }
  const r = CK, move = (k) => { cd = plus(dy, k); if (cd >= today()) cd = ''; go(); }, bk = btn('ic fl', () => move(-1), ic('go', 20)), fw = btn('ic', () => move(1), ic('go', 20)); bk.setAttribute('aria-label', 'اليوم اللي قبله'); fw.setAttribute('aria-label', 'اليوم اللي بعده'); fw.disabled = dy >= today();
  const dh = h('div', 'dn', bk, h('b', '', dy === today() ? 'النهارده، ' + dt(dy, true) : dt(dy, true)), fw);
  if (!r.one) return pg(dh, h('section', 'card', h('div', 'ls', r.all.map((x) => btn('rq', () => { cbr = x.b; go(); }, h('span', 'rm', h('b', '', 'فرع ' + x.b), h('small', '', x.score == null ? 'لسه ما بدأش' : x.done + ' من ' + x.n + ' بند · ' + cnt(x.pics, 'صورة', 'صورتين', 'صور', 'صورة').replace(/^0 صورة$/, 'من غير صور') + ' · آخر تعديل ' + x.at.slice(11))), h('span', 'ra n ' + (x.score >= 90 ? 'g' : ''), x.score == null ? '–' : x.score))))));
  const o = r.one, secs = []; r.items.forEach((i) => { let s = secs.find((x) => x.t === i.s); if (!s) secs.push(s = {t: i.s, l: []}); s.l.push(i); });
  const sc = h('b', 'big n'), bi = h('i'), ups = [], score = () => { const v = r.items.reduce((a, i) => a + (o.s[i.n] ? i.p : 0), 0); sc.textContent = v; bi.style.width = v / r.total * 100 + '%'; ups.forEach((f) => f()); };
  const acc = secs.map((s, k) => { const ct = h('span', 'n'), d = h('details', 'card sec', h('summary', '', h('b', '', s.t), ct), h('div', 'ci', s.l.map((i) => { const c = inp('checkbox'), tm = h('small', 'n'); c.checked = !!o.s[i.n]; c.disabled = !r.edit; const l = h('label', 'ck', c, h('span', '', i.t, ' ', tm)); const st = () => { tm.textContent = o.s[i.n] || ''; }; st(); c.onchange = () => { if (c.checked) { o.s[i.n] = new Date().toLocaleTimeString('en-GB', {timeZone: 'Africa/Cairo', hour: '2-digit', minute: '2-digit'}); pend.on[i.n] = 1; delete pend.off[i.n]; } else { delete o.s[i.n]; pend.off[i.n] = 1; delete pend.on[i.n]; } st(); score(); saved('…'); clearTimeout(ctm); ctm = setTimeout(flushChk, 1200); }; return l; }))); ups.push(() => { const k2 = s.l.filter((i) => o.s[i.n]).length; ct.textContent = k2 + '/' + s.l.length; d.classList.toggle('full', k2 === s.l.length); }); d.open = r.edit && !acc0 && s.l.some((i) => !o.s[i.n]) ? (acc0 = 1, true) : false; return d; });
  var acc0; const nt = h('textarea'); nt.rows = 2; nt.value = pend.note !== undefined ? pend.note : o.note; nt.disabled = !r.edit; nt.placeholder = r.edit ? 'مشكلة محتاجة متابعة، أو سبب بند ناقص' : 'مفيش ملاحظات'; nt.oninput = () => { pend.note = nt.value; o.note = nt.value; saved('…'); clearTimeout(ctm); ctm = setTimeout(flushChk, 1500); };
  const ph = h('div', 'pg'), dp = () => ph.replaceChildren(...o.pics.map((id, i) => { const b = btn('pt', () => showPic(id), ic('cam'), h('small', '', 'صورة ' + (i + 1))); return b; }), ...(r.edit && o.pics.length < 8 ? [picker('ضيف صورة', async (d, l, t) => { t.textContent = 'بترفع…'; const z = await api('chkSave', {x: {pic: d}}); t.textContent = 'ضيف صورة'; if (!z.ok) return toast(z.error, true); o.pics.push(z.pic); dp(); toast('الصورة اترفعت.'); })] : o.pics.length ? [] : [h('span', 'mut', 'من غير صور.')])); dp(); score();
  const sv = h('small', '', csv || (o.at ? 'محفوظ' : 'علّم على البند وهيتحفظ لوحده')); sv.id = 'csv';
  pg(br ? null : btn('lnk', () => { cbr = ''; go(); }, 'كل الفروع'), dh, h('section', 'hero sl', h('div', 'hl', h('small', '', 'فرع ' + o.b), h('span', '', sc, h('i', '', ' من ' + r.total)), r.edit ? sv : h('small', '', o.at ? 'آخر تعديل ' + o.at : 'ما اتعملتش في اليوم ده')), h('div', 'hb', bi)), ...acc, h('section', 'card', h('h2', '', 'صور اليوم'), ph, h('p', 'mut', 'لحد 8 صور في اليوم، وبتتمسح لوحدها بعد 14 يوم.')), h('section', 'card', h('h2', '', 'ملاحظات'), nt));
}};
/* ---------- حسابات السيلز (أدمن) ---------- */
let AC = null, ab = '', pick = new Set();
PG.acc = {t: 'حسابات السيلز', i: 'user', async draw(pg) {
  if (!AC) { const r = await api('sellers'); if (r.error) return pg(fail(r.error, go)); AC = r; if (!ab) ab = r.branches[0]; }
  const s = h('select'); AC.branches.forEach((b) => { const l = AC.list.filter((x) => x.b === b); s.append(new Option('فرع ' + b + ' (' + l.filter((x) => x.user).length + ' من ' + l.length + ')', b)); }); s.value = ab; s.setAttribute('aria-label', 'الفرع'); s.onchange = () => { ab = s.value; pick.clear(); go(); };
  const l = AC.list.filter((x) => x.b === ab), nw = l.filter((x) => !x.user), old = l.filter((x) => x.user), g = btn('b1 wide', () => busy(g, async () => { g.textContent = 'بيعمل الحسابات…'; const r = await api('mkSellers', {branch: ab, names: [...pick].slice(0, 10)}); if (!r.ok) { lab(); return toast(r.net ? 'مفيش اتصال. حدّث الصفحة وشوف القايمة قبل ما تعيد.' : r.error, true); } AC = null; pick.clear(); cards(r.list); go(); })), lab = () => { g.textContent = pick.size ? 'اعمل ' + cnt(pick.size, 'حساب واحد', 'حسابين', 'حسابات', 'حساب') : 'اختار أسماء'; g.disabled = !pick.size; };
  lab(); const bx = nw.map((x) => { const c = inp('checkbox'); c.checked = pick.has(x.k); c.onchange = () => { if (c.checked && pick.size >= 10) { c.checked = false; return toast('10 في المرة. اعملهم وكمّل الباقي.', true); } c.checked ? pick.add(x.k) : pick.delete(x.k); lab(); }; return h('label', 'ck', c, h('span', '', h('b', '', nm(x.n)), h('small', '', x.t ? 'عليه تارجت' : 'من غير تارجت، ' + cnt(x.inv, 'فاتورة', 'فاتورتين', 'فواتير', 'فاتورة') + ' آخر 3 أسابيع'))); });
  const tg = nw.filter((x) => x.t).slice(0, 10), al = btn('b3', () => { pick = new Set(tg.map((x) => x.k)); go(); }, 'علّم اللي عليهم تارجت');
  pg(s, h('section', 'card', h('div', 'ch', h('h2', '', 'من غير حساب (' + nw.length + ')'), tg.length ? al : null), nw.length ? [h('div', 'ci', bx), g] : h('div', 'none', 'كل سيلز الفرع ليهم حسابات.')), old.length ? h('section', 'card', h('h2', '', 'ليهم حساب (' + old.length + ')'), h('div', 'ls', old.map((x) => btn('rq', () => accForm(x), h('span', 'rm', h('b', '', nm(x.n)), h('small', 'n', x.user)), h('em', 'st ' + (x.on ? 'g' : 'z'), x.on ? 'شغال' : 'موقوف'))))) : null, h('p', 'mut', 'الأسماء من مبيعات السيستم في آخر 3 أسابيع. كل حساب متربط بمبيعات صاحبه.'));
}};
function cards(l) {
  const u = location.href.split('/team/')[0] + '/', tx = (x) => x.n + '\nاللينك: ' + u + '\nاليوزر: ' + x.user + '\nالباسوورد: ' + x.pass, cp = async (t, b) => { const o = b.textContent; try { await navigator.clipboard.writeText(t); b.textContent = 'اتنسخ'; } catch { b.textContent = 'انسخ بإيدك'; } setTimeout(() => { b.textContent = o; }, 2000); };
  sheet('الحسابات جاهزة', h('div', 'note', h('b', '', 'انسخهم دلوقتي'), h('p', '', 'الباسوورد مش هيظهر تاني بعد ما تقفل. السيلز يقدر يغيره من جوه التطبيق.')), (() => { const b = btn('b1 wide', () => cp(l.map(tx).join('\n\n'), b), 'انسخ الكل'); return b; })(), h('div', 'ls', l.map((x) => { const b = btn('b3', () => cp(tx(x), b), 'انسخ'); return h('div', 'rq', h('span', 'rm', h('b', '', nm(x.n)), h('small', '', h('bdi', '', x.user), ' · ', h('bdi', '', x.pass))), b); })));
}
function accForm(x) {
  const p = inp('text'), b = h('select'), on = inp('checkbox'), g = h('button', 'b1 wide', 'احفظ'); p.dir = 'ltr'; p.autocomplete = 'off'; p.setAttribute('autocapitalize', 'none'); p.minLength = 6; on.checked = x.on; AC.branches.forEach((k) => b.append(new Option('فرع ' + k, k))); b.value = x.b;
  const f = h('form', 'fm', h('p', 'mut', 'اليوزر: ', h('bdi', '', x.user)), field('باسوورد جديد', p, 'سيبه فاضي لو مش هتغيره'), field('الفرع', b, 'غيّره لو اتنقل'), h('label', 'ck', on, h('span', '', 'الحساب شغال')), g);
  f.onsubmit = (e) => { e.preventDefault(); busy(g, async () => { const r = await api('saveUser', {u: {n: x.user, role: 'seller', branch: b.value, pass: p.value.trim(), on: on.checked}}); if (!r.ok) return toast(r.error, true); AC = null; shut(); toast('اتحفظ.'); go(); }); }; sheet(x.n, f);
}
/* ---------- الإشعارات والحساب ---------- */
const PUSH = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window, IOS = /iphone|ipad/i.test(navigator.userAgent), APP = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
async function bell() {
  const b = h('div', 'ls', load()); sheet('الإشعارات', h('div', 'pu'), b); pushBox(pop.el.querySelector('.pu')); const r = await api('inbox'); if (r.error) return b.replaceChildren(h('div', 'none', r.error)); if (r.list[0]) LS.set('sense_seen', r.list[0].id); $('dot').hidden = true;
  b.replaceChildren(...(r.list.length ? r.list.map((x) => h('article', 'nt', h('b', '', x.title), h('p', '', x.body), h('small', 'n', x.at))) : [h('div', 'none', 'مفيش إشعارات لسه.')]));
}
async function pushBox(d) {
  const s = (t) => d.replaceChildren(h('p', 'mut', t)); if (!PUSH) return s(IOS && !APP ? 'على الآيفون: ثبّت التطبيق الأول من زرار المشاركة ثم «إضافة إلى الشاشة الرئيسية»، وافتحه من الأيقونة.' : 'المتصفح ده مش بيدعم الإشعارات.'); if (Notification.permission === 'denied') return s('الإشعارات مقفولة من إعدادات الموبايل للتطبيق ده.');
  const e = sw && await sw.pushManager.getSubscription(); if (Notification.permission === 'granted' && e) return s('الإشعارات شغالة على الموبايل ده.');
  const b = btn('b1 wide', () => busy(b, async () => { try { if (await Notification.requestPermission() === 'granted') { const g = await navigator.serviceWorker.ready, o = await g.pushManager.getSubscription(); if (o) await o.unsubscribe(); const k = T.vapid.replace(/-/g, '+').replace(/_/g, '/'), q = await g.pushManager.subscribe({userVisibleOnly: true, applicationServerKey: Uint8Array.from(atob(k + '==='.slice((k.length + 3) % 4)), (c) => c.charCodeAt(0))}), r = await api('subscribe', {endpoint: q.endpoint}); if (!r.ok) { await q.unsubscribe(); toast(r.error || 'ما اتفعلتش. جرّب تاني.', true); } } pushBox(d); } catch { toast('ما اتفعلتش. جرّب تاني.', true); } }), 'فعّل الإشعارات'); d.replaceChildren(h('p', 'mut', 'عشان يوصلك الرد على طلباتك حتى لو التطبيق مقفول.'), b);
}
function account() {
  const a = inp('password'), b = inp('password'), g = h('button', 'b2', 'غيّر الباسوورد'); a.autocomplete = 'current-password'; b.autocomplete = 'new-password'; b.minLength = 6; a.required = b.required = true; const f = h('form', 'fm', field('الباسوورد الحالي', a), field('الباسوورد الجديد', b, '6 حروف أو أرقام على الأقل'), g);
  f.onsubmit = (e) => { e.preventDefault(); busy(g, async () => { const r = await api('myPass', {old: a.value, pass: b.value}); if (!r.ok) return toast(r.error, true); tok = r.token; LS.set('sense_t', tok); await session(); shut(); toast('الباسوورد اتغير.'); }); };
  const o = btn('b2 rd', () => busy(o, () => out(true)), 'خروج'), d = h('details', 'pw', h('summary', '', 'غيّر الباسوورد'), f);
  sheet(U.show || U.name, h('p', 'mut', ({admin: 'أدمن', manager: 'الإدارة', branch: 'مدير فرع ', seller: 'سيلز فرع '})[U.role] + (U.branch || '')), U.role === 'seller' ? null : h('a', 'b2', 'ارجع للتقارير'), d, o); const l = pop.el.querySelector('a'); if (l) l.href = '../';
}
/* ---------- التنقل ---------- */
const TABS = {seller: ['me', 'where', 'quiz', 'reqs', 'terms'], branch: ['crew', 'chk', 'reqs', 'where', 'terms'], manager: ['crew', 'chk', 'where', 'terms'], admin: ['crew', 'reqs', 'chk', 'bank', 'where']}, SUB = {admin: ['terms', 'acc']}, SHORT = {me: 'أنا فين', where: 'موجود فين', quiz: 'الأسئلة', reqs: 'الطلبات', terms: 'القاموس', crew: 'الفريق', chk: 'التشيك ليست', bank: 'الأسئلة'};
function nav() { $('nav').replaceChildren(...TABS[U.role].map((k) => { const w = k === 'reqs' && T && T.wait, b = btn('', () => { if (tab === k) scrollTo(0, 0); else location.hash = k; }, ic(PG[k].i), h('span', '', k === 'reqs' && U.role === 'seller' ? 'طلباتي' : SHORT[k]), w ? h('i', 'n', w > 99 ? '99' : w) : null); if (k === tab) b.setAttribute('aria-current', 'page'); return b; })); }
let seq = 0;
async function go() {
  const ok = [...TABS[U.role], ...(SUB[U.role] || [])], k = location.hash.slice(1), old = tab; tab = ok.includes(k) ? k : ok[0]; const s = ++seq, p = $('page'), sub = !TABS[U.role].includes(tab); $('ttl').textContent = PG[tab].t; document.title = PG[tab].t + ' · SENSE'; $('back').hidden = !(sub || U.role !== 'seller'); nav();
  let drew = false; const pg = (...x) => { if (s !== seq) return; drew = true; const y = scrollY; p.replaceChildren(...x.flat().filter(Boolean)); p.removeAttribute('aria-busy'); scrollTo(0, old === tab ? y : 0); };
  if (old !== tab) { flushChk(); p.replaceChildren(load()); } p.setAttribute('aria-busy', 'true');
  try { await PG[tab].draw(pg); } catch (e) { console.error(e); pg(fail('حصلت مشكلة في الصفحة دي.', go)); }
}
async function news() { const r = await api('inbox'); if (r.list) $('dot').hidden = !(r.list[0] && Number(r.list[0].id) > Number(LS.get('sense_seen') || 0)); }
addEventListener('hashchange', () => { if (U) { drop(); go(); } });
$('back').onclick = () => { if (!TABS[U.role].includes(tab)) location.hash = TABS[U.role][0]; else location.href = '../'; }; $('bell').onclick = bell; $('acct').onclick = account;
let seen = Date.now(); document.addEventListener('visibilitychange', () => { if (document.hidden) { seen = Date.now(); return; } if (!U || Date.now() - seen < 3e5) return; T1 = {}; QZ = null; if (!flushChk.b && !Object.keys(pend.on).length && !Object.keys(pend.off).length && pend.note === undefined) CK = null; getTeam(false).then(() => { if (!pop && !/^(INPUT|TEXTAREA)$/.test((document.activeElement || {}).tagName || '')) go(); news(); }); });
(async function boot() {
  session(); if ('serviceWorker' in navigator) { navigator.serviceWorker.register('../sw.js').then((r) => { sw = r; }).catch(() => {}); navigator.serviceWorker.addEventListener('message', (e) => { if (!U) return; if (e.data === 'news') { news(); if (tab === 'reqs' && !pop) go(); } if (e.data === 'open') bell(); }); }
  const r = await getTeam(false); if (r.error) { $('page').replaceChildren(fail(r.error, () => location.reload())); return; } LS.set('sense_role', U.role); document.body.classList.add('in'); const note = location.hash === '#note'; if (note) history.replaceState(null, '', '#'); await go(); news(); if (note) bell();
})();
})();
