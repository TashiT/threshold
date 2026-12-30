// Runs the old page and the new page side by side on the same random numbers and compares every circle and form after every frame.
const http=require('http'),fs=require('fs'),{chromium}=require('playwright-core'),c=require('@sparticuz/chromium').default;
const FR=+process.argv[4]||4000,SP=process.argv[5]||'12',SEED=+process.argv[6]||5;
const s=http.createServer((q,r)=>{r.setHeader('content-type','text/html');r.end(q.url.includes('.html')?fs.readFileSync(q.url.includes('old')?process.argv[2]:process.argv[3]):'<iframe id=a src=/old.html></iframe><iframe id=b src=/new.html></iframe>')}).listen(0,async()=>{
const b=await chromium.launch({executablePath:await c.executablePath(),args:c.args,headless:true}),x=await b.newContext(),pg=await x.newPage();pg.on('pageerror',e=>console.log('ERR',e.message));
await pg.addInitScript(seed=>{let s=seed;Math.random=()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t^=t+Math.imul(t^t>>>7,61|t);return((t^t>>>14)>>>0)/4294967296};window.R0=()=>s;
 window.CLK=1e6;performance.now=()=>window.CLK;window.requestAnimationFrame=f=>{window.STEP=f};const st={};Object.defineProperty(window,'localStorage',{value:{getItem:k=>st[k]||null,setItem:(k,v)=>st[k]=v}});
 const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(){return this.__c||(this.__c=new Proxy({},{get:(t,k)=>k in t?t[k]:()=>{},set:(t,k,v)=>(t[k]=v,true)}))}},SEED);
await pg.goto(`http://127.0.0.1:${s.address().port}/`);await pg.waitForTimeout(1500);
const out=await pg.evaluate(([FR,SP])=>{const A=document.getElementById('a').contentWindow,B=document.getElementById('b').contentWindow;
 for(const w of[A,B])w.eval(`document.getElementById('speed').value='${SP}';window.G=()=>[...E.flatMap(e=>[e.x,e.y,e.a,e.r,e.gx,e.gy]),...beings.flatMap(b=>[b.x,b.y,b.vx,b.vy,b.mass,b.rot,b.dir]),...shards.flatMap(p=>[p.x,p.y,p.vx,p.vy])];
  window.P=a=>{let i=0;for(const e of E){e.x=a[i++];e.y=a[i++];e.a=a[i++];e.r=a[i++];e.gx=a[i++];e.gy=a[i++]}for(const b of beings){b.x=a[i++];b.y=a[i++];b.vx=a[i++];b.vy=a[i++];b.mass=a[i++];b.rot=a[i++];b.dir=a[i++]}for(const p of shards){p.x=a[i++];p.y=a[i++];p.vx=a[i++];p.vy=a[i++]}};
  window.Z=()=>JSON.stringify([law,p,level,wait,born,note,m,beings.length,shards.length,R0()])`);
 let max=0,t0=Date.now(),f=0;for(;f<FR&&Date.now()-t0<50000;f++){for(const w of[A,B]){w.CLK+=1000/60;w.STEP()}const a=A.G(),b=B.G();if(a.length!==b.length||A.Z()!==B.Z())return{fail:f,a:A.Z(),b:B.Z()};for(let i=0;i<a.length;i++)max=Math.max(max,Math.abs(a[i]-b[i]));if(max>1e-6)return{fail:f,max};B.P(a)}
 return{frames:f,max,born:A.eval('born'),level:A.eval('level'),alive:A.eval('beings.length'),save:A.eval("localStorage.getItem('threshold-world')")}},[FR,SP]);
delete out.save;console.log(JSON.stringify(out));await b.close();s.close()});
