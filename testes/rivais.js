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
// relatórios: ordem por população x força², três no máximo, sem números nem prazos
nova(0,1);cd=20;P.forEach((p,i)=>cvis[p[0]]={n:1,d:20-i});const A=avisos(),T=protL();ok(A.length==3&&A[0].s>=A[1].s&&A[1].s>=A[2].s,'ordem das prioridades');
ok(A[0].s==Math.max(...T.filter(x=>x.d<=CT.AV).map(x=>x.s)),'a primeira prioridade não é a que mais pesa');ok(P.every(p=>!/\d|prote/i.test(equipa(p[0]))),'a equipa local mostra números ou proteção');ok(new Set(P.map(p=>equipa(p[0]))).size>=3,'as equipas dizem todas o mesmo');
// a primeira proteção acaba em dias diferentes, nas duas voltas, com média zero pesada pela população
for(const f of[1,2]){let pior=0,m=0,N=200;for(let n=0;n<N;n++){nova(n%2,n%3);if(f==2){EL.f=2;EL.riv='fnr';ACT=['me','fnr']}cd=1;cvis={};cvm={};const c={};let a=0,w=0;P.forEach(p=>{const d=protD(p[0]);c[d]=(c[d]||0)+1;a+=wt(p)*rivE().d0[p[0]];w+=wt(p)});m+=a/w/N;pior=Math.max(pior,...Object.values(c))}ok(pior<=(f==1?4:7),'volta '+f+': '+pior+' províncias perdem a proteção no mesmo dia');ok(Math.abs(m)<.5,'volta '+f+': prazos iniciais com média '+m)}
// voto útil: só nos últimos 7 dias, acima de 9 pontos, e para qualquer partido
const V=(k,d,m)=>{nova(0,1);cd=d;const j=SKS.indexOf(k);POLL.n=[15,15,15,15,15,10];POLL.n[j]=15+m;const a=mediaP(q=>shrP(q,1));util();return mediaP(q=>shrP(q,1))[j]-a[j]};
ok(!V('me',23,15),'voto útil antes dos últimos 7 dias');ok(!V('me',25,9),'voto útil com 9 pontos');ok(V('me',25,15)>1&&V('uda',25,15)>1,'voto útil não chega a quem lidera');
nova(0,1);cd=26;POLL.n=[40,15,12,12,12,9];for(let i=0;i<30;i++)util();ok(EL.rs.u<=CT.UX+1e-9,'voto útil acima do máximo');ok(/para ti/.test(cmicro())&&!/voto útil/.test(cmicro()),'o aviso do voto útil sai uma só vez');
hud=h0;nova(1,0);cnext=cn;cd=20;cdone={lan:1,pro:1,deb:1,ant:1,lua:1,fig:1};cday();return o});
L.ok(await p.$$eval('#box .sg',a=>a.length)>=3&&/Relatórios das equipas locais/.test(await p.innerText('#box')),'faltam os relatórios das equipas');await L.captura(p,'avisos',{fullPage:true});const d0=await p.evaluate(()=>cd),q0=await p.$eval('#box .sg',x=>x.dataset.n||x.dataset.m);await p.click('#box .sg');L.ok(await p.evaluate(q=>(cvis[q]||cvm[q]||{}).n==1,q0)&&await p.evaluate(()=>cd)>d0,'tocar na prioridade não faz a visita');
await b.close();r.concat(errs).forEach(x=>L.ok(0,x));L.fim('rivais','proteção, tetos, relatórios, voto útil e estilos')})()
