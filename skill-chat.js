/* Replay of a real Claude session that used the data viz skill. Mounts into #kc.
   Messages are word for word from the session log; working steps are shortened. */
(function(){
const root=document.getElementById('kc');if(!root)return;
const TURNS=[{"name": "Brief", "user": "Can you make me a dashboard for our premium data? It's in premium.csv. I'd like a pie chart of premium by class.", "steps": ["Opened the data viz skill", "Read the guide to building a dashboard", "Checked the data for gaps, duplicates and totals", "Read the data visualisation principles"], "took": "22 seconds", "html": "<p>I've checked <code>premium.csv<\/code>, and it's clean: January 2024 to September 2026, with no gaps or duplicates. I need your OK on the plan before I build.<\/p><p><strong>Purpose:<\/strong> this dashboard lets <strong>portfolio leads<\/strong> monitor <strong>premium by class and what's driving any gap<\/strong>, compared with <strong>plan and the same months last year<\/strong>.<\/p><p><strong>2026 to September:<\/strong><\/p><ol><li><strong>Headline figures:<\/strong> premium, loss ratio and policies<\/li><li><strong>Premium by class:<\/strong> <mark>bars with plan markers instead of a pie, because five slices are hard to compare.<\/mark> Each bar shows its share of the total.<\/li><li><strong>Premium by month:<\/strong> against plan<\/li><li><strong>Gap to plan:<\/strong> by region and broker<\/li><\/ol><p>Filters would be class, region and broker.<\/p><p>The total is close to plan ($176M against $175M), but <mark>that hides Property $12M ahead and Cyber $11M behind.<\/mark> A pie wouldn't show this.<\/p><p>Is that the right audience and comparison, and shall I build it?<\/p>"}, {"name": "Build", "user": "Good spot on Cyber, I hadn't seen that. Yes, it's for portfolio managers deciding where to act next. Can it show how each class takes us from plan to actual? Our loss ratio target is 60%. Happy with the rest, go ahead and build it.", "steps": ["Read the interactive dashboards guide", "Wrote the dashboard", "Checked its data and figures against the CSV"], "took": "4 minutes 37 seconds", "html": "<p>I've built the dashboard in <code>dashboard.js<\/code> (80 KB), but <strong>I haven't seen it running<\/strong>, because I had no browser here. Please check it at wide and narrow widths. The embedded data matches the CSV.<\/p><p><strong>January to September 2026<\/strong><\/p><ul><li><strong>Plan to actual:<\/strong> premium is $176.4M, $1.4M ahead of plan. The new waterfall shows Property (+$12.5M) and Marine (+$4.2M) offsetting Cyber (−$10.7M), Casualty (−$2.6M) and Energy (−$2.0M).<\/li><li><strong>Where to look first:<\/strong> <mark>Cyber. Premium is down 32% on last year, and its loss ratio is 70.4%.<\/mark><\/li><li><strong>Loss ratio:<\/strong> 59.3% overall, just inside your 60% target. Casualty (65.7%) and Energy (60.3%) are also above it.<\/li><\/ul><p>Select any class, region or broker to filter everything.<\/p><p>The waterfall's axis doesn't start at zero, so the steps are visible. A note on the chart says so.<\/p>"}, {"name": "Review", "user": "This is great. I've had it open in Chrome and it works, but when I narrow the window the monthly chart stays too wide and spills out of its card. Can you fix that, then review the whole thing against the skill's checklist and tell me what you found?", "steps": ["Read the dashboard review guide", "Fixed the monthly chart", "Measured colour contrast"], "took": "53 seconds", "html": "<p>I've changed the monthly chart so it scales to its card and redraws when the card's width changes. I couldn't reproduce the fault without a browser, so please reload and try narrowing it again.<\/p><p><strong>Review<\/strong>, from the code only. <mark>Nothing here is fixed yet:<\/mark><\/p><ol><li><strong>Filtering hides context:<\/strong> pick Cyber and the other classes vanish, and its share reads 100%.<\/li><li><strong>Last year is buried:<\/strong> Cyber's 32% fall only shows on hover.<\/li><li><strong>Plan has three looks:<\/strong> grey bar, dark marker and dashed line.<\/li><li><strong>Filters reset on reload<\/strong>, and there's no shareable link.<\/li><li><strong>No named owner or refresh date.<\/strong><\/li><\/ol><p>Purpose, chart choice and text contrast pass. Wording against the company's standards and the table rules are unchecked, as those guides aren't here.<\/p><p>I'd fix 1 to 3 first. Shall I? And who should be named as owner?<\/p>"}, {"name": "Hand-off", "user": "The monthly chart fits now, thanks. Yes, fix 1 to 3. It's only a sample with dummy data, so it doesn't need an owner or saved filters. Then give me the hand-off note.", "steps": ["Applied the three fixes", "Rechecked the data, figures and structure"], "took": "1 minute 15 seconds", "html": "<p>Fixes 1 to 3 are in <code>dashboard.js<\/code>. I checked the data and code, but haven't seen this version running, so please try a filter and a narrow window.<\/p><ul><li><strong>Filtering:<\/strong> <mark>unselected items stay visible but faded,<\/mark> and shares stay out of all classes. The waterfall shows only your selection.<\/li><li><strong>Last year:<\/strong> the class chart has a change column.<\/li><li><strong>Plan:<\/strong> it's now the same dark line in every chart.<\/li><\/ul><p><strong>Hand-off note<\/strong><\/p><ul><li><strong>Headline figures:<\/strong> are we on plan, and within the 60% loss ratio target?<\/li><li><strong>Waterfall:<\/strong> which classes cause the gap?<\/li><li><strong>Class chart:<\/strong> how does each compare?<\/li><li><strong>Monthly chart:<\/strong> when did it change?<\/li><li><strong>Region and broker chart:<\/strong> where is the gap?<\/li><li><strong>Data:<\/strong> dummy, from <code>premium.csv<\/code>, January 2024 to September 2026. It's embedded, so new data needs a rebuild.<\/li><li><strong>Exceptions:<\/strong> the waterfall and monthly axes may not start at zero, and say so. Light theme only.<\/li><li><strong>Not checked:<\/strong> wording against the company's standards, and screen readers.<\/li><\/ul>"}, {"name": "Segments", "user": "I'd like to explore more ways of cutting this. I've added policies.csv: one row per policy, adding up to the same premium and losses as before, with division, country, UW grade (1 is best, 5 is worst), linesize band, new or renewal, and layer. Add those, plus broker, as segmentations I can explore. Note that our plan is only set by class, region and broker. You can go up to 150 KB. Tell me how you'd lay it out before you build.", "steps": ["Profiled the policy data", "Checked it against the plan data"], "took": "33 seconds", "html": "<p>I'd add a second tab and keep today's page as <strong>Overview<\/strong>. <mark>I haven't built anything yet.<\/mark><\/p><p><strong>Explore tab:<\/strong> you pick one segmentation from all nine, including broker.<\/p><ol><li><strong>Premium by segment:<\/strong> share and change on last year, with plan shown for class, region, broker and division (which groups classes)<\/li><li><strong>Loss ratio by segment:<\/strong> against 60%<\/li><li><strong>What moved premium:<\/strong> a waterfall from last year<\/li><li><strong>Two-way grid:<\/strong> loss ratio by any two segmentations, such as grade by class, fading cells with under 20 policies<\/li><\/ol><p>All nine would also be filters on both tabs. If you filter by something with no plan, such as grade, plan figures give way to last year, with a note.<\/p><p><strong>Policy counts differ:<\/strong> premium and losses match exactly, but <code>premium.csv<\/code> counts 0 policies in 378 rows where <code>policies.csv<\/code> has 1. I'd use <code>policies.csv<\/code>, taking 2026 from 1,867 to 1,964.<\/p><p>Shall I build this, using those counts?<\/p>"}, {"name": "Explore", "user": "Yes, build that, and use the counts from policies.csv. Node is installed now, if it helps you check your work.", "steps": ["Found and fixed a filter bug", "Built the Explore tab", "Checked every segment against the CSVs with Node"], "took": "4 minutes 58 seconds", "html": "<p>The <strong>Explore<\/strong> tab is built in <code>dashboard.js<\/code> (118 KB). Using Node, I checked every segment and grid cell against your CSVs, and they all match. <mark>I haven't seen the layout in a browser,<\/mark> so please check the two-way grid in a narrow window, where it scrolls sideways.<\/p><p><strong>January to September 2026<\/strong><\/p><ul><li><strong>Grade:<\/strong> loss ratio is 50.0% for grade 1 and 69.6% for grade 5.<\/li><li><strong>New business:<\/strong> premium is up $10.5M, with a loss ratio of 61.3%, just above target.<\/li><li><strong>Layer:<\/strong> primary is highest, at 63.3%.<\/li><\/ul><p><strong>Good to know<\/strong><\/p><ul><li><strong>Policy counts:<\/strong> now 1,964, from <code>policies.csv<\/code>.<\/li><li><strong>Plan:<\/strong> filter by country, grade, linesize, new or renewal, or layer, and both tabs compare with last year instead.<\/li><li><strong>Fixed:<\/strong> clicking a faded item used to clear your filter. It now switches to that item.<\/li><\/ul>"}, {"name": "Restyle", "user": "Please use my chart designs from Figma instead of the chart styles you chose. They're in chart-designs.png. Copy their look: card with title and subtitle, legend chips, light gridlines, Show data bottom left and data source bottom right. Keep the colours from the project notes, not the ones in the picture. Use: Waterfall (upright columns) for plan to actual and for what moved premium; Bar with reference line for premium by month against plan and loss ratio against 60%; Bar rows for premium by class and by segment; Diverging bars for the gap by region and broker; Heat map for the two-way grid. No donuts. Some column charts in the picture are squashed by the export, so read those as ordinary separate columns. Start value axes at zero. Go ahead without asking, and check it with Node. You can go up to 150 KB.", "steps": ["Studied the Figma chart designs", "Rebuilt the charts to match", "Checked the figures and columns with Node"], "took": "4 minutes 34 seconds", "html": "<p>All the charts in <code>dashboard.js<\/code> (124 KB) <mark>now use your Figma designs<\/mark>, in the project colours. In Node, the figures match your CSVs and the columns sit correctly from zero. I haven't seen it in a browser, so please compare it with your designs.<\/p><p><strong>Worth knowing<\/strong><\/p><ul><li><strong>Thin waterfall steps:<\/strong> with the axis at zero, small steps are slim. Energy's −$2.0M is only a few pixels tall, so every step has its value above it.<\/li><li><strong>Plan in bar rows:<\/strong> your design has no marker, so plan now shows as the \"Gap to plan\" column.<\/li><li><strong>Monthly plan:<\/strong> the reference line steps up and down, because plan changes each month.<\/li><li><strong>Show data:<\/strong> this swaps the chart for a table, and \"Show chart\" brings it back.<\/li><li><strong>Narrow cards:<\/strong> column labels tilt, and charts with many columns scroll sideways.<\/li><\/ul>"}];
/* ---- styles ---- */
const st=document.createElement('style');st.textContent=`
#kc{--bg:#faf9f5;--ink:#1f1e1d;--soft:#73726c;--line:#e5e2d9;--bub:#f0eee6;--clay:#d97757;--serif:"Source Serif 4","Iowan Old Style",Georgia,serif;background:var(--bg);color:var(--ink);border:1px solid var(--line);border-radius:14px;overflow:clip;font:15px/1.55 ui-sans-serif,-apple-system,"Segoe UI",Inter,sans-serif;--inset:max(clamp(14px,5%,40px),(100% - 740px)/2)}
#kc *{box-sizing:border-box}#kc p,#kc ul,#kc ol,#kc blockquote{margin:0 0 12px;max-width:none}#kc ul,#kc ol{padding-left:1.4em}#kc li{margin:0 0 4px}
#kc blockquote{border-left:3px solid var(--line);padding-left:12px}
#kc code{font:13px ui-monospace,Menlo,monospace;color:#a33a1c;background:#fff;border:1px solid var(--line);border-radius:5px;padding:0 4px}
#kc button{font:inherit;color:inherit;cursor:pointer}#kc :focus-visible{outline:2px solid #2c84db;outline-offset:-2px}
.kc-top{padding:12px 16px 4px;font-size:14px;font-weight:500;display:flex;gap:6px;align-items:center}
.kc-top svg{width:10px;height:10px;fill:none;stroke:var(--soft);stroke-width:1.5}
.kc-log{height:200px;overflow-y:auto;overscroll-behavior:auto;padding:16px var(--inset) 20px;position:relative}
.kc-u{margin:0 0 20px auto;width:fit-content;max-width:min(85%,34em);display:flex;flex-direction:column;align-items:flex-end;gap:6px}
.kc-u span.kc-file{display:block;background:#fff;border:1px solid var(--line);border-radius:10px;padding:8px 12px;font-size:12px;line-height:1.3}
.kc-file small{display:block;color:var(--soft);text-transform:uppercase;font-size:10px;margin-top:4px}
#kc .kc-u p{margin:0;background:var(--bub);border-radius:14px;padding:10px 16px}
#kc .kc-s{list-style:none;color:var(--soft);font-size:14px;padding:0 0 0 2px;margin:0 0 12px}
#kc .kc-s li{display:flex;gap:10px;align-items:center}
.kc-s li::before{content:"";flex:none;width:7px;height:7px;border:1.5px solid #b8b5aa;border-radius:50%}
#kc .kc-s li.kc-now{color:var(--ink)}
.kc-s li.kc-now::before{background:var(--clay);border-color:var(--clay);animation:kc-p .8s infinite alternate}
@keyframes kc-p{to{opacity:.25}}
.kc-a{font:16px/1.65 var(--serif);margin-bottom:8px}.kc-a mark{background:#f6e3c5;color:inherit;border-radius:3px;padding:1px 2px;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.kc-mark{display:block;width:26px;height:26px;margin:0 0 28px;stroke:var(--clay);stroke-width:2.2;stroke-linecap:round}
#kc .off{display:none}#kc .dim{visibility:hidden}
.kc-in{padding:0 var(--inset) 6px}
.kc-comp{background:#fff;border:1px solid var(--line);border-radius:18px;box-shadow:0 4px 18px rgba(31,30,29,.07);padding:12px 12px 10px 16px}
.kc-text{height:40px;overflow:hidden;display:flex;flex-direction:column;justify-content:flex-end}
.kc-text.empty{color:var(--soft);justify-content:flex-start}
.kc-row{display:flex;align-items:center;gap:10px;color:var(--soft);font-size:13px;margin-top:6px}
.kc-row svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round}
.kc-row .kc-model{margin-left:auto;display:flex;gap:6px;align-items:center}.kc-model svg{width:10px;height:10px}
.kc-row .kc-send{display:grid;place-items:center;width:30px;height:30px;border-radius:8px;background:var(--clay);color:#fff;opacity:.45}.kc-row .kc-send.on{opacity:1}
.kc-note{text-align:center;color:var(--soft);font-size:11px;padding:0 12px 8px}
.kc-bar{display:flex;flex-wrap:wrap;gap:2px;align-items:center;justify-content:center;padding:6px 8px;border-top:1px solid var(--line);background:#fff;font-size:12px}
#kc .kc-bar button{border:0;background:none;border-radius:6px;padding:6px 8px;min-height:34px;color:var(--soft)}
#kc .kc-bar button:hover{background:var(--bub)}
#kc .kc-ch{position:relative}#kc .kc-bar .kc-ch[aria-current=true]{color:var(--ink);font-weight:600}
#kc .kc-ch i{position:absolute;left:8px;right:8px;bottom:2px;height:2px;background:var(--line)}#kc .kc-ch b{display:block;height:2px;width:0;background:var(--clay)}
#kc .kc-bar .kc-play{display:inline-flex;gap:6px;align-items:center;min-width:80px;font-weight:600;color:var(--ink)}
.kc-play svg{width:11px;height:11px;fill:currentColor;flex:none}
@media(max-width:600px){.kc-log{height:200px}.kc-text{height:80px}#kc .kc-bar .kc-play{flex:1 0 100%;justify-content:center}}
@media(prefers-reduced-motion:reduce){#kc *{animation:none!important}}
`;document.head.appendChild(st);

/* ---- markup ---- */
const SPARK='<svg class="kc-mark" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19M8 3l8 18M21 8L3 16"/></svg>';
const CHEV='<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M2 3.5L5 6.5L8 3.5"/></svg>';
const FILES={0:'premium.csv',4:'policies.csv',6:'chart-designs.png'};
const file=i=>FILES[i]?`<span class="kc-file">${FILES[i]}<small>${FILES[i].split('.')[1]}</small></span>`:'';
root.innerHTML=`<div class="kc-top">Premium dashboard ${CHEV}</div>
<div class="kc-log" tabindex="0" role="region" aria-label="Chat between a person and Claude">${TURNS.map((t,i)=>`<div class="kc-t"><div class="kc-u" aria-label="Person">${file(i)}<p>${t.user}</p></div><ul class="kc-s">${t.steps.map(s=>`<li>${s}</li>`).join('')}<li>Worked for ${t.took}</li></ul><div class="kc-a" aria-label="Claude">${t.html}</div></div>`).join('')}${SPARK}</div>
<div class="kc-in" aria-hidden="true"><div class="kc-comp"><div class="kc-text"></div><div class="kc-row"><svg viewBox="0 0 16 16"><path d="M8 3v10M3 8h10"/></svg><span class="kc-model">Opus ${CHEV}</span><span class="kc-send"><svg viewBox="0 0 16 16"><path d="M8 13V3M4 7l4-4 4 4"/></svg></span></div></div></div>
<div class="kc-note">Claude is AI and can make mistakes. Please double-check responses.</div>
<div class="kc-bar" role="group" aria-label="Replay controls"><button type="button" class="kc-play"></button>${TURNS.map((t,i)=>`<button type="button" class="kc-ch" data-i="${i}">${t.name}<i><b></b></i></button>`).join('')}</div>`;
const q=s=>root.querySelector(s),qa=(s,r)=>[...(r||root).querySelectorAll(s)];
const log=q('.kc-log'),box=q('.kc-text'),send=q('.kc-send'),play=q('.kc-play'),chs=qa('.kc-ch');

/* ---- timeline: every element gets the second at which it appears ---- */
const TYPE=42,WORD=13;let T=0;const items=[],turns=[];
qa('.kc-t').forEach((el,i)=>{
  const from=T,u=el.querySelector('.kc-u'),text=u.querySelector('p').textContent,typeFrom=T+=i?.3:.6;T+=text.length/TYPE;const sent=T+=.5;
  items.push({el:u,t:sent,c:'off'});T+=.5;
  qa('li',el.querySelector('.kc-s')).forEach((li,n,a)=>{items.push({el:li,t:T,c:'off',now:n<a.length-1?T+.9:0});T+=n<a.length-1?.9:.5});
  const ans=el.querySelector('.kc-a');
  const w=document.createTreeWalker(ans,4),nodes=[];while(w.nextNode())nodes.push(w.currentNode);
  items.push({el:ans,t:T,c:'off'});
  const blocks=new Map();
  nodes.forEach(n=>{if(!n.data.trim())return;const f=document.createDocumentFragment();
    n.data.split(/(\s+)/).forEach(x=>{if(!x)return;if(!x.trim()){f.append(x);return}const s=document.createElement('span');s.textContent=x;f.append(s);
      items.push({el:s,t:T,c:'dim',word:1});const b=n.parentElement.closest('p,li,blockquote,div');if(!blocks.has(b)){blocks.set(b,T);if(b!==ans)items.push({el:b,t:T,c:'off'})}T+=1/WORD});
    n.replaceWith(f)});
  qa('mark',ans).forEach(m=>{const l=items.find(x=>x.el===m.querySelector('span'));if(l)items.push({el:m,t:l.t,c:'dim'})});
  T+=3.2;turns.push({from,to:T,typeFrom,sent,text});
});
const END=T;

/* ---- draw any moment of it ---- */
let at=0,on=false,last=0,ended=false;
const icon=p=>`<svg viewBox="0 0 12 12" aria-hidden="true"><path d="${p}"/></svg>`;
function label(){play.innerHTML=ended?icon('M2 1L11 6L2 11Z')+'Replay':on?icon('M2 1h3v10H2zM7 1h3v10H7z')+'Pause':icon('M2 1L11 6L2 11Z')+'Play'}
function draw(follow){
  let low=null;
  items.forEach(x=>{const s=x.t<=at;if(x.s!==s){x.s=s;x.el.classList.toggle(x.c,!s)}if(x.now)x.el.classList.toggle('kc-now',s&&at<x.now);if(s&&(!low||x.t>=low.t))low=x});
  const i=Math.max(0,turns.findIndex(t=>at<t.to)),c=ended?turns.length-1:i,t=turns[c],typing=!ended&&at<t.sent;
  box.className='kc-text'+(typing&&at>t.typeFrom?'':' empty');send.classList.toggle('on',typing&&at>t.typeFrom);
  box.innerHTML='<span></span>';box.firstChild.textContent=typing&&at>t.typeFrom?t.text.slice(0,Math.ceil((at-t.typeFrom)*TYPE)):'Reply to Claude';
  chs.forEach((b,n)=>{b.setAttribute('aria-current',String(n===c));b.querySelector('b').style.width=Math.max(0,Math.min(1,(at-turns[n].from)/(turns[n].to-turns[n].from)))*100+'%'});
  if(follow&&low){const r=low.el.getBoundingClientRect(),l=log.getBoundingClientRect();log.scrollTop=Math.max(0,log.scrollTop+r.bottom-l.bottom+36)}
}
function tick(now){if(!on)return;at+=Math.min(.1,(now-last)/1000);last=now;if(at>=END){at=END;on=false;ended=true;label()}draw(true);if(on)requestAnimationFrame(tick)}
function start(){if(ended){ended=false;at=0}on=true;last=performance.now();label();requestAnimationFrame(tick)}
function stop(){on=false;label()}
play.addEventListener('click',()=>{touched=true;on?stop():start()});
let touched=false;
chs.forEach((b,n)=>b.addEventListener('click',()=>{touched=true;ended=false;at=turns[n].from+.01;draw(true);start()}));
/* reading back by hand pauses the replay */
['wheel','touchmove'].forEach(e=>log.addEventListener(e,()=>{touched=true;if(on)stop()},{passive:true}));
log.addEventListener('keydown',e=>{if(/^(Arrow|Page|Home|End)/.test(e.key)){touched=true;if(on)stop()}});

/* Without motion, show the whole chat. Otherwise play like a clip while it is on screen. */
if(matchMedia('(prefers-reduced-motion: reduce)').matches){at=END;ended=true;draw(false)}
else{draw(false);let auto=false;
  new IntersectionObserver(es=>{const v=es[es.length-1].isIntersecting;if(v&&!touched&&!on&&!ended){auto=true;start()}else if(!v&&on&&auto)stop()},{threshold:.5}).observe(log)}
label();
root.kcSeek=s=>{stop();ended=s>=END;at=Math.min(s,END);draw(true);label();return END};
})();
