// 40 eleições com cliques ao acaso, para apanhar erros, becos sem saída e contas erradas.
// alto = apoio de 24 a 56%, baixo = 12 a 19% (derrotas e eliminações).
const L=require('./lib');const M=process.argv[2]||'alto';(async()=>{const{b,p,errs}=await L.abrir();const r=await p.evaluate(ALVO=>{window.setTimeout=(f,t)=>0;window.scrollTo=()=>{};pollSnd=sfx=jingle=()=>{};const bad={},ev={},fim={},op={};const B=x=>bad[x]=(bad[x]||0)+1;const h0=hud;let q=0;const pb=publica;/* a margem mede-se quando a sondagem sai: uma resposta no mesmo dia já muda o apoio real */publica=i=>{pb(i);const r=mediaP(q=>shrP(q));if(mediaP(q=>POLL.p[q]).some((x,j)=>Math.abs(x-r[j])>MOE))B('sondagem fora da margem')};
for(let g=0;g<40;g++){dif=g%2;sty=g%3;const d=ID[sty];campStart(["Teste & Cª",d[1],d[2],d[3],10,"#1fa463",sty]);hud=()=>{};cnext();let n=0;
for(;n<400;n++){if(mode=="gov")break;const qui=EL.ph!="camp";hud=qui?h0:()=>{};if(qui&&!q)hud();
if(EL.res){const T=elTot();P.forEach(p=>{const v=EL.res.P[p[0]].v;if(v.some(x=>x<0||x%1))B("votos")});if(Math.abs(elRank().reduce((a,x)=>a+x.v,0)-100)>.01)B("100");if(T.val+T.nu>T.el)B("mais votos que eleitores")}
if(EL.ph=="camp"){if(POLL.n.reduce((a,x)=>a+x)!=100||POLL.n[5]<1)B("sond");}
if(cd>=TOTAL_DIAS-1&&EL.ph=="camp"){const t=EL.f==1?ALVO[g%3]:50+(g%4-1.5)*1.2,s=mediaP(q=>shrP(q,1))[0];FOR.me*=(t/(100-t))/(s/(100-s));sync()}
const t=box.querySelector("h2")&&box.querySelector("h2").textContent;if(["voto","recl"].includes(EL.ph))ev[t]=(ev[t]||0)+1;
if(/undefined|NaN|null/.test(box.innerText))B("texto "+box.innerText.match(/.{20}(undefined|NaN|null).{10}/));
if($("obk")){[...box.querySelectorAll("[data-ob]")].sort(()=>Math.random()-.5).slice(0,rnd(0,10)).forEach(x=>x.click());if(EL.obs.length>8)B(">8");$("obk").click();continue}
const A=[...box.querySelectorAll("button")].filter(x=>!x.dataset.vsd&&!x.dataset.avl&&!x.disabled&&x.id!="va"&&x.id!="vb2");if(!A.length){B("sem botão "+EL.ph);break}const c=A[rnd(0,A.length-1)];if(["voto","recl","neg"].includes(EL.ph))op[c.textContent.slice(0,30)]=(op[c.textContent.slice(0,30)]||0)+1;
if(EL.ph=="fim"){const w=EL.gan=="me";if(w!=(elMaj()=="me"))B("vencedor sem maioria");if(EL.f==2&&EL.base[0].n*2>EL.base.reduce((a,x)=>a+x.n,0))B("2v indevida");const k=EL.f+(w?"ganha":EL.gan?"perde":"fora");fim[k]=(fim[k]||0)+1;if(!w)break;const l=LGT;hud=()=>{};c.click();const z=[...box.querySelectorAll("button")][0];const e0=cl((dif?30:20)+legOp());if(op_()!=e0)B("op posse");if(LGT!=l)B("legit");break}
c.click()}if(n>=400)B("loop "+EL.ph);gs="";}
function op_(){return window.eval("op")}
return{bad,fim}},M=='baixo'?[12,17,19]:[24,33,56]);await b.close();
for(const k in r.bad)L.ok(0,k+' ×'+r.bad[k]);errs.forEach(x=>L.ok(0,x));L.fim('campanha-ao-acaso '+M,JSON.stringify(r.fim).replace(/["{}]/g,'').replace(/,/g,', '))})()
