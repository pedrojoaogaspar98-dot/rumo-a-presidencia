// Calendário dos discursos: cada data abre só na sua janela e não se repete.
const L=require('./lib');(async()=>{const{b,p,errs}=await L.abrir();await L.partido(p);await p.click('#go');L.ok(await L.ateMandato(p),'não chegou ao mandato');
const r=await p.evaluate(()=>{const o=[];const t=(m,d,esp,x)=>{i=m;dy=d;pend=[];dyUsed=0;if(x)DXT={x:TBD()+2,t:x};renderPn();const w=dsEst().why,c=!$('ds').disabled;$('ds').click();o.push([(m%12+1)+'/'+d+(x?' '+x:''),c,esp,w])};
t(9,14,false);t(9,15,true);t(10,11,true);t(11,28,true);t(11,29,false);t(12,3,false);t(12,10,true,'Seca no sul');t(13,10,false,'Motim na prisão');t(15,4,true);t(15,9,true,'Oficiais rebeldes');
save();const k=[sp,DSO].join();load();return{o,g:k==[sp,DSO].join()}});await b.close();
r.o.forEach(([d,c,e,w])=>L.ok(c==e,`${d}: ${c?'aberto':'fechado'}, devia estar ${e?'aberto':'fechado'} (${w})`));L.ok(r.g,'gravar e carregar muda valores');errs.forEach(x=>L.ok(0,x));L.fim('discursos',r.o.length+' datas')})()
