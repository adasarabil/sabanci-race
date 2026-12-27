# Görev yazmak

Görevler `src/gorev/liste.js` içinde veridir, kod yazılmaz. Sırayı, süreyi, ödülü ve kaydı `src/gorev/motor.js` yürütür. Harita, ekran, E tuşu ve yarış bağlantısı `src/gorev/oyunda.js` içindedir.

```js
{id:'kitap',ad:'Geciken kitap',tanit:'Kütüphaneye bir iade var.',kosul:{yer:['Bilgi Merkezi']},odul:{para:80},adim:[
  {id:'sor',tip:'konus',yer:'FENS',kim:'Asistan',yaz:'Asistanla konuş',soz:['Bu kitap dün iade edilecekti.','Götürür müsün?']},
  {id:'gotur',tip:'tasi',esya:'Kitap',sure:90,al:{yer:'FENS',yaz:'Kitabı al'},ver:{yer:'Bilgi Merkezi',yaz:'Kitabı iade et'}}]}
```

## Görev

| Alan | Anlamı |
|---|---|
| `id`, `ad`, `tanit` | Kayıttaki kimlik, ekrandaki ad, telefondaki açıklama |
| `adim` | Sırayla yapılacaklar |
| `kosul` | Başlamak için gerekenler: `bitti` (görevler), `yer` (keşfedilmiş yerler), `para`, `kredi` |
| `odul` | `{para}`. Hesaba `islem()` ile geçer |
| `tekrar` | 1 ise bitince yeniden alınabilir |
| `dene` | 1 ise yalnız `?dev` ile başlatılır |

## Adım

| Tür | Ne zaman biter |
|---|---|
| `git` | Yere varınca |
| `konus` | `kim` ile E'ye basıp `soz` satırları bitince. Kişiyi motor koyar |
| `tasi` | `esya`, `al` yerinden alınıp `ver` yerine bırakılınca |
| `yaris` | `rota` en kötü `sira`. bitirilince. Yer verilirse yarış orada E ile başlar, verilmezse oyuncu menüden girer |

- **Yer:** `yer` haritadaki addır (`PLACES`) ya da `x`, `y`, `r` yazılır. Yol ortasına düşebilen kişilere `x`, `y` ver.
- **`yaz`:** her hedefte zorunlu, ekranda görünen cümle.
- **`kim`:** `al` ve `ver` içinde de kullanılır. O zaman varmak yetmez, kişiyle konuşulur.
- **`sure`:** saniye. `git`, `konus` ve `tasi` süreli olur; taşımada süre yük alınınca başlar. Dolarsa ya da oyuncu ışınlanırsa `olmazsa` adımına, yazılmadıysa aynı adımın başına dönülür.
- **`nasil`:** `yaya` ya da `araba`; yerin kendisine varılan adımlarda.

## Bilinmesi gerekenler

- Birden çok görev açık olabilir, yalnız takip edilen ilerler. Kuryelik gibi eski bir iş ya da mini oyun sürerken görev ve süresi bekler.
- İlerleme `gorev` anahtarında, adımın `id`'siyle saklanır. Yayınlanmış bir adımın `id`'sini değiştirme, o adımdaki oyuncu görevin başına döner. Araya adım eklemek sorun çıkarmaz.
- `npm test` listede olmayan yer, rota ya da adımı söyler, motorun bütün türlerini dener.
- Denemek için oyunu `?dev` ile aç, telefondan Görevler'e gir. Konsolda `G.motor.basla('deneme')` da olur.
