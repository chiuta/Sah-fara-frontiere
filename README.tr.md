# Șah fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 15.3.3 · **Son güncelleme:** 2026-11-22

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Satranç varyantlarının bir atlası/ansiklopedisi: 706 varyant ve 299 sözlük maddesi, bazıları için oynanabilir motorlarla.

**Canlı uygulama:** https://chiuta.github.io/Sah-fara-frontiere/

![Ekran görüntüsü](screenshot.en.png)

**15.2.0'daki yenilik:** motor seviye 4 ("uzman", derinlik 7, 1,5 milyon düğüm sınırı); seviye 3'e karşı 51 oyunluk bir simülasyonda 0,73 puan aldı (Wilson %95 [0,59, 0,83]). 0-3 arasındaki seviyeler değişmedi.

**15.1.0'daki yenilik:** atlasta zorluk ve oyuncu sayısı filtreleri ve Satranç masası'nda yeni bir "Motora karşı" sekmesi (ayarlanabilir motor seviyesi, hamle geri alma, PGN indirme, bir PGN'den devam etme). Bkz. `CHANGELOG.md`.

## Nedir

Șah fără frontiere ("Sınırsız satranç"), tek bir HTML dosyasında bir atlastır (v14.6.4, son güncelleme 2026-11-22; atlas içeriğinin tarihi 2026-11-22; Atlantykron 2026 atölyesi için hazırlanmıştır) ve 1005 madde içerir: 706 satranç varyantı (çevrimiçi, modern, tarihî, bölgesel, geometrik, fairy, büyük tahtalı, yapay zekâlı) ve 299 sözlük terimi (tarih, yapay zekâ, oyuncular, açılışlar). "Bu atlas hakkında" bölümüne göre dosya, bir Python betiğinden ve bir JSON veri dosyasından üretilmiştir; çalışma zamanı bağımlılığı yoktur ve yapay zekâ destekli yinelemelerle geliştirilmiştir.

## Özellikler

- Arama ve filtreler: Tümü / Varyantlar / Sözlük; kategoriler (Çevrimiçi, Modern, Tarihî, Bölgesel, Geometrik, Fairy, Büyük Tahtalar, Yapay Zekâlı); "Tüm maddeler", "Yalnızca oynanabilir", "Yalnızca belgelenmiş"; kaynak işaretleri (doğrulanmış kaynak, Chaturanga'dan ilişkili oyun, deneysel/sentetik) ve zorluk seviyeleri.
- Seçilmiş koleksiyonlar: "Günün varyantı" (belirleyici biçimde seçilir), "Temel olanlar", "Egzotik", "Yeni geometriler".
- "Yeni başlayanlar" ve "Beni şaşırt" düğmeleri (rastgele varyant).
- Her madde için bir sayfa; motoru olan varyantlar için "▶ Oyna": etkileşimli tahta, "Kurallar: AÇIK", "YZ" ve "YZ - YZ", "Geri al", "Sıfırla", "Adım", "Çevir", ses, notasyon (CJK / WXF), tam ekran, "PGN" ve "FEN" dışa aktarımı; yerel ELO sıralaması.
- "Kurs": 7 günlük rehberli bir yol ve açılabilir 17 başarı (rozet).
- "CSV dışa aktar (tüm maddeler)" ve "BibTeX olarak alıntıla"; paylaşım için bir "Bağlantı" düğmesi.
- Koyu/açık tema, üç metin boyutu, yakınlaştırma.
- "İlerleme yedeği" ("Bu atlas hakkında" içinde): ilerlemeyi, rozetleri, ELO'yu ve yerel tercihleri (`sah-fara-frontiere.` anahtarları) bir JSON dosyasına aktarır ve dosyadan içe aktarır; içe aktarmada dosya doğrulanır ve onay istenir.

## Yeni özellikler (14.4.0) — "Satranç masası"

"Kurs" yanındaki "Satranç masası" düğmesinden, beş sekmeli bir iletişim kutusunda açılırlar. **Kapsam:** tüm yeni özellikler **standart satrançla** ilgilidir (FIDE kuralları, kendi motoru, perft ile doğrulanmış); atlastaki 706 varyant kapsanmaz ("▶ Oyna" kipleri değişmeden kalır).

- **FFF.p2p ile iki oyunculu oyun** — iki kişi, tarayıcılar arasında doğrudan WebRTC, **sunucusuz**: iki kodu elle değiş tokuş edersiniz (kopyala/yapıştır veya QR kodu), ardından oyun "lockstep" olarak ilerler: ev sahibi (Beyaz) her hamleyi doğrular ve numaralandırır, konuk (Siyah) onu ev sahibinin yankısından sonra uygular; sapma olursa durumun tamamı yeniden gönderilir. Teklifle beraberlik ve yeni oyun (kabul/ret), terk etme, PGN dışa aktarma, oyunu çözümleyiciye gönderme. **Sınırlar:** satranç saati yok; hamle geri alma yok; sohbet yok; sayfa yeniden yüklenince oyun devam etmez; rakipler birbirlerinin IP adresini görür; simetrik NAT'lar (mobil/kurumsal ağlar) isteğe bağlı eklenebilen (varsayılan olarak boş) STUN/TURN gerektirir — bu durumda genel IP o sunucuya ulaşır.
- **Yerel çözümleyici** — "Konumu çözümle" (piyon cinsinden değerlendirme, en iyi hamle, en iyi hamlelerin sıralaması, bulunduğunda zorunlu mat açıkça bildirilir) ve "Oyunu çözümle" (en iyisinden çok daha zayıf hamleleri işaretler). FEN ve PGN yükleyebilir/dışa aktarabilirsiniz. Sabit derinlikli alfa-beta araması (belirleyici, saatten bağımsız); bir turnuva motoru **değildir** (Stockfish değildir) ve değerlendirme yaklaşıktır.
- **Günün meydan okuması** — **tarihten belirleyici biçimde** üretilen "1 veya 2 hamlede zorunlu mat" problemi (aynı gün herkes için aynı, ağ olmadan); motor tam olarak bir kazandıran ilk hamle olduğunu denetler. Yanlış hamle: nedenini açıklayan bir ileti ve 2 hamlede matta rakibin savunması. Çözülen günlerin serisi (yerel). Üretim hiçbir konum bulamazsa uygulama sabit bir yedek problem kullanır ve bunu belirtir.
- **"Neden oynayamıyorum?"** — bir taşa veya bir kareye dokunursunuz ve uygulama sözcüklerle açıklar: boş kare, rakibin taşı, taşın geometrisi, kapalı yol, kendi şahı şahta kalırdı, rok yapılamaz (şah oynadı, kale oynadı, saldırı altındaki kare, arada taşlar var), en passant, terfi vb.; düğme ve `W` tuşu.
- **Klavye ve sesli bildirimler** — 64 etiketli düğmeden oluşan bir tahta, oklar + Enter, bir komut alanı (SAN veya koordinatlar, örn. `Nf3`, `e2e4`), `L` (son hamle), `S` (durum), `M` (oynayabilen taşlar), `W` (neden oynayamıyorum) tuşları; bildirimler bir `aria-live` bölgesinde ve isteğe bağlı olarak sesle (Web Speech, tarayıcıda ses varsa; yoksa bunu açıkça söyler).
- **Yerel Elo turnuvası** — Ben, kolay/orta/gelişmiş YZ ve aynı tahtadaki diğer kişiler, round-robin; maçlar tahtada oynanır veya YZ–YZ olarak simüle edilir; Elo sıralaması sonuçlardan yeniden hesaplanır, JSON/CSV dışa ve içe aktarım. Elo ölçeği turnuvaya **özgüdür**, FIDE ile karşılaştırılamaz. YZ–YZ simülasyonunda gelişmiş seviye 3 derinlik kullanır (5 değil), ilk 4 yarım hamle maç tohumundan rastgeledir ve oyun 200 yarım hamlede durur (beraberlik) — bu da arayüzde belirtilir.

**Motor ve gücü.** Seviyeler: kolay = derinlik 1, neredeyse eşit hamleler arasında seçim; orta = derinlik 2; gelişmiş = düğüm bütçeli derinlik 5. Kontrol maçlarında (3 rastgele açılış × 2 renk, 160 yarım hamle): kolay, rastgele hamlelere karşı 12–0 kazandı; gelişmiş, ortaya karşı 6–0 ve kolaya karşı 6–0 kazandı. Küçük örneklemler: sırayı gösterir, Elo cinsinden ölçülebilir bir güç göstermez. Üç kez tekrarla beraberlik, 50 hamle kuralı ve yetersiz materyal otomatik uygulanır. Saat yok.

**Diller.** Arayüz, FFF takımının iletişim kutuları ve Satranç masası sayfa dilini izler ve Rumence, İngilizce, Fransızca, İtalyanca, İspanyolca, Portekizce, Macarca ve Almanca olarak mevcuttur; kontrol çubuğundaki seçici (veya masanın Erişilebilirlik sekmesindeki) tüm sayfayı değiştirir. Atlas içeriği şöyle çevrilmiştir: 1005 maddenin (706 varyant + 299 sözlük maddesi) kural metni ve alt başlığı 8 dilin hepsinde mevcuttur, kurs, "Bu atlas hakkında" bölümü, meta açıklama ve yaklaşık 430 genel etiket de öyle. **Hâlâ Rumence olanlar:** yaklaşık 4000 tekil etiket (benzersiz ifadeler, örn. "960 konum"), İngilizce ad veya terim olan bazı etiketler (Lichess, Streaming, …) ve doğal olarak özel adlar (oyuncular, motorlar, ürünler, kuruluşlar, açılışlar) ile kısaltmalar (FIDE, NNUE…). **Rumence ve İngilizce dışındaki çeviriler otomatiktir ve ana dili konuşanlarca doğrulanmamıştır.**

Testler: `node tests/fff-r8.test.mjs` (Playwright, ağ engelli, P2P için 2 sayfa, axe, 1280×800 ve 360×740) ve `node tests/engine.test.mjs` (Node'da motor: perft, FEN, SAN, beraberlikler, N hamlede mat, açıklamalar).

## Kullanım kılavuzu

1. Bir madde bulmak için arama alanını ve filtreleri (Tümü, Varyantlar, Sözlük, kategoriler) kullanın; açmak için bir karta tıklayın.
2. Sayfada kuralları okuyun; motor varsa "▶ Oyna"ya basın.
3. Klavye kısayolları ("?" penceresinden): `/` aramaya odaklanır; `R` rastgele varyant; `B` yeni başlayanlar için varyantlar; `T` temayı değiştirir; `A` metin boyutunu değiştirir; `C` rehberli yolu açar; `?` yardım; `Esc` pencereleri kapatır; `Enter` veya `Space` odaktaki kartı açar; `Tab` / `Shift+Tab` gezinme.
4. "📚 Kurs" 7 günlük yolu açar; ilerleme yerel olarak kaydedilir ve "İlerlemeyi sıfırla" onu siler.
5. Oyun sırasında konumu veya oyunu "PGN" / "FEN" ile dışa aktarabilirsiniz.
6. "Bu atlas hakkında →" atlas, sürüm ve yazar hakkında bilgi içerir; maddeler oradan CSV veya BibTeX olarak dışa aktarılabilir.

## Gizlilik ve ağ

- Yerel: `localStorage` içinde, `sah-fara-frontiere.` önekiyle — atlas durumu (`sah-fara-frontiere.state:v2`), kurs (`sah-fara-frontiere.curriculum:v1`), tema, metin boyutu, ses, notasyon ve glif stili, rozetler, oyun istatistikleri, oyuncunun ELO'su, geçerli oyun durumu ve "hoş geldiniz"/görülen tur işaretleri.
- "Satranç masası" özellikleri ayrı `sff_r8_` anahtarlarını kullanır (bildirim/ses tercihleri, turnuva, günlük seri, günün probleminin önbelleği); FFF takımı yedekleme (dışa/içe aktarma/silme) ve sürüm numarasından erişilen "Şeffaflık" penceresini ekler.
- Tek yeni ağ iletişimi, iki oyunculu isteğe bağlı oyundur: iki oyuncu arasında doğrudan WebRTC, elle sinyalleşme ve yalnızca girerseniz bir STUN sunucusu (bildirilen çıkış: 0).
- Ağ: denetlenen kodda `fetch` çağrısı yoktur ve harici sunuculardan yüklenen betik/yazı tipi yoktur. Sayfalar kaynaklara bağlantılar içerir (örneğin Wikipedia, FIDE Handbook, Lichess, chessvariants.com); bunlar yalnızca tıklarsanız açılır. Uygulama metni şöyle der: "Works offline, no tracking, no ads".
- Yapay zekâ motoru tarayıcıda yerel olarak çalışır.

## Yerel / çevrimdışı çalıştırma

`index.html` dosyasını (yaklaşık 2,4 MB) indirin ve bir tarayıcıda açın; internetsiz çalışır. Yalnızca harici kaynaklara bağlantılar bağlantı gerektirir.

## Durum

Kararlı, sürüm 15.2.0 (2026-10-27). Atlas (706 varyant + 299 sözlük maddesi) tamamdır; oynanabilir motorlar varyantların bir bölümünü kapsar. Satranç masası yalnızca standart satranç içindir. Oyunlar arasında birleşik bir yerel çok oyunculu kip planlanmıştır, uygulanmamıştır. Değişiklikler: `CHANGELOG.md`.

## Çevrimdışı

Her şey tek `index.html` dosyasından çalışır: CDN yok, harici yazı tipi veya betik yok, izleme yok, hesap yok. Bir service worker uygulamayı çevrimdışı başlangıç için önbelleğe alır. Yapay zekâ motorları tarayıcıda yerel olarak çalışır; isteğe bağlı iki oyunculu oyun oyuncular arasında doğrudan WebRTC kullanır (sunucu yok).

## Geçmiş / Değişiklik günlüğü
### 14.6.13 — 2026-10-23

- Dokunmatik cihazlarda en az 44 px dokunma hedefleri (`pointer:coarse`); masaüstü değişmedi.

### 14.6.12 — 2026-10-23

- Yerel depolama anahtarları artık `sah-fara-frontiere.` önekini kullanıyor (başlangıçta, herhangi bir okumadan önce `FFF.store.migrate`): mevcut veriler otomatik korunur ve eski `.fff.json` yedekleri hâlâ içe aktarılabilir.

- **14.6.10 — 2026-10-22:** Ağırlık ve DOM: sayfa 8,4 MB'tan 3,2 MB'a ve başlangıçta yaklaşık 22.500'den yaklaşık 1.700 DOM düğümüne düşer. 1.005 kart hafif iskelet olarak oluşturulur (aria-label, tabindex) ve içerikleri yalnızca görünüm alanına yaklaştıklarında (IntersectionObserver, 1.400 px kenar boşluğu) oluşturulur ve uzaklaştıklarında serbest bırakılır; ölçülen yüksekliklerini korurlar, böylece kaydırma sıçramaz; arama vurgulaması hidrasyon sırasında uygulanır. İçerik çevirileri (en, fr, it, es, pt, de, hu; 5,3 MB) yalnızca seçilen dil için (artı yedek olarak İngilizce) yüklenen `i18n/vi18n-<lang>.js` dosyalarına taşındı; service worker bunları önbelleğe alır ve boşta kalındığında sayfa kalanını arka planda indirir (Save-Data / yavaş bağlantılarda atlanır), böylece uygulama tamamen çevrimdışı kalır; bir paket yüklenemezse seçilen dilde bir bildirim gösterilir. Başarılar, hakkında, karşılama bandı ve yardım düğmeleri için kaba işaretçilerde 44 px dokunma hedefleri. Yeni test: `tests/lazy.test.mjs`.

### 14.6.9 — 2026-10-22

fff-kit 1.1.4: dokunma hedefleri ve asgari metin boyutu; dokunma hedefleri ve metin boyutu düzeltildi.

- 14.6.8 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600.000 yineleme, clickjacking karşıtı koruma
- 14.6.7 — 2026-10-22: onaylar ve kopyalama yedekleri artık confirm()/prompt() yerine çevrilmiş satır içi iletişim kutuları kullanıyor; çevrimdışı başlangıç için gerçek service worker ve manifest; mobil ve erişilebilirlik iyileştirmeleri: en az 12 px metin ve en az 24 px dokunma hedefleri.
- **14.6.6 — 2026-10-22:** "deneysel varyant" ve "ilişkili oyun" rozetlerinin araç ipuçları ve erişilebilirlik etiketleri artık tüm dillere çevrildi (Rumence kalmıştı).
### 14.6.5 — 2026-10-22
- Çeviri düzeltmeleri: sayfa başlığı ve meta etiketleri arayüz dilini izler; etiket filtresi düğme etiketleri ve tahta/tür etiketleri 8 dilin hepsinde çevrildi.

### v14.6.4 — 22 Ekim 2026
- 460. madde (Ermenistan) düzeltildi: üç Olimpiyat unvanı (2006, 2008, 2012) ardışık değildi (2010'da Ukrayna kazandı) ve Aronian 2014'te dünyada üçüncü değil ikinciydi; "hat-trick" ifadesi 8 dilin hepsinden kaldırıldı. İnceleme için işaretlenen 26 madde doğrulandı; başka hata bulunmadı.

### v14.6.3 — 21 Ekim 2026
- 26 atlas maddesi doğrulandı ve düzeltildi (örn. 1936 resmî olmayan Münih Olimpiyatı, Steinitz'in biyografisi, federasyon sayısı); belgelenmemiş altı fairy-chess kavramı artık bir "kavram belgelenmemiş" notu taşıyor. Rumence dışındaki 7 dile yaklaşık 2.700 etiket daha çevrildi (toplam 3.183 satır); özel adlar, yıllar ve kısaltmalar değişmeden kalır.

### v14.6.2 — 19 Ekim 2026
- "Satranç masası" ve özellikleri (iki oyunculu oyun, çözümleyici, günün meydan okuması, "neden oynayamıyorum?", klavye ve sesli oyun, yerel Elo turnuvası) güncel sürümde mevcut: betik önceki bir temizlikte yanlışlıkla kaldırılmıştı ve aynı davranışla geri yüklendi (14.6.0); testler güncellendi. Masanın metinleri artık sayfa dilini izliyor (ayrı dil tercihi kaldırıldı).
- Atlas içeriği 8 dile çevrildi: 1005 maddenin tümünün kural metni ve alt başlığı, kurs, "Bu atlas hakkında", meta açıklama ve yaklaşık 430 genel etiket; düzeltildi: "ȘAH" başlığı bazı dillerde yanlışlıkla "şah" (satranç hamlesi) olarak çevrilmişti.

### v14.4.0 — 14 Ekim 2026 (8. tur, C1a)
- Standart satranç için "Satranç masası": iki oyunculu P2P oyun (sunucusuz), yerel çözümleyici, tarihten belirlenen günün meydan okuması, "neden oynayamıyorum?", sesli bildirimli klavye oyunu, yerel Elo turnuvası; yeni metinler için 8 dil.
- `app.json` ile FFF kit (core, label, bundle, qr, p2p, tts); yeniden hesaplanmış özetlerle CSP; sürüm numarasından yedekleme ve "Şeffaflık" penceresi; `tests/fff-r8.test.mjs` ve `tests/engine.test.mjs` testleri.
- Atlas (1005 madde) ve mevcut "▶ Oyna" kipi değişmedi (bir testte doğrulandı).

### v14.3.1 — 12 Ekim 2026
- Sürüm ve son güncelleme tarihi uygulamada gösterilir ("Bu atlas hakkında", alt bilgi); başlık, üst bilgi, "Güncellendi" istatistiği ve BibTeX v14.3.1 / 12 Ekim 2026'yı gösterir.

### v14.3 — 11 Ekim 2026
- Dar (≤820 px) veya kısa (≤560 px) ekranlarda komut çubuğu artık üstte yapışık kalmaz: bir telefonda 740 pikselin ≈620 pikselini alıyor ve kartları örtüyordu (ilk kartlara tıklamak onlara ulaşmıyordu); masaüstünde kartlarda `scroll-margin-top` vardır, böylece yapışkan çubuğun altında kalmazlar.
- Yapay zekâ hesaplarken tahtanın altında görsel bir "YZ düşünüyor… N sn" göstergesi (durum yine mevcut `aria-live` bölgesiyle bildirilir); `prefers-reduced-motion` tercihine uyar.
- "Hoş geldiniz" bandı artık içeriğin en üstünde ("Günün varyantı"ndan önce) görünür, seçilmiş bölümlerin altında değil.
- Boyut (≈1,9 MB) aynı kalır: ~1,05 MB veridir (zaten kompakt) ve çevrimdışı çalışma için ~230 KB base64 yazı tipidir.

### v14.2 — 11 Ekim 2026
- Güvenlik: CSP ilkesi artık betikler için `'unsafe-inline'`, `'wasm-unsafe-eval'` ve `blob:` içermiyor (satır içi betikler artık SHA-256 özetiyle yetkilendirilir); `worker-src` değeri `'none'`.
- Yerel ilerlemenin (rozetler, kurs, ELO, tercihler) "Bu atlas hakkında" içinden dışa/içe aktarımı.
- Sürüm v14.2'ye güncellendi (README, uygulama içi gösterim, BibTeX).

### v14.1 — 11 Ekim 2026
- Erişilebilirlik: ayrıntı iletişim kutusunun artık örtük bir başlığı (erişilebilir adı) var, "Destek" bloğu etiketli bir bölge (aside); axe denetiminde ihlal yok.
- Uyumsuz tarayıcı uyarısından satır içi onclick işleyicisi kaldırıldı (yerine bir dinleyici kondu).
- Tarih ve sürüm güncellendi: v14.1, 11 Ekim 2026 (başlık, üst bilgi, "Güncellendi" istatistiği, BibTeX).

## Lisans

MIT — bkz. `LICENSE` dosyası. `index.html` içindeki üst bilgi ve arayüz metni aynı lisansı belirtir (arayüzdeki önceki bir "CC-BY-SA 4.0" ifadesi, çelişkiyi gidermek için denetim sırasında, 2026-10-11'de kaldırıldı).

İstisna — üçüncü taraf materyali: bazı varyantların özetleri ve açıklamaları, uygulamada bağlantı ve teşekkür olarak belirtilen kamuya açık kaynaklara (Wikipedia, FIDE, Lichess, chessvariants.com) dayanır. MIT lisansı yazarın özgün katkısını (kod, seçki, kendi metinleri) kapsar; üçüncü taraflardan alınan veya uyarlanan her metin kaynağın lisansı altında kalır (örn. Wikipedia için CC BY-SA) ve yeniden kullanan kişi tarafından denetlenmelidir.

## Ticari markalar

Oyun adları sahiplerinin ticari adlarıdır ve betimleyici olarak kullanılır; proje onlarla ilişkili değildir.

## Yazar

Alexio — Alexandru-Ionuț Chiuță, iletişim: alexio@trom.tf. Uygulama onu yazar, geliştirici ve müzisyen olarak sunar; TROM projesi, Editura Tornada ve Centrul StrING'den söz eder.

## English summary

Șah fără frontiere, tek dosyalık bir satranç varyantları atlasıdır: 706 varyant ve 299 sözlük maddesi; arama, filtreler, oynanabilir motorlar (yerel YZ, PGN/FEN dışa aktarımı, yerel ELO), 7 günlük rehberli bir kurs, rozetler ve CSV/BibTeX dışa aktarımı. 14.4.0'dan beri standart satranç için bir "Satranç masası", WebRTC üzerinden iki oyunculu oyun (elle sinyalleşme, sunucusuz), basit bir yerel çözümleyici, belirleyici bir günlük mat bulmacası, "neden oynayamıyorum?" açıklamaları, sesli bildirimli klavye oyunu ve yerel bir Elo turnuvası ekler (706 varyant kapsanmaz). Her şey yerel çalışır; ilerleme localStorage içinde tutulur (`sah-fara-frontiere.` anahtarları) ve kodda harici istek bulunmamıştır. Yazarın kendi katkısı için MIT lisanslıdır (bkz. LICENSE); üçüncü taraflardan türetilen özetler kaynak lisanslarını korur.

## Denetim

Denetim: 2026-10-10 — "ağ yok" iddiası doğrulandı (0 `fetch`/XHR/WebSocket, CSP `connect-src 'self'`, yalnızca harici `<a>` bağlantıları); açık tema kontrastı ve kart anlambilimi düzeltildi (kartlardaki etiket düğmeleri artık bir `role="button"` içinde iç içe değil). Lisans birleştirildi (2026-10-11) ve sonradan MIT olarak belirlendi, ayrıca `LICENSE` eklendi. Bazı varyantlar uygulamada "deneysel/sentetik" (birincil kaynak yok) olarak işaretlenmiştir: kurallarını doğrulanmamış sayın.
