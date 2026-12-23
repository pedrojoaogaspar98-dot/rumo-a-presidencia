// Interação básica: cartões de estilo, ver sondagem, substituir um cargo, resolver uma crise e cartões do Painel.
const L=require('./lib');(async()=>{const{b,p,errs}=await L.abrir();await L.partido(p);
const st=()=>p.$$eval('.pte button',a=>a.map(x=>getComputedStyle(x.querySelector('ul')).display!='none').join());
L.ok(await st()=='false,false,false','detalhes do estilo abertos à partida');await p.click('.pte button:nth-child(2)');L.ok(await st()=='false,true,false','tocar no estilo não abre os detalhes');await p.click('.pte button:nth-child(2)');L.ok(await st()=='false,false,false','tocar outra vez não fecha');
await p.click('#go');await p.waitForTimeout(300);await p.evaluate(()=>document.querySelector('#box [data-k]').click());await p.waitForTimeout(900);await p.click('[data-vsd]');await p.waitForTimeout(900);
L.ok(await p.evaluate(()=>{const y=$('gen').getBoundingClientRect().top;return y>=0&&y<innerHeight}),'"Ver sondagem" não leva à sondagem');
L.ok(await L.ateMandato(p),'não chegou ao mandato');await p.waitForTimeout(500);
await p.evaluate(()=>{dy=24;tab='pnl';refresh();vw()});L.ok((await p.evaluate(()=>agendaRows().length))>0,'agenda vazia ao dia 24');
await p.evaluate(()=>subAsk('ce'));await p.click('[data-sde]');await p.click('[data-sok]');await p.waitForTimeout(300);L.ok(await p.evaluate(()=>!!AD.ce&&!$('avf')),'substituição de cargo não ficou feita');
// crise e relatório do mês
await p.evaluate(()=>{dy=13;REL={m:0,e:2.9,g:3.1,s:.2,d:0,t:'Relatório de teste',b:{p:50,o:20,a:50},p:53,o:25,a:48,up:'Saúde +2',dn:'Turismo −1'};const o={k:'dec',t:'c',ev:E[6],d:dy,st:0};SCH.push(o);armDec(o,dy);tab='dec';refresh();vw()});
await p.click('#box [data-k="0"]');await p.waitForTimeout(400);L.ok(await p.evaluate(()=>/Surto de doença: \S/.test(MLOG[MLOG.length-1].t)),'a crise não ficou no registo');
await p.evaluate(()=>{FO.reg=true;tab='pnl';refresh();vw();scrollTo(0,0)});await p.waitForTimeout(3000);await L.captura(p,'painel',{fullPage:true});
const c=await p.evaluate(()=>{const id={},rep=[];document.querySelectorAll('[id]').forEach(x=>id[x.id]?rep.push(x.id):id[x.id]=1);const t=[...document.querySelectorAll('.card')].find(x=>/^Relatório de/i.test(x.innerText));return{rep,pos:t?getComputedStyle(t).position:'não existe',w:t?t.getBoundingClientRect().width:0}});
L.ok(!c.rep.length,'id repetido na página: '+c.rep);L.ok(c.pos!='absolute'&&c.w>250,`cartão do relatório do mês desfigurado (${c.pos}, ${Math.round(c.w)} px)`);
await b.close();errs.forEach(x=>L.ok(0,x));L.fim('ecras')})()
