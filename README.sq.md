# Șah fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 15.3.3 · **Përditësuar së fundi:** 2026-11-22

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Një atlas/enciklopedi e variantëve të shahut: 706 variante dhe 299 shënime leksikoni, me motorë loje për disa prej tyre.

**Aplikacioni drejtpërdrejt:** https://chiuta.github.io/Sah-fara-frontiere/

![Pamje ekrani](screenshot.en.png)

**E re në 15.2.0:** niveli 4 i motorit ("ekspert", thellësia 7, kufiri 1,5 milion nyje); në një simulim me 51 lojëra kundër nivelit 3 ai arriti 0,73 (Wilson 95% [0,59, 0,83]). Nivelet 0-3 nuk kanë ndryshuar.

**E re në 15.1.0:** filtra për vështirësinë dhe numrin e lojtarëve në atlas, dhe një skedë e re "Kundër motorit" në Tavolinën e shahut (nivel i rregullueshëm i motorit, kthim i lëvizjes, shkarkim PGN, vazhdim nga një PGN). Shihni `CHANGELOG.md`.

## Çfarë është

Șah fără frontiere ("Shah pa kufij") është një atlas në një skedar të vetëm HTML (v14.6.4, përditësuar së fundi më 2026-11-22; përmbajtja e atlasit është datuar 2026-11-22; krijuar për punëtorinë Atlantykron 2026) me 1005 shënime: 706 variante shahu (online, moderne, historike, rajonale, gjeometrike, fantastike, me tabelë të madhe, me IA) dhe 299 terma leksikoni (histori, IA, lojtarë, hapje). Sipas seksionit "Rreth këtij atlasi", skedari gjenerohet nga një skript Python dhe një skedar të dhënash JSON, pa varësi gjatë ekzekutimit, dhe është realizuar në iteracione me ndihmën e IA-së.

## Veçoritë

- Kërkim dhe filtra: Të gjitha / Variante / Leksikon; kategori (Online, Moderne, Historike, Rajonale, Gjeometrike, Fantastike, Tabela të mëdha, Me IA); "Të gjitha shënimet", "Vetëm të luajtshmet", "Vetëm të dokumentuarat"; shënues burimi (burim i verifikuar, lojë e lidhur nga Chaturanga, eksperimentale/sintetike) dhe nivele vështirësie.
- Koleksione të përzgjedhura: "Varianti i ditës" (zgjidhet në mënyrë deterministe), "Thelbësoret", "Ekzotiket", "Gjeometri të reja".
- Butonat "Për fillestarët" dhe "Më befaso" (variant i rastësishëm).
- Një fletë për çdo shënim, me "▶ Luaj" për variantet që kanë motor: tabelë interaktive, "Rregullat: ON", "IA" dhe "IA kundër IA", "Zhbëj", "Rivendos", "Hap", "Rrotullo", zë, shënim (CJK / WXF), ekran i plotë, eksport "PGN" dhe "FEN"; renditje lokale ELO.
- "Kursi": një itinerar i udhëhequr 7-ditor dhe 17 arritje që hapen (stema).
- "Eksporto CSV (të gjitha shënimet)" dhe "Citoje si BibTeX"; një buton "Lidhje" për ndarje.
- Temë e errët/e çelët, tre madhësi teksti, zmadhim.
- "Kopje rezervë e përparimit" (te "Rreth këtij atlasi"): eksporton dhe importon në/nga një skedar JSON përparimin, stemat, ELO-n dhe preferencat lokale (çelësat `sah-fara-frontiere.`); gjatë importit skedari vlerësohet dhe kërkohet konfirmim.

## Veçori të reja (14.4.0) — "Tavolina e shahut"

Hapen nga butoni "Tavolina e shahut" pranë "Kursi", në një dritare dialogu me pesë skeda. **Fusha:** të gjitha veçoritë e reja lidhen me **shahun standard** (rregullat FIDE, motor i vetë, i vlerësuar me perft); 706 variantet e atlasit nuk përfshihen (ato e ruajnë pa ndryshim mënyrën e tyre "▶ Luaj").

- **Lojë me dy lojtarë përmes FFF.p2p** — dy persona, WebRTC drejtpërdrejt mes shfletuesve, **pa server**: shkëmbeni manualisht dy kode (kopjo/ngjit ose kod QR), pastaj loja zhvillohet në "lockstep": pritësi (i Bardhi) vlerëson dhe numëron çdo lëvizje, i ftuari (i Zi) e zbaton pas jehonës së pritësit; në rast divergjence, gjendja e plotë ridërgohet. Barazim dhe lojë e re me ofertë me pranim/refuzim, dorëzim, eksport PGN, dërgim i lojës te analizuesi. **Kufizime:** pa orë shahu; pa kthim të lëvizjes; pa bisedë; loja nuk rifillon pas ringarkimit të faqes; kundërshtarët e shohin adresën IP të njëri-tjetrit; NAT-et simetrike (rrjete celulare/korporative) kërkojnë STUN/TURN, që mund të shtohet opsionalisht (bosh si parazgjedhje) — në atë rast IP-ja publike arrin te ai server.
- **Analizues lokal** — "Analizo pozicionin" (vlerësim në ushtarë, lëvizja më e mirë, renditja e lëvizjeve kryesore, mati i detyruar shpallet qartë kur gjendet) dhe "Analizo lojën" (shënon lëvizjet shumë më të dobëta se më e mira). Mund të ngarkoni/eksportoni FEN dhe PGN. Kërkim alfa-beta me thellësi të fiksuar (deterministik, i pavarur nga ora); **nuk është** motor turneu (nuk është Stockfish) dhe vlerësimi është i përafërt.
- **Sfida e ditës** — një problem "mat i detyruar në 1 ose 2" i gjeneruar **në mënyrë deterministe nga data** (i njëjtë për të gjithë në të njëjtën ditë, pa rrjet); motori kontrollon që ka saktësisht një lëvizje të parë fituese. Lëvizje e gabuar: një mesazh me arsyen dhe, për matin në 2, mbrojtjen e kundërshtarit. Seri ditësh të zgjidhura (lokale). Nëse gjenerimi nuk gjen asnjë pozicion, aplikacioni përdor një problem rezervë të fiksuar dhe e thotë këtë.
- **"Pse nuk mund të lëviz?"** — prekni një figurë ose një katror dhe aplikacioni shpjegon me fjalë: katror bosh, figurë e kundërshtarit, gjeometria e figurës, rrugë e bllokuar, mbreti i vet do të mbetej në shah, rokadë e palejuar (mbreti ka lëvizur, torra ka lëvizur, katror i sulmuar, figura në mes), en passant, promovim, etj.; buton dhe tasti `W`.
- **Njoftime me tastierë dhe audio** — një tabelë me 64 butona të etiketuar, shigjeta + Enter, një fushë komandash (SAN ose koordinata, p.sh. `Nf3`, `e2e4`), tastet `L` (lëvizja e fundit), `S` (gjendja), `M` (figurat që mund të lëvizin), `W` (pse nuk mund të lëviz); njoftime në një rajon `aria-live` dhe, opsionalisht, me zë (Web Speech, nëse shfletuesi ka zë; përndryshe thotë qartë se nuk ka).
- **Turne lokal Elo** — Unë, IA e lehtë/e mesme/e avancuar dhe persona të tjerë në të njëjtën tabelë, round-robin; ndeshjet luhen në tabelë ose simulohen IA–IA; renditja Elo rillogaritet nga rezultatet, eksport dhe import JSON/CSV. Shkalla Elo është **e brendshme** për turneun, e pakrahasueshme me FIDE. Në simulimin IA–IA niveli i avancuar përdor thellësinë 3 (jo 5), 4 gjysmë-lëvizjet e para janë të rastësishme nga fara e ndeshjes, dhe loja ndalon në 200 gjysmë-lëvizje (barazim) — e shprehur edhe në ndërfaqe.

**Motori dhe fuqia e tij.** Nivelet: i lehtë = thellësia 1 me zgjedhje mes lëvizjeve pothuajse të barabarta; i mesëm = thellësia 2; i avancuar = thellësia 5 me buxhet nyjesh. Në ndeshje kontrolli (3 hapje të rastësishme × 2 ngjyra, 160 gjysmë-lëvizje): i lehtë fitoi 12–0 kundër lëvizjeve të rastësishme, i avancuar fitoi 6–0 kundër të mesmit dhe 6–0 kundër të lehtit. Mostra të vogla: tregojnë rendin, jo një fuqi të matshme në Elo. Barazimi me përsëritje të trefishtë, rregulli i 50 lëvizjeve dhe materiali i pamjaftueshëm zbatohen automatikisht. Pa orë.

**Gjuhët.** Ndërfaqja, dialogët e paketës FFF dhe Tavolina e shahut ndjekin gjuhën e faqes dhe janë të disponueshme në rumanisht, anglisht, frëngjisht, italisht, spanjisht, portugalisht, hungarisht dhe gjermanisht; zgjedhësi në shiritin e kontrolleve (ose ai te skeda Qasshmëria e tavolinës) ndërron gjithë faqen. Përmbajtja e atlasit është përkthyer kështu: teksti i rregullave dhe nëntitulli i të 1005 shënimeve (706 variante + 299 shënime leksikoni) ekzistojnë në të 8 gjuhët, si dhe kursi, seksioni "Rreth këtij atlasi", meta-përshkrimi dhe rreth 430 etiketa të përgjithshme. **Ende në rumanisht:** rreth 4000 etiketa të njëhershme (fraza unike, p.sh. "960 pozicione"), disa etiketa që janë emra ose terma anglisht (Lichess, Streaming, …) dhe, natyrisht, emrat e përveçëm (lojtarë, motorë, produkte, organizata, hapje) dhe shkurtesat (FIDE, NNUE…). **Përkthimet përveç rumanishtes dhe anglishtes janë automatike dhe nuk janë verifikuar nga folës amtarë.**

Teste: `node tests/fff-r8.test.mjs` (Playwright, rrjeti i bllokuar, 2 faqe për P2P, axe, 1280×800 dhe 360×740) dhe `node tests/engine.test.mjs` (motori në Node: perft, FEN, SAN, barazime, mat në N, shpjegime).

## Udhëzues përdorimi

1. Përdorni fushën e kërkimit dhe filtrat (Të gjitha, Variante, Leksikon, kategori) për të gjetur një shënim; klikoni një kartë për ta hapur.
2. Në fletë lexoni rregullat; nëse ka motor, shtypni "▶ Luaj".
3. Shkurtore tastiere (nga dritarja "?"): `/` fokuson kërkimin; `R` variant i rastësishëm; `B` variante për fillestarët; `T` ndërron temën; `A` ndërron madhësinë e tekstit; `C` hap itinerarin e udhëhequr; `?` ndihmë; `Esc` mbyll dritaret; `Enter` ose `Space` hap kartën e fokusuar; `Tab` / `Shift+Tab` navigim.
4. "📚 Kursi" hap itinerarin 7-ditor; përparimi ruhet lokalisht, dhe "Rivendos përparimin" e fshin.
5. Gjatë një loje mund të eksportoni pozicionin ose lojën me "PGN" / "FEN".
6. "Rreth këtij atlasi →" përmban informacion për atlasin, versionin dhe autorin; që andej shënimet mund të eksportohen në CSV ose BibTeX.

## Privatësia dhe rrjeti

- Lokalisht: në `localStorage`, me parashtesën `sah-fara-frontiere.` — gjendja e atlasit (`sah-fara-frontiere.state:v2`), kursi (`sah-fara-frontiere.curriculum:v1`), tema, madhësia e tekstit, zëri, shënimi dhe stili i simboleve, stemat, statistikat e lojërave, ELO e lojtarit, gjendja e lojës aktuale dhe shënuesit e "mirëseardhjes"/turit të parë.
- Veçoritë e "Tavolinës së shahut" përdorin çelësa të veçantë `sff_r8_` (preferenca njoftimi/zëri, turneu, seria ditore, memoria e problemit të ditës); paketa FFF shton kopje rezervë (eksport/import/fshirje) dhe dritaren "Transparenca" nga numri i versionit.
- Komunikimi i vetëm i ri në rrjet është loja opsionale me dy lojtarë, përmes WebRTC drejtpërdrejt mes dy lojtarëve, me sinjalizim manual dhe, vetëm nëse jepni një të tillë, një server STUN (dalje e deklaruar: 0).
- Rrjeti: në kodin e kontrolluar nuk ka thirrje `fetch` dhe nuk ngarkohen skripte/shkronja nga hoste të jashtëm. Fletët përmbajnë lidhje me burimet (për shembull Wikipedia, FIDE Handbook, Lichess, chessvariants.com), që hapen vetëm nëse i klikoni. Teksti i aplikacionit thotë: "Punon offline, pa gjurmim, pa reklama".
- Motori i IA-së punon lokalisht në shfletues.

## Ekzekutimi lokalisht / offline

Shkarkoni `index.html` (rreth 2,4 MB) dhe hapeni në një shfletues; punon pa internet. Vetëm lidhjet me burimet e jashtme kërkojnë lidhje.

## Gjendja

E qëndrueshme, versioni 15.2.0 (2026-10-27). Atlasi (706 variante + 299 shënime leksikoni) është i plotë; motorët e lojës mbulojnë një pjesë të varianteve. Tavolina e shahut mbulon vetëm shahun standard. Një mënyrë e unifikuar lokale me shumë lojtarë për të gjitha lojërat është e planifikuar, por nuk është realizuar. Ndryshimet: `CHANGELOG.md`.

## Offline

Gjithçka punon nga skedari i vetëm `index.html`: pa CDN, pa shkronja ose skripte të jashtme, pa gjurmim, pa llogari. Një service worker ruan aplikacionin për nisje offline. Motorët e IA-së punojnë lokalisht në shfletues; loja opsionale me dy lojtarë përdor WebRTC drejtpërdrejt mes lojtarëve (pa server).

## Historia / Changelog
### 14.6.13 — 2026-10-23

- Objektiva prekjeje prej të paktën 44 px në pajisjet me prekje (`pointer:coarse`); desktopi mbetet i pandryshuar.

### 14.6.12 — 2026-10-23

- Çelësat e ruajtjes lokale tani përdorin parashtesën `sah-fara-frontiere.` (`FFF.store.migrate` në nisje, para çdo leximi): të dhënat ekzistuese ruhen automatikisht, dhe kopjet rezervë të vjetra `.fff.json` mund të importohen ende.

- **14.6.10 — 2026-10-22:** Pesha dhe DOM: faqja bie nga 8,4 MB në 3,2 MB dhe nga rreth 22 500 në rreth 1 700 nyje DOM në nisje. 1005 kartat krijohen si skelete të lehta (aria-label, tabindex) dhe përmbajtja e tyre ndërtohet vetëm kur i afrohen dritares së shikimit (IntersectionObserver, marzh 1 400 px) dhe lirohet kur largohen, duke ruajtur lartësinë e matur që rrëshqitja të mos hidhet; theksimi i kërkimit zbatohet gjatë hidratimit. Përkthimet e përmbajtjes (en, fr, it, es, pt, de, hu; 5,3 MB) u zhvendosën te `i18n/vi18n-<lang>.js`, të ngarkuara vetëm për gjuhën e zgjedhur (plus anglishten si rezervë); service worker i ruan ato dhe, kur është i lirë, faqja shkarkon pjesën tjetër në sfond (anashkalohet me Save-Data / lidhje të ngadalta), kështu aplikacioni mbetet plotësisht offline; nëse një paketë nuk mund të ngarkohet, shfaqet një njoftim në gjuhën e zgjedhur. Test i ri: `tests/lazy.test.mjs`.

### 14.6.9 — 2026-10-22

fff-kit 1.1.4: objektiva prekjeje dhe madhësi minimale teksti; objektivat e prekjes dhe madhësia e tekstit u korrigjuan.

- 14.6.8 — 2026-10-22: fff-kit 1.1.2: PBKDF2 me 600 000 iteracione, mbrojtje kundër clickjacking
- 14.6.7 — 2026-10-22: konfirmimet dhe rezervat e kopjimit tani përdorin dialogë të brendshëm të përkthyer në vend të confirm()/prompt(); service worker dhe manifest i vërtetë për nisje offline; përmirësime për celular dhe qasshmëri: tekst të paktën 12 px dhe objektiva prekjeje të paktën 24 px.
- **14.6.6 — 2026-10-22:** këshillat dhe etiketat e qasshmërisë të stemave "variant eksperimental" dhe "lojë e lidhur" tani janë përkthyer në të gjitha gjuhët (kishin mbetur në rumanisht).
### 14.6.5 — 2026-10-22
- Korrigjime përkthimi: titulli i faqes dhe meta-etiketat ndjekin gjuhën e ndërfaqes; etiketat e butonave të filtrit të etiketave dhe etiketat e tabelës/llojit janë përkthyer në të 8 gjuhët.

### v14.6.4 — 22 tetor 2026
- U korrigjua shënimi 460 (Armenia): tri titujt e Olimpiadës (2006, 2008, 2012) nuk ishin të njëpasnjëshëm (në 2010 fitoi Ukraina) dhe Aronian ishte i dyti, jo i treti, në botë në 2014; formulimi "hat-trick" u hoq në të 8 gjuhët. U kontrolluan faktet e 26 shënimeve të shënuara për rishikim; nuk u gjetën gabime të tjera.

### v14.6.3 — 21 tetor 2026
- U kontrolluan faktet dhe u korrigjuan 26 shënime të atlasit (p.sh. Olimpiada jozyrtare e Mynihut 1936, biografia e Steinitz, numri i federatave); gjashtë koncepte shahu fantastik të paprovuara tani mbajnë shënimin "koncept i paprovuar". Rreth 2 700 etiketa të tjera u përkthyen në 7 gjuhët jo-rumune (3 183 rreshta gjithsej); emrat e përveçëm, vitet dhe shkurtesat mbeten të pandryshuara.

### v14.6.2 — 19 tetor 2026
- "Tavolina e shahut" dhe veçoritë e saj (loja me dy lojtarë, analizuesi, sfida e ditës, "pse nuk mund të lëviz?", loja me tastierë dhe audio, turneu lokal Elo) janë të pranishme në versionin aktual: skripti ishte hequr gabimisht në një pastrim të mëparshëm dhe u rivendos (14.6.0) me të njëjtin sjellje; testet u përditësuan. Tekstet e tavolinës tani ndjekin gjuhën e faqes (preferenca e veçantë e gjuhës u hoq).
- Përmbajtja e atlasit u përkthye në 8 gjuhë: teksti i rregullave dhe nëntitulli i të 1005 shënimeve, kursi, "Rreth këtij atlasi", meta-përshkrimi dhe rreth 430 etiketa të përgjithshme; u korrigjua: titulli "ȘAH" ishte përkthyer gabimisht si "shah" (lëvizja e shahut) në disa gjuhë.

### v14.4.0 — 14 tetor 2026 (raundi 8, C1a)
- "Tavolina e shahut" për shahun standard: lojë P2P me dy lojtarë (pa server), analizues lokal, sfidë e ditës e përcaktuar nga data, "pse nuk mund të lëviz?", lojë me tastierë me njoftime audio, turne lokal Elo; 8 gjuhë për tekstet e reja.
- Paketa FFF (core, label, bundle, qr, p2p, tts) me `app.json`; CSP me hashe të rillogaritura; kopje rezervë dhe dritarja "Transparenca" nga numri i versionit; teste `tests/fff-r8.test.mjs` dhe `tests/engine.test.mjs`.
- Atlasi (1005 shënime) dhe mënyra ekzistuese "▶ Luaj" janë të pandryshuara (verifikuar në një test).

### v14.3.1 — 12 tetor 2026
- Versioni dhe data e përditësimit të fundit shfaqen në aplikacion ("Rreth këtij atlasi", fundfaqja); titulli, kryesorja, statistika "Përditësuar" dhe BibTeX tregojnë v14.3.1 / 12 tetor 2026.

### v14.3 — 11 tetor 2026
- Në ekrane të ngushta (≤820 px) ose të shkurtra (≤560 px) shiriti i komandave nuk mbetet më i ngjitur lart: në telefon zinte ≈620 px nga 740 dhe mbulonte kartat (klikimi i kartave të para nuk i arrinte më); në desktop, kartat kanë `scroll-margin-top` që të mos mbeten nën shiritin ngjitës.
- Një tregues pamor "IA po mendon… N s" nën tabelë ndërsa IA llogarit (gjendja shpallet ende përmes rajonit ekzistues `aria-live`); respekton `prefers-reduced-motion`.
- Banderola "Mirë se vini" tani shfaqet në krye të përmbajtjes (para "Variantit të ditës"), jo nën seksionet e përzgjedhura.
- Madhësia (≈1,9 MB) mbetet: ~1,05 MB janë të dhëna (tashmë kompakte) dhe ~230 KB shkronja base64 për punën offline.

### v14.2 — 11 tetor 2026
- Siguria: politika CSP nuk përmban më `'unsafe-inline'`, `'wasm-unsafe-eval'` dhe `blob:` për skriptet (skriptet e brendshme tani autorizohen me hash SHA-256); `worker-src` është `'none'`.
- Eksport/import i përparimit lokal (stema, kurs, ELO, preferenca) nga "Rreth këtij atlasi".
- Versioni u përditësua në v14.2 (README, shfaqja në aplikacion, BibTeX).

### v14.1 — 11 tetor 2026
- Qasshmëria: dialogu i detajeve tani ka titull të nënkuptuar (emër i qasshëm), blloku "Mbështetje" është rajon i etiketuar (aside); kontroll axe pa shkelje.
- U hoq mbajtësi i brendshëm onclick nga paralajmërimi i shfletuesit të papërputhshëm (u zëvendësua me një dëgjues).
- Data dhe versioni u përditësuan: v14.1, 11 tetor 2026 (titulli, kryesorja, statistika "Përditësuar", BibTeX).

## Licenca

MIT — shihni skedarin `LICENSE`. Kreu në `index.html` dhe teksti i ndërfaqes tregojnë të njëjtën licencë (një përmendje e mëparshme "CC-BY-SA 4.0" në ndërfaqe u hoq gjatë auditimit, 2026-10-11, për të eliminuar kundërshtinë).

Përjashtim — material i palëve të treta: përmbledhjet dhe përshkrimet e disa varianteve mbështeten në burime publike (Wikipedia, FIDE, Lichess, chessvariants.com), të treguara në aplikacion si lidhje dhe falënderime. Licenca MIT mbulon kontributin origjinal të autorit (kodi, përzgjedhja, tekstet e veta); çdo tekst i marrë ose i përshtatur nga palë të treta mbetet nën licencën e burimit (p.sh. CC BY-SA për Wikipedia) dhe duhet kontrolluar nga kushdo që e ripërdor.

## Marka tregtare

Emrat e lojërave janë emra tregtarë të mbajtësve të tyre, përdorur përshkrimisht; projekti nuk është i lidhur me ta.

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf. Aplikacioni e paraqet si autor, zhvillues dhe muzikant, me përmendje të projektit TROM, Editura Tornada dhe Centrul StrING.

## Përmbledhje në anglisht

Șah fără frontiere është një atlas variantesh shahu në një skedar të vetëm: 706 variante plus 299 shënime leksikoni, me kërkim, filtra, motorë loje (IA lokale, eksport PGN/FEN, ELO lokale), kurs të udhëhequr 7-ditor, stema dhe eksport CSV/BibTeX. Që nga 14.4.0 një "Tavolinë shahu" për shahun standard shton lojë me dy lojtarë përmes WebRTC (sinjalizim manual, pa server), një analizues të thjeshtë lokal, një problem ditor deterministik me mat, shpjegime "pse nuk mund të lëviz?", lojë me tastierë me njoftime të folura dhe një turne lokal Elo (706 variantet nuk përfshihen). Gjithçka punon lokalisht; përparimi ruhet në localStorage (çelësat `sah-fara-frontiere.`) dhe në kod nuk u gjetën kërkesa të jashtme. E licencuar MIT për kontributin e vetë të autorit (shihni LICENSE); përmbledhjet e prejardhura nga palë të treta ruajnë licencat e burimeve të tyre.

## Auditimi

Auditimi: 2026-10-10 — pohimi "pa rrjet" u verifikua (0 `fetch`/XHR/WebSocket, CSP `connect-src 'self'`, vetëm lidhje të jashtme `<a>`); kontrasti i temës së çelët dhe semantika e kartave u korrigjuan (butonat e etiketave në karta nuk janë më të futur brenda një `role="button"`). Licenca u unifikua (2026-10-11) dhe më vonë u përcaktua si MIT, dhe u shtua `LICENSE`. Disa variante janë shënuar në aplikacion si "eksperimentale/sintetike" (pa burim parësor): rregullat e tyre trajtojini si të paverifikuara.
