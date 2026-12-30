// Each formula shown on the page, written again from the page's text alone, against what the running page does.
const {chromium}=require('playwright-core'),c=require('@sparticuz/chromium').default,fs=require('fs');
(async()=>{const b=await chromium.launch({executablePath:await c.executablePath(),args:c.args,headless:true}),pg=await b.newPage();
await pg.addInitScript(()=>{window.CLK=1e6;const mr=Math.random;Math.random=()=>{const u=mr();if(window.US)window.US.push(u);return u};performance.now=()=>CLK;window.requestAnimationFrame=f=>{window.STEP=f};window.setTimeout=()=>0;const st={};Object.defineProperty(window,'localStorage',{value:{getItem:k=>st[k]||null,setItem:(k,v)=>st[k]=v}});const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(){return this.__c||(this.__c=new Proxy({},{get:(t,k)=>k in t?t[k]:()=>{},set:(t,k,v)=>(t[k]=v,true)}))}});
await pg.setContent('');await pg.goto('about:blank');
const http=require('http').createServer((q,r)=>{r.setHeader('content-type','text/html');r.end(fs.readFileSync(process.argv[2]))}).listen(0);await new Promise(r=>http.once('listening',r));
await pg.goto('http://127.0.0.1:'+http.address().port);
const out=await pg.evaluate(()=>{
 const res={},near=(k,a,b,t=1e-9)=>{const e=Math.abs(a-b);const q=res[k]||(res[k]={n:0,max:0,bad:0});q.n++;q.max=Math.max(q.max,e);if(!(e<=t))q.bad++};
 const mod=(a,n)=>((a%n)+n)%n,ww=d=>mod(d+450,900)-450,sq=x=>x*x,abs=(x,y)=>Math.hypot(x,y),PI2=2*Math.PI,oldR=Math.random;
 $('speed').value='20';const step=()=>{CLK+=1000/60;STEP()};
 let guard=0;while(beings.filter(b=>CLK-b.t0>7000).length<5&&guard++<20000)step();
 const kinds=new Set();
 for(let it=0;it<400;it++){step();
  // counting
  const n=E.length,A=(i,j)=>i!==j&&sq(E[i].x-E[j].x)+sq(E[i].y-E[j].y)<sq(E[i].r+E[j].r)?1:0;measure();
  let t=0,mx=0,tr=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(A(i,j)){t++;if((i%2)!==(j%2))mx++;for(let k=j+1;k<n;k++)tr+=A(j,k)*A(i,k)}
  near('touch',m.touch,t);near('mixed',m.mixed,mx);near('triad',m.triad,tr);
  let al=0,ga=0,ac=0;for(let i=0;i<n;i++){let s=0;for(let j=0;j<n;j++)s+=A(i,j);if(!s)al++;const C=new Set([i]);for(const a of C)for(let j=0;j<n;j++)if(A(a,j))C.add(j);ga=Math.max(ga,C.size);let q=0;for(let j=0;j<n;j++)if(mod(E[j].a-E[i].a,PI2)<.77)q++;ac=Math.max(ac,q)}
  near('alone',m.alone,al);near('gather',m.gather,ga);near('accord',m.accord,ac);
  const Q=[0,0,0,0];for(const e of E)Q[(e.x>450?1:0)+(e.y>450?2:0)]++;near('quarter',m.quarter,Math.max(...Q));near('heart',m.heart,Math.floor(Math.min(...E.map(e=>abs(e.x-450,e.y-450)))));
  for(const k in S)for(const q of[.75,.95])near('target',need(k,q)[1],Math.max(1,[...S[k]].sort((a,b)=>a-b)[Math.floor(799*q)]));near('800 looks',S.touch.length,800);
  // one circle step with U fixed at each draw
  const us=window.US=[];const before=E.map(e=>({...e})),bs=beings.filter(b=>CLK-b.t0>=6000);
  move();window.US=null;
  before.forEach((e,i)=>{let th=e.a+.12*(us[i]-.5),r=e.r+.02*(e.r0-e.r),fx=0,fy=0,ax=0,ay=0;
   for(const b of bs){const X=ww(b.x-e.x),Y=ww(b.y-e.y),den=(X*X+Y*Y+1600)**1.5;ax+=3*gravity*b.mass*X/den;ay+=3*gravity*b.mass*Y/den;
    const dx=b.x-e.x,dy=b.y-e.y,d=abs(dx,dy);if(d>170)continue;const s=1-d/170,ux=dx/d,uy=dy/d;
    const cnt={};for(const k of b.f.w)cnt[k]=(cnt[k]||0)+1;
    for(const k in cnt){kinds.add(k);const v=s*Math.min(1,cnt[k]/2);
     if(k==='gather'){fx+=v*ux;fy+=v*uy}if(k==='alone'){fx-=v*ux;fy-=v*uy}if(k==='touch')r=Math.min(1.4*e.r0,r+v);if(k==='accord')th+=.12*v*Math.sin(b.dir-th);
     if(k==='triad'){fx+=v*(d-60)/60*ux;fy+=v*(d-60)/60*uy}if(k==='mixed'){const g=i%2?1:-1;fx+=g*v*-uy;fy+=g*v*ux}
     if(k==='quarter'){fx+=v*((b.x>450?675:225)-e.x)/300;fy+=v*((b.y>450?675:225)-e.y)/300}
     if(k==='heart'){const c=abs(e.x-450,e.y-450);fx+=v*(e.x-450)/c;fy+=v*(e.y-450)/c}}}
   let L=Math.max(1,abs(fx,fy)/1.2),px=e.x+fx/L,py=e.y+fy/L,gx=.99*(e.gx+ax),gy=.99*(e.gy+ay);L=Math.max(1,abs(gx,gy)/.8);gx/=L;gy/=L;
   px=mod(px+1.4*Math.cos(th)+gx,900);py=mod(py+1.4*Math.sin(th)+gy,900);const z=E[i];
   near('circle place',Math.abs(ww(z.x-px))+Math.abs(ww(z.y-py)),0);near('circle heading',z.a,th);near('circle size',z.r,r);near('drift',abs(z.gx-gx,z.gy-gy),0)});
  // one frame of forms
  if(!queue.length){const B=beings.map(b=>({b,x:b.x,y:b.y,vx:b.vx,vy:b.vy,M:b.mass,dir:b.dir})),n0=beings.length,sh=shards.length,ps=shards.map(p=>({...p}));inhabit(CLK);
   if(beings.length===n0&&shards.length===sh){for(const o of B){if(CLK-o.b.t0<=6000)continue;let ax=0,ay=0;for(const q of B){if(q===o||CLK-q.b.t0<6000)continue;const i=B.indexOf(q)<B.indexOf(o),qx=i?q.b.x:q.x,qy=i?q.b.y:q.y,X=ww(qx-o.x),Y=ww(qy-o.y),den=(X*X+Y*Y+1600)**1.5;ax+=3*gravity*q.M*X/den;ay+=3*gravity*q.M*Y/den}
     const p=E.reduce((a,e)=>abs(e.x-o.x,e.y-o.y)<abs(a.x-o.x,a.y-o.y)?e:a);let vx=.999*(o.vx+ax+.0002*Math.sign(p.x-o.x)),vy=.999*(o.vy+ay+.0002*Math.sign(p.y-o.y));const L=Math.max(1,abs(vx,vy)/1.2);vx/=L;vy/=L;
     near('form speed',abs(o.b.vx-vx,o.b.vy-vy),0);near('form place',Math.abs(ww(o.b.x-mod(o.x+vx,900)))+Math.abs(ww(o.b.y-mod(o.y+vy,900))),0);near('form direction',o.b.dir,o.dir+.004);
     if(CLK-o.b.t0>=7000&&!sh){const c=E.filter(e=>abs(e.x-o.b.x,e.y-o.b.y)<50).length;near('growth',o.b.mass,o.M+.0004*Math.min(4,c))}}
    ps.forEach((q,i)=>{let ax=0,ay=0;for(const b of beings){if(CLK-b.t0<7000)continue;const X=ww(b.x-q.x),Y=ww(b.y-q.y),den=(X*X+Y*Y+1600)**1.5;ax+=3*gravity*b.mass*X/den;ay+=3*gravity*b.mass*Y/den}near('piece speed',abs(shards[i].vx-.99*(q.vx+ax),shards[i].vy-.99*(q.vy+ay)),0,1e-7)})}}
  if(it===200){const b=beings.find(b=>CLK-b.t0>7000);if(b){b.mass=crit;const n=kept.length,E0=E.map(e=>({...e})),M=b.mass,bx=b.x,by=b.y;explode(b);const N=shards.length;near('pieces share a quarter',shards.reduce((s,p)=>s+p.mass,0),M/4);near('3 children',kept.length-n,2);for(const f of kept.slice(-3)){const d=abs(ww(f.x-bx),ww(f.y-by));near('child distance 130 to 190',d>=130&&d<=190?0:1,0)}
   E0.forEach((e,i)=>{const X=ww(e.x-bx),Y=ww(e.y-by),d=abs(X,Y);if(d<250){near('blast',abs(E[i].gx-.8*X/d,E[i].gy-.8*Y/d)+Math.abs(E[i].a-Math.atan2(Y,X)),0)}})}}
 }
 // birth weight, law length, pairs
 for(let l=0;l<30;l++){for(let i=0;i<300;i++){const L=newLaw(l);near('law length',L.length,5+Math.min(3,Math.floor(l/2)));for(const d of L){if(d.length===2){const ks=d.map(x=>x[0]);near('pairs allowed',ks[0]===ks[1]||(ks.includes('alone')&&ks.some(k=>['gather','touch','triad','mixed'].includes(k)))?1:0,0)}}}}
 const pr=l=>{let a=0;for(let i=0;i<20000;i++)a+=demand(l).length===2;return a/20000};const sv=need;near('pair chance level 0',pr(0),.4,.02);near('pair chance level 6+',pr(8),.7,.02);
 near('birth weight',birthMass({w:Array(9)}),2+.25*9);
 return{res,kinds:[...kinds]}});
let bad=0;for(const k in out.res){const v=out.res[k];bad+=v.bad;console.log(k.padEnd(28),String(v.n).padStart(7),'checks, biggest gap',v.max.toExponential(1),v.bad?'BAD '+v.bad:'')}
console.log('effects seen:',out.kinds.join(', '),'| wrong:',bad);await b.close();http.close()})();
