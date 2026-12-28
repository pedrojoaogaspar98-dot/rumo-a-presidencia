// Um só dinheiro: a conta das Finanças fecha, o Orçamento autoriza sem criar receita, o corte cai primeiro no desperdício, os quatro sinais do Tribunal de Contas, nada fica em «Outros movimentos» e os jogos antigos.
const L=require('./lib');(async()=>{const b=await L.navegador();const{p,errs}=await L.pagina(b,{viewport:{width:360,height:640}});
await L.partido(p);await p.click('#go');L.ok(await L.ateMandato(p),'não chegou ao mandato');
const r=await p.evaluate(()=>{const o={abre:tes,custo:EL.custo||0},soma=x=>Object.keys(DGD).reduce((a,k)=>a+dgCalc(k)[x],0),txt=h=>h.replace(/<[^>]+>/g,'|');
const limpa=m=>{pend=[];PXP=[];TB=[];GRV={};wmod={t:''};ESC={};mv=null;prm=null;mc=0;i=m;M.forEach(x=>{s[x[0]]=60});P.forEach(x=>pv[x[0]]=60);op=20;pres=60;OGE=OG0;OGN=null;OGP=null;TCO=null;tes=3;rsv=15;ec.i=8;dex=0;dyUsed=0;MLOG=[];ASR=[];OAP=65;initDays();gs='tabs';BUSY=0};
// 1. composição: dívida + ministérios + imprevistos dão o Orçamento, e as contas certas não passam das duas primeiras
limpa(4);const f=fluxo();o.comp=[Math.abs(DVB+MBASE()+IMP-OGE/12),f.s,f.sai.slice(0,3).map(x=>x[0]).join('|'),Math.abs([0,1,2,3].reduce((a,g)=>a+folG(g),0)-f.sai[0][1])];
// 2. a receita não segue o Orçamento, as verbas sim
const e0=fluxo().e,v0=MBASE();OGE=OG0*1.1;o.rec=[fluxo().e-e0,MBASE()-v0];OGE=OG0*.95;o.rec.push(fluxo().e-e0,MBASE()-v0);
// 3. o corte cai primeiro no desperdício, e um corte maior já chega ao funcionamento
const c=q=>{OGE=OG0*q;const x=[soma('V'),soma('lost'),soma('fu')+soma('inf')];OGE=OG0;return x};o.c0=c(1);o.c5=c(.95);o.c10=c(.9);o.m5=c(1.05);
// 4. o que ficou por pagar não chega aos ministérios; a previsão da Revisão não conta com isso
o.ch=[chega()];PXP=[{n:FUN,a:.5,m:i,f:0}];o.ch.push(chega(),soma('fu')+soma('inf'),Object.keys(DGD).reduce((a,k)=>a+dgCalc(k,1).fu+dgCalc(k,1).inf,0));PXP[0].m=i-1;o.ch.push(chega());
// 5. a conta das Finanças fecha em vários dias e meses: há + entra − paga = falta ou sobra
o.conta=[];const num=x=>{const n=parseFloat(x.replace(/[^\d,]/g,'').replace(',','.'));return/mil\smilhões/.test(x)?n:/milhões/.test(x)?n/1000:n/1e6};
for(const[m,t,d,px]of[[0,3.14,1,0],[4,.6,1,0],[4,2,20,.3],[7,.1,29,0],[9,5,12,.8]]){limpa(m);tes=t;if(px)PXP=[{n:'x',a:px,m:m-1,f:0}];SCH.forEach(e=>{if(e.d<d)e.done=1});dy=d;tab='mi';openMi('fi','gab');const C=$('mi').querySelector('.fic'),B=[...C.querySelectorAll('.fil')].map(x=>[x.querySelector('span').innerText,x.querySelector('b').innerText]);let S=0,F=null;
for(const[a,v]of B){if(/^(Falta|Sobra|No fim)/.test(a)){F=/^Falta/.test(a)?-num(v):/^No fim/.test(a)?0:num(v);break}if(!v)continue;S+=/^−/.test(v)?-num(v):num(v)}o.conta.push([S,F,livre(),B.length])}
o.fin=$('mi').innerText;o.larg=document.documentElement.scrollWidth;
// 5b. imprevistos com dinheiro: gastar baixa a linha, o livre só se mexe quando ela acaba; cores e textos de zero, sobra e falta
const fim=(m,t,g)=>{limpa(m);RB={p:pres,o:op,a:appr(),t:tes};tes=0;tes=t-livre();g.forEach(v=>pagaG(v,'x'));tab='mi';openMi('fi','gab');const R={};[...$('mi').querySelector('.fic').querySelectorAll('.fil')].forEach(x=>{const e=x.querySelector('b');R[x.querySelector('span').innerText.split('\n')[0]]=[e.innerText.replace(/\u00a0/g,' '),e.style.color]});return[R['Sobra no fim do mês']||R['No fim do mês']||R['Falta para fechar o mês'],R['Fica para imprevistos'],R['Livre']].map(x=>x?x.join(' '):'')};
o.im=[fim(0,.16,[]),fim(0,.16,[.05]),fim(0,.16,[.16]),fim(0,.16,[.2]),fim(4,1,[]),fim(4,1,[.05]),fim(4,1,[.05,.2])];
limpa(0);{const w=WHYL;tab='mi';openMi('fi','gab');o.fev=[$('mi').innerText.replace(/\u00a0/g,' '),fm(proxEnt().reduce((a,x)=>a+x[1],0)).replace(/\u00a0/g,' ')];WHYL=w}
// 6. ecrãs do Orçamento: cada opção mostra o dinheiro antes; não há −10%
limpa(9);ogeP(0);o.op=[...box.querySelectorAll('[data-v]')].map(x=>x.dataset.v).join();o.pt=box.innerText;OGN=OG0*1.05;i=11;OGP={y:0,a:5,v:1,r:{t:'Aprovado',L:[]}};ogeI();o.pi=box.innerText;
// 6b. a conta dos imprevistos fecha à vista; palavras sem números; o corte não dá prémio de satisfação
{const N=x=>{const n=parseFloat(x.replace(',','.'));return/mil\smilhões/.test(x)?n:n/1000},conta=(q,d)=>{limpa(9);OGE=OG0*q;dex=d;ogeP(0);const T=box.innerText.replace(/\u00a0/g,' '),m=T.match(/São US\$ (.*?) por mês: (.*?)\.(?=\s)/),v=[...m[2].matchAll(/US\$ ([\d,]+ (?:mil )?milhões)/g)].map(x=>N(x[1]));return[N(m[1]),v.reduce((a,b)=>a+b,0),v.length,/verba para imprevistos/.test(m[2]),Math.abs(OGE/12-N(m[1]))]};
o.og=[conta(1,0),conta(.95,0),conta(.9025,0),conta(1.1,0),conta(1,.04)];
const linhas=()=>[...box.querySelectorAll('[data-v]')].map(b=>b.querySelectorAll('.ogl')[1].innerText);
// ministros iguais em todas as corridas: a linha do corte depende do desperdício de cada casa
Object.keys(DGD).forEach(k=>{if(MN[k]){MN[k].c=MN[k].l=62}else{const d=dg(k);d.mc=d.ml=62}});
limpa(9);ogeP(0);o.pal=[linhas(),box.innerText,document.documentElement.scrollWidth];OGE=OG0*.95;ogeP(0);o.pal.push(linhas()[0],Math.abs(OGE-OG0*.95));
const W=q=>{OGE=OG0*q;const z=Object.keys(DGD).map(k=>{const c=dgCalc(k,1);return[c.W,c.Wn]});OGE=OG0;return z};const a=W(1),b=W(.95),c=W(.9025),e=W(1.1);
o.wn=[a.every((x,k)=>x[0]==x[1]&&Math.abs(x[1]-b[k][1])<1e-9&&Math.abs(x[1]-c[k][1])<1e-9),e.every(x=>x[0]==x[1]),b.some((x,k)=>x[0]<a[k][0]-.03)];
// uma auditoria continua a contar, com ou sem corte
OGE=OG0*.95;const w0=dgCalc('sa').Wn;dg('sa').wr=.05;o.wn.push(+(w0-dgCalc('sa').Wn).toFixed(3));dg('sa').wr=0}
// 7. os quatro sinais, trimestre a trimestre
const ano=(g,resp)=>{limpa(0);const q=[];for(let m=0;m<12;m++){i=m;const z=tcQ();if(z){tcEv(+z[1]);q.push(z+'@'+m);if(!/Prestígio|perde|Assembleia [−-]/.test(box.innerText)===false)o.castigo=1;const b=box.querySelector('[data-r="'+(z=='t2'?resp:2)+'"]');if(!b)throw Error(z);pend=[()=>{}];const p0=[pres,OAP];b.click();if(p0.join()!=[pres,OAP].join())o.clique=1}if(m==10){const a=OAP;q.push('voto'+tcVoto()+','+tcVoto())}GUL={m,g:g(m),l:gasL()};tcFecho()}i=12;q.push('jan:'+tcQ());return q.join(' ')};
o.t0=ano(()=>3.3,1);o.t1=ano(()=>3.5,1);o.t2=ano(()=>3.5,0);o.t3=ano(m=>m<3?3.6:3.2,1);o.t4=ano(m=>m<9?3.5:1,0);o.t5=ano(m=>m<6?3.3:4,0);
// o dia conta quando se vai explicar
limpa(6);TCO={y:0,m0:0,g:21,l:20,t:2,r:null,v:0};dyUsed=0;tcEv(2);box.querySelector('[data-r="1"]').click();o.dia=[dyUsed,TCO.r];
// 8. todo o dinheiro que sai ou entra tem nome no relatório e conta para o Orçamento
limpa(4);RB={p:pres,o:op,a:appr(),t:tes};const g0=PAIDM;pagaG(.05,'Deslocação à província');pagaG(.2,'Desvios de verbas');pagaG(.1,'Auditoria');entraD('Investimento estrangeiro',.2);o.mx=[RB.mx,PAIDM-g0];
// 9. gravações
limpa(6);TCO={y:0,m0:0,g:20,l:19,t:1,r:null,v:0};save();TCO=null;OGE=1;load();o.g=[OGE,TCO&&TCO.g];
const velho=(oge,ogn,ogp,sch)=>{limpa(6);save();const j=JSON.parse(localStorage.rp_save);delete j.UMD;delete j.TCO;j.OGE=oge;j.OGN=ogn;j.OGP=ogp;j.ODL=[{m:3,v:.1,a:10,y:2028}];j.SCH=j.SCH.concat(sch||[]);localStorage.rp_save=JSON.stringify(j);load();const z=[+OGE.toFixed(3),OGN==null?null:+OGN.toFixed(3),OGP&&OGP.a,TCO,SCH.filter(e=>e.y=='d').length];save();load();z.push(+OGE.toFixed(3));return z};
o.v1=velho(36.4,null,null);o.v2=velho(32.76,32.76,{y:0,a:-10});o.v3=velho(40.04,null,null,[{k:'asb',y:'d',d:2,hid:1,x:{v:.1}}]);
o.semNovo=typeof ODL;return o});
errs.forEach(x=>L.ok(0,x));const J=JSON.stringify,q=(a,b,e)=>Math.abs(a-b)<(e||1e-6);
L.ok(r.abre>=3.36-.2&&r.abre<=3.36+1e-9&&q(r.abre+r.custo,3.36),'Disponível inicial: '+r.abre+' '+r.custo);
{const Z='rgb(176, 122, 18)',V='rgb(23, 138, 82)',M='rgb(208, 58, 49)',U=x=>'US$ '+x+' milhões';const E=[[U(160)+' '+V,U(160)+' ','US$ 0 '+Z],[U(110)+' '+V,U(110)+' ','US$ 0 '+Z],['Não sobra nada '+Z,'US$ 0 ','US$ 0 '+Z],[U(40)+' '+M,'',''],[null,U(160)+' ',U(840)+' '+V],[U(950)+' '+V,U(110)+' ',U(840)+' '+V],[U(750)+' '+V,'US$ 0 ',U(750)+' '+V]];E.forEach((e,k)=>e.forEach((x,j)=>L.ok(x==null||r.im[k][j]==x,'imprevistos, caso '+k+': '+J(r.im[k]))))}
L.ok(r.fev[0].includes('Cerca de '+r.fev[1]+' por mês a partir de fevereiro, varia com o petróleo'),'receita esperada: '+r.fev);
L.ok(q(r.comp[0],0)&&q(r.comp[1],3.2)&&/^Salários\|Pagamento da dívida.*\|Funcionamento e obras$/.test(r.comp[2])&&q(r.comp[3],0),'composição: '+J(r.comp));
L.ok(q(r.rec[0],0)&&q(r.rec[2],0)&&r.rec[1]>.3&&r.rec[3]<-.1,'o Orçamento mexe na receita: '+J(r.rec));
L.ok(r.c0[0]-r.c5[0]>.16&&r.c0[1]-r.c5[1]>(r.c0[2]-r.c5[2])*2&&r.c0[2]-r.c10[2]>(r.c0[2]-r.c5[2])*2&&r.m5[2]>r.c0[2],'o corte não cai primeiro no desperdício: '+J([r.c0,r.c5,r.c10]));
L.ok(r.ch[0]==1&&r.ch[1]<.6&&r.ch[2]<r.ch[3]*.6&&r.ch[4]==1,'verba por pagar: '+J(r.ch));
for(const[S,F,l,n]of r.conta)L.ok(F!=null&&q(S,F,.012)&&q(F,l,.006),'a conta das Finanças não fecha: '+J([S,F,l,n]));
for(const x of['As contas de','Disponível hoje','Orçamento do Estado de','Verba para imprevistos','Autorizado pela Assembleia','Dívida do Estado','em percentagem do PIB','Peso da prestação'])L.ok(r.fin.includes(x),'falta nas Finanças: '+x);
L.ok(!/Origem do Disponível|Pensões|POR PAGAR|undefined|NaN/.test(r.fin)&&r.larg<=360,'texto antigo nas Finanças ou ecrã largo: '+r.larg);
L.ok(r.op=='-5,0,5,10'&&(r.pt.match(/A pagar por mês/g)||[]).length==4&&/petróleo e dos impostos/.test(r.pt),'proposta: '+r.pt);
for(const x of r.og)L.ok(q(x[0],x[1],.0051)&&x[3]&&x[4]<.0051,'a conta dos imprevistos não fecha à vista: '+J(r.og));L.ok(r.og[4][2]==3&&r.og[0][2]==2,'dívida já abatida: '+J(r.og));
L.ok(J(r.pal[0])==J(['Corta sobretudo desperdício. Os deputados aplaudem.','Os ministérios ficam como estão.','Mais meios para serviços e obras. Os deputados torcem o nariz.','Muito mais meios. Os deputados podem exigir obras em troca.'])&&r.pal[1].includes('O voto depende do apoio que tens e do ambiente deste ano.')&&!/Não propor/.test(r.pal[1])&&r.pal[2]<=360,'palavras da proposta: '+J(r.pal));
L.ok(r.pal[3]=='Serviços mais fracos. Os deputados aplaudem.'&&r.pal[4]<1e-9,'segundo corte: '+J(r.pal.slice(3)));
L.ok(r.wn[0]&&r.wn[1]&&r.wn[2]&&r.wn[3]==.05,'o corte dá prémio de satisfação: '+J(r.wn));
L.ok(/Verba para imprevistos/.test(r.pi)&&/não é dinheiro novo/.test(r.pi),'promulgação: '+r.pi);
L.ok(r.t0=='voto0,0 jan:','quem cumpre: '+r.t0);L.ok(r.t1=='t1@3 t2@6 t3@9 voto-4,0 jan:t1','quem respondeu: '+r.t1);L.ok(r.t2=='t1@3 t2@6 t3@9 voto-8,0 jan:t1','quem ignorou: '+r.t2);
L.ok(r.t3=='t1@3 t2@6 voto0,0 jan:'||r.t3=='t1@3 voto0,0 jan:','quem corrigiu: '+r.t3);L.ok(/t3@9/.test(r.t4)&&/voto0,0/.test(r.t4),'quem corrigiu antes do voto: '+r.t4);L.ok(r.t5=='t1@9 voto0,0 jan:t1','sem ameaça não há consequência: '+r.t5);
L.ok(!r.clique&&!r.castigo,'o sinal castiga no clique ou mostra o castigo');L.ok(r.dia[0]&&r.dia[1]==1,'explicar não gasta o dia: '+r.dia);
L.ok(q(r.mx[0]['Viagens e diplomacia'],-.05)&&q(r.mx[0]['Desvios e escândalos'],-.2)&&q(r.mx[0]['Auditorias'],-.1)&&q(r.mx[0]['Investimento estrangeiro'],.2)&&q(r.mx[1],.35),'dinheiro sem nome: '+J(r.mx));
L.ok(q(r.g[0],40.32)&&r.g[1]==20,'gravação: '+J(r.g));L.ok(J(r.v1)=='[40.32,null,null,null,0,40.32]'&&J(r.v2)=='[38.304,38.304,-5,null,0,38.304]'&&J(r.v3)=='[43.96,null,null,null,0,43.96]','jogos antigos: '+J([r.v1,r.v2,r.v3]));L.ok(r.semNovo=='undefined','ODL voltou');
await b.close();L.fim('dinheiro','a conta fecha, o Orçamento autoriza, o corte cai no desperdício e os quatro sinais')})()
