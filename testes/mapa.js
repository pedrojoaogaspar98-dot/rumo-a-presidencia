// Durante a campanha: líder, vantagem e janela de cada província batem com a sondagem publicada, e a soma das províncias com o país.
const L=require('./lib');(async()=>{const r=await Promise.all([0,3].map(async(cor)=>{const{b,p,errs}=await L.abrir();await L.partido(p);await p.click(`[data-c="${cor}"]`);await p.click('#go');
const chk=()=>p.evaluate(()=>{const s={S:POLL.n.slice(0,5),U:POLL.n[5]},W=P.reduce((a,x)=>a+wt(x),0);let e1=0,ord=0;const jan=[];const sum=[0,0,0,0,0,0],sr=[0,0,0,0,0,0];
P.forEach((x,n)=>{const h=verP(x[0]);h.forEach((v,j)=>sum[j]+=wt(x)*v/W);const box=pct5(p5(x[0])),D=lidera(x[0]),v=k=>box.find(o=>o.k==k).v,O=ACT.map(v).sort((a,b)=>b-a);SKS.concat('ind').forEach((k,j)=>{const z=box.find(o=>o.k==k);sr[j]+=wt(x)*(z?z.v:0)/W});if(box.reduce((a,o)=>a+o.v,0)!=100)ord+=1000;
if(D.e.some(o=>v(o.k)!=O[0])||D.d!=O[0]-O[1])ord++;
document.querySelector('#map [data-p="'+n+'"]').dispatchEvent(new MouseEvent('click',{bubbles:true}));const w=$('prj'),T=w?w.innerText:'';if(!w||!T.includes(x[0])||!T.includes(elNm(D.e[0].k))||!T.includes(O[0]+'%')||(T.match(/%/g)||[]).length!=D.e.length||!(D.d?T.includes(D.d+' ponto'):/Empatados/.test(T)))jan.push(x[0]+': '+T.replace(/\n/g,' '));if(w)w.click();if($('prj')||sel!=null)jan.push(x[0]+' não fecha')});
s.S.concat(s.U).forEach((v,j)=>e1=Math.max(e1,Math.abs(v-sum[j])));
return{dia:cd,nac:s.S.join('/')+' ind '+s.U,soma:sum.map(x=>x.toFixed(2)).join('/'),somaArred:sr.map(x=>x.toFixed(1)).join('/'),difMax:e1.toFixed(2),ordemErr:ord,jan}});
const out=[await chk()];await p.waitForTimeout(300);await (await p.$('#map svg')).scrollIntoViewIfNeeded();await L.captura(p,`mapa_${cor}_inicio`,{fullPage:true});
for(let n=0;n<60;n++){const z=await p.evaluate(()=>{const bs=[...document.querySelectorAll('#box button')].filter(x=>!x.dataset.vsd&&!/^(va|vb2)$/.test(x.id));if(EL.ph!='camp')return 1;if($('obk')){$('obk').click();return 0}bs[Math.floor(Math.random()*bs.length)].click();return 0});if(z||await p.evaluate(()=>EL.ph!='camp'))break;const c=await chk();out.push(c);if(n==12){await p.evaluate(()=>{sel=P.findIndex(x=>x[0]=='Malanje');hud()});await L.captura(p,`mapa_${cor}_malanje`,{fullPage:true})}}
await b.close();return{out,errs}}));
let n=0;for(const x of r){n+=x.out.length;x.errs.forEach(e=>L.ok(0,e));L.ok(x.out.length>5,'campanha curta demais');for(const o of x.out){L.ok(+o.difMax<=1,`dia ${o.dia}: nacional difere ${o.difMax} da soma das províncias`);L.ok(!o.ordemErr,`dia ${o.dia}: líder ou vantagem errados`);o.jan.forEach(e=>L.ok(0,`dia ${o.dia}: janela de ${e}`))}}
L.fim('mapa',n+' momentos')})()
