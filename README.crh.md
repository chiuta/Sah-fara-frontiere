# Șah fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 15.3.3 · **Soñki yañartma:** 2026-11-22

Interfeys tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Şahmat variantlarınıñ atlası/ansiklopediyası: 706 variant ve 299 lugat maddesi, bir qısmı içün oynalmağa yaraqlı motorlarnen.

**Canlı ilova:** https://chiuta.github.io/Sah-fara-frontiere/

![Ekran körünişi](screenshot.en.png)

**15.2.0 sürümindeki yenilik:** 4-nci seviye motor ("ekspert", derinlik 7, 1,5 milyon düğüm çegi); 3-nci seviyege qarşı 51 oyunlıq simulâtsiyada 0,73 bal topladı (Wilson %95 [0,59, 0,83]). 0-3 seviyeleri deñişmedi.

**15.1.0 sürümindeki yenilik:** atlasta zorluq ve oyuncı sayısı süzgüçleri ve Şahmat masasında yañı "Motorğa qarşı" sekmesi (ayarlanıp olğan motor seviyesi, ürkmeni keri aluv, PGN indirüv, PGN'den devam etüv). Bak: `CHANGELOG.md`.

## Bu nedir

Șah fără frontiere ("Sıñırsız şahmat") bir HTML faylında atlastır (v14.6.4, soñki yañartma 2026-11-22; atlas mundericesiniñ tarihi 2026-11-22; Atlantykron 2026 atölyesi içün azırlanğan) ve 1005 maddeni ihtiva etken: 706 şahmat varianti (onlayn, zamanavıy, tarihiy, bölgeviy, geometrik, fairy, büyük taxtalı, suniy zekâlı) ve 299 lugat termini (tarih, suniy zekâ, oyuncılar, açılışlar). "Bu atlas aqqında" bölügine köre, fayl Python skriptinden ve JSON malümat faylından yaratılğan, çalışma vaqtında bağlılıq yoq, suniy zekâ ile yardımlaşqan iterasiyalarda yapılğan.

## İmkânlar

- Qıdıruv ve süzgüçler: Episi / Variantlar / Lugat; kategoriyalar (Onlayn, Zamanavıy, Tarihiy, Bölgeviy, Geometrik, Fairy, Büyük Taxtalar, Suniy Zekâlı); "Episi maddeler", "Yalıñız oynalğanlar", "Yalıñız vesiqalanğanlar"; menba işaretleri (tekşerilgen menba, Chaturanga'dan alâqalı oyun, tecribeviy/sentetik) ve zorluq seviyeleri.
- Saylanğan kolleksiyalar: "Künniñ varianti" (belgilengen usulda saylanır), "Esaslar", "Egzotik", "Yañı geometriyalar".
- "Yañı başlağanlar" ve "Meni şaşırt" tüymeleri (tesadüfiy variant).
- Er madde içün bir saife; motorı olğan variantlar içün "▶ Oyna": interaktiv taxta, "Qaideler: AÇIQ", "SZ" ve "SZ - SZ", "Keri al", "Sıfırla", "Adım", "Çevir", ses, notatsiya (CJK / WXF), tam ekran, "PGN" ve "FEN" eksportı; mahalliy ELO sırası.
- "Kurs": 7 künlük yol köstergen ve açılıp olğan 17 muvafaqiyet (rozet).
- "CSV eksport (episi maddeler)" ve "BibTeX olaraq keltir"; paylaşuv içün "Bağlantı" tüymesi.
- Qaranğı/yaruq tema, üç metin ölçüsi, yaqınlaştıruv.
- "Taraqqiyat yedegi" ("Bu atlas aqqında" içinde): taraqqiyatnı, rozetlerni, ELO'nı ve mahalliy tercihlerni (`sah-fara-frontiere.` açqıçları) JSON fayline eksport ve fayldan import etip; import vaqtında fayl tekşerile ve tasdıq istenile.

## Yañı imkânlar (14.4.0) — "Şahmat masası"

"Kurs" yanındaki "Şahmat masası" tüymesinden beş sekmeli diyalog penceresinde açılırlar. **Çerçeve:** episi yañı imkânlar **standart şahmatqa** daırdir (FIDE qaideleri, öz motorı, perft ile tasdıqlanğan); atlastaki 706 variant kirmey ("▶ Oyna" rejimleri deñişmey qala).

- **FFF.p2p ile eki oyuncılı oyun** — eki kişi, brauzerler arasında doğrudan WebRTC, **serversiz**: eki kodnı elden alışasıñız (köçür/yapıştır yaki QR kod), soñra oyun "lockstep" usulında kete: host (Aq) er ürkmeni tekşere ve nomeralay, qonaq (Qara) onı hostnıñ aks sadasından soñ tatbiq ete; ayırılğanda tam alet qaytadan yollanır. Teklif ile beraberlik ve yañı oyun (qabul/ret), teslim olmaq, PGN eksportı, oyunnı tahlilçige yollamaq. **Çeklemeler:** şahmat saatı yoq; ürkmeni keri alma yoq; çat yoq; saife qaytadan yüklengende oyun devam etmey; rakipler biri-birinıñ IP adresini köre; simmetrik NAT'lar (mobil/korporativ tarmaqlar) isteğe köre qoşulıp olğan (ilkiden boş) STUN/TURN talap ete — bu halda umumiy IP o servergâ barıp çıqa.
- **Mahalliy tahlilçi** — "Pozitsiyanı tahlil et" (piyon ölçüsinde añlatma, eñ yahşı ürkmeni, eñ yahşı ürkmeniñ sırası, tapılğanda mecburiy mat açıq bildirile) ve "Oyunnı tahlil et" (eñ yahşısından çoq zayıf ürkmeni işaretley). FEN ve PGN yükleyip/eksport etip olasıñız. Sabit derinlikli alfa-beta qıdıruvı (belgilengen, saattan bağımsız); turnir motorı **degil** (Stockfish degil) ve añlatma taqribiy.
- **Künniñ meydan oquvı** — **tarihtan belgilengen usulda** yaratılğan "1 yaki 2 ürkmede mecburiy mat" meselesi (ağsız, şu künde er kes içün aynı); motor tam bir ğalebe ürkmesi olğanını tekşere. Yañlış ürkmeni: sebep ile mesaj ve 2 ürkmeli matta rakipniñ mudafaası. Çezilgen künler seriyası (mahalliy). Yaratuv pozitsiya tapmasa, ilova sabit yedek mesele qullana ve bunı bildire.
- **"Neden ürkmey olmayım?"** — bir daşqa yaki kâreğe tiyesiñiz ve ilova sözlernen añlata: boş kâre, rakipniñ daşı, daşnıñ geometriyası, bekitilgen yol, öz şahı şahta qalır edi, rokirovka mümkün degil (şah ürkti, tura ürkti, hücumdaki kâre, arada daşlar), en passant, terfi ve ilâhre; tüyme ve `W` tuşı.
- **Klaviatura ve sesli bildirimler** — 64 etiketli tüymeden ibaret taxta, oqlar + Enter, komanda sahası (SAN yaki koordinatlar, meselâ `Nf3`, `e2e4`), `L` (soñki ürkmeni), `S` (alet), `M` (ürkip olğan daşlar), `W` (neden ürkmey olmayım) tuşları; bildirimler `aria-live` bölgesinde ve isteğe köre ses ile (Web Speech, brauzerde ses olsa; olmasa bunı açıq ayta).
- **Mahalliy Elo turniri** — Men, kolay/orta/ileri SZ ve aynı taxtadaki diger insanlar, round-robin; oyunlar taxtada oynala yaki SZ–SZ olaraq simulâtsiya etile; Elo sırası neticelerden qaytadan esaplana, JSON/CSV eksport ve import. Elo şkalası turnirge **ait**, FIDE ile deñeştirilmey. SZ–SZ simulâtsiyasında ileri seviye 3 derinlik qullana (5 degil), ilk 4 yarım ürkmeni oyun tohumından tesadüfiy, ve oyun 200 yarım ürkmede toqtay (beraberlik) — bu da interfeysde bildirile.

**Motor ve onıñ küçü.** Seviyeler: kolay = derinlik 1, deñ ğayrı ürkmeler arasında saylav; orta = derinlik 2; ileri = düğüm bütçeli derinlik 5. Kontrol oyunlarında (3 tesadüfiy açılış × 2 renk, 160 yarım ürkmeni): kolay tesadüfiy ürkmelerge qarşı 12–0 yeñdi; ileri ortağa qarşı 6–0 ve kolayğa qarşı 6–0 yeñdi. Kiçik nümuneler: sıranı köstere, Elo ile ölçülip olğan küçni degil. Üç kere tekrarlanuv ile beraberlik, 50 ürkmeni qaidesi ve yetersiz materyal özü-özünden tatbiq etile. Saat yoq.

**Tiller.** Interfeys, FFF kitiniñ diyalogları ve Şahmat masası saife tilini ketişe ve Rumın, İngliz, Fransuz, İtalyan, İspan, Portugal, Macar ve Alman tillerinde bar; kontrol çubuğındaki saylağıç (yaki masanıñ Erişilebilirlik sekmesindeki) bütün saifeni deñiştire. Atlas mundericesi böyle tercime etilgen: 1005 maddeniñ (706 variant + 299 lugat maddesi) qaide metni ve alt serlevası 8 tilniñ episinde bar, kurs, "Bu atlas aqqında" bölügi, meta tasvir ve taqriben 430 umumiy etiket de öyle. **Alâ da Rumın tilinde:** taqriben 4000 yekâne etiket (bir kerelik ifadeler, meselâ "960 pozitsiya"), İngliz adlar yaki terminler olğan bazı etiketler (Lichess, Streaming, …) ve tabiiy olaraq hususiy adlar (oyuncılar, motorlar, mahsullar, teşkilâtlar, açılışlar) ve qısqartmalar (FIDE, NNUE…). **Rumın ve İngliz tillerinden ğayrı tercimeler avtomatik ve ana tilini bilgenler tarafından tekşerilmegen.**

Testler: `node tests/fff-r8.test.mjs` (Playwright, ağ bloklanğan, P2P içün 2 saife, axe, 1280×800 ve 360×740) ve `node tests/engine.test.mjs` (Node'da motor: perft, FEN, SAN, beraberlikler, N ürkmede mat, añlatmalar).

## Qullanıcı rehberi

1. Madde tapmaq içün qıdıruv sahasını ve süzgüçlerni (Episi, Variantlar, Lugat, kategoriyalar) qullanıñız; açmaq içün kartağa basıñız.
2. Saifede qaidelerni oquñız; motor olsa, "▶ Oyna" tüymesine basıñız.
3. Klaviatura qısqa yolları ("?" penceresinden): `/` qıdıruvğa odaqlana; `R` tesadüfiy variant; `B` yañı başlağanlar içün variantlar; `T` temanı deñiştire; `A` metin ölçüsini deñiştire; `C` yol köstergenini aça; `?` yardım; `Esc` pencerelerni yapa; `Enter` yaki `Space` odaqlanğan kartanı aça; `Tab` / `Shift+Tab` gezinüv.
4. "📚 Kurs" 7 künlük yolnı aça; taraqqiyat mahalliy saqlana, "Taraqqiyatnı sıfırla" onı sile.
5. Oyun vaqtında pozitsiyanı yaki oyunnı "PGN" / "FEN" ile eksport etip olasıñız.
6. "Bu atlas aqqında →" atlas, sürüm ve müellif aqqında malümat ihtiva ete; maddelerni oradan CSV yaki BibTeX olaraq eksport etmek mümkün.

## Mahremiyet ve ağ

- Mahalliy: `localStorage` içinde, `sah-fara-frontiere.` ögbelgisi ile — atlas aleti (`sah-fara-frontiere.state:v2`), kurs (`sah-fara-frontiere.curriculum:v1`), tema, metin ölçüsi, ses, notatsiya ve glif stili, rozetler, oyun statistikası, oyuncınıñ ELO'sı, cari oyun aleti ve "hoş keldiñiz"/körülgen tur işaretleri.
- "Şahmat masası" imkânları ayrı `sff_r8_` açqıçlarını qullana (bildirim/ses tercihleri, turnir, künlük seriya, künniñ meselesiniñ keşi); FFF kiti yedeklev (eksport/import/silüv) ve sürüm nomerinden açılğan "Şeffaflıq" penceresini ilâve ete.
- Yekâne yañı ağ aloqası isteğe köre eki oyuncılı oyundır: eki oyuncı arasında doğrudan WebRTC, elden signal berip ve yalıñız kirsetseñiz STUN server ile (beyan etilgen çıqış: 0).
- Ağ: tekşerilgen kodda `fetch` çağırmaları yoq ve haricî hostlardan yüklengen skript/şrift yoq. Saifelerde menbalarğa bağlantılar bar (meselâ Wikipedia, FIDE Handbook, Lichess, chessvariants.com), olar yalıñız basqanda açıla. İlova metni aytır: "Works offline, no tracking, no ads".
- Suniy zekâ motorı brauzerde mahalliy çalışa.

## Mahalliy / oflayn çalıştıruv

`index.html` faylını (taqriben 2,4 MB) indiriñiz ve brauzerde açıñız; internetsiz çalışa. Yalıñız haricî menbalarğa bağlantılar bağlantı talap ete.

## Alet

Sabit, sürüm 15.2.0 (2026-10-27). Atlas (706 variant + 299 lugat maddesi) tamam; oynalğan motorlar variantlarnıñ bir qısmını qapsay. Şahmat masası yalıñız standart şahmatnı qapsay. Oyunlar arasında birleşken mahalliy çoq oyuncılı rejim planlanğan, tatbiq etilmegen. Deñişiklikler: `CHANGELOG.md`.

## Oflayn

Er şey bir `index.html` faylından çalışa: CDN yoq, haricî şrift yaki skript yoq, izlev yoq, hesap yoq. Service worker ilovanı oflayn başlamaq içün keşke ala. Suniy zekâ motorları brauzerde mahalliy çalışa; isteğe köre eki oyuncılı oyun oyuncılar arasında doğrudan WebRTC qullana (server yoq).

## Tarih / Deñişiklik jurnalı
### 14.6.13 — 2026-10-23

- Tokunuv aygıtlarında eñ azı 44 px tokunuv ğayeleri (`pointer:coarse`); masaüstü deñişmedi.

### 14.6.12 — 2026-10-23

- Mahalliy saqlav açqıçları endi `sah-fara-frontiere.` ögbelgisini qullana (başlanğanda, er oqulmadan evel `FFF.store.migrate`): mevcut malümat avtomatik saqlana, eski `.fff.json` yedekleri alâ da import etilip ola.

- **14.6.10 — 2026-10-22:** Ağırlıq ve DOM: saife 8,4 MB'tan 3,2 MB'qa ve başlanğanda taqriben 22.500'den taqriben 1.700 DOM düğümine tüşe. 1.005 kartağa yeñil iskelet olaraq yaratıla (aria-label, tabindex) ve olarnıñ mundericesi yalıñız körünüv sahasına yaqınlaşqanda (IntersectionObserver, 1.400 px kenar boşluq) yaratıla ve uzaqlaşqanda boşatıla; ölçülgen yüksekligini saqlalar, boylece kaydırma sıçramay; qıdıruv vurğulaması gidratsiya vaqtında tatbiq etile. Mundericeniñ tercimeleri (en, fr, it, es, pt, de, hu; 5,3 MB) yalıñız saylanğan til içün (ve yedek olaraq İngliz tili) yüklengen `i18n/vi18n-<lang>.js` fayllarına köçürildi; service worker olarnı keşke ala ve boş qalğanda saife qalğanını fonda indire (Save-Data / yavaş bağlantılarda atlana), boylece ilova tamamen oflayn qala; paket yüklenmese saylanğan tilde bildirim köstere. Muvafaqiyetler, aqqında, hoş keldiñiz çubuğı ve yardım tüymeleri içün qaba işaretçilerde 44 px tokunuv ğayeleri. Yañı test: `tests/lazy.test.mjs`.

### 14.6.9 — 2026-10-22

fff-kit 1.1.4: tokunuv ğayeleri ve eñ az metin ölçüsi; tokunuv ğayeleri ve metin ölçüsi düzeltildi.

- 14.6.8 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600.000 iterasiya, clickjacking'ge qarşı qorçalav
- 14.6.7 — 2026-10-22: tasdıqlar ve köçürüv yedekleri endi confirm()/prompt() yerine tercime etilgen içki diyaloglarnı qullana; oflayn başlamaq içün aqiqiy service worker ve manifest; mobil ve erişilebilirlik tüzetmeleri: eñ az 12 px metin ve eñ az 24 px tokunuv ğayeleri.
- **14.6.6 — 2026-10-22:** "tecribeviy variant" ve "alâqalı oyun" rozetleriniñ ipuçları ve erişilebilirlik etiketleri endi bütün tillerge tercime etildi (Rumın tilinde qalğan edi).
### 14.6.5 — 2026-10-22
- Tercime tüzetmeleri: saife serlevası ve meta etiketler interfeys tilini ketişe; etiket süzgücü tüymeleriniñ yazıları ve taxta/tür etiketleri 8 tilniñ episinde tercime etildi.

### v14.6.4 — 22 Ekim 2026
- 460-nci madde (Ermenistan) tüzetildi: Olimpiadanıñ üç unvanı (2006, 2008, 2012) ardı-ardına degil edi (2010'da Ukraina yeñdi) ve Aronian 2014'te dünyada üçünci degil, ekinci edi; "hat-trick" ifadesi 8 tilniñ episinden çıqarıldı. Tekşerüv içün işaretlengen 26 madde tasdıqlandı; başqa hata tapılmadı.

### v14.6.3 — 21 Ekim 2026
- Atlasnıñ 26 maddesi tasdıqlandı ve tüzetildi (meselâ 1936 Münih resmiy olmağan Olimpiadası, Steinitz'niñ biyografiyası, federatsiyalar sayısı); vesiqalanmağan altı fairy-chess añlayışı endi "añlayış vesiqalanmağan" notasını taşıy. Rumın tilinden ğayrı 7 tilge taqriben 2.700 etiket daa tercime etildi (cemi 3.183 satır); hususiy adlar, yıllar ve qısqartmalar deñişmey qala.

### v14.6.2 — 19 Ekim 2026
- "Şahmat masası" ve onıñ imkânları cari sürümde bar: skript evelki temizlikte yañlışlıqnen çıqarılğan edi ve aynı davranışnen qaytarıldı (14.6.0); testler yañartıldı. Masanıñ metinleri endi saife tilini ketişe (ayrı til tercihi çıqarıldı).
- Atlas mundericesi 8 tilge tercime etildi: 1005 maddeniñ episiniñ qaide metni ve alt serlevası, kurs, "Bu atlas aqqında", meta tasvir ve taqriben 430 umumiy etiket; tüzetildi: "ȘAH" serlevası bazı tillerde yañlışlıqnen "şah" (şahmat ürkmesi) olaraq tercime etilgen edi.

### v14.4.0 — 14 Ekim 2026 (8-nci devir, C1a)
- Standart şahmat içün "Şahmat masası": eki oyuncılı P2P oyun (serversiz), mahalliy tahlilçi, tarihtan belgilengen künniñ meydan oquvı, "neden ürkmey olmayım?", sesli bildirimli klaviatura oyunı, mahalliy Elo turniri; yañı metinler içün 8 til.
- `app.json` ile FFF kit (core, label, bundle, qr, p2p, tts); qaytadan esaplanğan hashlernen CSP; sürüm nomerinden yedeklev ve "Şeffaflıq" penceresi; `tests/fff-r8.test.mjs` ve `tests/engine.test.mjs` testleri.
- Atlas (1005 madde) ve mevcut "▶ Oyna" rejimi deñişmedi (testte tasdıqlandı).

### v14.3.1 — 12 Ekim 2026
- Sürüm ve soñki yañartma tarihi ilovada köstererile ("Bu atlas aqqında", altlıq); serleva, üstlik, "Yañartıldı" statistikası ve BibTeX v14.3.1 / 12 Ekim 2026'nı köstere.

### v14.3 — 11 Ekim 2026
- Dar (≤820 px) yaki qısqa (≤560 px) ekranlarda komanda çubuğı endi üstte yapışıp qalmay: telefonda 740'tan ≈620 pikselni ala ve kartlarnı yaba edi (ilk kartlarğa basuv olarğa yetmey edi); masaüstünde kartlarda `scroll-margin-top` bar, boylece yapışqan çubuq altında qalmaylar.
- Suniy zekâ esaplağanda taxta altında körünüv "SZ oyluy… N s" köstergici (alet evelki `aria-live` bölgesi ile bildirile); `prefers-reduced-motion` tercihine uya.
- "Hoş keldiñiz" çubuğı endi munderice üstünde ("Künniñ varianti"nıñ evelinde) peyda ola, saylanğan bölümler altında degil.
- Ölçü (≈1,9 MB) qala: ~1,05 MB malümat (ögünden ixcam) ve oflayn çalışuv içün ~230 KB base64 şriftler.

### v14.2 — 11 Ekim 2026
- Emniyet: CSP siyaseti endi skriptler içün `'unsafe-inline'`, `'wasm-unsafe-eval'` ve `blob:` ihtiva etmey (içki skriptler endi SHA-256 hash ile ruhsatlana); `worker-src` degeri `'none'`.
- Mahalliy taraqqiyatnıñ (rozetler, kurs, ELO, tercihler) "Bu atlas aqqında" içinden eksportı/importı.
- Sürüm v14.2'ge yañartıldı (README, ilova içindeki körünüv, BibTeX).

### v14.1 — 11 Ekim 2026
- Erişilebilirlik: teferruat diyalogı endi zımniy serlevağa (erişilebilir adğa) saip, "Destek" bloku etiketlengen bölge (aside); axe tekşerüvinde bozuluv yoq.
- Uyuşmağan brauzer ihtarındaki içki onclick işleyici çıqarıldı (yerine dinleyici qoyuldı).
- Tarih ve sürüm yañartıldı: v14.1, 11 Ekim 2026 (serleva, üstlik, "Yañartıldı" statistikası, BibTeX).

## Lisenziya

MIT — `LICENSE` faylına baqıñız. `index.html` içindeki üstlik ve interfeys metni aynı lisenziyanı köstere (interfeystaki evelki "CC-BY-SA 4.0" zikri, qarşılıqnı ortadan qaldırmaq içün audit vaqtında, 2026-10-11'de çıqarıldı).

İstisna — üçünci taraf materialı: bazı variantlarnıñ hulâsaları ve tasvirleri ilovada bağlantı ve minnetdarlıq olaraq köstergen açıq menbalarğa (Wikipedia, FIDE, Lichess, chessvariants.com) dayana. MIT lisenziyası müellifniñ asıl iştirakini (kod, saylav, öz metinleri) qapsay; üçünci taraflardan alınğan yaki uyğunlaştırılğan er metin menba lisenziyası altında qala (meselâ Wikipedia içün CC BY-SA) ve onı qaytadan qullanğan kişi tarafından tekşerilmeli.

## Ticaret markaları

Oyun adları saiplerniñ ticaret adlarıdır ve tasvir maqsadında qullanıla; proje olarnen alâqalı degil.

## Müellif

Alexio — Alexandru-Ionuț Chiuță, alâqa: alexio@trom.tf. İlova onı müellif, tevsiyeci ve musiqiy olaraq tanıta; TROM proyekti, Editura Tornada ve Centrul StrING zikr etile.

## English summary

Șah fără frontiere bir faylda şahmat variantları atlasıdır: 706 variant ve 299 lugat maddesi; qıdıruv, süzgüçler, oynalğan motorlar (mahalliy SZ, PGN/FEN eksportı, mahalliy ELO), 7 künlük yol köstergen kurs, rozetler ve CSV/BibTeX eksportı. 14.4.0'dan berli standart şahmat içün "Şahmat masası" WebRTC ile eki oyuncılı oyun (elden signal, serversiz), añsat mahalliy tahlilçi, belgilengen künlük mat bulmacası, "neden ürkmey olmayım?" añlatmaları, sesli bildirimli klaviatura oyunı ve mahalliy Elo turniri ilâve ete (706 variant qapsanmay). Er şey mahalliy çalışa; taraqqiyat localStorage'de saqlana (`sah-fara-frontiere.` açqıçları) ve kodda haricî soraular tapılmadı. Müellifniñ öz iştiraki içün MIT lisenziyalı (bax LICENSE); üçünci taraflardan alınğan hulâseler menba lisenziyalarını saqlay.

## Audit

Audit: 2026-10-10 — "ağ yoq" iddiası tasdıqlandı (0 `fetch`/XHR/WebSocket, CSP `connect-src 'self'`, yalıñız haricî `<a>` bağlantıları); yaruq tema kontrastı ve kartalar semantikası tüzetildi (kartalardaki etiket tüymeleri endi `role="button"` içinde iç-ice degil). Lisenziya birleştirildi (2026-10-11) ve soñra MIT olaraq belgilendi, `LICENSE` ilâve etildi. Bazı variantlar ilovada "tecribeviy/sentetik" (birinci menba yoq) olaraq işaretlengen: olarnıñ qaidelerini tekşerilmegen dep sayıñız.
