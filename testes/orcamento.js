// Orçamento anual: proposta em outubro, votação em novembro, promulgação em dezembro e dinheiro novo em janeiro, a jogar os dias a sério.
const L=require('./lib');(async()=>{const b=await L.navegador();
const corre=async(apoio,modo)=>{const{p,errs}=await L.pagina(b,{viewport:{width:360,height:640}});await L.partido(p);await p.click('#go');L.ok(await L.ateMandato(p),'não chegou ao mandato');
await p.evaluate(()=>{i=9;OGL=-1;OGP=null;OGN=null;SCH=[];MLOG=[];pend=[];initDays();newMonth();plan()});const V=[];let t0=Date.now(),guardou=0;
while(Date.now()-t0<60000){const st=await p.evaluate(a=>{M.forEach(m=>s[m[0]]=60);P.forEach(q=>pv[q[0]]=60);op=20;mc=0;OCUP='';OAP=a;tes=Math.max(tes,3);const e=SCH.find(x=>x.st==1&&x.fn===pend[0]);
if(gs!='tabs'||i>=12)return{fim:1,i,gs};if($('pzu')){$('pzu').click();return{}}if(BUSY)return{};
if(pend.length){if(e&&e.q){tab='dec';vw();scrollTo(0,0);const j=pend[0];j();const v={q:e.q,m:i,t:box.innerText,log:MLOG.some(x=>/⚡/.test(x.t)&&/Orçamento Geral/.test(x.t)),larg:document.documentElement.scrollWidth,oge:OGE};return v}
pend.shift();syncDec();return{}}
const d=diasM(i);dy<d?goTo(d):fechar();return{}},apoio);
if(st.fim)break;if(!st.q){await p.waitForTimeout(8);continue}V.push(st);L.ok(st.larg<=360,'ecrã '+st.q+' mais largo que o telemóvel: '+st.larg);
if(st.q=='v'&&!guardou){guardou=1;const g=await p.evaluate(()=>{const n=OGN;save();load();gs='tabs';rearm();const ok=pend.some(f=>{f();return/Assembleia Nacional/.test(box.innerText)});const a=OAP;OAP=10;const f=pend.find(x=>{x();return/Assembleia Nacional/.test(box.innerText)});f();const r=OGN===n;OAP=a;pend=[f];return{ok,r}});L.ok(g.ok,'a votação perde-se ao gravar e carregar');L.ok(g.r,'voltar a desenhar repete a votação')}
await L.captura(p,'orcamento-'+apoio+'-'+st.q);
await p.evaluate(m=>{if($('og')){if(m=='nao')$('ogn').click();else{box.querySelector('[data-v="10"]').click();$('og').click()}}else $('nx').click()},modo);
const ls=await p.evaluate(()=>MLOG.filter(x=>/🏛️/.test(x.t)).length);L.ok(ls<=1,'votação repetida no registo: '+ls);L.ok(await p.evaluate(()=>!MLOG.some(x=>/⚡/.test(x.t)&&/Orçamento Geral/.test(x.t))),'o aviso ⚡ fica no registo depois de decidido')}
const f=await p.evaluate(()=>({i,OGE,ent:ENT.reduce((a,x)=>a+x[1],0),P:OGP}));errs.forEach(x=>L.ok(0,x));await p.close();return{q:V.map(v=>v.q+v.m).join(),t:V.map(v=>v.t),...f}};
const [a,c,r,n]=await Promise.all([corre(65),corre(50),corre(30),corre(65,'nao')]);await b.close();
for(const[x,q]of[[a,'p9,v10,i11'],[c,'p9,v10,i11'],[r,'p9,v10,i11'],[n,'p9,i11']]){L.ok(x.q==q,'passos: '+x.q+' em vez de '+q);L.ok(x.i==12,'não chegou a janeiro: '+x.i)}
L.ok(/: Aprovado\s/.test(a.t[1])&&a.OGE>36.4,'com 65 devia ser aprovado e subir: '+a.OGE);L.ok(/Aprovado com corte/.test(c.t[1])&&c.OGE>24&&c.P.r.c.cut==-.05,'com 50 devia ter corte: '+c.OGE);
L.ok(/Rejeitado/.test(r.t[1])&&r.OGE==36.4,'com 30 devia manter 36,4: '+r.OGE);L.ok(n.OGE==36.4,'sem proposta devia manter: '+n.OGE);
L.fim('orcamento',[a,c,r,n].map(x=>x.OGE.toFixed(1)).join(' · '))})()
