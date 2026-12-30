// ---------- The rules: circles, counting, laws ----------
const R=Math.random,pick=a=>a[R()*a.length|0],W=900,TAU=Math.PI*2;
const E=Array.from({length:34},(_,i)=>({x:R()*W,y:R()*W,a:R()*TAU,r:35+R()*45,k:i%2}));E.forEach(e=>{e.r0=e.r;e.gx=e.gy=0});
const M={gather:v=>`One gathering of ${v} or more`,touch:v=>`${v} ${v>1?'touches':'touch'} at once`,alone:v=>`${v} circles touching no one`,accord:v=>`${v} heading the same way`,triad:v=>`${v} ${v>1?'trios':'trio'}, all three touching`,mixed:v=>`${v} ${v>1?'touches':'touch'} between opposite colors`,quarter:v=>`${v} crowded into one quarter`,heart:v=>`An empty center, radius ${v}`};
const KEYS=Object.keys(M),S={};
let links=[],group=[],m={},law,past,influence=()=>{},tk=0,p=0,level=0,wait=0,note='';
function move(){for(const e of E){e.a+=(R()-.5)*.12;influence(e);e.x=(e.x+Math.cos(e.a)*1.4+e.gx+W)%W;e.y=(e.y+Math.sin(e.a)*1.4+e.gy+W)%W}}
const N=E.length,T=new Uint8Array(N*N);
function measure(){T.fill(0);
  links=[];group=[];const adj=E.map(()=>[]),q=[0,0,0,0],seen=[];let heart=W,triad=0,mixed=0,accord=0;
  E.forEach((a,i)=>{q[(a.x>450)+2*(a.y>450)]++;heart=Math.min(heart,Math.sqrt((a.x-450)**2+(a.y-450)**2));
    for(let j=i+1;j<E.length;j++){const b=E[j],dx=a.x-b.x,dy=a.y-b.y,rr=a.r+b.r;if(dx*dx+dy*dy<rr*rr){T[i*N+j]=1;links.push([i,j]);adj[i].push(j);adj[j].push(i);if(a.k!==b.k)mixed++}}});
  for(const[i,j]of links)for(let k=j+1;k<N;k++)triad+=T[i*N+k]&T[j*N+k];
  E.forEach((_,i)=>{if(seen[i])return;const g=[i];seen[i]=1;for(let n=0;n<g.length;n++)for(const b of adj[g[n]])if(!seen[b]){seen[b]=1;g.push(b)}if(g.length>group.length)group=g});
  const h=E.map(e=>(e.a%TAU+TAU)%TAU).sort((a,b)=>a-b),h2=h.concat(h.map(v=>v+TAU));
  for(let i=0,j=0;i<h.length;i++){while(h2[j]<h[i]+.77)j++;accord=Math.max(accord,j-i)}
  return m={gather:group.length,touch:links.length,alone:adj.filter(a=>!a.length).length,accord,triad,mixed,quarter:Math.max(...q),heart:heart|0};
}
for(let t=0;t<8000;t++){move();if(t%10===0){measure();for(const k of KEYS)(S[k]=S[k]||[]).push(m[k])}}
const need=(k,q)=>{const s=[...S[k]].sort((a,b)=>a-b);return[k,Math.max(1,s[q*(s.length-1)|0])]};
const social=['gather','touch','triad','mixed'];
function demand(l){
  const a=pick(KEYS);if(R()>Math.min(.7,.4+l*.05))return[need(a,Math.min(.97,.92+l*.005))];
  let b;do b=pick(KEYS);while(b===a||(a==='alone'&&social.includes(b))||(b==='alone'&&social.includes(a)));
  return[need(a,.75),need(b,.75)];
}
const newLaw=l=>Array.from({length:5+Math.min(3,l>>1)},()=>demand(l));
law=newLaw(0);
function tick(){
  move();measure();wait++;if(++tk%10===0)for(const k of KEYS){S[k].push(m[k]);S[k].shift()}
  if(wait>45&&law[p].every(([k,v])=>m[k]>=v)){p++;wait=0;if(p===law.length){p=0;past=law;law=newLaw(++level);note='All demands met. A new law begins.';return true}}
  else if(wait>3600){law[p]=demand(level);note=`Step ${p+1} waited too long and was rewritten. One step lost.`;p=Math.max(0,p-1);wait=0}
  if(R()<1/1500&&p<law.length-1){const i=p+1+(R()*(law.length-p-1)|0);law[i]=demand(level);note=`The law shifted: step ${i+1} changed.`}
  return false;
}
