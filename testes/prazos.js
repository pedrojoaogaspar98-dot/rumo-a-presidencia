// Prazos ditos por quem espera e notas: a data dita é mesmo o último dia, a frase não traz castigo, a ordem dos grupos é fixa e «Crítico» acabou.
const L=require('./lib');(async()=>{const b=await L.navegador();const{p,errs}=await L.pagina(b,{viewport:{width:360,height:640}});
await L.partido(p);await p.click('#go');L.ok(await L.ateMandato(p),'não chegou ao mandato');
const r=await p.evaluate(()=>{const o={ped:[],op:[],mau:[]},run=d=>{dy=d;for(const it=execDayG(d);;){let y=it.next();while(!y.done)y=it.next('n');break}};
const limpa=()=>{i=4;pend=[];SCH=[];MLOG=[];RQ={};mv=null;MVAN=0;VZ=[];PXP=[];tes=5;gs='tabs';tab='pnl';BUSY=0;ADV=null;dy=1;prm=null;DLV={};RQL={}};
const dia=t=>+(t.match(/até dia (\d+)/)||[])[1],ult=()=>MLOG.map(x=>x.t).join('|'),castigo=/[−+]\s?\d|%|mais caro|descontente|caduc|Prest[ií]gio|Prazo/i;
// um pedido por ministério: no dia dito ainda há resposta, no seguinte já não
for(const m of M){const k=m[0];limpa();RQ[k]={t:'x',c:.1,n:1};SCH=[{k:'dec',t:'r',rk:k,d:5,st:0,hid:1}];run(5);const t=ult(),d=dia(t),g=gabHtml();if(!/ministro d.* pede audiência: «Preciso de uma resposta até dia \d+\.»/.test(t)||castigo.test(t)||!g.includes('até dia '+d))o.mau.push(k+': '+t);
for(let x=6;x<=d;x++)run(x);const vivo=RQ[k].av!=null;run(d+1);o.ped.push(vivo&&RQ[k].av==null&&RQ[k].n==2)}
// cada jogada da oposição, às claras e às escondidas
for(const q of OPM)for(const hid of[false,true]){limpa();mv={t:q[0],fx:q[1],hid};MVDX=20;SCH=[{k:'opp',d:12,hid:1},{k:'oppw',d:19},{k:'oppx',d:20,hid:1}];run(12);const t=ult(),d=dia(t),g=gabHtml();if(!/porta-voz da oposição: «Se não nos ouvir até dia \d+, .+»/.test(t)||castigo.test(t)||!g.includes('até dia '+d)||(hid&&/rua|jornais|pára|Assembleia/.test(t)))o.mau.push(q[0]+': '+t);
for(let x=13;x<=d;x++)run(x);const vivo=!!mv;run(d+1);o.op.push(vivo&&!mv)}
// página do grupo com pedido adiado: sem o castigo anunciado
limpa();s.ed=s.cu=s.tu=45;RQ.ed={t:'x',c:.1,n:2,av:5,dl:13};SCH=[];o.gr=groupHtml(0).replace(/<[^>]+>/g,' ');
// ordem fixa e palavras
const ord=()=>[...popHtml().matchAll(/data-g="(\d)"/g)].map(x=>x[1]).join('');const s0={...s};o.ord=[];for(const x of[[5,90],[90,5],[50,50]]){M.forEach((m,j)=>s[m[0]]=x[j%2]);o.ord.push(ord())}Object.assign(s,s0);
o.no=[0,10,24,25,44,45].map(eT).join();o.pg=popHtml().replace(/<[^>]+>/g,' ');M.forEach(m=>s[m[0]]=10);o.pn=(renderPn(),document.body.innerText);o.ph=popHtml().replace(/<[^>]+>/g,' ');o.larg=document.documentElement.scrollWidth;return o});
errs.forEach(x=>L.ok(0,x));await b.close();
L.ok(!r.mau.length,'frase do prazo: '+r.mau.slice(0,3).join(' || '));L.ok(r.ped.every(x=>x)&&r.ped.length==15,'a data dita pelo ministro não é a verdadeira: '+r.ped);L.ok(r.op.every(x=>x)&&r.op.length==8,'a data dita pela oposição não é a verdadeira: '+r.op);
L.ok(!/caduc|adiares/.test(r.gr)&&/até dia 12/.test(r.gr),'página do grupo: '+r.gr);L.ok(r.ord.every(x=>x=='01234'),'a ordem dos grupos muda: '+r.ord);
L.ok(r.no=='Muito fraco · 0,Muito fraco · 10,Muito fraco · 24,Fraco · 25,Fraco · 44,Razoável · 45','notas: '+r.no);L.ok(!/Crítico/i.test(r.pn+r.ph)&&/Muito fraco · 10/i.test(r.ph),'«Crítico» ainda aparece');L.ok(r.larg<=360,'largura: '+r.larg);
L.fim('prazos','datas verdadeiras, ditas por quem espera; grupos em ordem fixa')})()
