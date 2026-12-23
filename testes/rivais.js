// Crescimento dos rivais: proteção das visitas, tetos partilhados, avisos, voto útil e estilos.
const L=require('./lib');(async()=>{const{b,p,errs}=await L.abrir();await L.partido(p);await p.click('#go');await p.waitForTimeout(300);const r=await p.evaluate(()=>{const h0=hud;hud=()=>{};pollSnd=sfx=jingle=()=>{};const cn=cnext;const o=[],ok=(c,t)=>{if(!c)o.push(t)},perto=(a,b,e=.01)=>Math.abs(a-b)<e;
const nova=(D,s)=>{dif=D;sty=s;const d=ID[s];cnext=()=>{};campStart(['T',d[1],d[2],d[3],10,'#1f66d6',s])},soma=()=>SKS.map(k=>JSON.stringify([SU[k],SM[k]])).join();
// estilos: a mesma média de partida em cada camada e o mesmo valor do programa próprio
const med=(f,l)=>{let a=0,w=0;P.forEach(p=>{const x=wt(p)*(l==2?1:l?1-FSD(p):FSD(p));a+=x*f(p);w+=x});return a/w},E=[0,1,2].map(s=>{nova(1,s);return[med(p=>SU.me[p[0]],0),med(p=>SM.me[p[0]],1),med(p=>ctag(p,FXE.find(e=>e.id=='pro').o[0][1]),2)]});
ok(E.every(e=>perto(e[0],E[0][0],1)&&perto(e[1],E[0][1],1)),'partida diferente entre estilos: '+JSON.stringify(E));ok(E.every(e=>perto(e[2],CT.PE,.06)),'programa próprio com valor diferente: '+E.map(e=>e[2]));
for(const f of[1,2]){nova(1,0);if(f==2){EL.f=2;EL.riv='fnr';ACT=['me','fnr'];TOTAL_DIAS=14;rivE()}const V=CT.PP[f-1],n='volta '+f+': ';
// protegida até ao fim do prazo; cidade e municípios contam o mesmo
cvis={};cvm={};cd=30;P.forEach((p,i)=>(i%2?cvm:cvis)[p[0]]={n:1,d:cd-V});let s=soma();negligencia();rivais();ok(s==soma()&&!EL.rs.tn,n+'um rival cresceu numa província protegida');
cvis.Luanda={n:1,d:cd-V-1};delete cvm.Luanda;negligencia();ok(EL.rs.p.Luanda>0&&Object.keys(EL.rs.p).length==1,n+'devia crescer só em Luanda');
// tetos partilhados, com ritmo dez vezes maior
const g=CT.CR;FOR.me*=f==1?6:1.5;CT.CR=g.map(x=>x.map(y=>y*10));cvis={};cvm={};for(let i=0;i<40;i++){negligencia();rivais();ctema('est');ctema('loc')}CT.CR=g;
ok(EL.rs.tn<=CT.TN[f-1]+1e-6&&EL.rs.tn>CT.TN[f-1]*.9,n+'teto nacional '+EL.rs.tn);ok(Math.max(...Object.values(EL.rs.p))<=CT.TP[f-1]+1e-6,n+'teto provincial '+Math.max(...Object.values(EL.rs.p)))}
// avisos: prazos, ordem por população x força², três no máximo, contas certas
nova(0,1);ok(!avisos().length,'avisos no primeiro dia');cd=20;cvis={};cvm={};P.forEach((p,i)=>cvis[p[0]]={n:1,d:20-i});const A=avisos(),R=protRes(),T=protL();ok(A.length==3&&A[0].s>=A[1].s&&A[1].s>=A[2].s,'ordem das prioridades');
ok(A[0].s==Math.max(...T.filter(x=>x.d<=CT.AV).map(x=>x.s)),'a primeira prioridade não é a que mais pesa');ok(R.reduce((a,x)=>a+x[1],0)==21&&R[0][1]==8&&R[1][1]==6,'resumo '+R);
ok(protT(-1)=='Sem proteção há 1 dia.'&&protT(0)=='A proteção acaba hoje.'&&protT(3)=='A proteção acaba em 3 dias.','textos dos prazos');
// voto útil: só nos últimos 7 dias, acima de 9 pontos, e para qualquer partido
const V=(k,d,m)=>{nova(0,1);cd=d;const j=SKS.indexOf(k);POLL.n=[15,15,15,15,15,10];POLL.n[j]=15+m;const a=mediaP(q=>shrP(q,1));util();return mediaP(q=>shrP(q,1))[j]-a[j]};
ok(!V('me',23,15),'voto útil antes dos últimos 7 dias');ok(!V('me',25,9),'voto útil com 9 pontos');ok(V('me',25,15)>1&&V('uda',25,15)>1,'voto útil não chega a quem lidera');
nova(0,1);cd=26;POLL.n=[40,15,12,12,12,9];for(let i=0;i<30;i++)util();ok(EL.rs.u<=CT.UX+1e-9,'voto útil acima do máximo');ok(/para ti/.test(cmicro())&&!/voto útil/.test(cmicro()),'o aviso do voto útil sai uma só vez');
hud=h0;nova(1,0);cnext=cn;cd=20;cdone={lan:1,pro:1,deb:1,ant:1,lua:1,fig:1};cday();return o});
await p.click('[data-avl]');await p.waitForTimeout(200);const n=await p.$$eval('#ptj .prv',a=>a.length);L.ok(n==21,'a lista tem '+n+' províncias');const q=await p.evaluate(()=>{const j=$('ptj').firstChild.getBoundingClientRect();const l=document.querySelector('.prl');return[j.top>=0&&j.bottom<=innerHeight&&j.height>400,l.scrollWidth<=l.clientWidth&&[...l.querySelectorAll('.prv')].every(x=>x.offsetHeight<34)]});L.ok(q[0]&&q[1],'a lista está desfigurada ou sai do ecrã');await L.captura(p,'provincias');
await p.click('#ptj [data-x]');L.ok(!await p.$('#ptj'),'o ✕ não fecha a lista');await L.captura(p,'avisos',{fullPage:true});const d0=await p.evaluate(()=>cd),q0=await p.$eval('#box .sg',x=>x.dataset.n||x.dataset.m);await p.click('#box .sg');L.ok(await p.evaluate(q=>(cvis[q]||cvm[q]||{}).n==1,q0)&&await p.evaluate(()=>cd)>d0,'tocar na prioridade não faz a visita');
await b.close();r.concat(errs).forEach(x=>L.ok(0,x));L.fim('rivais','proteção, tetos, avisos, voto útil e estilos')})()
