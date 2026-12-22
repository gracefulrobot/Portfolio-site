/* Small pictures shared by the pages: the rainbow chart, the colour-vision switch and the prototype notes. */
if(document.getElementById('rainbow')){
const el=document.getElementById('rainbow');
let s=11;const rnd=()=>(s=s*16807%2147483647)/2147483647;
const cols=14,rows=16,hot=[6];
const ramp=['#fadce6','#f4b6cb','#e88fb0','#c9689a','#8d5aa6','#4f4a9a','#26357e','#0a1f44'];
const grid=[];
for(let r=0;r<rows;r++){const shared=rnd()<.62;const f=Math.floor(rnd()*ramp.length);const row=[];
  for(let c=0;c<cols;c++){let v=null;
    if(hot.includes(c)) v=shared?f:-1;
    else if(shared&&rnd()<(f+2)/(ramp.length+2)) v=f;
    row.push(v);}grid.push(row);}
const draw=()=>{const W=el.clientWidth,H=el.clientHeight;const L=W<480?56:84,T=24,B=6,R=4;
  const cw=(W-L-R)/cols,ch=(H-T-B)/rows,g=Math.max(1.5,Math.min(cw,ch)*.1);
  let o='';
  for(let c=0;c<cols;c++){const x=L+c*cw+cw/2;const isHot=hot.includes(c);
    if(W>=480||c%2===0||isHot)o+=`<text x="${x}" y="15" text-anchor="middle" font-size="${Math.min(11,Math.floor(cw*.36))}" fill="${isHot?'#dd2f6c':'#0a1f44'}" font-weight="${isHot?700:500}" ${isHot?'text-decoration="underline"':''}>${isHot?(c===6?'2388S':'CI3Y'):'B'+(101+c)}</text>`;}
  for(let r=0;r<rows;r++){const y=T+r*ch;
    o+=`<rect x="0" y="${y+ch*.3}" width="${L-10}" height="${Math.max(2,ch*.14)}" rx="1" fill="#c6d9f0"/>`;
    if(W>=480)o+=`<rect x="${(L-10)*.35}" y="${y+ch*.58}" width="${(L-10)*.65}" height="${Math.max(2,ch*.14)}" rx="1" fill="#dbe7f6"/>`;
    for(let c=0;c<cols;c++){const v=grid[r][c];if(v===null)continue;
      const fill=v<0?'#ecebe8':ramp[v];
      o+=`<rect x="${L+c*cw+g/2}" y="${y+g/2}" width="${cw-g}" height="${ch-g}" fill="${fill}"/>`;}}
  hot.forEach(c=>{o+=`<rect x="${L+c*cw}" y="${T-2}" width="${cw}" height="${H-T-B+4}" fill="none" stroke="#dd2f6c" stroke-width="2" rx="2"/>`});
  el.innerHTML=`<svg viewBox="0 0 ${W} ${H}" font-family="Inter, sans-serif">${o}</svg>`;};
const ro=new ResizeObserver(draw);ro.observe(el);
}

if(document.getElementById('cvd-rows')){
const P=[['Categorical','263970 02736E 74B69D 05A1CC 94E7E1 E2CC8F FFC709 FFB7C9 FF6361 862045'],['Sequential','263970 376C8F 338D91 75A681 BDCA8E FFF2B6'],['Diverging','263970 5967A3 A0AAE5 E6E6E6 E2CC8F C1A42B 8D6500'],['Positive / negative','05A1CC D75852 FFC709 E6E6E6']];
const MX={deut:[[.367322,.860646,-.227968],[.280085,.672501,.047413],[-.01182,.04294,.968881]],prot:[[.152286,1.052583,-.204868],[.114503,.786281,.099216],[-.003882,-.048116,1.051998]],trit:[[1.255528,-.076749,-.178779],[-.078411,.930809,.147602],[.004733,.691367,.3039]]};
const lin=c=>{c/=255;return c<=.04045?c/12.92:((c+.055)/1.055)**2.4},gam=c=>{c=Math.min(1,Math.max(0,c));return Math.round(255*(c<=.0031308?c*12.92:1.055*c**(1/2.4)-.055))};
const sim=(hex,m)=>{const v=[0,2,4].map(i=>lin(parseInt(hex.slice(i,i+2),16)));if(!m)return '#'+hex;const o=m.map(r=>gam(r[0]*v[0]+r[1]*v[1]+r[2]*v[2]));return 'rgb('+o.join(',')+')'};
const rows=document.getElementById('cvd-rows');
const draw=k=>{rows.innerHTML=P.map(([n,c])=>'<div class="cvd-row"><span>'+n+'</span><div class="cvd-sw">'+c.split(' ').map(h=>'<span title="#'+h+'" style="background:'+sim(h,MX[k])+'"></span>').join('')+'</div></div>').join('')};
draw('none');
document.querySelectorAll('[data-cvd]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-cvd]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));draw(b.dataset.cvd)}));
}

(function(){var r=document.getElementById('proto'),st=document.querySelectorAll('.step');if(!r||!st.length)return;
function show(){var k=r.dataset.step||'details';st.forEach(function(e){e.classList.toggle('on',e.dataset.step===k)})}
r.addEventListener('demostep',show);show()})();
