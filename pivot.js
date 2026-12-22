/* The two clips in the pivot story. Both loop only while on screen, can be paused,
   and stay still for people who ask their device for less motion. */
{
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const STOP = {};

// Runs scene() in a loop. scene gets wait(ms), which ends the scene if the clip is stopped.
function clip(stage, button, scene, rest, startPaused) {
  let run = 0, playing = false, wanted = !still && !startPaused, seen = false;
  const label = () => { button.textContent = wanted ? 'Pause' : 'Play clip'; };
  const stop = () => { if (!playing) return; playing = false; run++; rest(); };
  const start = async () => {
    if (playing) return;
    playing = true; const me = ++run;
    const wait = ms => new Promise((ok, no) => setTimeout(() => me === run ? ok() : no(STOP), ms));
    try { while (me === run) await scene(wait); }
    catch (e) { if (e !== STOP) { wanted = false; stop(); label(); console.error(e); } }
  };
  const update = () => wanted && seen && !document.hidden ? start() : stop();
  button.hidden = false; label();
  button.addEventListener('click', () => { wanted = !wanted; label(); update(); });
  const io = new IntersectionObserver(es => { seen = es[es.length - 1].isIntersecting; update(); }, {rootMargin: '-25% 0px -25% 0px'});
  io.observe(stage);
  document.addEventListener('visibilitychange', update);
  return {end() { wanted = false; label(); stop(); }};
}

/* Clip 1: alert, insight, signal, action */
const flow = document.getElementById('flow-clip');
if (flow) {
  const steps = [...flow.querySelectorAll('.fc>li')];
  clip(flow, document.getElementById('flow-play'), async wait => {
    flow.classList.add('playing');
    steps.forEach(s => s.classList.remove('on', 'done'));
    await wait(500);
    for (const s of steps) { s.classList.add('on'); await wait(1300); s.classList.add('done'); await wait(700); }
    await wait(3000);
  }, () => { flow.classList.remove('playing'); steps.forEach(s => s.classList.add('on', 'done')); });
}

/* Clip 2: the real prototype, moved by a pretend cursor until someone takes over */
const ro = window.riskOverview, stage = document.getElementById('ro-stage');
if (ro && stage) {
  const root = ro.root, q = s => root.querySelector(s);
  const cur = document.createElement('div');
  cur.className = 'ro-cursor'; cur.setAttribute('aria-hidden', 'true');
  cur.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24"><path d="M5 2l14 11-6.5.8L9 20z" fill="#0a1f44" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>';
  stage.append(cur);
  let held = false, x = 0, y = 0;
  const fire = (type, el) => el.dispatchEvent(new PointerEvent(type, {bubbles: true, cancelable: true, clientX: x, clientY: y, pointerId: 99, button: 0}));
  const inView = el => { const b = el.getBoundingClientRect(); return b.top > 0 && b.top + 30 < innerHeight; };
  const aim = el => { const b = el.getBoundingClientRect(); x = b.left + b.width / 2; y = b.top + Math.min(b.height / 2, 24); };
  const put = () => { const s = stage.getBoundingClientRect(); cur.style.transform = `translate(${x - s.left}px,${y - s.top}px)`; };
  const go = async (wait, sel) => { const el = q(sel); if (!el) return null; aim(el); put(); await wait(800); return q(sel); };
  const press = async (wait, sel) => { const el = await go(wait, sel); if (el) { el.click(); } await wait(900); };
  const drag = async (wait, from, to) => {
    const a = q(from), b = q(to);
    if (!a || !b || !inView(a) || !inView(b)) return;
    const grip = await go(wait, from);
    aim(grip); fire('pointerdown', grip); held = true;
    await wait(350);
    // aim once, as the target moves away when the panels swap, and carry the panel along with the cursor
    const t = b.getBoundingClientRect(), endX = t.left + 24, endY = t.top + 24;
    x = endX; y = endY; put();
    for (const t0 = performance.now(); performance.now() - t0 < 600;) {
      await wait(16);
      const p = cur.getBoundingClientRect(); x = p.left; y = p.top; fire('pointermove', window);
    }
    x = endX; y = endY; fire('pointermove', window); await wait(350);
    fire('pointerup', window); held = false;
    await wait(1100);
  };
  const c = clip(stage, document.getElementById('ro-play'), async wait => {
    ro.play(); stage.classList.add('playing');
    await wait(900);
    await drag(wait, '#ro-grip-decisions', '[data-id=reasons]');
    await press(wait, '#ro-dots-limits');
    await press(wait, '#ro-menu [data-act=shut]');
    await press(wait, '#ro-custom');
    await press(wait, '#ro-on-changes');
    await press(wait, '#ro-custom');
    await wait(2200);
  }, () => {
    if (held) { held = false; fire('pointercancel', window); }
    ro.stop(); stage.classList.remove('playing');
  }, ro.returning);
  // Any real click or key press in the prototype hands it over.
  for (const t of ['pointerdown', 'keydown']) root.addEventListener(t, e => { if (e.isTrusted) c.end(); }, true);
}
}
