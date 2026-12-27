# Ekonomi: denge tablosu, galeri, ödüller (#13, #20, #22)

Oyuncu yarışıp iş yaparak para kazanıyor, kilitli arabaları alıyor. Kalos'tan Şahmeran'a giden yol budur.

## Nerede ne var

- `src/denge.js`: bütün fiyat ve ödüller, tekrar payı. Sayı değişecekse yalnız burası.
- `src/galeri.js`: araba kimde, satın alma, sıradaki hedef. `src/game/galeri.js`: menüdeki kilit, garajda araba değiştirme, yarış, ders ve madalya parası.
- `tools/denge.mjs`: aşağıdaki tabloları üretir (`node tools/denge.mjs`). `npm test` aynı hesabın makul aralıkta kaldığını dener.
- Kayıt: `arabalar`, `araba`, `tekrar` (para bölümünde), `madalya` (ilerlemede). Kayıt sürümü değişmedi.

## Hız

Yarış süreleri yapay zekânın aynı arabayla attığı turlardan, yarış başına 40 sn menü ve sayım payıyla. Oyuncunun birinci ve ikinci arasında bitirdiği varsayıldı. Kampüs hayatı işlerinin süresi (kurye 4, fotoğraf 3, mini oyun 2,5 dakika) **tahmindir**, oyuncuyla ölçülmedi.

| Bir saatte | ₺ |
|---|---|
| Yarış, Kalos, orta, rotalar değişerek | 5.421 |
| Aynı, kolay / zor | 3.804 / 7.354 |
| Yarış, Şahmeran | 6.433 |
| Hep aynı yarış | 2.168 |
| Kampüs hayatı işleri | 2.850 |

| Araba | Yarış fiyatı | Tek başına dakika | Sırayla toplam dakika | Hayat fiyatı | Hayat dakika |
|---|---|---|---|---|---|
| kalos | baştan | 0 | 0 | baştan | 0 |
| i20 | baştan | 0 | 0 | 1500 | 0 |
| vitara | baştan | 0 | 0 | 2000 | 3 |
| city | 2500 | 7 | 0 | 2500 | 13 |
| jetta | 3500 | 18 | 36 | 3500 | 35 |
| corsa | 4500 | 29 | 86 | 4500 | 56 |
| b216 | 5500 | 40 | 147 | 5500 | 77 |
| p308 | 6500 | 51 | 218 | 6500 | 98 |
| qashqai | 7500 | 62 | 302 | 7500 | 119 |
| b320 | 9500 | 85 | 407 | 9500 | 161 |
| byd | 12000 | 112 | 529 | 12000 | 213 |
| karaca | 14000 | 134 | 672 | 14000 | 256 |
| poyraz | 18000 | 179 | 855 | 18000 | 340 |
| sahmeran | 24000 | 245 | 1100 | 24000 | 466 |

"Tek başına": yalnız o araba için biriktirince. "Sırayla": Yarış'ta ucuzdan pahalıya hepsini alınca; altı bronz madalya baştan gelir sayıldı. Hepsi yaklaşık 18 saat.

## Madalya süreleri

Bronz Kalos'la rahat alınır, altın hızlı araba ister. Ölçü: `node tools/test-sim.mjs tur <rota> <araba> <hız payı>`. Ödünç arabayla ve odada verilmez.

## Açık kalanlar

- Sayılar gerçek oyuncuyla denenmedi. Oynayınca yavaş ya da hızlı gelirse `src/denge.js`.
- Parça, boya ve plaka hâlâ ücretsiz (#21).
- Kampüs hayatının ilk arabası 2. sınıfta gelmeli; sınıf sistemi yok, Kalos şimdilik baştan veriliyor.
