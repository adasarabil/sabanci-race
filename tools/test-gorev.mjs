// Görev motoru, görüntüsüz: bütün adım türleri, süre, ödül, yarıda kalıp sürme ve görev listesinin yazımı. npm test çağırır
import {readFileSync} from 'node:fs';
import {kayitAc} from '../src/kayit.js';
import {Gorevler,denetle} from '../src/gorev/motor.js';
import {LISTE} from '../src/gorev/liste.js';
const Y={A:[0,0],B:[100,0],C:[0,100]},yer=h=>{const p=Y[h.yer];return p?{x:p[0],y:p[1],r:h.kim?2:10}:null};
const G=[
  {id:'g',ad:'Görev',odul:{para:50},adim:[{id:'git',tip:'git',yer:'A',yaz:'git'},{id:'kon',tip:'konus',yer:'B',kim:'Biri',yaz:'konuş',soz:['bir','iki']},{id:'tas',tip:'tasi',esya:'Koli',sure:30,al:{yer:'A',yaz:'al'},ver:{yer:'C',yaz:'ver'}}]},
  {id:'y',ad:'Yarış',adim:[{id:'yar',tip:'yaris',rota:'R',sira:2,yaz:'yarış'},{id:'don',tip:'git',nasil:'yaya',yer:'A',yaz:'dön'}]},
  {id:'k',ad:'Koşullu',kosul:{bitti:['g'],yer:['Göl'],para:100,kredi:3},tekrar:1,odul:{para:5},adim:[{id:'a',tip:'git',yer:'A',yaz:'a'}]},
  {id:'s',ad:'Süreli',adim:[{id:'a',tip:'konus',yer:'B',kim:'Biri',yaz:'a',soz:['bir']},{id:'b',tip:'git',sure:20,olmazsa:'a',yer:'C',yaz:'b'}]}];
/** tarayıcının kayıt alanı; sayfa yenilemek = aynı alanla yeniden kurmak */
const alan=()=>{const m=new Map();return{get length(){return m.size},key:i=>[...m.keys()][i]??null,getItem:k=>m.get(k)??null,setItem:(k,v)=>{m.set(k,String(v))},removeItem:k=>{m.delete(k)}}};
const kur=(d=alan(),liste=G,durum)=>{const store=kayitAc(d),O=[],m=new Gorevler({liste,store,yer,durum,olay:(a,b)=>O.push([a,b])});return{d,store,m,O,ad:()=>O.map(o=>o[0]).join(),yenile:l=>{store.yaz();return kur(d,l||liste,durum)}}};
const p=(k,o={})=>({x:Y[k][0],y:Y[k][1],yaya:true,hiz:1,...o}),uzak={x:900,y:900,yaya:true,hiz:1};

export function gorevTest(ok){
  {let t=kur();t.m.basla('g');t.m.step(.1,uzak);const a=t.m.adim.id;t.m.step(.1,p('A'));const b=t.m.adim.id;t.m.step(.1,p('B'));const c=t.m.adim.id;
    ok(a==='git'&&b==='kon'&&c==='kon','git','yalnız hedefe varınca ilerler');
    t.m.kullan();const s1=t.O.at(-1)[1].yazi;t.m.step(.1,uzak);const sus=t.m.n===-1&&t.O.at(-1)[0]==='sustu';t.m.kullan();t.m.kullan();const s2=t.O.at(-1)[1];t.m.kullan();
    ok(s1==='bir'&&sus&&s2.yazi==='iki'&&s2.son&&t.m.adim.id==='tas','konuş','sözler sırayla, uzaklaşınca baştan');
    t.m.step(40,uzak);const y1=t.m.sure===null&&!t.m.q.f;t.m.step(.1,p('A',{hiz:12}));const hiz=!t.m.q.f;t.m.step(.1,p('A'));const al=t.m.q.f===1&&t.m.sure.t===30;t.m.step(31,uzak);const geri=!t.m.q.f&&t.m.adim.id==='tas'&&t.O.at(-1)[0]==='olmadi';
    t.m.step(.1,p('A'));t.m.step(5,uzak);t.m.step(.1,p('C'));
    ok(y1&&hiz&&al&&geri&&t.m.gorev===null&&t.store.get('atm',0)===1910&&t.store.get('hesap')[0].join()==='Görev,50','taşı ve ödül','süre yükü alınca başlar, dolunca yük baştan alınır, 50 ₺ hesaba işlenir');
    t=t.yenile();ok(!t.m.alinir('g')&&!t.m.basla('g')&&t.m.K.B.g===1&&t.store.get('atm')===1910,'bitmiş görev','yenileyince ikinci kez para vermez')}
  {const t=kur();t.m.basla('y');t.m.step(.1,p('A'));const x=t.m.yarisBitti(1,'başka'),k=t.m.yarisBitti(3,'R'),a=t.m.adim.id;t.m.yarisBitti(2,'R');const b=t.m.adim.id;t.m.step(.1,p('A',{yaya:false}));const c=t.m.gorev;t.m.step(.1,p('A'));
    ok(!x&&k&&a==='yar'&&b==='don'&&c&&!t.m.gorev&&!t.m.yarisBitti(1,'R'),'yarış','doğru rota ve sıra ister; "yaya" adımı arabadayken bitmez')}
  {const t=kur();t.m.basla('s');t.m.kullan();t.m.kullan();const s=t.m.sure.t;t.m.step(21,uzak);const a=t.m.adim.id;t.m.kullan();t.m.kullan();t.m.olmadi('isin');ok(s===20&&a==='a'&&t.m.adim.id==='a'&&t.O.at(-1)[1].neden==='isin','süreli adım','süre dolunca ya da ışınlanınca "olmazsa" adımına döner')}
  {let bozuk=[];/* her adımda sayfa yenilenir */let t=kur();t.m.basla('g');const git=(ne,ad,f=0)=>{ne(t.m);t=t.yenile();if(t.m.adim?.id!==ad||(t.m.q?.f||0)!==f)bozuk.push(ad)};git(()=>{},'git');git(m=>m.step(.1,p('A')),'kon');git(m=>{m.kullan();m.kullan();m.kullan()},'tas');git(m=>m.step(.1,p('A')),'tas',1);git(m=>{m.step(9,uzak);m.step(.5,uzak)},'tas',1);const sn=t.m.sure.t;git(m=>{for(let i=0;i<20;i++)m.step(1,uzak)},'tas',1);
    ok(!bozuk.length&&Math.abs(sn-21)<1&&t.m.sure.t>=5&&t.m.sure.t<=5.1,'yenileyince',bozuk.length?'yanlış adım: '+bozuk.join():'her adımda kaldığı yerden, kalan süresiyle (en az 5 sn)')}
  {const t=kur();t.m.basla('g');t.m.basla('s');t.m.step(.1,p('A'));const bek=t.m.K.L.g.a==='git';t.m.sec('g');t.m.step(.1,p('A'));const il=t.m.K.L.g.a==='kon'&&t.m.K.L.s.a==='a';t.m.birak();const s=t.m.K.s;t.m.birak();ok(bek&&il&&s==='s'&&!t.m.gorev&&!t.m.birak(),'birden çok görev','yalnız takip edilen ilerler, bırakınca öbürüne geçer')}
  {let d={para:0,kredi:0,yer:new Set()};const t=kur(alan(),G,()=>d);const a=t.m.alinir('k');t.m.K.B.g=1;d={para:100,kredi:3,yer:new Set(['Göl'])};const b=t.m.alinir('k'),c=[{para:99},{kredi:2},{yer:new Set()}].some(e=>{const o=d;d={...d,...e};const v=t.m.alinir('k');d=o;return v});for(let i=0;i<2;i++){t.m.basla('k');t.m.step(.1,p('A'))}ok(!a&&b&&!c&&t.m.K.B.k===2,'koşullar','önceki görev, yer, para, kredi; tekrarlanan yeniden alınır')}
  {const L=[7,'x',[],{L:5,B:'a',s:{}},{L:{g:null,s:7},s:'g'},{L:{g:{a:'tas',f:1,t:'çok'}},s:'g'},{L:{g:{a:'silinmiş',f:1,t:4}},s:'yok'},{L:{s:{a:'b',t:1e9}},s:'s'}],r=L.map(v=>{try{const d=alan(),s=kayitAc(d);s.set('gorev',v);s.yaz();const t=kur(d);t.m.step(.1,uzak);return(t.m.adim?.id||'-')+(t.m.sure?Math.round(t.m.sure.t):'')}catch(e){return e.message}}).join();
    const t=kur();t.m.basla('g');const y=t.yenile(G.slice(1)),z=y.m.gorev===null;y.m.basla('s');const g=y.yenile(G);ok(r==='-,-,-,-,-,tas30,git,b20'&&z&&!!g.m.K.L.g&&g.m.gorev.id==='s','bozuk ya da eski kayıt',r==='-,-,-,-,-,tas30,git,b20'?'oyun açılır; listeden çıkan görevin kaydı durur':r)}
  // oyundaki liste
  {const oku=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8'),b=oku('src/world/landmarks.js'),yerler=new Set([...b.slice(b.indexOf('PLACES=['),b.indexOf('export class Signs')).matchAll(/\[(?:'([^']+)'|"([^"]+)"),-?\d/g)].map(m=>m[1]||m[2])),rotalar=new Set(JSON.parse(oku('public/campus.json')).routes.map(r=>r.n)),K=denetle(LISTE,yerler,rotalar);
    ok(yerler.size>50&&!K.length,'src/gorev/liste.js',K.length?K.join('; '):`${LISTE.length} görev, yerleri ve rotaları var`);
    const kotu=[{id:'a',ad:'A',adim:[{id:'1',tip:'uç',yaz:'x'}]},{id:'b',ad:'B',adim:[{id:'1',tip:'git',yer:'Yok',yaz:'x'}]},{id:'c',ad:'C',adim:[{id:'1',tip:'konus',yer:'Göl',yaz:'x'}]},{id:'d',ad:'D',adim:[{id:'1',tip:'tasi',al:{yer:'Göl',yaz:'x'}}]},{id:'e',ad:'E',adim:[{id:'1',tip:'git',yer:'Göl',yaz:'x',olmazsa:'2'},{id:'2',tip:'yaris',rota:'Yok',yaz:'x'}]},{id:'f',ad:'F',kosul:{bitti:['yok']},adim:[{id:'1',tip:'git',yer:'Göl',yaz:'x'}]},{id:'g',ad:'G',odul:{para:-5},adim:[]}];
    ok(kotu.every(g=>denetle([g],yerler,rotalar).length),'yazım denetimi','olmayan yer, rota, adım ve görev yakalanıyor')}
}
