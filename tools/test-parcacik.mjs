// Arabadan çıkan parçacıklar: neyin ne zaman çıktığı (npm test çağırır; tek başına: node tools/test-parcacik.mjs)
import {pathToFileURL} from 'node:url';
import {butce,hasarNokta,surtmeHizi,tekerden,vurusAdet} from '../src/goruntu/parcacik-kural.js';
export function parcacikTest(ok){
  console.log('Parçacıklar');
  const T=o=>Object.fromEntries(tekerden({m:0,slip:0,hiz:15,islak:0,hava:false,arka:true,...o}).map(([t,n,y])=>[t,{n,y}]));
  ok(!T({slip:.75}).duman&&T({slip:.76}).duman&&T({m:1,slip:.76}).duman,'duman eşiği','asfalt ve kaldırımda kayma 0,75');
  ok(T({slip:2.5}).duman.y>T({slip:1}).duman.y,'duman koyuluğu','kaymayla artar');
  ok(T({m:2}).ot&&T({m:2}).toz&&!T({m:2}).duman,'çim','ot ve toz');
  ok(T({m:3}).toz.y>T({m:2}).toz.y&&!T({m:3}).ot,'toprak','çimden yoğun toz, ot yok');
  ok(!T({m:3,islak:1}).toz||T({m:3,islak:1}).toz.n<T({m:3}).toz.n/2,'ıslak toprak','toz yarıdan az');
  ok(T({islak:1}).su.n>T({islak:1,arka:false}).su.n&&T({islak:1,arka:false}).su.n>0,'ıslak yol','dört teker, önde daha az');
  ok(T({islak:1,hiz:30}).su.n>T({islak:1,hiz:12}).su.n&&!T({islak:.3}).su,'serpinti','hızla artar, 0,35 ıslaklıkta başlar');
  ok([0,1,2,3].every(m=>!tekerden({m,slip:3,hiz:30,islak:1,hava:true,arka:true}).length),'havadaki teker','hiçbir şey çıkmaz');
  ok([0,1,2,3].every(m=>!tekerden({m,slip:0,hiz:0,islak:1,hava:false,arka:true}).length),'duran araba','hiçbir şey çıkmaz');
  ok(vurusAdet(2.4)===0&&vurusAdet(6)>=4&&vurusAdet(99)===36,'vuruş kıvılcımı','2,5 m/sn altında yok, en çok 36');
  ok(surtmeHizi(0)===0&&surtmeHizi(5)===0&&surtmeHizi(12)>0&&surtmeHizi(99)===60,'sürtünme kıvılcımı','5 m/sn altında yok, en çok saniyede 60');
  const S=[0,0,0,0,0,0],V=(i,v=.6)=>S.map((q,k)=>k===i?v:q);
  ok(hasarNokta(S,V(0))[0]>0&&hasarNokta(S,V(5))[0]<0&&hasarNokta(S,V(2))[1]<0&&hasarNokta(S,V(3))[1]>0&&hasarNokta(V(0),V(0))===null,'arkadaşın hasar bölgesi','ön önde, arka arkada, sol solda; artış yoksa yok');
  const B=[0,1,2].map(k=>[butce(k,false),butce(k,true)]);
  ok(B.every(([a,b])=>b.yumusak<a.yumusak&&b.sert<a.sert&&b.oran<a.oran)&&B[0][0].yumusak<B[1][0].yumusak&&B[1][0].yumusak<B[2][0].yumusak,'bütçe','kaliteyle artar, telefonda az');
}
if(import.meta.url===pathToFileURL(process.argv[1]).href){let h=0;await parcacikTest((c,a,n)=>{console.log((c?'  tamam  ':'  HATA   ')+a+': '+n);if(!c)h++});process.exit(h?1:0)}
