// which real font draws each character on the page, every view
const {chromium}=require('playwright-core'),c=require('@sparticuz/chromium').default,fs=require('fs');const save=process.argv[3]?fs.readFileSync(process.argv[3],'utf8'):'null'; // a saved world, if you have one
const h=require('http').createServer((q,r)=>{r.setHeader('content-type','text/html');r.end(fs.readFileSync(process.argv[2]))}).listen(0,async()=>{
const b=await chromium.launch({executablePath:await c.executablePath(),args:c.args,headless:true}),pg=await b.newPage({viewport:{width:1200,height:800}});
await pg.addInitScript(v=>localStorage.setItem('threshold-world',v),save);await pg.goto('http://127.0.0.1:'+h.address().port);await pg.waitForTimeout(3000);
await pg.evaluate(()=>{$('pause').click();const box=document.createElement('div');box.id='allforms';for(const x of beings){sel=x;open('forms');box.append($('who').cloneNode(true))}
 for(const k of KEYS)for(const v of[1,2]){const p=document.createElement('p');p.textContent=M[k](v)+' '+LIT[k];box.append(p)}document.getElementById('panel').append(box);sel=null;whoNow=undefined;open('math');for(const k in VIEWS)document.getElementById(k).hidden=false;lawNow='';lawPanel();formsPanel();mathPanel();await0=1});
const s=await pg.context().newCDPSession(pg);await s.send('DOM.enable');await s.send('CSS.enable');const{root}=await s.send('DOM.getDocument',{depth:-1});const tally={},bad={};
const walk=async n=>{if(n.nodeName==='SCRIPT'||n.nodeName==='STYLE'||n.nodeName==='HEAD')return;for(const k of n.children||[]){if(k.nodeType===3){if(k.nodeValue.trim()&&!n.done){n.done=1;const{fonts}=await s.send('CSS.getPlatformFontsForNode',{nodeId:n.nodeId});
  const inMath=/^(m[a-z]+|math|annotation)$/i.test(n.nodeName)&&n.nodeName!=='MAIN';const txt=n.children.filter(x=>x.nodeType===3).map(x=>x.nodeValue).join('');
  for(const f of fonts){const key=(inMath?'math ':'text ')+f.familyName+(f.isCustomFont?' (ours)':' (SYSTEM)');tally[key]=(tally[key]||0)+f.glyphCount;if(!f.isCustomFont)(bad[key]=bad[key]||new Set()).add(n.nodeName+': '+txt.slice(0,70))}}}else await walk(k)}};
await walk(root);console.log(tally);for(const k in bad)console.log(k,[...bad[k]].slice(0,40));await b.close();h.close()});
