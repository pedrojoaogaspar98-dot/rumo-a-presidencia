// Auditoria: nada de custos antes, dinheiro e dia no arranque, cada resultado com o seu Prestígio, abafar, falhar e desculpa.
const L=require('./lib');(async()=>{const{b,p,errs}=await L.abrir();await L.partido(p);await p.click('#go');L.ok(await L.ateMandato(p),'não chegou ao mandato');
await p.evaluate(()=>{window.Z=()=>{pend=[];AUD=null;AUR={};AUP={};OFN={};GRT={};AUM={};ABF=[];AUL={};ESC={};EXL={};AD={};DLV={};OKX={};PXP=[];TB=[];mv=null;prm=null;MVAN=0;i=4;initDays();SCH=[{k:'mk',d:1,hid:1,done:1}];dyUsed=0;tes=3;rsv=15;pres=50;cap=3;op=30;OAP=65;MLOG=[];M.forEach(m=>{s[m[0]]=60;Object.assign(MN[m[0]],{c:70,l:60,g:70});delete DG[m[0]];if(DGD[m[0]])dg(m[0])});gs='tabs';BUSY=0};
window.fecha=q=>{const e={k:'dec',t:'au',d:dy,st:0,hid:1};const m=Math.random;Math.random=()=>q;armDec(e,dy);Math.random=m;showAud(e);return e};
window.op_=(x)=>{const y=document.querySelector('#box [data-au="'+x+'"]');if(!y)throw Error('sem botão '+x+': '+box.innerText);y.click()};
window.lanca=(k,t)=>{Z();Object.assign(MN[k],t);if(!dgAud(k))throw Error('não arrancou')}});
const E=(f,a)=>p.evaluate(f,a);
// botão e confirmação
const a=await E(async()=>{Z();openMi('sa','gab');auAsk('sa');const t=$('avf').innerText;const h=dgAudBtn('sa');const v=[tes,rsv,pres];$('avf').querySelector('[data-sim]').click();await new Promise(r=>setTimeout(r,60));return{t,h,v,d:[tes,rsv,pres],c:auCusto('sa'),dy:dyUsed,r:PAIDM,ev:AUD.ev.map(x=>x.m*100+x.d),i,dy0:dy,toast:$('mvt').innerText,outro:audPq('ed')}});
L.ok(!/\d|Prestígio|US\$/.test(a.t+a.h.replace(/<[^>]*>/g,'')),'custo à vista antes: '+a.t);
L.ok(Math.abs(a.v[0]-a.d[0]-a.c)<1e-9&&a.c>=.01&&a.c<=.04&&a.r==a.c,'dinheiro errado '+JSON.stringify(a));L.ok(a.d[1]==a.v[1]&&a.d[2]==a.v[2],'mexeu na Reserva ou no Prestígio');L.ok(a.dy==1,'não gastou o dia');
L.ok(a.ev[0]<a.ev[1]&&a.ev[1]<a.ev[2],'datas fora de ordem '+a.ev);L.ok(/US\$/.test(a.toast),'o aviso não mostra o que saiu: '+a.toast);L.ok(/ocupada/.test(a.outro),'aceita duas auditorias');
// sem dinheiro nunca vai à Reserva
const sd=await E(()=>{Z();tes=.001;const r=dgAud('sa');auAsk('sa');return{r,x:!!$('avf'),rsv,a:AUD}});L.ok(!sd.r&&!sd.x&&sd.rsv==15&&!sd.a,'arrancou sem dinheiro');
// resultados
const R=await E(()=>{const o={},W=k=>+dgW(k).toFixed(4);
lanca('sa',{g:30});fecha(.1);o.cT=AUD.res;op_('a');o.dem={p:pres,oap:OAP,op,ex:EXL.sa,abf:ABF.length,log:MLOG.map(x=>x.t).join('|')};
lanca('sa',{g:30});const w0=W('sa');fecha(.1);op_('b');o.aba={p:pres,g:MN.sa.g>=35,l:MN.sa.l,w0,w1:W('sa'),q:audPq('sa'),n:ABF.length};
const b=pres;auEv({y:'v',j:ABF[0].id},dy);o.vaz={d:+(pres-b).toFixed(1),n:ABF.length,ex:EXL.sa};{Z();const c=pres;pg(-.4);cg(-.4);o.normal=+(pres-c).toFixed(1)}
lanca('sa',{g:30});ESC.sa=i;const x=fecha(.99);o.pubT=AUD.res;op_('x');o.pub={p:pres,ex:EXL.sa};
lanca('sa',{c:40,l:46});AUD.w=dgW('sa');const w2=W('sa');fecha(.1);o.dT=AUD.res;op_('x');o.des={p:pres,cz:dg('sa').cz};for(let n=0;n<3;n++)dgMonth();o.des.w=+(w2-W('sa')).toFixed(4);
lanca('sa',{});fecha(.1);o.nT=AUD.res;op_('s');o.nada={p:pres,ofn:OFN.sa,aur:AUR.sa};o.txN=MLOG.map(x=>x.t).join('|');
lanca('sa',{});fecha(.1);op_('d');o.desc={p:pres,ofn:OFN.sa,grt:GRT.sa,l:MN.sa.l,op,dy:dyUsed};
lanca('sa',{g:30});fecha(.99);o.hT=AUD.res;const tela=box.innerText;op_('s');o.falha={p:pres,aur:AUR.sa,okx:(OKX.sa||{}).g};o.txH=MLOG.map(x=>x.t).join('|');o.rel=auRel();
lanca('sa',{});fecha(.1);o.igual=tela==box.innerText;op_('s');
lanca('sa',{g:30});ocNew('sa');fecha(.1);o.sub=box.innerText;op_('x');o.subP=pres;
return o});
L.ok(R.cT=='c'&&R.dem.p==58&&R.dem.oap==61&&R.dem.op==33&&R.dem.ex==4&&!R.dem.abf,'demitir: '+JSON.stringify(R.dem));
L.ok(R.aba.p==50&&R.aba.g&&R.aba.l>=80&&R.aba.w1<R.aba.w0&&R.aba.q&&R.aba.n==1,'abafar: '+JSON.stringify(R.aba));
L.ok(Math.abs(R.vaz.d-2*R.normal)<.35&&!R.vaz.n&&R.vaz.ex==4,'vazar não custa o dobro: '+JSON.stringify([R.vaz,R.normal]));
L.ok(R.pubT=='p'&&R.pub.p==53&&R.pub.ex==4,'já público: '+JSON.stringify([R.pubT,R.pub]));
L.ok(R.dT=='d'&&R.des.p==48&&Math.abs(R.des.w-.03)<.006,'desleixo: '+JSON.stringify([R.dT,R.des]));
L.ok(R.nT=='n'&&R.nada.p==45&&R.nada.ofn==4&&R.nada.aur==null,'nada: '+JSON.stringify(R.nada));L.ok(R.desc.p==45&&R.desc.ofn==null&&R.desc.op==32&&R.desc.dy&&R.desc.grt==4&&R.desc.l==60,'desculpa: '+JSON.stringify(R.desc));
L.ok(R.hT=='n'&&R.falha.p==45&&R.falha.aur==4&&R.falha.okx==null&&R.igual&&R.txN==R.txH,'a falha da equipa nota-se: '+JSON.stringify([R.falha,R.igual,R.txN,R.txH]));L.ok(/US\$/.test(R.rel),'o relatório não mostra as perdas');
L.ok(/já tinha saído/.test(R.sub)&&R.subP==54,'ministro trocado a meio: '+R.subP);
// escândalo: público a meio, risco a crescer depois de uma falha, ministério secundário
const S=await E(()=>{const o={},m=Math.random;const corre=(k,x)=>{Math.random=()=>x;const g=execEv({k:'desv',m:k,d:dy},dy);for(let r=g.next();!r.done;r=g.next());Math.random=m};
lanca('sa',{g:30});corre('sa',.01);o.pub=AUD.pub;o.ag=SCH.filter(x=>x.t=='au'&&!x.done).map(x=>x.d-dy);
Z();MN.sa.g=30;corre('sa',.02);o.sem=ESC.sa;AUR.sa=i-4;const a=pres;corre('sa',.02);o.com=ESC.sa;o.d=+(pres-a).toFixed(1);o.t=MLOG.map(x=>x.t).join('|');
Z();dg('tr').mg=30;AUR.tr=i;o.sec=buildSch().some(x=>x.k=='desv'&&x.m=='tr');corre('tr',.01);o.secE=ESC.tr;return o});
L.ok(S.pub==1&&S.ag.join()=='1','escândalo a meio não fecha a auditoria: '+JSON.stringify(S));L.ok(S.sem==null&&S.com==4&&/não viu nada/.test(S.t),'o risco não cresce: '+JSON.stringify(S));L.ok(S.sec&&S.secE==4,'secundário sem escândalo');
// risco acumulado, depois de falhar e sem auditoria: possível, não provável
const K=await E(()=>{const f=(h,n)=>{let q=1;for(let a=1;a<=n;a++)q*=1-(h?Math.min(AUV.riscoX,AUV.risco+AUV.riscoM*(a-1)):AUV.risco);return Math.round(100*(1-q))};return[f(1,3),f(1,6),f(1,12),f(0,12)]});
L.ok(K.join()=='5,12,29,17','risco acumulado: '+K);
// calar-se trava 3 vezes em 6 meses; a desculpa ajuda 2 vezes em 4; nas entregas mexe no prazo
const O=await E(()=>{const o={},m=Math.random,corre=(nome,dl)=>{const T=nome=='OFN'?OFN:GRT;T.sa=i;const i0=i,s0=s.sa;if(dl)DLV.sa={t:'x',c:.1,ef:5,st:'c',m:5,mo:1};let n=0,lg='';for(let a=1;a<=7;a++){i=i0+a;SCH=[];MLOG=[];Math.random=()=>.5;auMes();Math.random=m;SCH.filter(e=>e.k=='aud').forEach(e=>{n++;auEv(e,dy);lg+=MLOG.map(x=>x.t).join()})}i=i0;return{n,s:+(s.sa-s0).toFixed(2),m:dl&&DLV.sa.m,fica:T.sa,num:/Prestígio|[+−]\d/.test(lg)}};
Z();o.a=corre('OFN');Z();o.b=corre('OFN',1);Z();o.c=corre('GRT');Z();o.d=corre('GRT',1);return o});
L.ok(JSON.stringify([O.a.n,O.a.s,O.b.m,O.b.s,O.c.n,O.c.s,O.d.m])=='[3,-3,8,0,2,2,3]'&&![O.a,O.b,O.c,O.d].some(x=>x.fica!=null||x.num),'silêncio e desculpa: '+JSON.stringify(O));
// Economia: sem verba própria, custo fixo e os mesmos resultados dos outros
const Q=await E(()=>{const o={};Z();openMi('ec','gab');o.bt=!!$('mi').querySelector('[data-dg="au"]');const t=tes;lanca('ec',{});o.c=+(t-tes).toFixed(4);fecha(.1);
lanca('ec',{g:30});fecha(.1);o.cT=AUD.res;op_('a');o.dem=[pres,EXL.ec];
lanca('ec',{g:30});fecha(.1);op_('b');o.ab=[MN.ec.g>=35,ABF.length];auEv({y:'v',j:ABF[0].id},dy);o.vz=EXL.ec;
lanca('ec',{g:30});ESC.ec=i;fecha(.99);o.pT=AUD.res;op_('x');
lanca('ec',{c:40,l:45,g:80});fecha(.1);o.dT=AUD.res;op_('x');o.dp=pres;o.rel=auRel();const s0=s.ec,i0=i;for(let a=1;a<=5;a++){i=i0+a;SCH=[];auMes()}i=i0;o.s=s.ec-s0;o.am=Object.keys(AUM).length;
lanca('ec',{c:85,l:85,g:80});fecha(.1);o.nT=AUD.res;op_('s');o.np=pres;return o});
L.ok(Q.bt&&Q.c==.025,'Economia, botão e custo: '+JSON.stringify([Q.bt,Q.c]));L.ok([Q.cT,Q.pT,Q.dT,Q.nT].join()=='c,p,d,n'&&Q.dem[0]==58&&Q.dem[1]!=null&&Q.ab.join()=='true,1'&&Q.vz!=null&&Q.dp==48&&Q.s==3&&Q.am==0&&Q.np==45&&/Economia/.test(Q.rel)&&!/undefined|NaN/.test(Q.rel),'Economia, resultados: '+JSON.stringify(Q));
// gravar e carregar com auditoria em curso; jogo antigo sem os campos
const G=await E(()=>{lanca('ob',{g:30});ABF=[{k:'sa',t:'x',id:1,f:0}];const k=()=>JSON.stringify([AUD,AUR,AUP,OFN,GRT,AUM,ABF]),x=k();save();load();const ig=x==k();const d=JSON.parse(localStorage.rp_save);['AUD','AUR','AUP','OFN','GRT','AUM','ABF'].forEach(q=>delete d[q]);d.DG.sa={...dg('sa'),au:2,ae:.03};localStorage.rp_save=JSON.stringify(d);const l=load();dgMonth();return{ig,l,v:k(),au:dg('sa').au}});
L.ok(G.ig,'gravar e carregar perde a auditoria');L.ok(G.l&&G.v=='[null,{},{},{},{},{},[]]'&&G.au==1,'jogo antigo: '+JSON.stringify(G));
// uma auditoria inteira a jogar, dia a dia, até ao resultado
const J=await E(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms));Z();newMonth();MN.sa.l=60;dgAud('sa');const i0=i;let vis=[],n=0,atras=0;for(;n<2500&&AUD;n++){await w(4);op=20;mc=0;OCUP='';pres=Math.max(pres,40);if($('pzu')){$('pzu').click();continue}if(BUSY)continue;if(pend.length){const q=document.querySelector('#box [data-au]');if(q){vis.push(box.innerText);q.click();continue}const f=pend.shift();SCH.forEach(e=>{if(e.k=='dec'&&e.st==1&&e.fn===f)e.st=2});if(SCH.some(e=>e.t=='au'&&e.st==1))atras++;refresh();continue}const dm=diasM(i);dy<dm?goTo(dy+1):fechar()}
return{n,meses:i-i0,vis,fim:!AUD,atras}});
L.ok(J.fim&&J.vis.length>=1&&J.meses>=2&&J.meses<=4,'a auditoria não chega ao fim: '+JSON.stringify(J));
errs.forEach(x=>L.ok(0,x));await b.close();L.fim('auditoria','resultados, abafar, falhar, escândalo, gravação e jogo inteiro')})()
