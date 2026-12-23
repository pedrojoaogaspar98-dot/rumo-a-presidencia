// Evento "Província a deslizar": a visita à cidade dá 10 dias de prazo e a visita aos municípios dá 5.
const L=require('./lib');(async()=>{const{b,p,errs}=await L.abrir();const r=await p.evaluate(()=>{hud=()=>{};dif=0;sty=0;const d=ID[0];campStart(['T',d[1],d[2],d[3],10,'#1f66d6',0]);const o=[];
const G=P.map(x=>x[0]).filter(q=>POP[q]>=POPGR).sort((a,z)=>POP[z]-POP[a]);
const t=(n,c,m,e)=>{cd=20;cvis={};cvm={};G.forEach(q=>cvis[q]={n:1,d:19});delete cvis['Huíla'];if(c!=null)cvis['Huíla']={n:1,d:20-c};if(m!=null)cvm['Huíla']={n:1,d:20-m};const x=negl()=='Huíla';if(x!=e)o.push(n+': '+(x?'queixa-se':'não se queixa'))};
t('sem visitas',null,null,true);t('cidade há 10 dias',10,null,false);t('cidade há 11 dias',11,null,true);t('municípios há 5 dias',null,5,false);t('municípios há 6 dias',null,6,true);t('cidade há 15 e municípios há 3',15,3,false);t('cidade há 8 e municípios há 7',8,7,false);
cvis={};cvm={};if(negl()!='Luanda')o.push('devia queixar-se a mais populosa');return o});await b.close();r.concat(errs).forEach(x=>L.ok(0,x));L.fim('visitas','prazo de 10 e 5 dias')})()
