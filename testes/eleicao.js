// Joga uma eleição inteira nos ecrãs reais e confirma sondagens, votos e legitimidade em cada passo.
// Cenário: a = vence à primeira volta, b = vence à segunda, c = resultado apertado (pode perder).
const L=require('./lib');const C=process.argv[2]||'a';if(!'abc'.includes(C)){console.error('Cenário: a, b ou c');process.exit(2)}
(async()=>{const{b,p,errs}=await L.abrir();const out=[],seen={};
await p.evaluate(()=>{const e=$('h1').closest('body>*');e.style.display='none'});await p.evaluate(C=>{window.__bad=[];window.__ph=[];dif=0;sty=0;const d=ID[0];campStart(["Partido Teste",d[1],d[2],d[3],10,"#1fa463",0]);
const ev=elVotos;elVotos=function(){ev();if(C=="c"&&EL.f==1){} };
const er=elRecl;elRecl=function(x){__ph.push("recl f"+EL.f+" "+EL.ap+" margem "+elMar().toFixed(2));return er(C=="c"&&EL.f==2&&elMar()<2?true:x)};},C);
const shot=async n=>{if(seen[n])return;seen[n]=1;if(process.env.CAPTURAS)await p.waitForTimeout(150);await L.captura(p,`eleicao_${C}_${n}`,{fullPage:true})};
for(let n=0;n<400;n++){const st=await p.evaluate(C=>{const x={m:mode,gs,f:EL.f,ph:EL.ph,obs:!!$("obk"),cd,h:(box.querySelector("h2")||{}).textContent,vis:["sm","gen"].map(i=>$(i).style.display)};
if(mode=="camp"&&EL.ph=="camp"){if(POLL.n.reduce((a,b)=>a+b,0)!=100)__bad.push("poll");if(POLL.n[5]<1)__bad.push("ind");const v=document.querySelector("#box [data-vsd]");if(!v)__bad.push("sem Ver sondagem: "+x.h);else{v.click();const j=$("sdj");if(!j||j.querySelectorAll("[data-pk]").length!=ACT.length+1)__bad.push("lista da sondagem");if(j)j.click();if($("sdj"))__bad.push("lista não fecha")}}
if(["refl","voto"].includes(EL.ph)&&($("gen").textContent||x.vis[0]!="none"))__bad.push("silêncio "+EL.ph);
if(EL.res){const s=elRank().reduce((a,y)=>a+y.v,0);if(Math.abs(s-100)>.01)__bad.push("res "+s)}
if(EL.f==2&&EL.r1&&EL.base[0].v>50.05)__bad.push("2.ª volta com maioria");if(EL.ph=="fim"&&LGT!=null&&(LGT<0||LGT>100))__bad.push("LGT");
// cenários
if(mode=="camp"&&EL.ph=="camp"&&cd>=TOTAL_DIAS-1){const tgt=C=="a"?60:C=="b"?(EL.f==1?34:58):EL.f==1?33:50.4;const s=mediaP(q=>shrP(q,1))[0];FOR.me*=(tgt/(100-tgt))/(s/(100-s))}
return x},C);
const k=`${st.f}${st.ph}${st.obs?'obs':''}`;out.push(k);
await shot(k+(st.ph=="camp"&&!st.obs?(st.cd<4?'ini':st.cd>25?'fim':'x'):st.ph=="recl"?st.h.slice(0,8):''));
if(st.m=='gov'&&st.gs=='tabs')break;if(st.gs=='end')break;
if(st.ph=='noite'&&process.env.CAPTURAS&&!seen.nmeio){await p.waitForTimeout(5200);await shot('nmeio')}
await p.evaluate(()=>{if($("obk")){const L=["Portugal","EUA","Botswana","Noruega","Brasil","União Europeia","Quénia","Japão"];L.forEach(n=>box.querySelector('[data-ob="'+n+'"]').click());return}
});
if(st.obs){await shot('obsel');await p.evaluate(()=>$("obk").click());continue}
await p.evaluate(()=>{const b=[...document.querySelectorAll('#box button')].filter(x=>!x.dataset.vsd&&!x.dataset.avl&&x.id!='va'&&!x.disabled);if(!b.length)throw Error('sem botão '+EL.ph+box.innerText.slice(0,200));b[0].click()});await p.waitForTimeout(10)}
const r=await p.evaluate(()=>{const x={mode,gs,LGT,op,pv:appr(),tes,mv:mv&&mv.t,ph:__ph,bad:__bad,res:elRank().map(x=>x.k+" "+x.v),r1:EL.base&&EL.base.map(x=>x.k+" "+x.v),sup:EL.sup,log:EL.log,cont:EL.cont2,rel:EL.rel.map(r=>r.n+(r.ok?"+":"-")).join(" "),lg:MLOG.map(x=>x.t).filter(x=>/Legitimidade/.test(x))};if(mode=="gov"){save();const a=JSON.stringify([LGT,op,pv]);LGT=null;load();x.sl=JSON.stringify([LGT,op,pv])==a}return x});
await shot('gov');await b.close();
r.bad.forEach(x=>L.ok(0,x));errs.forEach(x=>L.ok(0,x));L.ok(r.gs=='end'||r.mode=='gov','não chegou ao fim: '+r.mode+'/'+r.gs);
if(C!='c')L.ok(r.mode=='gov','devia ter vencido');if(r.mode=='gov')L.ok(r.sl,'gravar e carregar muda valores');
if(C=='b')L.ok(out.some(x=>x[0]=='2'),'não houve segunda volta');
L.fim('eleicao '+C,(r.mode=='gov'?'vitória':'derrota')+(out.some(x=>x[0]=='2')?' à segunda volta':' à primeira volta')+(r.LGT==null?'':', legitimidade '+r.LGT))})()
