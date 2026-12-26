// Fecho do mês, Reserva, atraso, duodécimo, apoio da Assembleia em palavras e causas da posse e escada do atraso.
const L=require('./lib');(async()=>{const b=await L.navegador();const{p,errs}=await L.pagina(b,{viewport:{width:360,height:640}});
await L.partido(p);let posse='';await p.click('#go');
// apanha o texto da posse a caminho do mandato
await p.evaluate(()=>{const f=posse;posse=function(){const r=f.apply(this,arguments);window.PST=box.innerText;return r}});
L.ok(await L.ateMandato(p),'não chegou ao mandato');posse=await p.evaluate(()=>window.PST||'');
L.ok(/1 de janeiro de 2027/i.test(posse)&&/25 ministérios/.test(posse)&&!/Segurança|15 de/.test(posse),'posse: '+posse);
for(const x of['Oposição','golpe','25%','Finanças, Defesa ou Interior'])L.ok(posse.includes(x),'a posse não nomeia '+x);
const r=await p.evaluate(()=>{const o={},bt=(e,s)=>{const x=e.querySelector(s);if(!x)throw Error('sem '+s+': '+e.innerText);x.click()};
o.min=M.length+Object.keys(NMX).length;
// janeiro: receita a zero, nada gasto, sem acusação
tes=3.2;tab='mi';openMi('fi','gab');o.jan=$('mi').textContent;o.janBarra=!!$('mi').querySelector('.fb .bar i.o');
const limpa=m=>{pend=[];PXP=[];TB=[];GRV={};wmod={t:''};ESC={};AUD=null;ABF=[];OCFG=0;mv=null;prm=null;OCUP='';mc=0;i=m;M.forEach(x=>{s[x[0]]=60;MN[x[0]]={n:'x',c:60,l:80,g:90}});P.forEach(x=>pv[x[0]]=60);op=20;pres=60;cap=3;ODL=[];tes=2;rsv=15;FS=4;ec.d=70;dex=0;dyUsed=0;PHIST=[];VIS=[];initDays();SCH=[{k:'mk',d:1,hid:1,done:1}];tab='pnl';BUSY=0;ADV=null;ocScn=()=>'';gs='tabs';dy=diasM(i)};
const S=()=>({tes:+tes.toFixed(4),rsv:+rsv.toFixed(4),FS:+FS.toFixed(4),d:+dbt().toFixed(4),px:+PXPtot().toFixed(4)});
const fecha=q=>{avisar();const y=$('pn').querySelector('.sel');if(y)o.marca=[y.dataset.sb,getComputedStyle(y).boxShadow];const t=$('pn').innerText;if(q){bt($('pn'),'[data-sb="'+q+'"]')}bt($('pn'),'#go');return t};
// sobra: sem escolha, Fundo e dívida
for(const q of['','t','f','d']){limpa(4);const a=S(),t=fecha(q);o['s'+q]={a,t,d:S(),i,rel:relCard().replace(/<[^>]+>/g,'')}}
o.volta=SBR;
// atraso primeiro, e só o resto se escolhe
limpa(4);PXP=[{n:'Despesas fixas e verbas',a:.5,m:2,f:0},{n:DVN,a:.3,m:3,f:0}];tab='mi';openMi('fi','gab');o.tes=$('tes').innerText;tab='pnl';o.at={t:fecha('f'),d:S()};
limpa(4);tes=.4;PXP=[{n:'nova',a:.3,m:4,f:0},{n:'velha',a:.3,m:2,f:0}];o.at2={t:(avisar(),$('pn').innerText)};bt($('pn'),'#go');o.at2.p=PXP.map(x=>x.n+x.a.toFixed(2)).join();o.at2.d=S();
// Reserva: cada gasto pergunta; só o botão da Reserva lhe mexe
const el=()=>$('avf');
limpa(4);tes=.01;visitaP('Bié');o.v={t:el().innerText,a:S(),n:visN()};bt(el(),'[data-cx=n]');o.vn=[S(),visN(),!!el()];visitaP('Bié');bt(el(),'[data-cx=d]');o.vd=[S(),visN()];
limpa(4);tes=.01;visitaP('Bié');bt(el(),'[data-cx=r]');o.vr=[S(),visN(),rsvU,+RB.u.toFixed(4),MLOG.some(x=>/Reserva −/.test(x.t))];
limpa(4);tes=.01;rsv=0;visitaP('Bié');o.v0=!el().querySelector('[data-cx=r]');bt(el(),'[data-cx=n]');limpa(4);tes=1;visitaP('Bié');o.v1=[S(),visN(),!!el()];
const cons=(md,cx)=>{limpa(4);tes=.01;const e={k:'dec',t:'a',st:1,ag:{y:'cm',ti:'Conselho de Ministros'}};e.fn=()=>showCM(e);pend=[e.fn];const it=CMP.map((q,j)=>j).filter(j=>q2(j)).slice(0,2);CMS={e,mode:md,it,k:2,sel:[0,0],b:snp()};const vp=OCX.vp;OCX.vp={...vp,l:100,c:60,g:90};const R=Math.random;Math.random=()=>.5;cmFin();const x={t:box.innerText,a:S()};bt(box,'[data-cx='+cx+']');Math.random=R;OCX.vp=vp;x.d=S();x.p=pend.length;x.q=box.innerText;return x},q2=j=>CMP[j][1][1].fi<0;
o.cr=cons('y','r');o.cn=cons('y','n');o.cd=cons('d','d');
const mil=cx=>{limpa(4);tes=.01;s.de=s.in=s.ju=30;mc=1;const e={k:'dec',t:'mil',st:1,vis:1};e.fn=()=>showMil(e);pend=[e.fn];showMil(e);bt(box,'[data-w=s]');const x={t:box.innerText,a:S(),de:s.de};bt(box,'[data-cx='+cx+']');x.d=S();x.de2=s.de;x.p=pend.length;return x};
o.mr=mil('r');o.mn=mil('n');
const ag=cx=>{limpa(4);tes=.01;const e={k:'dec',t:'a',d:dy,st:1,ag:{y:'pv',nm:'Bié',ti:'Deslocação a Bié',tx:'x'}};e.fn=()=>showAg(e);pend=[e.fn];showAg(e);bt(box,'[data-a=y]');const x={t:box.innerText,a:S(),v:pv['Bié']};bt(box,'[data-cx='+cx+']');x.d=S();x.v2=pv['Bié'];x.u=dyUsed;x.p=pend.length;return x};
o.gr=ag('r');o.gn=ag('n');
// a Reserva tira só o que falta, ao milhão certo, e nenhum ecrã dela fala de Prestígio
const conta=(n,v,t0,r0,ch)=>{limpa(4);rsvU=0;tes=t0;rsv=r0;const g=payG(n,v,dy,0),L=[];let y=g.next();while(!y.done){const q=y.value;L.push(+q.u.toFixed(6));showPausa(q);o.rtx=(o.rtx||'')+$('pn').innerText;y=g.next(ch)}return{L,tes:+tes.toFixed(6),saiu:+(r0-rsv).toFixed(6),px:+PXPtot().toFixed(6),u:rsvU,rb:+(RB.u||0).toFixed(6)}};
o.x1=conta('x',.5,.4,15,'r');o.x2=conta('x',1.35,.123,15,'r');o.x3=conta('x',.5,.4,.03,'r');o.x4=conta('x',.5,.4,15,'n');o.x5=conta('x',.5,.4,0,'r');o.x6=conta('x',.5,.5,15,'r');
{limpa(4);tab='mi';const z=v=>{limpa(4);tes=0;tes=v-livre();tab='mi';openMi('fi','gab')};z(.05);o.c0=!!$('rsb');z(-.1);const a=S();bt($('mi'),'#rsb');o.ctx=$('rsc').closest('.card').innerText;bt($('mi'),'#rsc');o.c1=[a.rsv-S().rsv,livre(),!!$('rsb'),pres];o.aj=/ajuda de/.test((s.fi=40,openMi('fi','gab'),$('mi').innerText));}
// meses a sério, a pagar sempre com a Reserva: cada saída cobre a falta e nem um dólar mais, e a sobra não traz dinheiro dela
{const mr=Math.random;let sd=5;Math.random=()=>(sd=(sd*16807)%2147483647)/2147483647;const us=usaRsv;let n=0,mau=0,sj=0,per=0;usaRsv=function(u){n++;const x=tes+u;us(u);if(Math.abs(tes-x)>1e-9)mau++};o.mes=[];for(let k=0;k<120;k++){limpa(4);tes=rnd(0,250)/100;rsv=15;SCH=buildSch();SCH.forEach(e=>{if(e.k=='rec')e.a*=rnd(20,100)/100});dy=1;n=0;const r0=rsv,gr=[];let g=0;
for(let d=1;d<=diasM(i);d++){dy=d;for(const it=execDayG(d);;){let y=it.next(it.v);while(!y.done){g++;const z=y.value,f=z.sh;y=it.next('r');gr.push([f,z.u]);if(Math.abs(f-z.u)>1e-9)mau++}break}}
sj=Math.max(sj,g);per+=g;if(Math.abs(r0-rsv-gr.reduce((a,x)=>a+x[1],0))>1e-9||PXPtot()>1e-9)mau++}o.mes=[mau,sj,+(per/120).toFixed(1)];usaRsv=us;Math.random=mr;pend=[]}
// duodécimo: 300 meses cumpridos sem pedido; um mês acima pode dar pedido e diz os valores
const ped=(g,at)=>{let n=0;for(let k=0;k<300;k++){limpa(5);OAP=65;GUL={m:4,g,l:gasL()};pend=[];OGL=-1;oge();n+=pend.includes(ogeEv)}return n};
o.p1=ped(3.6);
// suspenso até ao passo 2: nem novo, nem vindo de uma gravação antiga, nem castigo; o relatório mostra gasto e limite
{limpa(5);const e={k:'dec',d:9,st:0};SCH=[e];armDec(e,9);o.pv=[pend.length,e.done];
limpa(5);PXP=[{n:'x',a:.1,m:4,f:0}];tes=6;pagaG(3.6,'x');const b=[OAP,SAT];fecha('t');o.exc=[relCard().replace(/<[^>]+>/g,'|'),GUL,OAP-b[0],SAT-b[1]]}
limpa(5);PAIDM=3.2;PXP=[{n:'velha',a:.9,m:3,f:0}];fecha('');o.gul=GUL;
// o apoio da Assembleia nunca aparece em número fora da votação
limpa(5);OAP=61.4;ASR=[{m:5,d:-6,c:'Causa A'},{m:5,d:3,c:'Causa B'}];o.as=asCard();ADR=-9;asRec();o.asr=MLOG.map(x=>x.t).join(' ');OAP=61.4;o.fi=(tab='mi',openMi('fi','gab'),$('mi').textContent);fsel='em';o.fd=fundoCard();fsel=null;OGP=null;ogeP(0);o.prop=box.innerText;bt(box,'#ogn');o.lg=lg+MLOG.map(x=>x.t).join(' ');
limpa(10);OGP={y:0,a:0};OGH={y:0,h:0};OAP=61.4;ogeV();o.voto=box.innerText;
// escada do atraso: um fecho de cada vez, com o valor aprovado
const fol=PL.map((q,j)=>({n:'Folha · '+q[1],a:.25,m:4,f:1})),esc=(m,X)=>{limpa(m);OAP=65;PXP=X.map(x=>({...x}));const b=[pres,op,SAT,s.sa,s.ob,PXPtot(),dbt()];atrPr();const L=atrasoFx();return{d:[pres,op,SAT,s.sa,s.ob].map((v,k)=>Math.round((v-b[k])*10)/10),mu:PXP.filter(x=>x.mt).map(x=>+(x.a*1000).toFixed(1)),tot:+PXPtot().toFixed(3),L,dv:dbt()-b[6]}};
o.e={p1:esc(4,[{n:'x',a:.1,m:4,f:0}]),d1:esc(4,[{n:DVN,a:1.35,m:4,f:0}]),d2:esc(5,[{n:DVN,a:1.35,m:4,f:0}]),d3:esc(6,[{n:DVN,a:1.35,m:4,f:0},{n:MULTA,a:.5,m:5,f:0,mt:1}]),s1:esc(4,fol),s2:esc(5,fol),s3:esc(6,fol),s1s:esc(6,[fol[0]])};
o.or=pxT({n:'Dívida do Orçamento de 2028 (pediste +10%)'});
// pagos os salários, a greve devolve o que tirou, a 2 por mês, e só isso
limpa(4);PXP=[{...fol[0]}];GRV={};atrasoFx();i=5;atrasoFx();const g0=s.sa;PXP=[];o.rec=[g0];for(let k=0;k<4;k++){atrasoFx();o.rec.push(s.sa)}o.grv=Object.keys(GRV).length;
// Assembleia fechada a partir do 3.º mês, aberta logo que se paga
limpa(9);OAP=61;PXP=[{n:'x',a:.1,m:6,f:0}];OGP=null;ogeP(0);const pb=()=>[...box.querySelectorAll('[data-v]')].map(x=>+x.dataset.v).join();o.f1=[pb(),box.innerText];ADR=-9;asRec();o.f1.push(OAP,dyUsed);tab='mi';openMi('fi','gab');o.ft=$('tes').innerText;PXP=[];ogeP(0);o.f2=pb();
limpa(4);PXP=[{n:DVN,a:1,m:3,f:0}];tab='mi';openMi('fi','gab');o.mt=$('tes').innerText;tab='pnl';showPausa({n:DVN,sh:1,u:.5,dia:22,mes:'maio'});o.ps=$('pn').innerText;showPausa({n:'Folha · x',sh:1,u:.5,dia:28,mes:'maio'});o.ps2=$('pn').innerText;
// folga herdada, temporária até ao passo 2: em janeiro mantém-se, com o Orçamento aprovado, rejeitado ou sem proposta
const jan=(t,n)=>{limpa(11);OGE=36.4;OGP={y:0,a:0,i:1,v:1,r:{t,L:[]}};OGN=n;fecha('');wmod={t:''};ec.i=8;const h=[+OGE.toFixed(2),+gasL().toFixed(3)];OGE=36.4;return h};o.hx=[jan('Aprovado',36.4),jan('Rejeitado',34.58),jan('',null),jan('Aprovado',40.04)];
// a recuperação pára com qualquer salário em atraso
limpa(4);PXP=[{...fol[0]}];atrasoFx();const gp=s.sa;PXP=[{...fol[3],m:4}];i=5;atrasoFx();o.para=[gp,s.sa];PXP=[];atrasoFx();o.para.push(s.sa);
// atrasar e pagar ao acaso, muitas vezes: nada passa do ponto de partida, nem ministérios nem províncias
{const mr=Math.random;let sd=77;Math.random=()=>(sd=(sd*16807)%2147483647)/2147483647;o.lucro=0;o.falta=0;for(let z=0;z<150;z++){limpa(4);M.forEach(x=>s[x[0]]=rnd(0,100));P.forEach(x=>pv[x[0]]=rnd(0,100));const a={...s},b={...pv},v=[pres,op,SAT];const ve=()=>{if(M.some(x=>s[x[0]]>a[x[0]]+1e-6)||P.some(x=>pv[x[0]]>b[x[0]]+1e-6)||pres>v[0]||op<v[1]||SAT>v[2])o.lucro++};
for(let q=0;q<10;q++){i++;PXP=fol.filter(()=>Math.random()<.4).map(x=>({...x,m:i-rnd(0,3)}));atrasoFx();ve()}PXP=[];for(let q=0;q<60;q++){atrasoFx();ve()}if(Object.keys(GRV).length||M.some(x=>Math.abs(s[x[0]]-a[x[0]])>.06)||P.some(x=>Math.abs(pv[x[0]]-b[x[0]])>.06))o.falta++}Math.random=mr}
o.des=Object.keys(DGD).map(k=>{dg(k).wr=0;return gabAl(k).map(a=>a.t+a.q).join()+dgAlerts(k)}).join();
// Prestígio em regime: nenhum padrão de falhar e pagar rende mais do que pagar sempre (os prémios de contas em dia não se renovam por falhar)
{const c=fecharG.toString(),k=c.indexOf('const ngp='),passo=eval('()=>{'+c.slice(k,c.indexOf('if(i>=1&&hum(G[2])<40)'))+'}');limpa(4);const reg=(f,L)=>{PHIST=[];dstr=0;let t=0,m=0;for(let q=0;q<L*6;q++){const z=f(q%L);i=q;pres=50;rsvU=z&2?1:0;m=z&1?(PXP.length?m:q):0;PXP=z&1?[{n:'x',a:.001,m,f:0}]:[];passo();if(q>=L*3)t+=pres-50}return t/L/3};
const pg0=reg(()=>0,12),conta=(L,b,n,f)=>{for(let k=1;k<n;k++){b[0]++;if(reg(q=>f(k,q),L)>pg0+1e-6)b[1]++}};o.pad=[0,0];o.padR=[0,0];o.padM=[0,0];
for(let L=2;L<=8;L++){conta(L,o.pad,1<<L,(k,q)=>k>>q&1);conta(L,o.padR,1<<L,(k,q)=>(k>>q&1)*2)}for(let L=2;L<=4;L++)conta(L,o.padM,4**L,(k,q)=>k>>2*q&3);o.pg0=pg0;o.rola=(()=>{PHIST=[];dstr=0;let t=0;for(let q=0;q<36;q++){i=q;pres=50;PXP=[{n:'x',a:.5,m:q,f:0}];passo();if(q>=12)t+=pres-50}return t/24})();rsvU=0;i=4;PXP=[];PHIST=[]}
// o governador do Banco Central: reage depois da escolha, uma vez, em palavras, sem mexer em nada
{const ult=()=>MLOG.filter(x=>/Banco Central/.test(x.t)).map(x=>x.t.replace(/.*Banco Central /,'')).join('|'),corre=(a,z)=>{for(let d=a;d<=z;d++){dy=d;for(const e of SCH.filter(e=>e.k=='bc'&&e.d==d&&!e.done))for(const _ of execEv(e,d));}},mes=(ch,at)=>{MLOG=[];SCH=[];bcMes();corre(2,4);dy=at||10;const b=[pres,op,OAP,SAT,JSON.stringify(s)].join();if(ch){tes=.4;rsv=ch=='b'?4:15;const g=payG('x',.5,dy,0);let y=g.next();const an=ult();while(!y.done)y=g.next(ch=='n'?'n':'r');if(ult()!=an)o.bcAntes=1;corre(dy+1,diasM(i))}bcFecho();rsvU=0;PXP=[];if([pres,op,OAP,SAT,JSON.stringify(s)].join()!=b)o.bcMexe=1;return ult()};
limpa(4);BCR={u:0,n:0,r:0,f:0,q:''};o.bc=[mes('r'),mes('r'),mes('b'),mes(0),mes(0),mes('n'),mes(0),mes(0),mes('r',diasM(4)),mes(0)];tes=.01;BCR.r=0;visitaP('Bié');bt(el(),'[data-cx=d]');o.bcR=BCR.r;BCR.u=2;save();BCR=null;load();o.bcG=BCR.u;limpa(4);VZ=[];dy=10;bcFala(10,'u');dy=14;o.vz=[/Disseram-te.*Banco Central/.test(vozG())];save();VZ=[];load();o.vz.push(VZ.length==1);dy=15;o.vz.push(!vozG());PXP=[{n:'x',a:.1,m:4,f:0}];atrasoFx();i=5;dy=1;o.vz.push(/fornecedores perguntam/i.test(vozG()));dy=6;o.vz.push(!vozG());i=4;PXP=[];
const j=JSON.parse(localStorage.rp_save);delete j.BCR;delete j.VZ;localStorage.rp_save=JSON.stringify(j);load();o.bcG+=','+BCR.u+','+VZ.length}
// pedido que caduca: o texto diz o que o motor tira
limpa(4);tes=5;RQ={sa:{t:'x',c:.2,n:2,av:1}};const s0=s.sa;reqDo0('sa','l');o.cad=[s.sa-s0,MLOG.map(x=>x.t).join(' ')+lg];
// gravações: as novas e as antigas, que ainda trazem a transferência automática
limpa(4);GAT=.4;GUL={m:3,g:1,l:2};SCH.push({d:30,k:'fs'});save();GAT=0;GUL=null;load();o.gv=[GAT,GUL&&GUL.g,SCH.some(e=>e.k=='fs')];const j=JSON.parse(localStorage.rp_save);delete j.GAT;delete j.GUL;delete j.GRV;localStorage.rp_save=JSON.stringify(j);load();o.gv2=[GAT,GUL,Object.keys(GRV).length];o.larg=document.documentElement.scrollWidth;return o});
errs.forEach(x=>L.ok(0,x));await b.close();{const e=r.e,D=(k,v)=>L.ok(e[k].d.join()==v,'escada '+k+': '+JSON.stringify(e[k]));
D('p1','0,0,0,'+e.p1.d.slice(3).join());D('d1','0,0,0,0,0');D('s1','0,0,0,-2,-2');D('s2','-2.9,0,-8,-2,-2');D('s3','-3.9,1,-8,-3,-3');L.ok(e.s1s.d[3]==-3&&e.s1s.d[4]==0,'greve fora do setor: '+e.s1s.d);
L.ok(e.d1.mu.join()=='27'&&e.d1.dv==0&&e.d3.mu.join()=='500,54','a multa só incide na prestação: '+JSON.stringify([e.d1,e.d3]));for(const[k,x]of[['p1','Fornecedores perguntam-me'],['d1','banco telefonou'],['s1','perguntam-me pelo salário de maio'],['s1','Os homens não dizem nada']])L.ok(e[k].L.toLowerCase().includes(x.toLowerCase())&&!/Prestígio/.test(e[k].L),'murmúrio do 1.º mês: '+e[k].L);L.ok(!/💬/.test(e.s2.L+e.s3.L+e.d3.L)&&/Prestígio −/.test(e.d3.L),'2.º mês ainda em murmúrio: '+e.s2.L+e.d3.L);D('d2','-5.3,0,0,0,0');L.ok(/multa por atraso/.test(e.d1.L)&&/greve/.test(e.s2.L)&&!/greve/.test(e.s1.L)&&/Assembleia não aceita/.test(e.s3.L),'relatório da escada');
L.ok(r.or=='div','dívida do Orçamento tratada como fornecedor');L.ok(r.rec.join()=='56,58,60,60,60'&&!r.grv,'recuperação: '+r.rec);
L.ok(r.f1[0]=='-10,0'&&/não aceita pedidos de aumento/.test(r.f1[1])&&r.f1[2]==61&&!r.f1[3]&&r.f2=='-10,0,5,10','Assembleia fechada: '+JSON.stringify([r.f1,r.f2]));L.ok(/Obras paradas.*Assembleia não aceita/.test(r.ft),'sinais: '+r.ft);
L.ok(/Multa por atraso: 2% .*9% ao fim de 3\. Bilhetes do Tesouro a 3 meses: [3-7]/.test(r.mt)&&/Multa por atraso/.test(r.ps)&&!/Multa/.test(r.ps2),'multa no ecrã: '+r.mt+r.ps);
L.ok([[36.4,3.2],[34.58,3.2],[36.4,3.2],[40.04,3.337]].every((x,k)=>r.hx[k][0]==x[0]&&Math.abs(r.hx[k][1]-x[1])<.02),'folga herdada: '+JSON.stringify(r.hx));
L.ok(r.para.join()=='58,58,60','recuperação com outro setor em atraso: '+r.para);L.ok(!r.lucro&&!r.falta,'atrasar e pagar repetido: ganhos '+r.lucro+', por recuperar '+r.falta);L.ok(Math.abs(r.pg0-3)<1e-6&&r.pad.join()=='501,0','padrões de falhar e pagar: '+r.pad+' · '+r.pg0);L.ok(r.rola<=r.pg0-1,'dever sempre o último mês rende '+r.rola+' contra '+r.pg0);{const B=r.bc,P=[/dias piores/,/não é um ordenado/,/fundo do cofre/,/^$/,/Dorme-se melhor/,/^$/,/Quem ficou à espera/,/^$/,/^$/,/dias piores/];L.ok(B.every((x,k)=>P[k].test(x)),'Banco Central: '+JSON.stringify(B));L.ok(!/\d|Prestígio/.test(B.join())&&!r.bcAntes&&!r.bcMexe&&r.bcR==1&&r.bcG=='2,0,0'&&r.vz.every(x=>x),'Banco Central, regras: '+[r.bcAntes,r.bcMexe,r.bcR,r.bcG,r.vz])}L.ok(!/Desperdício|Perdas (muito )?elevadas/.test(r.des),'desperdício em aviso: '+r.des);L.ok(r.padR.join()=='501,0'&&r.padM.join()=='333,0','padrões de usar a Reserva: '+r.padR+' · mistos: '+r.padM)}const q=(x,y)=>Math.abs(x-y)<1e-3,J=JSON.stringify;
L.ok(r.min==25,'ministérios: '+r.min);L.ok(/Começa em fevereiro/.test(r.jan)&&/Gastaste US\$\s0 de/.test(r.jan)&&/contas herdadas/.test(r.jan)&&!r.janBarra&&!/POR PAGAR|faltam/.test(r.jan),'janeiro: '+r.jan);
for(const k of['s','st'])L.ok(q(r[k].d.tes,2)&&r[k].d.rsv==15&&q(r[k].d.FS,4.016),'sem escolha não ficou no Tesouro: '+J(r[k].d));
L.ok(/Sobram US\$\s2,00/.test(r.s.t)&&/Ficar no Tesouro/.test(r.s.t),'Resumo sem a escolha: '+r.s.t);
L.ok(r.sf.d.tes==0&&q(r.sf.d.FS,6.024)&&/Fundo Soberano−US\$\s2,00/.test(r.sf.rel),'Fundo: '+J(r.sf));L.ok(r.sd.d.tes==0&&q(r.sd.a.d-r.sd.d.d,r.st.a.d-r.st.d.d+2)&&/Dívida amortizada−US\$\s2,00/.test(r.sd.rel),'dívida: '+J(r.sd));
for(const k of['s','sf','sd'])L.ok(!/Outros movimentos/.test(r[k].rel),'o relatório não fecha: '+r[k].rel);L.ok(r.marca[0]=='t'&&/201, 162, 74/.test(r.marca[1]),'a escolha não se vê marcada: '+r.marca);L.ok(r.volta=='t','a escolha passou para o mês seguinte');
L.ok(/Em atraso: US\$\s800\smilhões há 2 meses/.test(r.tes),'atraso num sítio só: '+r.tes);L.ok(r.at.d.px==0&&/US\$\s800\smilhões/.test(r.at.t)&&/Sobram US\$\s1,20/.test(r.at.t)&&q(r.at.d.FS,5.2*1.004),'atraso primeiro: '+J(r.at));
L.ok(r.at2.p=='nova0.20'&&!/Sobram/.test(r.at2.t)&&r.at2.d.rsv==15,'ordem do atraso: '+J(r.at2));
L.ok(/Faltam US\$/.test(r.v.t)&&/Reserva: /.test(r.v.t)&&!/Prestígio/.test(r.v.t+r.ctx+r.rtx+r.cr.t+r.mr.t+r.gr.t)&&r.v.a.rsv==15&&r.v.n==0,'visita: '+J(r.v));L.ok(r.vn[0].rsv==15&&r.vn[0].tes==.01&&!r.vn[1]&&!r.vn[2],'voltar atrás: '+J(r.vn));
L.ok(r.vd[0].rsv==15&&q(r.vd[0].px,.05)&&r.vd[1]==1,'por pagar: '+J(r.vd));L.ok(q(r.vr[0].rsv,14.95)&&r.vr[0].px==0&&r.vr[1]==1&&r.vr[2]==1&&q(r.vr[3],.05)&&r.vr[4],'com Reserva: '+J(r.vr));
L.ok(J(r.x1)=='{"L":[0.1],"tes":0,"saiu":0.1,"px":0,"u":1,"rb":0.1}','faltam 100, saem 100: '+J(r.x1));L.ok(r.x2.saiu==1.227&&!r.x2.tes&&!r.x2.px&&r.x2.L.length==1,'ao milhão: '+J(r.x2));L.ok(r.x3.saiu==.03&&q(r.x3.px,.07)&&!r.x3.tes,'Reserva curta: '+J(r.x3));L.ok(!r.x4.saiu&&q(r.x4.px,.1)&&!r.x4.u&&!r.x5.L.length&&q(r.x5.px,.1)&&!r.x6.L.length,'sem usar: '+J([r.x4,r.x5,r.x6]));
L.ok(!r.c0&&q(r.c1[0],.1)&&q(r.c1[1],0)&&!r.c1[2]&&r.c1[3]==60&&/faltam US\$\s100\smilhões/.test(r.ctx),'Reserva nas Finanças: '+J([r.c0,r.c1,r.ctx]));L.ok(!r.aj,'a frase da ajuda voltou');L.ok(!r.mes[0]&&r.mes[1],'meses com a Reserva: '+r.mes);if(process.env.VER)console.log('perguntas por mês, máximo e média:',r.mes);
L.ok(r.v0&&r.v1[0].rsv==15&&q(r.v1[0].tes,.94)&&!r.v1[2],'sem Reserva ou com dinheiro: '+J([r.v0,r.v1]));
L.ok(r.cr.a.rsv==15&&r.cr.d.rsv<15&&r.cr.d.px==0&&!r.cr.p,'Conselho com Reserva: '+J(r.cr));L.ok(r.cn.d.rsv==15&&r.cn.p==1&&/assunto 1/i.test(r.cn.q),'Conselho, voltar atrás: '+J(r.cn));L.ok(r.cd.d.rsv==15&&r.cd.d.px>0&&!/Voltar atrás/.test(r.cd.t)&&!r.cd.p,'Conselho delegado: '+J(r.cd));
L.ok(r.mr.a.rsv==15&&r.mr.de==30&&q(r.mr.d.rsv,14.86)&&r.mr.de2==35&&!r.mr.p,'tropas: '+J(r.mr));L.ok(r.mn.d.rsv==15&&r.mn.de2==30&&r.mn.p==1,'tropas, voltar atrás: '+J(r.mn));
L.ok(r.gr.a.rsv==15&&q(r.gr.d.rsv,14.95)&&r.gr.v2==70&&r.gr.u&&!r.gr.p,'compromisso: '+J(r.gr));L.ok(r.gn.d.rsv==15&&r.gn.v2==60&&!r.gn.u&&r.gn.p==1,'compromisso, voltar atrás: '+J(r.gn));
L.ok(!r.p1&&r.pv.join()=='0,1','pedido de explicações suspenso: '+r.p1+' '+r.pv);L.ok(r.exc[1].g>r.exc[1].l+.1&&/Pagaste\|+US\$\s\S+/.test(r.exc[0])&&/Gasto deste mês\|+US\$\s/.test(r.exc[0])&&/Limite do Orçamento\|+US\$\s3,(19|2)/.test(r.exc[0]),'gasto e limite no relatório: '+J(r.exc));L.ok(q(r.gul.g,3.2)&&Math.abs(r.gul.l-3.2)<.02,'gasto do mês com atraso antigo: '+J(r.gul));
L.ok(/Firme/.test(r.as)&&/subiu/.test(r.as)&&/desceu/.test(r.as)&&!/61|width|−6|\+3/.test(r.as),'cartão da Assembleia: '+r.as);L.ok(!/Assembleia[^·<]*[+−]\d|\+5/.test(r.asr),'receber deputados: '+r.asr);L.ok(/Apoio na AssembleiaFirme/.test(r.fi)&&!/61%/.test(r.fi),'Finanças mostra o apoio');L.ok(!/Assembleia −/.test(r.fd),'Fundo: '+r.fd);L.ok(!/61/.test(r.prop)&&!/−6/.test(r.lg),'proposta: '+r.prop+r.lg);
L.ok(/Apoio na Assembleia, depois do voto\s*64%/.test(r.voto),'resultado da votação: '+r.voto);L.ok(r.cad[0]==-6&&/−6\)/.test(r.cad[1]),'pedido caducado: '+J(r.cad));L.ok(J(r.gv)=='[0.4,1,false]'&&J(r.gv2)=='[0,null,0]','gravação: '+J([r.gv,r.gv2]));L.ok(r.larg<=360,'mais largo que o telemóvel: '+r.larg);
L.fim('fecho','sobra, Reserva, atraso, duodécimo, Assembleia e posse')})()
