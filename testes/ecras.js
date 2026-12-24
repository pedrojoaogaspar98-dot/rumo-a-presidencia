// Interação básica: cartões de estilo, ver sondagem, substituir um cargo, resolver uma crise e cartões do Painel.
const L=require('./lib');(async()=>{const{b,p,errs}=await L.abrir();await L.partido(p);
// estilo: a janela abre sem mexer na página, só o botão confirma, e cada texto fica sem números
const es=()=>p.evaluate(()=>[!!$('esj'),[...document.querySelectorAll('.pte button')].findIndex(x=>x.classList.contains('on')),sty,scrollY,$('go').getBoundingClientRect().top].join());const e0=await es();
for(const fecha of[()=>p.click('#esj [data-x]'),()=>p.touchscreen?p.mouse.click(4,4):0,()=>p.keyboard.press('Escape')]){await p.click('.pte button:nth-child(2)');L.ok(await es()==e0.replace('false','true'),'tocar no estilo não abre a janela, muda a escolha ou mexe a página: '+await es());L.ok(!/\d|%/.test(await p.innerText('#esj')),'a janela do estilo mostra números');await fecha();L.ok(await es()==e0,'fechar a janela mudou a escolha')}
for(const k of[3,2]){await p.click(`.pte button:nth-child(${k})`);k==3?await p.click('#esj [data-sim]'):(await p.focus('#esj [data-sim]'),await p.keyboard.press('Enter'));L.ok((await es()).startsWith(`false,${k-1},${k-1},`),'confirmar não escolhe o estilo '+k)}
await p.click('#go');await p.waitForTimeout(300);await p.evaluate(()=>document.querySelector('#box [data-k]').click());await p.waitForTimeout(900);const y0=await p.evaluate(()=>scrollY);await p.click('[data-vsd]');
const ja=()=>p.evaluate(()=>[!!$('sdj'),!!$('qdr')].join());
L.ok(await ja()=='true,false','"Ver sondagem" não abre a lista');L.ok(await p.evaluate(()=>scrollY)==y0,'"Ver sondagem" ainda faz a página rolar');
const li=await p.evaluate(()=>({t:$('sdj').innerText,b:$('sdj').querySelectorAll('.bar').length,u:[...$('sdj').querySelectorAll('[data-pk]')].pop().dataset.pk,g:$('gen').offsetHeight}));
L.ok(!/rejei|margem|inten/i.test(li.t)&&!li.b,'a lista tem mais do que partidos e percentagens');L.ok(li.u=='ind','indecisos não estão no fim');L.ok(!li.g,'o quadro fixo das sondagens ainda existe');
await p.click('#sdj [data-pk="fnr"]');L.ok(await ja()=='true,true','tocar no partido não abre a janela dele');L.ok(/rejeição/.test(await p.innerText('#qdr')),'janela do partido sem rejeição');
await p.mouse.click(4,4);L.ok(await ja()=='true,false','fechar o partido não volta à lista');await p.click('#jt',{position:{x:12,y:12}});L.ok(await ja()=='true,false','tocar dentro da lista não devia fechá-la');
await p.mouse.click(4,4);L.ok(await ja()=='false,false','tocar fora não fecha a lista');
await p.focus('[data-vsd]');await p.keyboard.press('Enter');await p.keyboard.press('Tab');await p.keyboard.press('Tab');await p.keyboard.press('Enter');L.ok(await ja()=='true,true','teclado não abre o partido');await p.keyboard.press('Escape');L.ok(await ja()=='true,false','Escape não volta à lista');await p.keyboard.press('Escape');L.ok(await ja()=='false,false','Escape não fecha a lista');
await p.click('[data-vsd]');await p.click('#sdj [data-x]');L.ok(await ja()=='false,false','o ✕ não fecha a lista');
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
