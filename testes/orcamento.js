// Orçamento e Assembleia: outubro a abril a jogar os dias a sério, cada custo ligado ao pedido, obras aceites, recusadas e com Reserva, −5%, receber deputados, bloqueio e gravações.
const L=require('./lib');(async()=>{const b=await L.navegador();
const abre=async()=>{const{p,errs}=await L.pagina(b,{viewport:{width:360,height:640}});await L.partido(p);await p.click('#go');L.ok(await L.ateMandato(p),'não chegou ao mandato');return{p,errs}};
// 1. o ano inteiro, com um pedido e uma resposta aos deputados
const corre=async(nome,apoio,pede,obras)=>{const{p,errs}=await abre();
await p.evaluate(()=>{i=9;OGL=-1;OGP=null;OGN=null;OGS=[];SCH=[];MLOG=[];pend=[];initDays();newMonth();OGH={y:0,h:0};plan();window.REG=[]});const V=[];const t0=Date.now();let guardou=0;
while(Date.now()-t0<80000){const st=await p.evaluate(a=>{M.forEach(m=>s[m[0]]=60);P.forEach(q=>pv[q[0]]=60);op=20;mc=0;OCUP='';ESC={};Object.values(OCX).forEach(x=>x.l=95);MN.de.l=95;if(i<11&&!(OGP&&OGP.v))OAP=a;tes=Math.max(tes,4);const e=SCH.find(x=>x.st==1&&x.fn===pend[0]);
MLOG.forEach(x=>{const z=i+'|'+x.t;if(!REG.includes(z))REG.push(z)});
if(gs!='tabs'||i>=16)return{fim:1};if($('pzu')){$('pzu').click();return{}}if(BUSY)return{};
if(pend.length){if(e&&/^[ct]\d/.test(e.q)){/* os avisos do ministro das Finanças e do Tribunal de Contas dependem do que se gastou e do petróleo, não são passos do Orçamento */pend[0]();let x=box.querySelector('[data-r="2"]');x||=box.querySelector('[data-r="1"]');if(!/ministro das Finanças|Tribunal de Contas/.test(box.innerText)||!x)return{q:e.q,m:i,t:box.innerText,larg:0};x.click();return{}}
if(e&&e.q){tab='dec';vw();scrollTo(0,0);pend[0]();return{q:e.q,m:i,t:box.innerText,larg:document.documentElement.scrollWidth}}
pend.shift();syncDec();return{}}
const d=diasM(i);dy<d?goTo(d):fechar();return{}},apoio);
if(st.fim)break;if(!st.q){await p.waitForTimeout(8);continue}
V.push(st);L.ok(st.larg<=360,nome+': ecrã '+st.q+' mais largo que o telemóvel: '+st.larg);L.ok(!/undefined|NaN/.test(st.t),nome+': '+st.t);await p.waitForTimeout(L.captura.length&&process.env.CAPTURAS?700:0);await L.captura(p,'orc-'+nome+'-'+st.q+V.length);
if(st.q=='p')L.ok(!/apoio de|precisas|(?<!,)\b(44|54|64)\b/.test(st.t),nome+': a proposta mostra a conta: '+st.t);
if(st.q=='v'&&!guardou){guardou=1;const g=await p.evaluate(()=>{const g0=OGP.r.g;save();load();gs='tabs';rearm();const x=pend.find(f=>{f();return/Assembleia Nacional/.test(box.innerText)});if(!x)return 0;const o0=OAP;OAP=5;x();const r=OGP.r.g===g0;OAP=o0;pend=[x];return r?2:1});L.ok(g==2,nome+': gravar ou redesenhar repete a votação ('+g+')')}
await p.evaluate(([v,o])=>{if($('og')){if(v=='nao'){/* jogo guardado de quando se podia não propor */if($('ogn'))throw Error('voltou o botão de não propor');OGP={y:0,no:1};pend.shift();refresh()}else{box.querySelector('[data-v="'+v+'"]').click();$('og').click()}}else{const x=box.querySelector('[data-o="'+o+'"]');if(x){x.click();tab='dec';vw()}else $('nx').click()}},[pede,obras])}
const f=await p.evaluate(()=>({i,OGE,OGS,OAP,R:OGP&&OGP.r,REG,ASR}));errs.forEach(x=>L.ok(0,nome+': '+x));await p.close();return{q:V.map(v=>v.q+v.m).join(),t:V.map(v=>v.t),reg:f.REG.join('\n'),...f}};
const [a,rec,z,c,rj,n]=await Promise.all([corre('mais',70,10,1),corre('recusa',55,10,0),corre('igual',60,0,0),corre('corta',60,-5,0),corre('rejeita',25,10,0),corre('nao',65,'nao',0)]);
for(const[x,q]of[[a,'p9,v10,v10,i11'],[rec,'p9,v10,v10,i11'],[z,'p9,v10,i11'],[c,'p9,v10,i11'],[rj,'p9,v10,i11'],[n,'p9,i11']]){L.ok(x.q==q,'passos: '+x.q+' em vez de '+q);L.ok(x.i==16,'não chegou a maio: '+x.i)}
const D=x=>x.R.L.map(q=>q.join(' ')).join(' | ');
L.ok(a.R.t=='Aprovado'&&Math.abs(a.OGE-44.352)<.01&&/Obras que os deputados pediram −US\$/.test(D(a))&&/pelo aumento −12/.test(D(a))&&!/Dívida/.test(D(a)),'+10% aceite: '+a.OGE+' '+D(a));
L.ok(/Pediste \+10%:.*obras/i.test(a.reg)&&!/Apoio na Assembleia/.test(a.reg)&&!/ívida do Orçamento/.test(a.reg),'os custos não aparecem no registo com a causa');
L.ok(a.ASR.some(x=>/Pediste \+10%/.test(x.c))&&a.OGS.join()=='2027','causa ou memória em falta');
L.ok(rec.R.t=='Aprovado com corte'&&rec.OGE<44.3&&/por recusares as obras −4/.test(D(rec))&&/Corte dos deputados/.test(D(rec)),'recusa: '+D(rec));
L.ok(z.R.t=='Aprovado'&&Math.abs(z.OGE-40.32)<1e-9&&/^Apoio na Assembleia, por não pedires mais \+3 \| Apoio na Assembleia, depois do voto \d+%$/.test(D(z)),'mesmo valor: '+D(z)+z.OGE);
L.ok(Math.abs(c.OGE-38.304)<.01&&!/exemplo|ívida/.test(D(c))&&c.ASR.some(x=>x.m==11&&x.d>9&&/entrou em vigor/.test(x.c)),'−5%: '+D(c)+c.OGE);
L.ok(rj.R.t=='Rejeitado'&&Math.abs(rj.OGE-38.304)<.01,'rejeitado: '+D(rj)+rj.OGE);L.ok(Math.abs(n.OGE-40.32)<1e-9,'sem proposta: '+n.OGE);
// 2. regras isoladas
const{p,errs}=await abre();const r=await p.evaluate(()=>{const o={};const lim=()=>{pend=[];OGP=null;OGN=null;OGE=OG0;TCO=null;ASR=[];OGS=[];OAP=60;dyUsed=0;i=10;tes=4;rsv=15;MLOG=[];OGH={y:0,h:0};tab='dec'};
lim();ADR=-9;asRec();o.r1=[OAP,dyUsed,ADR];dyUsed=0;asRec();o.r2=OAP;i=11;dyUsed=0;asRec();o.r3=OAP;i=13;dyUsed=1;asRec();o.r4=OAP;
lim();OGS=[2026];OGP={y:0,a:5};ogeV();o.cansa=[OGP.r.f,OGP.r.g,box.innerText];ogeDec(1);o.cL=OGP.r.L.map(x=>x.join(' ')).join('|');o.seq=OGS.length;
lim();OAP=60;OGP={y:0,a:10};tes=.05;ogeV();box.querySelector('[data-o="1"]').click();o.pergunta=[box.innerText,rsv];box.querySelector('[data-o="0"]').click();o.volta=[rsv,OGP.v||0];box.querySelector('[data-o="1"]').click();box.querySelector('[data-o="1"]').click();o.paga=[+tes.toFixed(3),+rsv.toFixed(3),OGP.r.cp,OGP.r.t];
lim();OAP=60;OGP={y:0,a:10};tes=.05;rsv=0;ogeV();box.querySelector('[data-o="1"]').click();o.semd=OGP.v||0;
// o apoio de quem corta só chega quando o corte entra em vigor, uma vez; o do quarto ano não dá nada, e o jogo guardado antigo não o recebe duas vezes
o.ex=[];for(const m of[10,22,34,46]){lim();i=m;OAP=60;OGP={y:Math.floor(m/12),a:-5};OGH={y:OGP.y,h:0};ogeV();const z=[OAP-60];save();load();i=m+1;ogeEx();z.push(OAP-60);ogeEx();z.push(OAP-60);i=m-1;ogeP(OGP.y);z.push(/aplaudem/.test(box.innerText)?1:0);o.ex.push(z.join())}lim();i=11;OAP=70;OGP={y:0,a:-5,v:1,r:{t:'Aprovado',L:[]}};ogeEx();o.ex.push(OAP);
// o corte dos deputados tem o mesmo chão que o do Presidente; o relatório do Tribunal de Contas pesa uma vez
lim();OAP=33;OGP={y:0,a:5};tes=9;OGH={y:0,h:-8};ogeV();ogeDec(0);o.chao=[OGP.r.t,OGN/OGE,OGP.r.g];lim();TCO={y:0,m0:0,g:36,l:30,t:3,r:0,v:0};OGP={y:0,a:0};ogeV();o.tc=[OAP];ogeV();o.tc.push(OAP);lim();TCO={y:0,m0:0,g:36,l:30,t:3,r:1,v:0};OGP={y:0,a:0};ogeV();o.tc.push(OAP);lim();TCO={y:0,m0:0,g:29,l:30,t:3,r:0,v:0};OGP={y:0,a:0};ogeV();o.tc.push(OAP);
lim();OAP=10;const m=Math.random;Math.random=()=>0;SCH=[];asMes();Math.random=m;const e=SCH.find(x=>x.k=='asb'&&x.y=='b');const f0=s.fi;if(e)asEv(e,5);o.blq=[!!e,s.fi-f0];lim();OAP=61;SCH=[];Math.random=()=>0;asMes();Math.random=m;o.sem=SCH.some(x=>x.k=='asb'&&x.y=='b');
lim();OGP={y:0,oil:'r',dist:'e',pr:80,tot:44.35};ogeV();o.velho=OGP.a;OGP={y:0,oil:'r',dist:'e',pr:80,tot:40,v:1,r:{c:{},o:60,a:'Aprovado'}};OGN=40;ogeV();o.velho2=box.innerText;
const lg0={ASR:[{m:1,d:3,c:'x'}],OGS:[2027],OGH:{y:0,h:2},ADR:4};ASR=lg0.ASR;OGS=lg0.OGS;OGH=lg0.OGH;ADR=lg0.ADR;save();ASR=[];OGS=[];OGH=null;ADR=0;load();o.grava=JSON.stringify({ASR,OGS,OGH,ADR})==JSON.stringify(lg0);
const j=JSON.parse(localStorage.rp_save);['ASR','OGS','OGH','ADR'].forEach(k=>delete j[k]);localStorage.rp_save=JSON.stringify(j);load();o.antigo=[ASR,OGS].every(x=>Array.isArray(x)&&!x.length)&&ADR==-9;return o});errs.forEach(x=>L.ok(0,x));await b.close();
L.ok(r.r1.join()=='65,1,10'&&r.r2==65&&r.r3==67.5&&r.r4==67.5,'receber deputados: '+[r.r1,r.r2,r.r3,r.r4]);
L.ok(r.cansa[0]==8&&r.cansa[1]==2&&/2026/.test(r.cansa[2])&&/já teres pedido mais em 2026/.test(r.cL)&&r.seq==2,'cansaço: '+r.cansa+r.cL);
L.ok(/Faltam US\$/.test(r.pergunta[0])&&r.pergunta[1]==15&&r.volta.join()=='15,0'&&r.paga[0]==0&&Math.abs(15-r.paga[1]-(r.paga[2]-.05))<1e-6&&r.semd==0,'Reserva: '+JSON.stringify([r.pergunta,r.volta,r.paga,r.semd]));
L.ok(r.ex.join('|')=='0,10,10,1|0,10,10,1|0,10,10,1|0,0,0,0|70','apoio do corte: '+r.ex.join('|'));L.ok(r.chao[0]=='Aprovado com corte'&&r.chao[1]>=.95-1e-9,'o corte dos deputados passa do chão: '+r.chao);L.ok(r.tc.join()=='55,55,59,63','relatório do Tribunal de Contas no voto: '+r.tc);
L.ok(r.blq[0]&&r.blq[1]<0&&!r.sem,'bloqueio: '+r.blq+r.sem);L.ok(r.velho==10&&/Aprovado/.test(r.velho2),'Orçamento a meio num jogo antigo');L.ok(r.grava&&r.antigo,'gravação');
L.fim('orcamento',[a,rec,z,c,rj,n].map(x=>x.OGE.toFixed(1)).join(' · '))})()
