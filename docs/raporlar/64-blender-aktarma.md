# Blender'dan oyuna aktarma (#64)

Kullanımı [blender/README.md](../../blender/README.md) içinde. Burada nasıl çalıştığı ve ne denendiği var.

## Akış

1. `tools/bina.py` Blender'ın içinde `.blend` dosyasını okur: `Bina` koleksiyonundaki nesneler değiştiricileri uygulanmış hâlde, `Zemin Arazi` yalnız yükseklik için.
2. `tools/bina.mjs` binayı tanır: `osm_id` → `data/raw/osm.json` içindeki taban → `campus.json`'da en çok örtüşen bina. Çatılı yollar yerinden bulunur. Haritada olmayan yapılar yeni yapı olarak eklenir ve dış hattından çarpışır.
3. Oyuna gidecek yüzler seçilir, `public/m/bina/<ad>.z` yazılır. Biçim `bina.z` ile aynıdır (`src/world/bina-oku.js`).
4. Oyun önce `bina.z`'yi, sonra klasördeki dosyaları okur; sonra gelen aynı binanın yerine geçer.

## Hangi yüz alınmaz

Bu kurallar `bina.z` ile `.blend` dosyaları karşılaştırılarak çıkarıldı:

- Pencere, kapı ve locanın camı, doğraması ve kapı kasası (oyun kendi camını çizer). Denizliğin yalnız üstü ve önü kalır.
- Denizliğin altında kalan duvar yüzü ve 2 cm'lik adımda alanı sıfırlanan yüzler.
- Loca korkuluğunda çubuklar 36 cm'den sık dizilmez ve yalnız önden çizilir.
- Yazılar, tenteler ve oyunda yerinde başka bir bina olan banklar (kütüphanenin üç bankı Coffy'ye denk gelir).

Değişmemiş köşe ve cam `bina.z`'deki değerini ve sırasını korur. Oyun perdeyi ve gece ışığını camın sırasından seçtiği için sıra değişseydi pencereler de değişirdi.

## Ölçülen

`bina.z`'deki 45 yapı aktarılıp eskisiyle karşılaştırıldı:

| Sonuç | Yapı |
|---|---|
| Aynı (yüzler ve camlar; loca çubukları en çok 5 cm oynar) | 37 |
| Birkaç yüz farklı: `fass` 19, `sl` 2, `fens` 1 (görünmeyen kat alt ve üst yüzleri) | 3 |
| `.blend` oyundaki hâlinden farklı: `fman`, `universite-merkezi`, `universite-merkezi-2`, `catili-yol-fman-sinema`, `catili-yol-sl-fman` | 5 |

Yedi bina (`yurt-a1`, `fass`, `bilgi-merkezi`, `sl`, `lojman-h`, `yurt-b13`, `rektorluk`) oyunda aynı on noktadan önce ve sonra görüntülendi. Dokuzunda farklı piksel en çok %0,05. `yurt-b13` karesinde %0,9; aynı oyun iki kez açılınca da orada %2,3 oynuyor (geçen bulutun gölgesi).

İki dal: `coffy` ve `susam` ayrı dallarda değiştirilip aktarıldı, birleştirirken çakışma çıkmadı.

83 dosyanın 81'i aktarılabiliyor, toplam 600 KB kadar. Kalan ikisi `buyuk-merdiven` ve `shuttle-alani-barakalari-2`.
