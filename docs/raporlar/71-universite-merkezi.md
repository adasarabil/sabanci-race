# Üniversite Merkezi: yemekhane, merdivenler ve zemin (#71)

## 1. adım: iki bina arasındaki dış merdiven ve üst meydan

Solda eski, sağda yeni. Yukarıdan aşağı: batı meydanından, merdivenin üstünden, doğudan, kuşbakışı.

![Önce ve sonra](71-universite-merkezi.webp)

| Yön | Street View |
|---|---|
| Batı meydanından | [aç](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.891651,29.3795004&heading=118&pitch=1&fov=90) |
| Merdivenin üstünden | [aç](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.8916637,29.3797916&heading=262&pitch=-20&fov=90) |
| Doğudan | [aç](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.8916909,29.3803584&heading=234&pitch=3&fov=60) |

### Ölçüler

Yerinde ölçülmedi, Street View'dan çıkarıldı.

- **Yükseklik:** fotoğrafta 28 basamak sayıldı, 16 cm'den 4,5 m. Fotoğraf adreslerindeki yükseklik altta 159-160, üstte 164 m. Oyunda 28,2'den 32,35'e, 26 basamak: üst kot, haritanın doğudaki kotuyla (32,2-32,4) aynı düzlükte.
- **Yer:** alt kenar x 101, üst kenar x 111-112. Üstten altıncı basamağın altında sahanlık var.

### Harita

- `umKot` (`tools/build-map.py`) araziyi ve basamakları kurar. 419 hücre değişti, en çok 3,06 m. Yarış rotaları, yollar ve `splat.png` aynı.
- `map.bin` içinde ayrıca 332 bayt üçgen sırası farkı var, bu bilgisayardaki üreticiden geliyor; yükseklikler aynı.
- `yaya.z` elle değişti: kapanan kuzey kapısına giden parça çıktı, ana kapıdan salona iki parça eklendi. `map rnd/yol_aktar.py` yeniden çalıştırılırsa bu fark yinelenmeli.

### Denenen

- Merdiven yukarı, aşağı ve yandan; üst meydan doğuya kadar; ana kapıdan içeri: adım adım yürütüldü, takılan yok. Kapalı yerden geçilmiyor.
- Yaya tarifi dört yerden yemekhanenin ana kapısına çıkıyor.
- Kuzey koridoruna içeriden bakıldı: arazi ve basamak görünmüyor.

### Kalan

- Kuzey cephesinin pencereleri eski kota göre, bir kısmı üst meydanın altında. Yemekhane adımında düzelecek.
- Korkuluklar, pergola ve üst kat girişi yok. Aynı adımda gelecek.
- Dış merdiven dokunmatikte, gece ve iki kişilik odada denenmedi.

## 2. adım: çimdeki renkli merdiven

Solda eski, sağda yeni; üstte [alttan](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.8912249,29.3791688&heading=75&pitch=-3&fov=80), altta yandan.

![Önce ve sonra](71-renkli-merdiven.webp)

- `src/world/renkli.js` çizer. Çizgisi haritadan gelir: `campus.json` "stair" listesinde `r:1`. Arazi ve yol değişmedi.
- **30 basamak** (eskiden 23), her biri 12,4 cm. Fotoğraftan sayıldı.
- **Renkler** alttan üste ikişer basamak: sarı, turuncu, kırmızı, mor, mavi, yeşil; en üst ikisi kırmızı. Sıra 2014 Street View'dan, üst basamaklar yeni fotoğraflarla aynı.
- Basamakların üstünde tuğla şerit, iki yanda beş parçalı beton duvar, gül ve çalılar, sağda küre lamba.

Denenen: yukarı, aşağı ve merdivenden ana kapıya yüründü; yan duvardan geçilmiyor. Gündüz, gece ve `?mobil` ile bakıldı. Kare süresi ölçülmedi.

Kalan: küre lamba gece yanmıyor (D4, #30). Alttaki yolun iki yanındaki ağaç sırası fotoğraftakinden seyrek.
