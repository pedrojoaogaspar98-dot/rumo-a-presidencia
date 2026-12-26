// O ministro das Finanças diz uma vez que a receita cobre as contas, e uma vez que deixou de cobrir, ao fim de três meses seguidos.
const L=require('./lib');(async()=>{const b=await L.navegador();const{p,errs}=await L.pagina(b,{viewport:{width:320,height:568}});
await L.partido(p);await p.click('#go');L.ok(await L.ateMandato(p),'não chegou ao mandato');
const r=await p.evaluate(()=>{const o={},R0=ogRec;dpz=0;dsc=0;dex=0;
// d = receita menos contas, mês a mês; devolve os avisos e o mês em que saem
const corre=(d,ini)=>{COB=cobN();const q=[];d.forEach((x,k)=>{i=(ini||1)+k;ENT=[["Petróleo",3+x],["Evento mundial",5]];cobFecho({s:3-DVB+dvm()});i++;const z=cobQ();if(z)q.push(z+'@'+i)});return q.join(' ')};
const A=.1,F=-.1;
o.nunca=corre([F,F,F,F,F,F]);o.dois=corre([A,A,F,A,A,F]);o.sim=corre([A,A,A,A,A,A,A]);o.igual=corre([0,0,0]);
o.volta=corre([A,A,A,F,F,A,F,F,F,F,F]);o.uma=corre([A,A,A,F,F,F,A,A,A,F,F,F]);o.jan=(()=>{COB=cobN();i=0;ENT=[["Petróleo",9]];cobFecho({s:3});return COB.n})();
// adiar a prestação à banca não faz a receita cobrir
dpz=1;o.adia=corre([-.5,-.5,-.5,-.5]);dpz=0;
// passa pela agenda, sobrevive a gravar, diz os números e não mexe em nada
const cena=(d,n)=>{gs='tabs';BUSY=0;corre(d);tes=9;PXP=[];OGL=-1;pend=[];oge();const k=pend.filter(f=>f.oq==n).length;SCH=[];schedDecs();save();COB=cobN();SCH=[];load();const e=SCH.filter(x=>x.q==n).length,m=cobQ();gs='tabs';pend=[()=>{}];cobEv(+n[1]);const t=box.innerText.replace(/\u00a0/g,' '),l=document.documentElement.scrollWidth,a=[pres,OAP,op,tes,dyUsed].join();box.querySelector('[data-r="2"]').click();return{k,e,m,t,l,nada:a==[pres,OAP,op,tes,dyUsed].join(),fila:pend.length}};
o.c1=cena([A,A,A],'c1');o.c2=cena([A,A,A,F,F,F],'c2');
// jogos antigos
save();const j=JSON.parse(localStorage.rp_save);delete j.COB;localStorage.rp_save=JSON.stringify(j);load();o.velho=JSON.stringify(COB);
return o});
errs.forEach(x=>L.ok(0,x));const E=(k,v)=>L.ok(r[k]===v,k+': '+r[k]+', esperado '+v);
E('nunca','');E('dois','');E('sim','c1@4');E('igual','c1@4');E('volta','c1@4 c2@10');E('uma','c1@4 c2@7');E('jan',0);E('adia','');E('velho','{"n":0,"e":[],"s":[],"c":null,"r":null}');
for(const[k,frase,n,x]of[['c1','«Senhor Presidente, pela primeira vez, a receita cobre as contas.»','De fevereiro a abril','US$ 9,30 mil milhões'],['c2','«Senhor Presidente, a receita deixou de cobrir as contas.»','De maio a julho','US$ 8,70 mil milhões']]){const c=r[k];
L.ok(c.k==1&&c.e==1&&c.m==k,k+' não entra na agenda ou perde-se ao gravar: '+JSON.stringify(c));L.ok(c.t.includes('O ministro das Finanças: '+frase)&&c.t.includes(n)&&c.t.includes(x)&&c.t.includes('US$ 9,00 mil milhões'),k+' texto: '+c.t);
L.ok(c.nada&&c.fila==0&&c.l<=320,k+' mexe em alguma coisa, não fecha ou sai do ecrã: '+JSON.stringify(c))}
await b.close();L.fim('contas','a receita cobre as contas: um aviso ao fechar, um ao reabrir')})()
