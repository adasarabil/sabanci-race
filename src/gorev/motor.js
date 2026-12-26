// Görev motoru: görevler veridir (liste.js), bu dosya onları sırayla oynatır, süreyi sayar, ödülü verir ve ilerlemeyi saklar.
// Yalnız hesap: ekran, harita ve tuş yok (src/gorev/oyunda.js bağlar), tools/test.mjs de bunu dener. Kayıt: store 'gorev'
import {ara} from '../devam.js';
import {islem} from '../para.js';
export const TIP=['git','konus','tasi','yaris'];
const SIK=3; // süre en geç kaç saniyede bir kayda yazılır
const nesne=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
/** adımın hedefleri: taşımada alınan ve bırakılan yer, öbürlerinde adımın kendisi */
const hedefler=a=>a.tip==='tasi'?[a.al,a.ver]:[a];

export class Gorevler{
  /** liste: görevler; store: kayıt; yer(hedef): {x, y, r} ya da null; durum(): {para, kredi, yer: Set} başlama koşulları için; olay(ad, bilgi): ekrana haber */
  constructor({liste,store,yer,durum=()=>({}),olay=()=>{}}){Object.assign(this,{store,yer,durum,olay});this.T=new Map(liste.map(g=>[g.id,g]));this.n=-1;this.bek=0;
    // K = {s: takip edilen, L: {görev: {a: adım, f: 1 yük alındı, t: kalan sn}}, B: {görev: kaç kez bitti}}. Listede artık olmayan görevin kaydı silinmez, yalnız görünmez
    const o=store.get('gorev',null),L={},B={};if(nesne(o?.L))for(const id in o.L){const q=o.L[id],g=this.T.get(id);if(!nesne(q))continue;if(!g){L[id]=q;continue}
        const a=g.adim.find(a=>a.id===q.a)||g.adim[0],ayni=a.id===q.a,f=ayni&&a.tip==='tasi'&&q.f===1?1:0;L[id]={a:a.id,f};if(this.sureli(a,f))L[id].t=ayni?ara(q.t,Math.min(5,a.sure),a.sure,a.sure):a.sure}
    if(nesne(o?.B))for(const id in o.B)if(o.B[id]>=1)B[id]=Math.floor(o.B[id]);
    this.K={s:typeof o?.s==='string'&&L[o.s]&&this.T.has(o.s)?o.s:null,L,B};this.K.s??=this.acik()[0]?.id??null}
  sureli(a,f){return a.sure>0&&(a.tip!=='tasi'||f===1)}
  kaydet(){this.bek=0;this.store.set('gorev',this.K)}
  /** başlamış görevler */
  acik(){return Object.keys(this.K.L).map(id=>this.T.get(id)).filter(Boolean)}
  /** takip edilen görev, adımı ve kaydı; yoksa null. Yalnız bu görev ilerler, öbürleri kaldığı yerde bekler */
  get gorev(){return this.T.get(this.K.s)||null}
  get q(){return this.K.L[this.K.s]||null}
  get adim(){const q=this.q;return q&&this.gorev.adim.find(a=>a.id===q.a)||null}
  get hedef(){const a=this.adim;return a&&(a.tip==='tasi'?this.q.f?a.ver:a.al:a)}
  /** kalan süre {t, top}; adım süresizse null */
  get sure(){const a=this.adim;return a&&this.sureli(a,this.q.f)?{t:this.q.t,top:a.sure}:null}
  /** şimdi başlanabilir mi: sürmüyor, daha önce bitmemiş (ya da tekrarlanır) ve koşulları tutuyor */
  alinir(id){const g=this.T.get(id),k=g?.kosul||{};if(!g||this.K.L[id]||this.K.B[id]&&!g.tekrar)return false;const d=this.durum();
    return(k.bitti||[]).every(b=>this.K.B[b])&&(k.yer||[]).every(y=>d.yer?.has(y))&&(d.para||0)>=(k.para||0)&&(d.kredi||0)>=(k.kredi||0)}
  basla(id){if(this.K.L[id]&&this.T.has(id))return this.sec(id);if(!this.alinir(id))return false;const g=this.T.get(id);this.K.L[id]={};this.K.s=id;this.koy(g.adim[0]);this.olay('basladi',{g,a:this.adim});return true}
  sec(id){if(!this.K.L[id]||!this.T.has(id))return false;if(this.K.s===id)return true;this.sus();this.K.s=id;this.kaydet();this.olay('secildi',{g:this.gorev,a:this.adim});return true}
  birak(id=this.K.s){const g=this.T.get(id);if(!g||!this.K.L[id])return false;this.sil(id);this.kaydet();this.olay('birakildi',{g});return true}
  sil(id){this.sus();delete this.K.L[id];if(this.K.s===id)this.K.s=this.acik()[0]?.id??null}
  /** adımın başı */
  koy(a){this.sus();const q=this.q;q.a=a.id;q.f=0;delete q.t;if(this.sureli(a,0))q.t=a.sure;this.kaydet()}
  /** hedef tamam: yük alındıysa bırakılacak yere, değilse sonraki adıma geç */
  ilerle(){const g=this.gorev,a=this.adim,q=this.q;if(!a)return;this.sus();
    if(a.tip==='tasi'&&!q.f){q.f=1;if(a.sure>0)q.t=a.sure;this.kaydet();this.olay('alindi',{g,a});return}
    const y=g.adim[g.adim.indexOf(a)+1];if(y){this.koy(y);this.olay('adim',{g,a:y,once:a});return}
    // ödül ve bittiği aynı anda yazılır: sayfa yenilenince görev geri gelip ikinci kez para vermez
    const id=g.id,para=g.odul?.para||0;this.sil(id);this.K.B[id]=(this.K.B[id]||0)+1;if(para)islem(this.store,g.ad,para);this.kaydet();this.olay('bitti',{g,para})}
  /** süre doldu ya da ışınlandı: adımda yazan yere (olmazsa), yoksa aynı adımın başına dön */
  olmadi(neden='sure'){const g=this.gorev,a=this.adim;if(!a)return;this.koy(g.adim.find(q=>q.id===a.olmazsa)||a);this.olay('olmadi',{g,a:this.adim,neden})}
  sus(){if(this.n<0)return;this.n=-1;this.olay('sustu')}
  /** p: {x, y (kuzey), yaya, hiz} */
  step(dt,p){const a=this.adim,q=this.q;if(!a)return;if(this.sureli(a,q.f)){q.t-=dt;if(q.t<=0){this.olmadi();return}if((this.bek+=dt)>SIK)this.kaydet()}
    const h=this.hedef,y=a.tip==='yaris'&&!h.kim?null:this.yer(h);if(!y)return;const d=Math.hypot(p.x-y.x,p.y-y.y);if(h.kim||a.tip==='yaris'){if(d>y.r+2)this.sus();return}
    if(d<y.r&&this.uygun(p)&&(a.tip!=='tasi'||p.hiz<4.5))this.ilerle()}
  uygun(p){const n=this.adim?.nasil;return!n||n==='yaya'===!!p.yaya}
  /** hedefteki kişiyle E: sözler sırayla söylenir, sonuncudan sonra adım biter. Yarış adımında söz bitince true döner: yarış başlasın */
  kullan(){const h=this.hedef;if(!h)return false;const S=h.soz||[];if(++this.n<S.length){this.olay('soz',{kim:h.kim,yazi:S[this.n],son:this.n===S.length-1});return false}
    if(this.adim.tip==='yaris'){this.sus();return true}this.ilerle();return false}
  /** yarış bitti; adım bu yarışı bekliyorsa true */
  yarisBitti(pos,rota){const a=this.adim;if(a?.tip!=='yaris'||a.rota&&a.rota!==rota)return false;if(pos<=(a.sira||99))this.ilerle();else this.olay('gecemedi',{g:this.gorev,a,pos});return true}
}

/** görev listesindeki yazım hataları (npm test): yerler ve rotalar oyundaki adların kümesi */
export function denetle(liste,yerler,rotalar){const K=[],id=new Set(liste.map(g=>g.id));if(id.size!==liste.length)K.push('aynı kimlikte iki görev');
  for(const g of liste){const k=t=>K.push(`${g.id}: ${t}`),A=g.adim||[],no=new Map(A.map((a,i)=>[a.id,i]));if(!g.id||!g.ad)k('id ya da ad yok');if(!A.length)k('adım yok');if(no.size!==A.length||no.has(undefined))k('adım kimlikleri eksik ya da aynı');
    if(g.odul&&!(Number.isInteger(g.odul.para)&&g.odul.para>0))k('ödül pozitif tam sayı değil');for(const b of g.kosul?.bitti||[])if(!id.has(b)||b===g.id)k(`koşulda olmayan görev: ${b}`);for(const y of g.kosul?.yer||[])if(!yerler.has(y))k(`koşulda olmayan yer: ${y}`);
    A.forEach((a,i)=>{const h=t=>k(`${a.id}: ${t}`);if(!TIP.includes(a.tip)){h('adım türü yok: '+a.tip);return}if(a.tip==='tasi'&&!(a.al&&a.ver&&a.esya)){h('taşımada esya, al ve ver gerekir');return}
      if(a.sure!==undefined&&!(a.sure>0))h('süre pozitif değil');if(a.sure&&a.tip==='yaris')h('yarış adımına süre konmaz');if(a.olmazsa&&!(no.get(a.olmazsa)<=i))h(`olmazsa önceki bir adım değil: ${a.olmazsa}`);if(a.nasil&&!['yaya','araba'].includes(a.nasil))h('nasil yaya ya da araba olur');
      if(a.tip==='yaris'&&a.rota&&!rotalar.has(a.rota))h(`olmayan rota: ${a.rota}`);if(a.tip==='konus'&&!(a.kim&&a.soz?.length))h('konuşmada kim ve soz gerekir');
      for(const q of hedefler(a)){if(!q.yaz)h('ekranda görünecek yaz eksik');if(q.soz&&!q.kim)h('sözü söyleyen kim yok');const n=Number.isFinite(q.x)&&Number.isFinite(q.y);if(q.yer?!yerler.has(q.yer)&&!n:!n&&!(a.tip==='yaris'&&!q.kim))h(q.yer?`olmayan yer: ${q.yer}`:'yer yok')}})}
  return K}
