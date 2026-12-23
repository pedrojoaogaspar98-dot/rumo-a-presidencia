// Joga 16 meses de mandato com decisões ao acaso e apoio e oposição mantidos (para não perder por moção de censura): não pode parar nem dar erros.
const L=require('./lib');(async()=>{const{b,p,errs}=await L.abrir();await L.partido(p);await p.click('#go');L.ok(await L.ateMandato(p),'não chegou ao mandato');
const E=f=>p.evaluate(f);let dec=0;const t0=Date.now();
for(let n=0;n<6000&&Date.now()-t0<150000;n++){const st=await E(()=>({g:gs,i,b:BUSY,pd:pend.length}));if(st.g!='tabs'||st.i>=16)break;
if(st.b){await E(()=>{const z=$('pzu');if(z)z.click()});await p.waitForTimeout(15);continue}
if(st.pd){dec++;await E(()=>{const B=[...document.querySelectorAll('#box button')].filter(x=>!x.disabled&&x.id!='sf');B[Math.floor(Math.random()*B.length)].click()});await p.waitForTimeout(12);continue}
await E(()=>{if(s)M.forEach(m=>s[m[0]]=Math.max(s[m[0]],45));P.forEach(q=>pv[q[0]]=Math.max(pv[q[0]],45));op=Math.min(op,60);mc=0;OCUP='';tab='pnl';renderPn();vw();const a=$('ad'),f=$('fm');if(a)a.click();else if(f){f.click();const g=$('go');if(g)g.click()}const v=document.querySelectorAll('.avo');if(v.length)v[1].click()});await p.waitForTimeout(12)}
const r=await E(()=>{const k=()=>JSON.stringify([i,dy,sp,op,REL,MLOG,dyWhy,DXT,LGT]),x=k();save();load();return{i,gs,ig:x==k(),mau:/undefined|NaN/.test(document.body.innerText)}});await b.close();
L.ok(r.i>=16,`parou no mês ${r.i+1} (${r.gs})`);L.ok(r.ig,'gravar e carregar muda valores');L.ok(!r.mau,'texto com undefined ou NaN');errs.forEach(x=>L.ok(0,x));L.fim('mandato',dec+' decisões em 16 meses')})()
