// ---------- Forms: how they are drawn from a seed ----------
const $=id=>document.getElementById(id),el=(t,o={},...c)=>{const e=Object.assign(document.createElement(t),o);e.append(...c);return e};
const w=$('w').getContext('2d');
function rng(s){return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t^=t+Math.imul(t^t>>>7,61|t);return((t^t>>>14)>>>0)/4294967296}}
const hsl=(h,a)=>`hsla(${h},80%,66%,${a})`;
const path=(x,n,f)=>{x.beginPath();for(let i=0;i<=n;i++)x.lineTo(...f(i));x.stroke()};
const num=v=>(Number.isInteger(v*4)?''+v:v.toFixed(3)).replace('-','−');
// Each kind draws itself and returns the numbers it drew, so the page can show them.
const KINDS=[
(x,r,h,size)=>{let a,b,c,d;const f=(u,v)=>[Math.sin(a*v)-Math.cos(b*u),Math.sin(c*u)-Math.cos(d*v)];
  for(let t=0;t<30;t++){[a,b,c,d]=[0,0,0,0].map(()=>r()*6-3);let z=[.1,.1];const cells=new Set();for(let i=0;i<2000;i++){z=f(...z);cells.add((z[0]*20|0)+','+(z[1]*20|0))}if(cells.size>500)break}
  let z=[.1,.1];const n=40000*(size/600)**1.5,d0=.9*Math.sqrt(600/size);x.fillStyle=hsl(h,.35);for(let i=0;i<n;i++){z=f(...z);x.fillRect(z[0]*125,z[1]*125,d0,d0)}
  return{a,b,c,d}},
(x,r,h)=>{const s=2*(1+(r()*7|0)),n1=.3+r()*3,n2=.3+r()*6,tw=(r()-.5)*.2,f=q=>(Math.abs(Math.cos(s*q/4))**n2+Math.abs(Math.sin(s*q/4))**n2)**(-1/n1);
  let top=0;for(let i=0;i<400;i++)top=Math.max(top,f(i/400*TAU));x.strokeStyle=hsl(h,.4);
  for(let k=1;k<=36;k++)path(x,400,i=>{const q=i/400*TAU,d=f(q)/top*k*7.4;return[Math.cos(q+k*tw)*d,Math.sin(q+k*tw)*d]});
  return{m:s,n1,n2,ω:tw}},
(x,r,h)=>{const f=[0,0,0,0].map(()=>1+(r()*5|0)+(r()-.5)*.03),o=f.map(()=>r()*TAU);x.lineWidth=.7;
  for(let c=0;c<45;c++){x.strokeStyle=hsl(h+c*2,.45);path(x,200,i=>{const t=(c*200+i)*.03,k=135*Math.exp(-t*.006),s=n=>Math.sin(t*f[n]+o[n]);return[(s(0)+s(1))*k,(s(2)+s(3))*k]})}
  return Object.fromEntries([...f.map((v,i)=>['f'+(i+1),v]),...o.map((v,i)=>['o'+(i+1),v])])},
(x,r,h)=>{const arms=3+(r()*9|0),ang=.2+r()*1.3,sh=.6+r()*.15,curl=(r()-.5)*.6;
  const br=(L,d)=>{x.strokeStyle=hsl(h+d*14,.55);x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(L/2,L*curl,L,0);x.stroke();if(!d)return;for(const s of[-1,1]){x.save();x.translate(L,0);x.rotate(s*ang+curl);br(L*sh,d-1);x.restore()}};
  for(let i=0;i<arms;i++){x.save();x.rotate(i/arms*TAU);br(280*(1-sh),6);x.restore()}
  return{arms,α:ang,h:sh,κ:curl}},
(x,r,h)=>{const n=150+(r()*200|0),k=2+(r()*60|0),in_=.3+r()*.7,pt=(i,d)=>[Math.cos(i/n*TAU)*d,Math.sin(i/n*TAU)*d];
  for(let i=0;i<n;i++){x.strokeStyle=hsl(h+i/n*90,.35);path(x,1,j=>j?pt(i*k%n,270*in_):pt(i,270))}
  return{n,k,ρ:in_}}];
const KIND=['De Jong attractor','Superformula','Harmonograph','Branching tree','Times table on a circle'];
function form(seed,size){
  const r=rng(seed),c=document.createElement('canvas');c.width=c.height=size;const x=c.getContext('2d');
  x.translate(size/2,size/2);x.scale(size/600,size/600);x.globalCompositeOperation='lighter';
  const h=r()*360,i=r()*5|0;c.eq=[[i,KINDS[i](x,r,h,size)]];if(r()<.4){x.lineWidth=1;const j=(i+1+(r()*4|0))%5;c.eq.push([j,KINDS[j](x,r,h+150,size)])}return c;
}

// ---------- Living forms: pushes, gravity, weight, breaking ----------
let born=0,frame=0,paused=false,art=false,tab='law',saver,sel=null;
const old=$('old').getContext('2d'),life=$('life').getContext('2d'),STORE='threshold-world';
let beings=[],kept=[],queue=[],armed=false,gravity=1,shards=[],booms=[],crit=36;
const wrap=d=>((d+450)%W+W)%W-450;
function pull(x,y,b,G){const dx=wrap(b.x-x),dy=wrap(b.y-y),s=dx*dx+dy*dy+1600,k=G*gravity*b.mass/(s*Math.sqrt(s));return[dx*k,dy*k]}
const birthMass=f=>f.from?2:2+f.w.length*.25,syl=()=>pick(['vel','or','ith','um','ka','sor','ne','lu','qua','ez','mor','ae','is','ro','thy','an']);
function keep(){for(const b of beings){b.f.m=b.mass;b.f.x=b.x;b.f.y=b.y}try{localStorage.setItem(STORE,JSON.stringify({level,born,kept,laws,beyond:visitors.filter(v=>!v.until),set:{speed:$('speed').value,grav:gravity,crit}}))}catch(e){}}
function settle(f,c,t0){
  f.w=f.w||[KEYS[f.seed%8],KEYS[(f.seed>>3)%8]];const pw={};for(const k of f.w)pw[k]=Math.min(1,(pw[k]||0)+.5);
  const s=document.createElement('canvas');s.width=s.height=240;s.getContext('2d').drawImage(c,0,0,240,240);
  beings.push({f,s,t0,pw,eq:c.eq,mass:f.m||birthMass(f),ph:R()*TAU,dir:R()*TAU,x:f.x,y:f.y,vx:R()*.16-.08,vy:R()*.16-.08,rot:0,spin:R()*.002-.001});
  if(beings.length>20){const b=beings.shift();old.globalCompositeOperation='destination-out';old.fillStyle='rgba(0,0,0,.015)';old.fillRect(0,0,W,W);old.globalCompositeOperation='source-over';old.globalAlpha=.3;old.drawImage(b.s,b.x-60,b.y-60,120,120);old.globalAlpha=1}
}
// What one form does to one circle. The rules and the lines in the picture both use this.
const F={x:0,y:0,r:0,a:0};
function push(b,e){
  F.x=F.y=F.a=0;F.r=e.r;const dx=b.x-e.x,dy=b.y-e.y,d2=dx*dx+dy*dy;if(d2>28900)return false;
  const d=Math.sqrt(d2)||1,s=1-d/170,ux=dx/d,uy=dy/d;
  for(const k in b.pw){const v=b.pw[k]*s;
    if(k==='gather'){F.x+=ux*v;F.y+=uy*v}
    else if(k==='alone'){F.x-=ux*v;F.y-=uy*v}
    else if(k==='touch')F.r=Math.min(e.r0*1.4,e.r+v);
    else if(k==='accord')F.a+=Math.sin(b.dir-e.a)*.12*v;
    else if(k==='triad'){const g=(d-60)/60*v;F.x+=ux*g;F.y+=uy*g}
    else if(k==='mixed'){const q=e.k?v:-v;F.x-=uy*q;F.y+=ux*q}
    else if(k==='quarter'){F.x+=((b.x>450?675:225)-e.x)/300*v;F.y+=((b.y>450?675:225)-e.y)/300*v}
    else{const cx=e.x-450,cy=e.y-450,c=Math.hypot(cx,cy)||1;F.x+=cx/c*v;F.y+=cy/c*v}}
  return true;
}
influence=e=>{let fx=0,fy=0,ax=0,ay=0;const now=performance.now();e.r+=(e.r0-e.r)*.02;
  for(const b of beings){if(now-b.t0<6000)continue;
    const[u,v]=pull(e.x,e.y,b,3);ax+=u;ay+=v;
    if(push(b,e)){fx+=F.x;fy+=F.y;e.r=F.r;e.a+=F.a}}
  const n=Math.max(1,Math.hypot(fx,fy)/1.2);e.x+=fx/n;e.y+=fy/n;
  e.gx=(e.gx+ax)*.99;e.gy=(e.gy+ay)*.99;const c=Math.max(1,Math.hypot(e.gx,e.gy)/.8);e.gx/=c;e.gy/=c};
const close=b=>E.map(e=>[Math.hypot(e.x-b.x,e.y-b.y),e]).sort((u,v)=>u[0]-v[0]).slice(0,3);
function inhabit(now){
  if(queue.length){const[f,t0]=queue.shift();settle(f,form(f.seed,600),t0)}
  for(const b of beings){if(now-b.t0<=6000)continue;
    b.near=close(b);const t=b.near[0][1];
    for(const o of beings)if(o!==b&&now-o.t0>=6000){const[u,v]=pull(b.x,b.y,o,3);b.vx+=u;b.vy+=v}
    b.vx=(b.vx+Math.sign(t.x-b.x)*.0002)*.999;b.vy=(b.vy+Math.sign(t.y-b.y)*.0002)*.999;
    const sp=Math.max(1,Math.hypot(b.vx,b.vy)/1.2);b.vx/=sp;b.vy/=sp;
    b.x=(b.x+b.vx+W)%W;b.y=(b.y+b.vy+W)%W;b.rot+=b.spin;b.dir+=.004}
  cosmos(now);
}
function gone(b){beings.splice(beings.indexOf(b),1);kept=kept.filter(f=>f.seed!==b.f.seed);keep()}
function explode(b){
  const n=10+(R()*10|0);
  for(let i=0;i<n;i++){const s=document.createElement('canvas');s.width=s.height=64;const x=s.getContext('2d'),h=R()*360,c=3+(R()*4|0);
    x.beginPath();for(let j=0;j<c;j++){const q=(j+R()*.7)/c*TAU,d=8+R()*24;x.lineTo(32+Math.cos(q)*d,32+Math.sin(q)*d)}x.closePath();
    x.fillStyle=hsl(h,.3);x.fill();x.strokeStyle=hsl(h,.9);x.lineWidth=3;x.stroke();x.clip();x.drawImage(b.s,40+R()*96,40+R()*96,64,64,0,0,64,64);
    const q=R()*TAU,v=1+R()*2.5;shards.push({s,x:b.x,y:b.y,vx:Math.cos(q)*v,vy:Math.sin(q)*v,rot:q,spin:R()*.1-.05,z:14+R()*26,mass:b.mass*.25/n,age:0})}
  for(const e of E){const dx=wrap(e.x-b.x),dy=wrap(e.y-b.y),d=Math.hypot(dx,dy)||1;if(d<250){e.a=Math.atan2(dy,dx);e.gx=dx/d*.8;e.gy=dy/d*.8}}
  booms.push({x:b.x,y:b.y,t:0});gone(b);say(`${b.f.name} grew too heavy and broke apart.`);
  const now=performance.now(),q0=R()*TAU;
  for(let i=0;i<3;i++){const q=q0+i/3*TAU,d=130+R()*60,f={seed:R()*2**31|0,name:b.f.name.slice(0,4)+syl(),law:b.f.law,from:b.f.name,x:(b.x+Math.cos(q)*d+W)%W,y:(b.y+Math.sin(q)*d+W)%W,w:[pick(b.f.w),pick(b.f.w)]};
    kept.push(f);queue.push([f,now])}
  keep();
}
function cosmos(now){
  const ripe=b=>now-b.t0>=7000&&beings.includes(b);
  for(const b of [...beings]){if(!ripe(b))continue;
    let near=0;for(const e of E)if((e.x-b.x)**2+(e.y-b.y)**2<2500)near++;b.mass+=Math.min(near,4)*.0004;
    for(const o of [...beings])if(o!==b&&ripe(o)&&o.mass*2<=b.mass&&now-(b.ate||-1e9)>45000&&Math.hypot(wrap(o.x-b.x),wrap(o.y-b.y))<40){
      const t=b.mass+o.mass;b.vx=(b.vx*b.mass+o.vx*o.mass)/t;b.vy=(b.vy*b.mass+o.vy*o.mass)/t;b.mass=t;b.ate=now;gone(o);say(`${b.f.name} swallowed ${o.f.name}.`)}
    if(b.mass>=crit)explode(b);
  }
  shards=shards.filter(p=>{p.age++;
    for(const b of beings){if(!ripe(b))continue;const[u,v]=pull(p.x,p.y,b,3);p.vx+=u;p.vy+=v;
      if(p.age>120&&Math.hypot(wrap(b.x-p.x),wrap(b.y-p.y))<30){b.mass+=p.mass;return false}}
    p.vx*=.99;p.vy*=.99;p.x=((p.x+p.vx)%W+W)%W;p.y=((p.y+p.vy)%W+W)%W;p.rot+=p.spin;return true});
  while(shards.length>200){const p=shards.shift();old.globalAlpha=.5;old.drawImage(p.s,p.x-p.z/2,p.y-p.z/2,p.z,p.z);old.globalAlpha=1}
  booms=booms.filter(o=>++o.t<50);
}
function birth(){
  const mean=k=>Math.max(80,Math.min(820,group.reduce((s,i)=>s+E[i][k],0)/group.length))|0;
  let n=syl()+syl()+(R()<.5?syl():'');const f={seed:R()*2**31|0,name:n[0].toUpperCase()+n.slice(1),law:level,x:mean('x'),y:mean('y'),w:past.flat().map(c=>c[0])},c=form(f.seed,600);
  $('big').style.setProperty('--dx',(f.x-450)/9+'%');$('big').style.setProperty('--dy',(f.y-450)/9+'%');
  born++;laws.push({n:level,s:past.map(d=>d.map(([k,v])=>[KEYS.indexOf(k),v])),name:f.name,seed:f.seed});if(laws.length>500)laws.shift();if(!trip&&$('big').className!=='held')show(f,c,'born');settle(f,c,performance.now());kept.push(f);if(kept.length>200)kept.shift();keep();
  const t=el('canvas',{width:144,height:144});t.getContext('2d').drawImage(c,0,0,144,144);
  $('shelfbox').hidden=false;$('shelf').prepend(el('button',{title:f.name,ariaLabel:'See '+f.name+' large',onclick:()=>show(f,form(f.seed,600),'held')},t));
  while($('shelf').children.length>12)$('shelf').lastChild.remove();
}

// ---------- Words and signs ----------
const DOES={gather:'pulls circles together',touch:'swells them',alone:'drives them apart',accord:'turns them one way',triad:'holds them in a ring',mixed:'swirls the two colors against each other',quarter:'herds them toward its quarter',heart:'clears the center'};
const ASKED={gather:'one gathering',touch:'touches',alone:'circles touching no one',accord:'circles heading the same way',triad:'trios',mixed:'touches between opposite colors',quarter:'a crowded quarter',heart:'an empty center'};
const COUNT={gather:'in the largest gathering',touch:'touches',alone:'touching no one',accord:'heading the same way',triad:'trios',mixed:'touches between opposite colors',quarter:'in the fullest quarter',heart:'units of empty center'};
const LIT={gather:'Lit in the picture: the largest gathering.',touch:'Lit in the picture: every touch.',alone:'Ringed in the picture: circles that touch no one.',accord:'Arrows in the picture: the circles that agree.',triad:'Filled in the picture: every trio.',mixed:'Lit in the picture: touches between orange and blue.',quarter:'Shaded in the picture: the fullest quarter.',heart:'Drawn in the picture: the empty space now, and the dashed ring it has to reach.'};
const o=(x,y,r,c='')=>`<circle cx="${x}" cy="${y}" r="${r}" ${c}/>`,f_='class="f"';
const SIGN={gather:o(9,10,5)+o(15,9,5)+o(12,15,5)+o(18,15,4),touch:o(8.5,12,5.5)+o(15.5,12,5.5),alone:o(12,12,4)+o(12,12,10,'stroke-dasharray="2 3"'),
 accord:'<path d="M4 7h14m-3-3 3 3-3 3M6 17h14m-3-3 3 3-3 3"/>',triad:'<path class="f" fill-opacity=".35" d="M12 5 4.5 18h15z"/>'+o(12,5,2,f_)+o(4.5,18,2,f_)+o(19.5,18,2,f_),
 mixed:o(8.5,12,5.5,f_+' fill-opacity=".8"')+o(15.5,12,5.5),quarter:'<path d="M3 3h18v18H3zM12 3v18M3 12h18"/><path class="f" d="M12 3h9v9h-9z"/>',heart:o(12,12,6,'stroke-dasharray="2 2"')+o(3,5,1.6,f_)+o(21,7,1.6,f_)+o(5,20,1.6,f_)+o(19,20,1.6,f_)};
const sign=k=>{const t=document.createElement('template');t.innerHTML=`<svg class="sign" viewBox="0 0 24 24" aria-hidden="true">${SIGN[k]}</svg>`;return t.content.firstChild};
const eq=id=>{const e=$(id).cloneNode(true);e.removeAttribute('id');return e};
// A letter from the formulas with its number, as in a = 1.73.
const shape=k=>$('syms').querySelector(`[data-s="${k}"]`).firstChild.cloneNode(true),digits=v=>[...num(v)].map(shape);
const par=(k,v)=>{const q=shape('=');q.classList.add('eqs');return el('span',{className:'sn'},shape(k),q,...digits(v))};
const cap=s=>s[0].toUpperCase()+s.slice(1),times=n=>n===1?'once':n===2?'twice':n+' times';
let said='',saidAt=-1e9;const say=t=>{said=t;saidAt=performance.now()};

// ---------- The picture ----------
const LAMP=a=>`rgba(255,248,228,${a})`;
const line=(a,b)=>{life.beginPath();life.moveTo(a.x,a.y);life.lineTo(b.x,b.y);life.stroke()};
const ring=(x,y,r)=>{life.beginPath();life.arc(x,y,r,0,TAU);life.stroke()};
const arrow=(x,y,q,n)=>{const u=x+Math.cos(q)*n,v=y+Math.sin(q)*n,h=Math.min(9,n*.5);life.beginPath();life.moveTo(x,y);life.lineTo(u,v);life.moveTo(u-Math.cos(q-.5)*h,v-Math.sin(q-.5)*h);life.lineTo(u,v);life.lineTo(u-Math.cos(q+.5)*h,v-Math.sin(q+.5)*h);life.stroke()};
// Lights up exactly what a demand counts, from the same measurement the law uses.
const MARK={
 gather(a){const g=new Set(group);life.lineWidth=2.5;for(const[i,j]of links)if(g.has(i))line(E[i],E[j]);life.fillStyle=LAMP(.05*a);life.lineWidth=1.5;for(const i of group){ring(E[i].x,E[i].y,E[i].r);life.fill()}},
 touch(){life.lineWidth=2.5;for(const[i,j]of links)line(E[i],E[j])},
 mixed(){life.lineWidth=2.5;for(const[i,j]of links)if(E[i].k!==E[j].k)line(E[i],E[j])},
 triad(a){life.lineWidth=1.5;life.fillStyle=LAMP(.13*a);for(const[i,j]of links)for(let k=j+1;k<N;k++)if(T[i*N+k]&T[j*N+k]){life.beginPath();life.moveTo(E[i].x,E[i].y);life.lineTo(E[j].x,E[j].y);life.lineTo(E[k].x,E[k].y);life.closePath();life.fill();life.stroke()}},
 alone(){const t=new Set(links.flat());life.lineWidth=2.5;E.forEach((e,i)=>{if(!t.has(i))ring(e.x,e.y,e.r)})},
 accord(){const h=E.map(e=>(e.a%TAU+TAU)%TAU);let best=[];for(const s of h){const g=E.filter((_,j)=>((h[j]-s)%TAU+TAU)%TAU<.77);if(g.length>best.length)best=g}life.lineWidth=2.5;for(const e of best)arrow(e.x,e.y,e.a,42)},
 quarter(a){const q=[0,0,0,0];for(const e of E)q[(e.x>450)+2*(e.y>450)]++;const b=q.indexOf(Math.max(...q)),x=b%2*450,y=(b>>1)*450;life.fillStyle=LAMP(.06*a);life.fillRect(x,y,450,450);life.lineWidth=1.5;life.strokeRect(x+1,y+1,448,448);life.fillStyle=LAMP(a);for(const e of E)if((e.x>450)+2*(e.y>450)===b){life.beginPath();life.arc(e.x,e.y,5,0,TAU);life.fill()}},
 heart(a,v){life.lineWidth=2.5;ring(450,450,m.heart);if(v){life.lineWidth=1.5;life.setLineDash([7,9]);ring(450,450,v);life.setLineDash([])}const n=E.reduce((p,e)=>Math.hypot(e.x-450,e.y-450)<Math.hypot(p.x-450,p.y-450)?e:p);life.setLineDash([2,5]);line({x:450,y:450},n);life.setLineDash([])}
};
function lawMarks(){const a=Math.min(1,wait/40);life.strokeStyle=LAMP(.8*a);for(const[k,v]of law[p])MARK[k](a,v)}
function formMarks(b){
  life.strokeStyle=LAMP(.55);life.lineWidth=1.5;life.setLineDash([4,8]);ring(b.x,b.y,170);life.setLineDash([]);
  if(performance.now()-b.t0<6000)return;
  for(const e of E){if(!push(b,e))continue;const f=Math.hypot(F.x,F.y);life.strokeStyle=LAMP(.95);life.lineWidth=2.5;
    if(f>.03)arrow(e.x,e.y,Math.atan2(F.y,F.x),10+f*46);
    if(b.pw.touch){life.strokeStyle=LAMP(.45);ring(e.x,e.y,e.r)}
    if(b.pw.accord){life.strokeStyle=hsl(e.k?25:205,.9);arrow(e.x,e.y,e.a,30)}}
  if(b.pw.accord){life.strokeStyle=LAMP(.95);arrow(b.x,b.y,b.dir,95)}
}
// The form being looked at: the one you tapped, or the heaviest that has started to act.
const acts=b=>performance.now()-b.t0>=6000,chosen=()=>beings.includes(sel)?sel:beings.reduce((a,b)=>!a||acts(b)-acts(a)>0||(acts(b)===acts(a)&&b.mass>a.mass)?b:a,null);
function draw(now){
  life.clearRect(0,0,W,W);life.globalAlpha=1;
  if(!art&&!trip){if(tab==='forms'){const b=chosen();if(b)formMarks(b)}else lawMarks()}
  for(const b of beings){const a=Math.min(1,(now-b.t0-6000)/900);if(a<=0||!b.near)continue;
    life.lineWidth=1;life.strokeStyle=hsl(KEYS.indexOf(b.f.w[b.f.w.length-1])*45,.4*a);for(const[,e]of b.near)if(Math.hypot(e.x-b.x,e.y-b.y)<170)line(b,e);
    const z=(50+26*Math.sqrt(b.mass))*(1+.08*Math.sin(now/(b.mass>crit*.75?90:600)+b.ph));
    life.save();life.globalAlpha=.9*a;life.translate(b.x,b.y);life.rotate(b.rot);life.drawImage(b.s,-z/2,-z/2,z,z);life.restore()}
  for(const p of shards){life.save();life.translate(p.x,p.y);life.rotate(p.rot);life.drawImage(p.s,-p.z/2,-p.z/2,p.z,p.z);life.restore()}
  drawVisitors();
  life.lineWidth=3;for(const o of booms){life.strokeStyle=`rgba(255,230,190,${1-o.t/50})`;ring(o.x,o.y,o.t*6)}
  life.lineWidth=1;
}
function show(f,c,cls){const b=$('big'),x=b.getContext('2d');x.clearRect(0,0,900,900);x.drawImage(c,0,0,900,900);b.className='';void b.offsetWidth;b.className=cls;
  const held=cls==='held';$('bigtools').hidden=!held;$('tools').hidden=held;$('save').hidden=!saver;big=f;if(held)$('cap').textContent=f.name;
  say(held?f.name:`${f.name} is born. Law ${f.law} is met.`)}
let big=null;
const shut=()=>{$('big').className='';$('bigtools').hidden=true;$('tools').hidden=false;saidAt=-1e9;caption()};
function caption(){
  if($('big').className==='held')return;
  const b=tab==='forms'&&chosen();
  $('cap').textContent=performance.now()-saidAt<7000?said:b?`${b.f.name}, and the circles it pushes`:law[p].map(([k,v])=>`${m[k]} ${COUNT[k]}, needs ${v}`).join('\n');
}

// ---------- The panel ----------
let lawsNow='',shown=20,lawNow='',stepNow=null,listNow='',whoNow,tickN=0;
const share=d=>{let n=0;for(let i=0;i<S.touch.length;i++)if(d.every(([k,v])=>S[k][i]>=v))n++;return n/S.touch.length*100};
const pct=v=>v===0?'none':v<1?'under 1%':Math.round(v)+'%';
function strip(box,k,v){
  const s=S[k],lo=Math.min(...s,m[k]),hi=Math.max(...s,v,m[k]),bw=Math.ceil((hi-lo+1)/48),a=v-Math.ceil((v-lo)/bw)*bw,n=Math.floor((hi-a)/bw)+1,c=new Array(n).fill(0);
  for(const q of s)c[(q-a)/bw|0]++;const top=Math.max(...c),at=q=>(q-a)/bw/n*100;let dim='',lit='';
  c.forEach((q,i)=>{if(!q)return;const h=Math.max(1.5,q/top*50),r=`M${(i+.12)/n*100} 54v${-h}h${.76/n*100}v${h}z`;a+i*bw>=v?lit+=r:dim+=r});
  const[u,g]=box.querySelectorAll('path');u.setAttribute('d',dim);g.setAttribute('d',lit);
  box.querySelector('i').style.left=(Math.floor((m[k]-a)/bw)+.5)/n*100+'%';
  const t=box.querySelector('span'),x=at(v);t.textContent='needs '+v;t.style.left=x>60?'auto':x+'%';t.style.right=x>60?100-Math.min(100,x+100/n)+'%':'auto';
}
function lawPanel(){
  const d=law[p];
  if(stepNow!==d){stepNow=d;$('ask').replaceChildren();
    d.forEach(([k,v],i)=>{const t=document.createElement('template');t.innerHTML='<div class="strip" aria-hidden="true"><svg viewBox="0 0 100 54" preserveAspectRatio="none"><path fill="#4a4f66"/><path fill="#f3f0e7"/></svg><i></i><span></span></div>';
      if(i)$('ask').append(el('p',{className:'both',textContent:'and at the same moment'}));
      $('ask').append(el('div',{className:'count'},el('b',{}),el('div',{},el('h2',{textContent:cap(M[k](v))}),el('p',{className:'small',textContent:LIT[k]}))),t.content.firstChild,eq('eq-'+k))});
    $('ask').append(el('p',{className:'small odds'}),el('div',{className:'bar'},el('i')),el('p',{className:'dim small left'}))}
  $('ask').querySelectorAll('.count b').forEach((b,i)=>b.textContent=m[d[i][0]]);$('ask').querySelectorAll('.strip').forEach((s,i)=>strip(s,...d[i]));
  $('ask').querySelector('.odds').textContent=`The bars show how often each count came up in the last 8,000 steps, and the bright ones are enough. ${d.length>1?'Both together held':'It held'} ${pct(share(d))} of the time.`.replace('held none of the time','held at no time');
  $('ask').querySelector('.bar i').style.width=Math.min(100,wait/36)+'%';
  $('ask').querySelector('.left').textContent=`If nothing meets it in ${Math.max(0,3600-wait).toLocaleString('en-US')} more steps, it is rewritten${p?' and one finished step is lost':''}.`;
  allLaws();const sig=JSON.stringify(law)+p;if(sig===lawNow)return;lawNow=sig;
  $('track').replaceChildren(...law.map((s,i)=>el('span',{className:i<p?'done':i===p?'now':''},...s.map(c=>sign(c[0])))));
  $('steps').replaceChildren(...law.map((s,i)=>el('li',{className:i<p?'done':i===p?'now':''},el('span',{className:'signs'},...s.map(c=>sign(c[0]))),el('span',{textContent:words(s)}),el('small',{textContent:i<p?'Met':i===p?'Now':''}))));
}
// Every law this world has met, newest first. Worlds saved before laws were kept still know what each living form's law asked for.
function allLaws(){
  const sig=level+'/'+shown;if(sig===lawsNow)return;lawsNow=sig;const got=new Map(laws.map(q=>[q.n,q]));
  for(const f of kept)if(!f.from&&f.w&&!got.has(f.law))got.set(f.law,{n:f.law,w:f.w,name:f.name,seed:f.seed});
  const all=[...got.values()].sort((a,b)=>b.n-a.n);$('lawsline').textContent=level?`${level} met so far${all.length<level?`, ${all.length} of them kept`:''}. ${all.length<level?'The oldest are known only from forms still alive. ':''}Open one to read it.`:'None met yet. The first will be kept here.';
  $('laws').replaceChildren(...all.slice(0,shown).map(q=>{const d=el('details',{}),kinds=q.s?q.s.flatMap(d=>d.map(c=>KEYS[c[0]])):q.w;
    d.append(el('summary',{},el('span',{textContent:'Law '+q.n}),el('span',{className:'signs'},...[...new Set(kinds)].map(sign)),el('span',{className:'dim small',textContent:'made '+q.name})));
    d.ontoggle=()=>{if(!d.open||d.children.length>1)return;d.append(q.s?el('ol',{},...q.s.map(s=>el('li',{textContent:words(s.map(([k,v])=>[KEYS[k],v]))}))):el('p',{className:'dim small',textContent:`It asked for ${[...new Set(kinds)].map(k=>ASKED[k]).join(', ')}. Its exact numbers were not kept.`}),
      el('button',{textContent:'See '+q.name+' large',onclick:()=>show({...q,law:q.n},form(q.seed,600),'held')}))};return d}));
  $('morelaws').hidden=all.length<=shown;
}
const words=s=>cap(s.map(([k,v])=>M[k](v)).join(', and ').replace(', and O',', and o').replace(', and A',', and a'));
function formsPanel(){
  const b=chosen(),sig=beings.map(b=>b.f.seed).join();
  $('alive').textContent=beings.length?`${beings.length} alive now`:'Nothing alive yet';
  if(sig!==listNow){listNow=sig;$('list').replaceChildren(...beings.map(b=>el('button',{onclick:()=>{sel=b;formsPanel();caption();if(paused)draw(performance.now())}},b.s,el('span',{textContent:b.f.name}),el('div',{className:'bar'},el('i')))))}
  [...$('list').children].forEach((e,i)=>{e.setAttribute('aria-pressed',beings[i]===b);e.querySelector('.bar i').style.width=Math.min(100,beings[i].mass/crit*100)+'%'});
  if(whoNow!==b){whoNow=b;$('who').replaceChildren();if(!b){$('who').append(el('p',{textContent:'The first form is born when every step of the law is met.'}));return}
    const c=el('canvas',{width:264,height:264});c.getContext('2d').drawImage(b.s,0,0,264,264);
    $('who').append(el('div',{className:'top'},c,el('div',{},el('h2',{textContent:b.f.name}),el('p',{className:'dim small',textContent:b.f.from?`Left when ${b.f.from} broke apart.`:`Born when law ${b.f.law} was met.`}),el('button',{textContent:'See it large',style:'margin-top:10px',onclick:()=>show(b.f,form(b.f.seed,600),'held')}))),
      el('p',{className:'weigh'}),el('div',{className:'bar'},el('i')),el('p',{className:'reach dim small'}));
    for(const k of Object.keys(b.pw).sort((x,y)=>b.pw[y]-b.pw[x])){const n=b.f.w.filter(q=>q===k).length;$('who').append(el('div',{className:'act'},el('header',{},sign(k),el('h3',{textContent:cap(DOES[k])})),el('p',{className:'dim small',textContent:`Its law asked ${times(n)} for ${ASKED[k]}, so it does this at ${b.pw[k]<1?'half':'full'} strength. `},par('P',b.pw[k])),eq('ef-'+k)))}
    for(const[i,t]of b.eq||[])$('who').append(el('div',{className:'act'},el('h3',{textContent:'Drawn as: '+KIND[i]}),eq('dr-'+i),el('p',{className:'pars'},...Object.entries(t).map(([k,v])=>par(k,v)))));
    $('who').append(el('p',{className:'dim small',textContent:'What the letters mean is on the Math page.'}))}
  if(!b)return;const reach=E.filter(e=>Math.hypot(e.x-b.x,e.y-b.y)<=170).length;
  $('who').querySelector('.weigh').textContent=`Weight ${b.mass.toFixed(1)}. It breaks apart at ${crit}.`;$('who').querySelector('.bar i').style.width=Math.min(100,b.mass/crit*100)+'%';
  $('who').querySelector('.reach').textContent=performance.now()-b.t0<6000?'Just born. It starts to act after 6 seconds.':`${reach} ${reach===1?'circle is':'circles are'} within its reach now.`;
}
const NOW={};document.querySelectorAll('[data-now]').forEach(e=>NOW[e.dataset.now]=e);
const BY=[...document.querySelectorAll('[data-by]')];
function mathPanel(){
  const top=beings.reduce((a,b)=>Math.max(a,b.mass),0),q=Math.min(.97,.92+level*.005);
  const set=(k,t)=>{if(NOW[k].textContent!==t)NOW[k].textContent=t};
  if(tickN++%6===0)for(const k of KEYS)NOW[k].goal=` Asked for now, the target would be ${need(k,q)[1]} alone, or ${need(k,.75)[1]} as one of two.`;
  for(const k of KEYS)set(k,`Now ${m[k]}.${NOW[k].goal}`);
  set('speed',$('speed').value);set('pair',Math.round(Math.min(.7,.4+level*.05)*100)+'%');set('wait',wait.toLocaleString('en-US'));set('M',beings.reduce((s,b)=>s+b.mass,0).toFixed(1));set('crit',''+crit);set('top',top?top.toFixed(1):'nothing, as none is alive');
  for(const[k,v]of[['level',level],['G',gravity]])if(NOW[k].dataset.v!==''+v){NOW[k].dataset.v=v;NOW[k].replaceChildren(...digits(v))}
  const real=visitors.filter(v=>!v.until);set('rare',real.length?`In your world it has happened ${times(real.length)}: ${real.map(v=>`${v.name}, ${new Date(v.when).toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'})}`).join('; ')}.`:'It has not happened in your world yet.');
  for(const e of BY){const n=beings.filter(b=>b.pw[e.dataset.by]).map(b=>b.f.name),t=n.length?'Doing this now: '+n.slice(0,6).join(', ')+(n.length>6?` and ${n.length-6} more`:'')+'.':'No living form does this now.';if(e.textContent!==t)e.textContent=t}
}
const VIEWS={law:lawPanel,forms:formsPanel,math:mathPanel,controls(){}};
function panel(){caption();if(art)return;$('count').textContent=`Law ${level+1}, step ${p+1} of ${law.length}. ${born} born so far.`;$('note').textContent=note;$('note').hidden=!note;VIEWS[tab]()}
function open(t,scroll){tab=VIEWS[t]?t:'law';for(const k in VIEWS)$(k).hidden=k!==tab;document.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-current',b.dataset.tab===tab));
  if(scroll){$('panel').scrollTop=0;const y=$('panel').getBoundingClientRect().top+scrollY-$('stagebox').offsetHeight;if(scrollY>y)scrollTo(0,Math.max(0,y))}
  panel();if(paused)draw(performance.now())}
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>open(b.dataset.tab,true));
document.querySelectorAll('#math h3[data-sign]').forEach(h=>h.prepend(sign(h.dataset.sign)));
$('chips').append(...[...document.querySelectorAll('#math section')].map(s=>el('button',{textContent:s.dataset.chip,onclick:()=>s.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})})));

// ---------- Running ----------
let last=-1e9;
function loop(){
  requestAnimationFrame(loop);const now=performance.now();
  if(paused||now-last<13)return;watched+=Math.min(100,now-last);last=now; // a fast screen must not speed the world up
  for(let i=+$('speed').value;i>0;i--)if(tick())birth();
  w.fillStyle='rgba(10,12,22,.16)';w.fillRect(0,0,W,W);
  for(const[i,j]of links){const a=E[i],b=E[j];w.strokeStyle=hsl(a.k!==b.k?300:a.k?25:205,.3);path(w,1,n=>n?[b.x,b.y]:[a.x,a.y])}
  for(const e of E){w.fillStyle=hsl(e.k?25:205,.9);w.fillRect(e.x-2,e.y-2,4,4);w.strokeStyle=hsl(e.k?25:205,.12);w.beginPath();w.arc(e.x,e.y,e.r,0,TAU);w.stroke()}
  inhabit(performance.now());moveVisitors(now);draw(performance.now());if(trip)fly(now);else if(watched>=1000){watched-=1000;if(rare())leave(false)}if(frame++%8===0&&!trip)panel();
}
const SETS={speed:['sv','×',v=>{}],grav:['gv','×',v=>gravity=v],crit:['cv','',v=>crit=v]};
for(const id in SETS){const[out,unit,go]=SETS[id];$(id).oninput=e=>{go(+e.target.value);$(out).textContent=e.target.value+unit;keep()}}
$('pause').onclick=()=>{paused=!paused;$('pause').textContent=paused?'Play':'Pause'};
$('art').onclick=()=>{art=!art;document.body.classList.toggle('art',art);$('art').textContent=art?'Show the laws':'Art only';panel();if(paused)draw(performance.now())};
$('morelaws').onclick=()=>{shown+=50;allLaws()};
$('tolaws').onclick=()=>$('alllaws').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
$('rehearse').onclick=()=>{if(paused)$('pause').click();leave(true)};
addEventListener('keydown',e=>{if(e.key==='Escape'&&trip)trip.skip=true});
$('close').onclick=e=>{e.stopPropagation();shut()};
$('stage').onclick=e=>{if(e.target.closest?.('button'))return;if(+getComputedStyle($('big')).opacity>.1)return shut();
  const r=$('stage').getBoundingClientRect(),x=(e.clientX-r.left)/r.width*W,y=(e.clientY-r.top)/r.height*W;
  const b=[...beings].reverse().find(b=>Math.hypot(b.x-x,b.y-y)<60);if(!b){const v=visitors.find(v=>Math.hypot(v.x-x,v.y-y)<70);if(v&&!art){open('math',true);$('m-rare').scrollIntoView()}return}
  if(art)show(b.f,form(b.f.seed,600),'held');else{sel=b;saidAt=-1e9;open('forms',true)}};
$('clear').onclick=()=>{const t=$('clear');if(!armed){armed=true;t.textContent=visitors.some(v=>!v.until)?'Press again. Your rare visitor goes too':'Press again to empty it';setTimeout(()=>{armed=false;t.textContent='Empty the world'},3000);return}
  armed=false;t.textContent='Empty the world';beings=[];shards=[];booms=[];kept=[];queue=[];born=0;level=0;p=0;wait=0;laws=[];visitors=[];lawsNow='';note='';law=newLaw(0);old.clearRect(0,0,W,W);$('shelf').replaceChildren();$('shelfbox').hidden=true;keep()};
try{const d=JSON.parse(localStorage.getItem(STORE));if(d){level=d.level;born=d.born;kept=d.kept;queue=kept.map(f=>[f,-1e9]);law=newLaw(level);laws=d.laws||[];visitors=(d.beyond||[]).map(v=>({...v,seen:200}));if(d.set)for(const id in SETS){$(id).value=d.set[id];SETS[id][2](+$(id).value);$(SETS[id][0]).textContent=$(id).value+SETS[id][1]}}}catch(e){}
// Saving a picture: through the page's host where it offers that, and as an ordinary download everywhere else.
const usual={save:({filename,data})=>{const a=document.createElement('a'),u=URL.createObjectURL(data);a.href=u;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(u),6e4);return Promise.resolve()}};
(window.claude?.use?.('downloads')||Promise.resolve(usual)).then(d=>{if(!d)return;saver=d;if(big)$('save').hidden=false;$('save').onclick=()=>{const f=big;form(f.seed,4096).toBlob(b=>b&&d.save({filename:`${f.name}-4096px.png`,data:b}).catch(()=>{}))}});
open('law');loop();
