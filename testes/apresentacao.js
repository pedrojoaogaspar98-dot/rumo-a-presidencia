// Regras de apresentação do mandato, a 320 px, em todos os separadores e ministérios. Uso: node testes/apresentacao.js
const L=require('./lib');
(async()=>{const b=await L.navegador(),{p,errs}=await L.pagina(b,{viewport:{width:320,height:640},isMobile:true,hasTouch:true});
await L.partido(p);await p.click('#go');L.ok(await L.ateMandato(p),'não chegou ao mandato');await p.evaluate(()=>{const b=document.querySelector('#box [data-k]');b&&b.click()});await p.waitForTimeout(200);let N=0;const visto=new Set();
const ve=async onde=>{N++;await p.waitForTimeout(60);const r=await p.evaluate(async()=>{const o=[],nav=document.getElementById('nav');
document.querySelectorAll('.fold:not(.on)').forEach(e=>e.offsetParent&&e.click());await new Promise(r=>setTimeout(r,40));
for(const f of[0,.5,1]){scrollTo(0,f*document.documentElement.scrollHeight);await new Promise(r=>requestAnimationFrame(r));if(Math.abs(nav.getBoundingClientRect().bottom-innerHeight)>1)o.push('barra fora do fundo do ecrã')}
const fim=[...document.querySelectorAll('#wrap button,#pn button,#mi button,#dt button,#mw button,#vb button,#ocd button')].filter(e=>e.offsetParent);const tapa=Math.min(nav.getBoundingClientRect().top,(document.getElementById('mband')||nav).getBoundingClientRect().top);
if(fim.length&&Math.max(...fim.map(e=>e.getBoundingClientRect().bottom))>tapa+1)o.push('último botão tapado no fim da página');
document.querySelectorAll('.nv2').forEach(e=>{if(!e.offsetParent)return;const g=document.createRange();g.selectNodeContents(e);const q=[...g.getClientRects()].filter(x=>x.width>0),c=e.closest('.nc').getBoundingClientRect();const tp=q.map(x=>x.bottom);if(Math.max(...tp)-Math.min(...tp)>8)o.push('unidade noutra linha: '+e.innerText);if(q.some(x=>x.right>c.right+1||x.left<c.left-1))o.push('valor cortado: '+e.innerText)});
const m=document.getElementById('mband');if(m&&(m.scrollWidth>m.clientWidth+1||m.scrollHeight>m.clientHeight+1||getComputedStyle(m.querySelector('.mbt')).whiteSpace=='nowrap'))o.push('faixa cortada: '+m.innerText);
document.querySelectorAll('#top b').forEach(e=>{if(e.scrollWidth>e.parentElement.parentElement.clientWidth+1)o.push('topo cortado: '+e.innerText)});
const t=document.body.innerText;for(const[re,n]of[[/.{0,20}\bmil M\b.*/,'mil M'],[/US\$.\d[\d,]*M\b.*/,'M colado'],[/US\$.\d+,\d{3}\b.*/,'três casas decimais'],[/US\$ .*/,'US$ com espaço que parte'],[/\d \d{3}(?!\d)/,'milhar com espaço que parte'],[/[^S]\$.{0,12}/,'$ sem US'],[/Ver (de|para) onde.*/,'botão vago'],[/país a piorar\.?$/m,'aviso sem dizer em quê'],[/Prazo: promessa.*/,'promessa vaga']]){const x=t.match(re);if(x)o.push(n+': '+x[0])}
return[...new Set(o)]});for(const x of r)if(!visto.has(x)){visto.add(x);L.ok(0,onde+': '+x)}};
const tab=t=>p.evaluate(t=>{scrollTo(0,0);document.querySelector('[data-t="'+t+'"]').click()},t);
await ve('Painel');const pr=await p.evaluate(()=>document.getElementById('gab').innerText);L.ok(/Promessa: .+\.\s*Meta: média de \d+ em .+ e .+\. Estás em [\d,]+.*\s*Faltam 12 meses\. Se falhares: −\d+ de Prestígio\./.test(pr),'promessa incompleta: '+pr.slice(0,200));
// o custo anunciado é o que se perde de facto
const c=await p.evaluate(()=>{if(typeof prmCt=='undefined'||!prm)return[0,99];const g=[prm,cap,pres,PHIST.slice(),{...s},{...MOV},PCZ],q=prmCt(),z=pres;prm={...prm,at:i};prm.k.forEach(k=>s[k]=10);prmChk(0);const d=z-pres;[prm,cap,pres]=g;PHIST=g[3];s=g[4];MOV=g[5];PCZ=g[6];return[q,d]});L.ok(Math.abs(c[0]-c[1])<=1,'promessa: anuncia −'+c[0]+', perde '+c[1]);
const av=await p.evaluate(()=>{const g=[snap,i];i=1;snap={};PL.forEach(q=>snap[q[0]]=100);snap.pop=100;const m=vitrine(PLs()).msg;snap=g[0];i=g[1];return m});L.ok(/^País a piorar\. Descem .+ e .+\.$/.test(av)||/^Em Fraco/.test(av),'aviso do país: '+av);
const fmt=await p.evaluate(()=>[money(3.2),money(3.2001),money(157.93),money(.202),money(.001),money(0),money(99.999),money(-1.5)].map(x=>x.replace(/\u00a0/g,' ')));L.ok(fmt.join('|')=='US$ 3,20 mil milhões|US$ 3,20 mil milhões|US$ 157,9 mil milhões|US$ 202 milhões|US$ 1 milhão|US$ 0|US$ 100,0 mil milhões|−US$ 1,50 mil milhões','formatos: '+fmt.join('|'));
// relatório: as parcelas somam o saldo final
const rel=await p.evaluate(()=>{const g=[REL,dy];REL={...REL,m:0,t:1,e:1,g:3.3,s:.05,d:0,p:50,o:20,a:50,up:'',dn:'',b:{p:50,o:20,a:50,t:2.3,u:.5,f:.4}};let h='';try{h=relCard()}catch(e){h='ERRO '+e.message}REL=g[0];const d=document.createElement('div');d.innerHTML=h;return d.textContent.replace(/\u00a0/g,' ')});
for(const x of['Saldo inicialUS$ 2,30 mil milhões','Usado da reserva+US$ 500 milhões','Fundo Soberano−US$ 400 milhões','Outros movimentos−US$ 50 milhões','Saldo finalUS$ 50 milhões'])L.ok(rel.includes(x),'relatório sem "'+x+'": '+rel.slice(0,300));
for(const t of['pop','mw','prov','dec']){await tab(t);await ve(t)}
const ks=await p.evaluate(()=>PL.flatMap(q=>q[2]));for(const k of ks){await tab('pnl');await p.evaluate(k=>{openMi(k);scrollTo(0,0)},k);L.ok(await p.$('#mband'),'ministério sem faixa: '+k);await ve('ministério '+k)}
await b.close();errs.forEach(x=>L.ok(0,x));L.fim('apresentacao',N+' ecrãs')})()
