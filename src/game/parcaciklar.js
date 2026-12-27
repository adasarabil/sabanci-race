// Parçacıkları oyuna bağlar: teker, kaput, çarpma, ağaç ve arkadaşın hasarı. Kurallar ve çizim src/goruntu/parcacik-kural.js, parcacik.js
import {PHONE} from '../device.js';
import {U} from '../core.js';
import {butce,surtmeHizi,tekerden,vurusAdet} from '../goruntu/parcacik-kural.js';
import {D,cam,opt,smoke} from './state.js';
const ara=(a,b)=>a+Math.random()*(b-a),r=q=>(Math.random()-.5)*2*q,oran=()=>butce(opt.quality,PHONE).oran;
/** ortalama n parça: küsuratı şansa bırakır */
const kac=n=>Math.floor(n)+(Math.random()<n%1?1:0);
const uzak=(x,z)=>Math.hypot(x-cam.position.x,z-cam.position.z)>90;
/** tekerin yerinden, aracın hızına göre savrulma */
const SAC={
  duman:(q,vx,vz,y)=>smoke.at('duman',q.x+r(.12),q.y+.14,q.z+r(.12),vx*.22+r(.7),ara(.35,.95),vz*.22+r(.7),y),
  toz:(q,vx,vz,y)=>smoke.at('toz',q.x+r(.2),q.y+.14,q.z+r(.2),vx*.26+r(.8),ara(.5,1.2),vz*.26+r(.8),y),
  su:(q,vx,vz,y)=>smoke.at('su',q.x+r(.1),q.y+.10,q.z+r(.1),vx*.42+r(1.1),ara(1.1,2.3),vz*.42+r(1.1),y),
  ot:(q,vx,vz,y)=>smoke.at('ot',q.x+r(.15),q.y+.08,q.z+r(.15),vx*.35+r(1.2),ara(1.4,3.2),vz*.35+r(1.2),y),
};
/** bir aracın tekerleri ve fena göçmüşse kaputu */
export function aracParcacik(p,dt){const vx=p.wvx,vz=p.wvz,hiz=Math.hypot(vx,vz),k=oran()*dt;
  for(let i=0;i<4;i++){const q=p.q[i];for(const[tur,n,y]of tekerden({m:q.m,slip:p.slip[i],hiz,islak:U.uWet.value,hava:p.air,arka:i>1}))for(let a=kac(n*k);a>0;a--)SAC[tur](q,vx,vz,y)}
  if(p.has&&p.has[0]+p.has[1]>1.35)for(let a=kac(5*dt);a>0;a--){const c=Math.cos(p.psi),s=Math.sin(p.psi),v=r(.4);smoke.at('duman',p.x+c*1.55-s*v,p.y+.74,p.z+s*1.55+c*v,vx*.5+r(.4),ara(.5,1),vz*.5+r(.4),.09)}}
/** (x,z) noktasından n kıvılcım; hız (vx,vz) yönüne savrulur */
function kivilcim(n,x,y,z,vx,vz){for(;n>0;n--)smoke.at('kivilcim',x+r(.06),y+ara(.2,.55),z+r(.06),vx*ara(.25,.8)+r(2.2),ara(.4,3.4),vz*ara(.25,.8)+r(2.2),1)}
// fizik saniyede 240 adım: kare boyunca araç başına yalnız en sert vuruş ve en hızlı sürtme tutulur
const T=new Map(),son=new WeakMap();
export function temas(car,x,z,vn,vt){let t=T.get(car);if(!t)T.set(car,t={vn:0,vt:0});if(vn>t.vn){t.vn=vn;t.x=x;t.z=z}if(vt>t.vt){t.vt=vt;t.sx=x;t.sz=z}}
/** her karede: biriken çarpmaların kıvılcımı. Aynı çarpma 0,15 saniye içinde yinelenmez */
export function temasParcacik(dt){if(!T.size)return;for(const[c,t]of T){const n=vurusAdet(t.vn);
    if(n&&!(D.time-son.get(c)<.15)&&!uzak(t.x,t.z)){son.set(c,D.time);kivilcim(kac(n*oran()),t.x,c.y,t.z,c.wvx,c.wvz)}
    if(t.vt&&!uzak(t.sx,t.sz))kivilcim(kac(surtmeHizi(t.vt)*oran()*dt),t.sx,c.y,t.sz,c.wvx,c.wvz)}T.clear()}
/** arkadaşın çarpması ayrıca bildirilmez, artan hasarından anlaşılır. n: hasarNokta sonucu */
export function hasarParcacik(p,n){if(!n||uzak(p.x,p.z)||D.time-son.get(p)<.6)return;son.set(p,D.time);const c=Math.cos(p.psi),s=Math.sin(p.psi);kivilcim(kac(10*oran()),p.x+c*n[0]-s*n[1],p.y,p.z+s*n[0]+c*n[1],p.wvx,p.wvz)}
/** kırılan ağacın ve çalının yaprakları */
export function agacParcacik(it,vx,vz,cali){for(let n=Math.max(2,Math.round((cali?5:12)*oran()));n>0;n--)smoke.at('yaprak',it.x+r(.9),it.y+ara(.3,cali?1.3:2.9),it.z+r(.9),vx*.22+r(1.4),ara(.2,2),vz*.22+r(1.4),1)}
