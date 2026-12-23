// Risk overview demo. Self-contained: draws into #risk-overview, all styles scoped to it.
// All content is placeholder.
{
const root = document.getElementById('risk-overview');

const css = `
#risk-overview{--bg:light-dark(#fff,#0a1730);--panel:light-dark(#fff,#101f40);--ink:light-dark(#0a1f44,#e8eefc);--soft:light-dark(#5a6a8a,#a3b3d4);--line:light-dark(#d9e0ec,#2a3d6b);--wash:light-dark(#f3f7fc,#14284f);--blue:light-dark(#cfe5fa,#24437a);--now:light-dark(#2c5a94,#8fc0f2);--hot:light-dark(#d42a66,#ff7aa6);--pinkbg:light-dark(#fadce6,#4a2145);
container-type:inline-size;background:var(--bg);color:var(--ink);border-radius:12px;font:14px/1.5 Inter,system-ui,sans-serif;box-shadow:0 12px 40px rgba(10,31,68,.14)}
#risk-overview *{box-sizing:border-box;min-width:0}
#risk-overview h4,#risk-overview h5,#risk-overview h6,#risk-overview p,#risk-overview dl,#risk-overview dd,#risk-overview ul{margin:0;padding:0;max-width:none;letter-spacing:normal}
#risk-overview button{font:inherit;color:inherit;background:none;border:0;border-radius:6px;cursor:pointer;min-height:36px}
#risk-overview :focus-visible{outline:2px solid var(--hot);outline-offset:1px}
#risk-overview .top{padding:20px 24px 0}
#risk-overview .crumb{color:var(--soft);font-size:13px}
#risk-overview .head{display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;margin:8px 0 4px}
#risk-overview h4{font:700 26px/1.15 "Space Grotesk",system-ui,sans-serif;letter-spacing:-.02em}
#risk-overview .pill{display:inline-block;white-space:nowrap;border-radius:99px;padding:2px 10px;font-size:13px;background:var(--wash)}
#risk-overview .pill.good{background:var(--blue)}#risk-overview .pill.hit{background:var(--pinkbg)}
#risk-overview .main{background:var(--ink);color:var(--bg);padding:0 16px;margin-left:auto;font-weight:600}
#risk-overview .main:disabled{background:var(--wash);color:var(--soft);cursor:default}
#risk-overview .quiet{color:var(--soft)}
#risk-overview .tabs{display:flex;overflow-x:auto;border-bottom:1px solid var(--line);margin-top:12px}
#risk-overview .tabs button{flex:none;min-height:44px;padding:0 14px;border-radius:0;border-bottom:3px solid transparent;color:var(--soft)}
#risk-overview .tabs button:focus-visible{outline-offset:-3px}
#risk-overview .tabs button:disabled{opacity:.5;cursor:default}
#risk-overview .tabs [aria-current]{border-color:var(--hot);color:var(--ink);font-weight:600}
#risk-overview .body{border-radius:0 0 12px 12px;padding:16px 24px 24px;background:var(--wash)}
#risk-overview .keyfacts{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:12px;background:var(--panel);border:1px solid var(--line);border-radius:8px;padding:12px 16px}
#risk-overview dt{color:var(--soft);font-size:13px}
#risk-overview dd{font-weight:600;font-size:16px}
#risk-overview .tools{display:flex;flex-wrap:wrap;align-items:center;gap:8px;min-height:60px}
#risk-overview .out{border:1px solid var(--line);background:var(--panel);padding:0 14px}
#risk-overview .out[aria-expanded=true]{background:var(--blue)}
#risk-overview .said{color:var(--soft)}
#risk-overview .link{text-decoration:underline;padding:0 8px}
#risk-overview .work{display:grid;gap:16px;align-items:start}
#risk-overview .work.open{grid-template-columns:240px minmax(0,1fr)}
#risk-overview aside{background:var(--panel);border:1px solid var(--line);border-radius:8px;padding:14px}
#risk-overview aside input[type=search]{width:100%;font:16px Inter,system-ui,sans-serif;padding:7px 10px;border:1px solid var(--line);border-radius:6px;background:var(--bg);color:var(--ink);margin:8px 0}
#risk-overview aside label{display:flex;justify-content:space-between;align-items:center;min-height:40px;cursor:pointer}
#risk-overview aside input[type=checkbox]{appearance:none;flex:none;width:34px;height:20px;border-radius:99px;background:var(--soft);position:relative;margin:0;cursor:pointer}
#risk-overview aside input[type=checkbox]::after{content:"";position:absolute;top:3px;left:3px;width:14px;height:14px;border-radius:50%;background:var(--bg);transition:left .2s cubic-bezier(.25,.1,.25,1)}
#risk-overview aside input[type=checkbox]:checked{background:var(--now)}
#risk-overview aside input[type=checkbox]:checked::after{left:17px}
#risk-overview .grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;border-radius:8px}
#risk-overview .grid.moving{background:repeating-linear-gradient(90deg,var(--blue) 0 calc((100% - 32px)/3),transparent 0 calc((100% - 32px)/3 + 16px))}
#risk-overview .card{position:relative;background:var(--panel);border:1px solid var(--line);border-radius:8px;padding:8px 16px 16px}
#risk-overview .card.held{outline:2px solid var(--hot);box-shadow:0 10px 28px rgba(10,31,68,.25);z-index:2}
#risk-overview .card.shut{padding-bottom:8px;align-self:start}
#risk-overview .shut:not(.closing) .cb{display:none}
#risk-overview .ch{display:flex;align-items:center;gap:6px;min-height:40px}
#risk-overview .ch h5{font:600 16px/1.3 "Space Grotesk",system-ui,sans-serif}
#risk-overview .ch .quiet{flex:1;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#risk-overview .grip{cursor:grab;touch-action:none;width:28px;margin-left:-8px;color:var(--soft);flex:none;padding:0}
#risk-overview .dots{width:36px;margin-right:-8px;flex:none;padding:0}
#risk-overview svg{display:block;margin:auto;fill:currentColor}
#risk-overview .size{position:absolute;right:0;bottom:0;width:26px;height:26px;cursor:ew-resize;touch-action:none}
#risk-overview .size::after{content:"";position:absolute;right:6px;bottom:6px;width:8px;height:8px;border:solid var(--soft);border-width:0 2px 2px 0}
#risk-overview .menu{position:absolute;right:8px;top:46px;z-index:5;background:var(--panel);border:1px solid var(--line);border-radius:8px;box-shadow:0 10px 28px rgba(10,31,68,.25);padding:6px;width:190px}
#risk-overview .menu button{background:rgba(255,255,255,0);transition:background-color .2s cubic-bezier(.25,.1,.25,1);display:block;width:100%;text-align:left;padding:0 10px}
#risk-overview .menu button:hover{background:var(--wash)}
#risk-overview .li{display:flex;flex-wrap:wrap;align-items:center;gap:2px 12px;padding:7px 0}
#risk-overview .li+.li{border-top:1px solid var(--line)}
#risk-overview .li>:first-child{flex:1 1 9em}
#risk-overview .li small,#risk-overview .who small{color:var(--soft);font-size:13px}
#risk-overview .who{display:grid;grid-template-columns:32px minmax(0,1fr);gap:10px;padding:6px 0}
#risk-overview .who i{font:600 13px/32px Inter,sans-serif;text-align:center;height:32px;border-radius:50%;background:var(--blue)}
#risk-overview .who small{display:block}
#risk-overview .bar{display:grid;grid-template-columns:minmax(0,9em) minmax(40px,1fr) 5.5em;gap:12px;align-items:center;padding:7px 0}
#risk-overview .track{height:12px;background:var(--wash);border-right:2px solid var(--ink);display:flex}
#risk-overview .track b{background:var(--now)}#risk-overview .track u{background:var(--hot)}
#risk-overview .years{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
#risk-overview .years h6{font:600 16px/1.4 Inter,sans-serif;margin:0 0 6px}
#risk-overview .years dd{margin-bottom:6px}
#risk-overview .note{color:var(--soft);font-size:13px;margin-top:14px}
#risk-overview .verdict{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}#risk-overview .card p.quiet{font-size:13px;margin-top:6px}
#risk-overview .pill{margin:0}#risk-overview .pill:not(.hit){color:var(--ink)}
#risk-overview .gov{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px;align-items:center;padding:8px 0}#risk-overview .gov+.gov{border-top:1px solid var(--line)}#risk-overview .gov small{display:block;color:var(--soft);font-size:13px}#risk-overview .gov>span:first-child{padding-left:0;text-indent:0}#risk-overview .gov small{padding-left:0;text-indent:0}
#risk-overview .none{padding:40px 16px;text-align:center;grid-column:1/-1}
@container(max-width:860px){
#risk-overview .keyfacts{grid-template-columns:repeat(3,minmax(0,1fr))}
#risk-overview .grid{grid-template-columns:repeat(2,minmax(0,1fr))}
#risk-overview .grid.moving{background:var(--blue)}
#risk-overview .card{grid-column:span 1!important}#risk-overview .card.w2,#risk-overview .card.w3{grid-column:span 2!important}
#risk-overview .work.open .grid{grid-template-columns:minmax(0,1fr)}#risk-overview .work.open .card{grid-column:auto!important}
}
@container(max-width:600px){
#risk-overview .top{padding:16px 16px 0}#risk-overview .body{padding:16px}
#risk-overview .main{margin-left:0}
#risk-overview .keyfacts{grid-template-columns:repeat(2,minmax(0,1fr))}
#risk-overview .work.open,#risk-overview .grid{grid-template-columns:minmax(0,1fr)}
#risk-overview .card,#risk-overview .card.w2,#risk-overview .card.w3{grid-column:auto!important}
#risk-overview .size,#risk-overview .menu .wide{display:none}
#risk-overview button{min-height:44px}#risk-overview .grip,#risk-overview .dots{width:44px}
}
#risk-overview .grid{overflow-anchor:none}
#risk-overview .grid.gliding{position:relative}
#risk-overview .grid.gliding>.card{position:absolute;left:0;top:0;grid-area:auto!important;overflow:hidden}
#risk-overview .work.sliding{overflow:clip;align-content:start}
@media(prefers-reduced-motion:reduce){#risk-overview *{transition:none!important}}`;
const style = document.createElement('style');
style.textContent = css;
document.head.append(style);

/* ---------- invented content ---------- */
const decisions = [
  ['A', 'Decision and the reason for it', '12 Nov 2026'],
  ['B', 'Decision and the reason for it', '10 Nov 2026'],
  ['C', 'Decision and the reason for it', '6 Nov 2026']];
const li = rows => rows.map(([a, b, c, k]) => `<div class="li"><span>${a}</span><small>${b}</small>${c ? `<span class="pill ${k}">${c}</span>` : ''}</div>`).join('');
const limits = [['Limit A', 71, 76], ['Limit B', 48, 50], ['Limit C', 39, 40]];
const years = ['2025', '2026', '2027 (this)'];

// w = columns wide; sub = the short line kept visible when the panel is collapsed
// The human-in-the-loop review: what the agent did, what needs checking, who signs off
let verdict = '';
const reviewBody = () => [
  ['Risk documents incomplete', 'Show gaps', '2 for approval', 'hit'],
  ['Algo explanation', '', 'View', 'good'],
  ['Exposure impact', '', '+0.2', 'good'],
  ['Renewal line review', verdict || (sent ? 'Your decision' : 'Not sent yet'), verdict ? 'Done' : 'Maintain', verdict ? 'good' : 'hit']].map(([t, d, tag, k]) => `<div class="gov"><span>${t}${d ? `<small>${d}</small>` : ''}</span><span class="pill ${k}">${tag}</span></div>`).join('') +
  (sent && !verdict ? '<div class="verdict">' + ['Approve', 'Send back', 'Decline'].map(v => `<button class="out" data-verdict="${v}">${v}</button>`).join('') + '</div>' : '');

const cards = {
  review: {t: 'Underwriting governance', w: 1, sub: () => verdict || (sent ? 'Waiting' : 'Draft'), body: reviewBody},
  decisions: {t: 'Decisions', w: 1, sub: () => String(decisions.length), body: () => decisions.map(d =>
    `<div class="who"><i>${d[0]}</i><span>${d[1]}<small>${d[2]}</small></span></div>`).join('')},
  limits: {t: 'Limits', w: 2, sub: () => 'Highest: 76%', body: () => limits.map(([n, a, b]) =>
    `<div class="bar"><span>${n}</span><span class="track"><b style="width:${a}%"></b><u style="width:${b - a}%"></u></span><span>${a}% → <strong>${b}%</strong></span></div>`).join('') +
    '<p class="quiet">Blue is used now, pink is what this would add. The line at the end is the limit.</p>'},
  history: {t: 'History', w: 2, sub: () => '3 years', body: () => '<div class="years">' + years.map(y =>
    `<div><h6>${y}</h6><dl><dt>Measure 1</dt><dd>Value</dd><dt>Measure 2</dt><dd>Value</dd></dl></div>`).join('') + '</div>'},
  claims: {t: 'Claims', w: 1, sub: () => '2', body: () => li([
    ['Claim 1', 'Mar 2024'], ['Claim 2', 'Nov 2022']])},
  files: {t: 'Files', w: 1, sub: () => '3', body: () => li([
    ['File 1', '14 Nov 2026'], ['File 2', '2 Nov 2026'], ['File 3', '28 Oct 2026']])},
  messages: {t: 'Messages', w: 1, sub: () => '2', body: () => li([
    ['Message 1', '14 Nov 2026'], ['Message 2', '5 Nov 2026']])},
  notes: {t: 'Notes', w: 1, sub: () => '1', body: () => '<p>A note someone has added, so the next person has the background.</p>'},
  changes: {t: 'Changes', w: 1, off: 1, sub: () => '2', body: () => li([
    ['Change 1', '5 Nov 2026'], ['Change 2', '2 Nov 2026']])},
  related: {t: 'Related', w: 1, off: 1, sub: () => '2', body: () => li([
    ['Related item 1', 'Status'], ['Related item 2', 'Status']])}
};
// Only Overview works; the rest show where detail would live.
const tabs = ['Limits', 'Claims', 'History', 'Decisions', 'Files', 'Notes'];
const facts = Array.from({length: 6}, () => ['Key fact', 'Key fact info']);

/* ---------- state ---------- */
const ids = Object.keys(cards);
const fresh = () => ids.map(id => ({id, w: cards[id].w, on: !cards[id].off, shut: false}));
const KEY = 'risk-overview-layout-3';
let drag = null, lead = null; // lead = the panel someone just acted on, kept on top while it moves
let auto = false, returning = false;
let layout = fresh(), past = [], panel = false, menu = null, said = '', sent = false, query = '';
try {
  const s = JSON.parse(localStorage.getItem(KEY));
  if (Array.isArray(s) && s.length === ids.length && ids.every(i => s.some(c => c.id === i)) && s.every(c => [1, 2, 3].includes(c.w)))
    { layout = s.map(c => ({id: c.id, w: c.w, on: !!c.on, shut: !!c.shut})); returning = true; }
} catch (e) {}
const copy = () => layout.map(c => ({...c}));
const save = () => { if (auto) return; try { localStorage.setItem(KEY, JSON.stringify(layout)); } catch (e) {} };
const focusOn = el => { if (!auto && el) el.focus({preventScroll: true}); };
const find = id => layout.find(c => c.id === id);
function change(msg, fn) { lead = menu || lead; past.push(copy()); fn(); said = msg; menu = null; save(); draw(); }
function move(id, to) { const i = layout.findIndex(c => c.id === id); layout.splice(to, 0, layout.splice(i, 1)[0]); }
function step(id, by) { // swap with the nearest visible neighbour
  const seen = layout.filter(c => c.on), n = seen[seen.findIndex(c => c.id === id) + by];
  if (n) lead = id, change(`${cards[id].t} moved.`, () => move(id, layout.indexOf(n)));
}

/* ---------- drawing ---------- */
const dots = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.5"/><circle cx="8" cy="8" r="1.5"/><circle cx="13" cy="8" r="1.5"/></svg>';
const grip = '<svg width="10" height="16" viewBox="0 0 10 16" aria-hidden="true"><circle cx="2" cy="3" r="1.5"/><circle cx="8" cy="3" r="1.5"/><circle cx="2" cy="8" r="1.5"/><circle cx="8" cy="8" r="1.5"/><circle cx="2" cy="13" r="1.5"/><circle cx="8" cy="13" r="1.5"/></svg>';
const menuHTML = c => `<div class="menu" id="ro-menu">
<button data-act="shut">${c.shut ? 'Expand' : 'Collapse'}</button>
${[1, 2, 3].filter(n => n !== c.w).map(n => `<button class="wide" data-act="w${n}">${n === 1 ? '1 column' : n + ' columns'}</button>`).join('')}
<button data-act="top">Move to top</button><button data-act="hide">Hide panel</button></div>`;
const cardHTML = c => { const d = cards[c.id];
  return `<section class="card w${c.w}${c.shut ? ' shut' : ''}" data-id="${c.id}" style="grid-column:span ${c.w}">
<div class="ch"><button class="grip" id="ro-grip-${c.id}" aria-label="Move ${d.t}. Use the arrow keys, or drag.">${grip}</button><h5>${d.t}</h5><span class="quiet">${d.sub()}</span>
<button class="dots" id="ro-dots-${c.id}" aria-label="${d.t} options" aria-expanded="${menu === c.id}">${dots}</button></div>
<div class="cb">${d.body()}</div>${menu === c.id ? menuHTML(c) : ''}<span class="size" aria-hidden="true"></span></section>`; };
const listHTML = () => layout.filter(c => cards[c.id].t.toLowerCase().includes(query.trim().toLowerCase())).map(c =>
  `<label for="ro-on-${c.id}">${cards[c.id].t}<input type="checkbox" role="switch" id="ro-on-${c.id}" data-on="${c.id}" ${c.on ? 'checked' : ''}></label>`).join('') || '<p class="quiet">No panels match.</p>';

root.innerHTML = `<div class="top"><div class="crumb">Risks › Risk name</div>
<div class="head"><h4>Risk name</h4><span class="pill good">Status</span><span class="pill">Type</span><button class="main" id="ro-review">Ask for a review</button></div>
<p class="quiet">Category · Dates · People involved</p>
<nav class="tabs" aria-label="Risk sections"><button aria-current="page">Overview</button>${tabs.map(t => `<button disabled>${t}</button>`).join('')}</nav></div>
<div class="body"><dl class="keyfacts">${facts.map(f => `<div><dt>${f[0]}</dt><dd>${f[1]}</dd></div>`).join('')}</dl>
<div class="tools"><button class="out" id="ro-custom">Customise</button><span class="said" role="status"></span><button class="link" id="ro-undo">Undo</button></div>
<div class="work"><aside aria-label="Customise overview"><strong>Panels</strong><input type="search" id="ro-search" aria-label="Search panels" placeholder="Search panels"><div class="list"></div><button class="link" id="ro-reset">Reset to default</button></aside><div class="grid"></div></div>
<p class="note">Placeholder content.</p></div>`;
const $ = s => root.querySelector(s), grid = $('.grid');

/* ---------- motion: every move takes 300ms on one easing curve, or is instant for reduced motion ---------- */
const MS = 300, EASE = 'cubic-bezier(.25,.1,.25,1)', calm = matchMedia('(prefers-reduced-motion: reduce)');
let running = [], slots = {};
const els = () => [...grid.querySelectorAll('.card')];
const play = (el, frames) => { const a = el.animate(frames, {duration: MS, easing: EASE, fill: 'both'}); running.push(a); return a; };
function measure() { // where each panel sits in the grid once nothing is moving
  const g = grid.getBoundingClientRect(); slots = {};
  for (const c of els()) { const b = c.getBoundingClientRect(); slots[c.dataset.id] = {x: b.left - g.left, y: b.top - g.top, w: b.width, h: b.height}; }
  return g;
}
function settle() {
  running.forEach(a => a.cancel()); running = [];
  grid.classList.remove('gliding'); $('.work').classList.remove('sliding');
  for (const c of els()) { c.classList.remove('closing'); c.style.transform = c.style.zIndex = ''; }
  if (drag) drag.place();
}
// Makes a layout change, then glides every panel from where it was on screen to its new place.
function flip(alter) {
  const from = {}, work = $('.work'), w0 = work.offsetHeight, h0 = grid.offsetHeight, aside = $('aside'), closed = aside.style.display === 'none', held = drag;
  for (const c of els()) { const b = c.getBoundingClientRect(); from[c.dataset.id] = {x: b.left, y: b.top, w: b.width, h: b.height, shut: c.matches('.shut')}; }
  drag = null; settle(); alter(); drag = held;
  const g = measure(), h1 = grid.offsetHeight, w1 = work.offsetHeight, top = lead; lead = null;
  for (const k in from) { from[k].x -= g.left; from[k].y -= g.top; }
  const moved = h0 !== h1 || Object.keys(slots).some(k => !from[k] || ['x', 'y', 'w', 'h'].some(p => Math.abs(from[k][p] - slots[k][p]) > 1));
  if (moved && !calm.matches && Object.keys(from).length) {
    grid.classList.add('gliding');
    play(grid, {height: [h0 + 'px', h1 + 'px']}).onfinish = settle;
    for (const c of els()) {
      const id = c.dataset.id, b = slots[id], a = from[id] || b, shut = c.matches('.shut'), at = p => `translate(${p.x}px,${p.y}px)`;
      const frames = {width: [a.w + 'px', b.w + 'px'], height: [a.h + 'px', b.h + 'px']};
      if (held?.id !== id) frames.transform = [at(a), at(b)];
      if (!from[id]) frames.opacity = [0, 1];
      play(c, frames);
      if (from[id] && from[id].shut !== shut) { c.classList.toggle('closing', shut); play(c.querySelector('.cb'), {opacity: shut ? [1, 0] : [0, 1]}); }
      if (id === top) c.style.zIndex = 3;
    }
    const opened = aside.style.display !== 'none';
    if (closed === opened) { work.classList.add('sliding'); play(work, {height: [w0 + 'px', w1 + 'px']}); }
    if (closed && opened) { play(aside, {transform: ['translateX(-100%)', 'translateX(0)']}); }
  }
  if (drag) drag.place();
}

function draw() {
  const focus = root.contains(document.activeElement) ? document.activeElement.id : '';
  const shown = layout.filter(c => c.on);
  $('#ro-custom').setAttribute('aria-expanded', panel);
  $('.list').innerHTML = listHTML();
  $('#ro-review').disabled = sent;
  $('#ro-review').textContent = sent ? 'Review requested' : 'Ask for a review';
  flip(() => { // everything that can push the panels about changes in here
    $('.said').textContent = said;
    $('#ro-undo').hidden = !past.length;
    $('#ro-undo').style.display = past.length ? '' : 'none';
    $('aside').style.display = panel ? '' : 'none';
    $('.work').classList.toggle('open', panel);
    grid.innerHTML = shown.map(cardHTML).join('') || '<p class="none">Every panel is hidden. Open Customise to bring some back.</p>';
  });
  if (focus) document.getElementById(focus)?.focus({preventScroll: true});
}

/* ---------- clicks and keys ---------- */
root.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) { if (menu && !e.target.closest('.menu')) { menu = null; draw(); } return; }
  const id = b.closest('.card')?.dataset.id, d = cards[id];
  if (b.id === 'ro-custom') { panel = !panel; draw(); }
  else if (b.id === 'ro-undo') { layout = past.pop(); said = 'Undone.'; menu = null; save(); draw(); if (!past.length) focusOn($('#ro-custom')); }
  else if (b.id === 'ro-reset') change('Back to the default layout.', () => { layout = fresh(); });
  else if (b.id === 'ro-review') { sent = true; decisions.unshift(['You', 'Asked for underwriter review', 'Just now']); said = 'Review requested and added to Decisions.'; draw(); }
  else if (b.dataset.verdict) { verdict = { Approve: 'Approved', 'Send back': 'Sent back', Decline: 'Declined' }[b.dataset.verdict]; decisions.unshift(['UW', verdict + ' by underwriter', 'Just now']); said = `${verdict}. Added to Decisions.`; draw(); }
  else if (b.classList.contains('dots')) { menu = menu === id ? null : id; draw(); if (menu) focusOn($('#ro-menu button')); }
  else if (b.dataset.act) {
    const c = find(id), a = b.dataset.act;
    if (a === 'shut') change(`${d.t} ${c.shut ? 'expanded' : 'moved to the bottom'}.`, () => {
      // collapsed panels sit at the bottom; an expanded one goes back above them
      layout.splice(layout.indexOf(c), 1); c.shut = !c.shut;
      const i = c.shut ? -1 : layout.findIndex(o => o.shut);
      layout.splice(i < 0 ? layout.length : i, 0, c);
    });
    else if (a === 'top') change(`${d.t} moved to the top.`, () => move(id, 0));
    else if (a === 'hide') change(`${d.t} hidden.`, () => { c.on = false; });
    else change(`${d.t} resized.`, () => { c.w = +a[1]; });
    focusOn(document.getElementById('ro-dots-' + id) || $('#ro-custom'));
  }
});
document.addEventListener('pointerdown', e => { if (menu && !root.contains(e.target)) { menu = null; draw(); } });
root.addEventListener('change', e => { const id = e.target.dataset.on; if (id) { const on = e.target.checked;
  change(`${cards[id].t} ${on ? 'shown' : 'hidden'}.`, () => { find(id).on = on; }); } });
$('#ro-search').addEventListener('input', e => { query = e.target.value; $('.list').innerHTML = listHTML(); });
root.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu) { const id = menu; menu = null; draw(); document.getElementById('ro-dots-' + id).focus(); }
  const g = e.target.closest('.grip'), by = {ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1}[e.key];
  if (g && by) { e.preventDefault(); step(g.closest('.card').dataset.id, by); }
});

/* ---------- dragging: move by the handle, resize by the corner ---------- */
root.addEventListener('pointerdown', e => {
  const sizing = e.target.closest('.size'), handle = e.target.closest('.grip') || sizing;
  if (!handle || e.button) return;
  e.preventDefault();
  const id = handle.closest('.card').dataset.id, card = grid.querySelector(`[data-id=${id}]`), c = find(id), before = copy();
  const box = card.getBoundingClientRect(), offX = e.clientX - box.left, offY = e.clientY - box.top;
  let px = e.clientX, py = e.clientY, last = null, turn = null, dirty = false;
  if (menu) { menu = null; $('#ro-menu')?.remove(); }
  settle(); measure();
  card.classList.add('held'); grid.classList.add('moving');
  // the held panel stays under the pointer while the others glide around it
  if (!sizing) { drag = {id, place() {
    const g = grid.getBoundingClientRect(), s = grid.classList.contains('gliding') ? {x: 0, y: 0} : slots[id];
    card.style.transform = `translate(${px - offX - g.left - s.x}px,${py - offY - g.top - s.y}px)`;
  }}; }
  const go = ev => {
    if (ev.pointerId !== e.pointerId) return;
    px = ev.clientX; py = ev.clientY;
    const g = grid.getBoundingClientRect(), x = px - g.left, y = py - g.top;
    if (sizing) {
      const cols = getComputedStyle(grid).gridTemplateColumns.split(' ').length;
      const w = Math.max(1, Math.min(cols, Math.round((x - slots[id].x) / (grid.clientWidth / cols))));
      if (w !== Math.min(c.w, cols)) { dirty = true; flip(() => { c.w = w; card.style.gridColumn = 'span ' + w; card.className = card.className.replace(/w\d/, 'w' + w); }); }
      return;
    }
    drag.place();
    // compare with where panels will settle, not where they are mid-glide
    const over = Object.keys(slots).find(k => { const s = slots[k]; return x >= s.x && x <= s.x + s.w && y >= s.y && y <= s.y + s.h; });
    if (!over || over === id) { last = null; return; }
    // stops two panels of different sizes swapping back and forth
    if (over === last || (turn && Math.hypot(px - turn[0], py - turn[1]) < 24)) return;
    last = over; turn = [px, py]; dirty = true;
    const to = layout.indexOf(find(over)), from = layout.indexOf(c), el = grid.querySelector(`[data-id=${over}]`);
    flip(() => { move(id, to); if (to > from) el.after(card); else el.before(card); });
  };
  const end = ev => {
    if (ev.pointerId !== e.pointerId) return;
    removeEventListener('pointermove', go); removeEventListener('pointerup', end); removeEventListener('pointercancel', end);
    grid.classList.remove('moving'); drag = null; lead = id;
    if (dirty && ev.type === 'pointerup') { past.push(before); said = `${cards[id].t} ${sizing ? 'resized' : 'moved'}.`; save(); }
    else layout = before;
    draw();
  };
  addEventListener('pointermove', go); addEventListener('pointerup', end); addEventListener('pointercancel', end);
});
draw();

// Used by pivot.js to play the clip on the real prototype.
window.riskOverview = {
  root, returning,
  play() { auto = true; layout = fresh(); past = []; panel = false; menu = null; said = ''; $('.said').setAttribute('aria-live', 'off'); draw(); },
  stop() { auto = false; past = []; $('.said').setAttribute('aria-live', 'polite'); }
};
}
