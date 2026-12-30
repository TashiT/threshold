// node build.js OUT.html : joins page.html, rules.js and view.js, turns the $...$ equations into SVG outlines, and packs in the two text fonts.
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process'),here=__dirname,read=f=>fs.readFileSync(path.join(here,f),'utf8'),mj=require('./mj.js');
(async()=>{await mj.start();
const html=read('page.html'),cut=html.indexOf('/*APP*/');let top=html.slice(0,cut);const tail=html.slice(cut);
const all=async(s,re,f)=>{const m=[...s.matchAll(re)],r=[];for(const x of m)r.push(await f(x[1].replace(/&amp;/g,'&')));let i=0;return s.replace(re,()=>r[i++])};
top=await all(top,/\$\$([\s\S]+?)\$\$/g,async s=>{let o='';for(const q of /^((?!\\begin)[\s\S])*\\qquad/.test(s)?s.split('\\qquad'):[s])o+=await mj.tex(q,true);return o});
top=await all(top,/\$([^$]+?)\$/g,s=>mj.tex(s,false));
top=top.replace(/(<svg class="m"[^>]*>(?:(?!<\/svg>)[\s\S])*<\/svg>)([,.;:)]+)/g,'<span class="sn">$1$2</span>'); // keep a comma on its formula's line
execFileSync('python3',[path.join(here,'fonts.py')],{stdio:'inherit'});
const b64=f=>fs.readFileSync(path.join(here,'fonts',f)).toString('base64');
const face=(n,f,w)=>`@font-face{font-family:"${n}";src:url(data:font/woff2;base64,${b64(f)}) format("woff2");font-weight:${w};font-display:swap}`;
top=top.replace('/*FONTS*/',()=>[face('STIX Two Text','text.woff2','400 700'),face('Hanken Grotesk','hanken-grotesk.woff2','100 900')].join('\n')).replace('<!--SHAPES-->',mj.defs);
fs.writeFileSync(process.argv[2],top+tail.replace('/*APP*/',()=>read('rules.js')+read('view.js').replace('// ---------- The panel ----------',()=>read('beyond.js')+'\n// ---------- The panel ----------').trimEnd()));
console.log('built',process.argv[2],fs.statSync(process.argv[2]).size)})().catch(e=>{console.error('ERR',e.message);process.exit(1)});
