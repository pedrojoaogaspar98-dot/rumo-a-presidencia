// Relógio e céu conforme a hora do aparelho; passagem para a noite e nada disto nos jogos guardados.
const L=require('./lib');(async()=>{const b=await L.navegador();
await Promise.all([['03','madrugada'],['06','manha'],['12','tarde'],['18','entardecer'],['23','noite']].map(async([h,f])=>{
const{p,errs}=await L.pagina(b,{timezoneId:'Africa/Luanda'},p=>p.clock.setFixedTime(new Date(`2026-12-23T${h}:07:20+01:00`)));
await L.partido(p);await p.click('#go');await p.waitForTimeout(300);
const c=await p.evaluate(()=>[document.querySelector('#bn time').textContent,$('bn').dataset.f]);L.ok(c[0]==h+':07'&&c[1]==f,`${h} h: mostra ${c}`);await L.captura(p,'hora_'+h);
L.ok(await L.ateMandato(p),h+' h: não chegou ao mandato');const g=await p.evaluate(()=>{save();return[$('top').dataset.h,/"(hora|fase)"|"(noite|manha|tarde|madrugada|entardecer)"/.test(localStorage.rp_save)]});L.ok(g[0]==h+':07',`${h} h: mandato mostra ${g[0]}`);L.ok(!g[1],'a hora ficou no jogo guardado');
await p.clock.setFixedTime(new Date(`2026-12-23T${h}:08:00+01:00`));L.ok(await p.evaluate(()=>{horaReal();return $('top').dataset.h})==h+':08',h+' h: o minuto não avança');errs.forEach(x=>L.ok(0,x))}));
// 18:59:52, com o relógio a andar
const{p,errs}=await L.pagina(b,{timezoneId:'Africa/Luanda'},p=>p.addInitScript(t=>{const D=Date,o=new D(t)-D.now();window.Date=class extends D{constructor(...a){a.length?super(...a):super(D.now()+o)}static now(){return D.now()+o}}},'2026-12-23T18:59:52+01:00'));
const f=()=>p.evaluate(()=>$('bn').dataset.f);L.ok(await f()=='entardecer','às 18:59 devia ser entardecer');await p.waitForTimeout(9000);L.ok(await f()=='noite','às 19:00 devia passar a noite sozinho');errs.forEach(x=>L.ok(0,x));
await b.close();L.fim('hora')})()
