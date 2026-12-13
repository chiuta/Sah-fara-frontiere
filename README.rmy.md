# Șah fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 15.3.3 · **Ultimo ladipen:** 2026-11-22

Čhibă andar o interfeto: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlaso/enciklopedia le šahosko variantendar: 706 variantea thaj 299 lekseme andar o leksikono, e khelibnaske motoră vaś nesave.

**Aplikacia dži-ando-trajo:** https://chiuta.github.io/Sah-fara-frontiere/

![Skrinshoto](screenshot.en.png)

**Neviphen andar 15.2.0:** motoro le nivelosko 4 ("ekspertoso", dubin 7, limita 1,5M nodurenca); andar jekh simulacia pe 51 khelimata kontra o nivelo 3 lelas 0,73 (Wilson 95% [0,59, 0,83]). E nivelură 0-3 na phirdile.

**Neviphen andar 15.1.0:** filtrură pala zor thaj pala numero le khelibnaskere ando atlaso, thaj nevo tabo "Kontra o motoro" ando Šahosko astal (nivelo le motoroskero ka šaj te del-pe, boldibe palpale, tele-ladipen PGN, dođipen andar jekh PGN). Dikh `CHANGELOG.md`.

## So si

Șah fără frontiere ("Šaho bi granicăngo") si jekh atlaso ando jekh-eso HTML file (v14.6.4, ultimo ladipen 2026-11-22; o kerimos le atlasosko si datuime 2026-11-22; kerdo vaś o workshop Atlantykron 2026) ande 1005 lekhipena: 706 šahosko variantură (online, moderne, istoricone, regionalone, geometrikone, fairy, pe bară phare taxtie, le AI-esa) thaj 299 termenură andar o leksikono (istoria, AI, khelibnaskere, putiribnă). Sar phenel e sekcia "Pa kava atlaso", o file si kerdo andar jekh skripta Python thaj jekh file JSON, bi trebuibnă dži-ando-trajo, kerdo ande iteracie le AI-esa phandle.

## Funkcii

- Rodipen thaj filtrură: Sa / Variantură / Leksikono; kategorii (Online, Moderne, Istoricone, Regionalone, Geometrikone, Fairy, Bară Phare, Le AI-esa); "Sa le lekhipena", "Numa khelibnaske", "Numa dokumentuime"; semnură le zdrobasko (verificime zdrobo, leste-phandlo khelibe andar Chaturanga, eksperimentalo/sintetiko) thaj nivelură le zorales.
- Kolekcie ažutime: "Varianta le dillesi" (alosardi deterministikones), "Esencialură", "Egzotikone", "Nevi geometrie".
- Butoni "Začinaši" thaj "Čudisar man" (varianta kuri-kana).
- Jekh lil vaś sako lekhipen, le "▶ Khel" vaś e variantură save si len motoro: interaktivo tabelo, "Regulă: PORNIME", "AI" thaj "AI vs AI", "Anulim", "Resetim", "Pas", "Rotim", zuvalo, notacia (CJK / WXF), sa o ekrano, eksporto "PGN" thaj "FEN"; klasifikacia ELO locală.
- "Kurso": jekh drom ažutime 7 dživesengo thaj 17 realizări save phundrade (insigne).
- "Eksporto CSV (sa le lekhipena)" thaj "Citim sar BibTeX"; jekh buton "Link" vaś te bičhaves.
- Tema kali/parni, trin mărimi le lekhipnaskere, zoom.
- "Rezervă le progresosko" (andar "Pa kava atlaso"): eksportil thaj importil andar/ando jekh file JSON o progreso, o insigne, o ELO thaj o preferinți locale (e čhavă `sah-fara-frontiere.`); ko import o file si verificime thaj mangel-pe konfirmacia.

## Nevimata (14.4.0) — "Šahosko astal"

Phundrenpe andar o buton "Šahosko astal" paše o "Kurso", ando jekh dialogo le pandž tabonenca. **Sfera:** sa e nevimata dikhen **o standardo šaho** (regulă FIDE, motoro pesko, validuime prin perft); e 706 variantură andar o atlaso na si ando kava (ačhen le modo lengo "▶ Khel" bi te phirdon).

- **Khelibe vaś duj khelibnaskere prin FFF.p2p** — duj manuša, WebRTC direkto maškar o browseră, **bi serveri**: tumen del-pen manualno duj kodură (kopiim/lipim vaj kodo QR), pale o khelibe phirel ando "lockstep": o host (Parno) validil thaj numeril sako lašo (move), o guesto (Kalo) les keril pale o echo le hostosko; kana si diferența bičhalel-pe pale sa e stare. Draw thaj nevo khelibe prin ofertă le acceptosa/refuzosa, predarea, eksporto PGN, bičhalibe le khelibnaskero ko analizatoro. **Limite:** bi ceasosko le šahosko; bi boldibe palpale le lašeskoro; bi chat; o khelibe na dživdel pale pala ladipen pale le pagina; le protivnikură dikhen jekh-averesko IP-adresa; le NAT-ură simetrikone (rețele mobilone/korporativone) trebun STUN/TURN, save šaj te del-pe opcionalno (goli sar standardo) — ande kodo kava, e publikoni IP pjel ki kodo serveri.
- **Analizatoro locale** — "Analizim e pozicia" (evaluacia ando pioni, o ʼkhedo lašo, klasifikacia le maj-lašenge lašen, matul forțime phenlo sasto kana si lo arakhlo) thaj "Analizim o khelibe" (markil e lašen but maj slabe sar o maj lašo). Šaj te ladines/te eksportines FEN thaj PGN. Rodipen alpha-beta le fiksone dubinasa (deterministiko, bi te garud-pe pa ceasos); **na** si motoro vaś turnirură (na si Stockfish) thaj e evaluacia si aproksimativo.
- **Provokacia le dillesi** — jekh problema "matul forțime ande 1 vaj 2 lașa" kerdi **deterministikones andar e data** (e ista vaś sa ando ista džives, bi rețea); o motoro verifil kaj si ekzakt jekh žutimasko angluno lašo. Rado lašo: jekh mesaj le motivosa thaj, vaś o mat ande 2, e apărarea le protivniko. Seria le dživesengi rezolvime (local). Kana e generacia na arakhel pozicia, e aplikacia hasnil jekh problema fiksi de rezervă thaj phenel kava.
- **"Soske na šaj te hulavav?"** — pipas jekh figura vaj jekh pătrato thaj e aplikacia ravnil ando lava: pătrato goli, figura le protivniko, geometria le figurasko, drom phandlo, o kralo pesko ačhelas ando šah, rokada na si alavime (o kralo ʼkhedo, o tura ʼkhedi, pătrato atakime, figuri maškar), en passant, promocia, th.; buton thaj o taste `W`.
- **Tastatura thaj anunciuri audio** — jekh tabelo le 64 butonenca anavime, strelură + Enter, jekh sfera vaś komandă (SAN vaj koordonate, p.ex. `Nf3`, `e2e4`), e tastură `L` (ultimo lašo), `S` (stare), `M` (figuri save šaj te hulavel), `W` (soske na šaj te hulavav); anunciuri ande jekh regiune `aria-live` thaj, opcionalno, glaso (Web Speech, te si ko browseri jekh glaso; aver phenel eksplicit kaj nane).
- **Turniro Elo locale** — Me, AI lehko/maškaruno/avansato thaj aver manuša ko ista tabelo, round-robin; o matchură khelen-pe ko tabelo vaj si simulime AI–AI; klasifikacia Elo palpale kalkulime andar e rezultate, eksporto/import JSON/CSV. E skala Elo si **internă** le turnirosko, na si te kamparil e FIDE-esa. Ande simulacia AI–AI o nivelo avansato hasnil dubin 3 (na 5), e angluni 4 jumătăți-lašă si kuri-kana andar e sămânca le matchosko, thaj o khelibe ačhel ko 200 jumătăți-lašă (draw) — phendo thaj ando interfeto.

**O motoro thaj leskiri zor.** E nivelură: lehko = dubin 1 le alosaripnaja maškar lašă gata jekh-jekhesa; maškaruno = dubin 2; avansato = dubin 5 le bugetosa le noduriko. Ande matchură de control (3 putiribnă kuri-kana × 2 ranguri, 160 jumătăți-lašă): o lehko žutisaja 12–0 kontra o lašă kuri-kana, o avansato žutisaja 6–0 kontra o maškaruno thaj 6–0 kontra o lehko. Cikne mostre: sikaven o rendo, na jekh zor tapkime ando Elo. O draw prin trin repetării, e regula le 50 lašengi thaj o material nesigurno si aplikime automatiko. Bi ceasos.

**Čhibă.** O interfeto, o dialogură le kitosko FFF thaj le Šahosko astal phiren pala e čhib le paginako thaj si ando Română, English, Français, Italiano, Español, Português, Magyar thaj Deutsch; o selectoro ando bara le komandengi (vaj kodo andar o tabo Akcesibilitate le astalesko) bolil sa e pagina. O kuprinsi le atlasosko si prevedime kadaj: o lekhipen le regulengo thaj o podtitlo vaś sa e 1005 lekhipena (706 variantură + 299 lekhipena andar o leksikono) si ando sa e 8 čhiba, sar thaj o kurso, e sekcia "Pa kava atlaso", e meta-opisanie thaj varekac 430 etichete generice. **Ačhen ando Română:** varekac 4000 etichete unikale (fraze jekhutne, p.ex. "960 pozicii"), varesave etichete save si anglikane nava vaj termenură (Lichess, Streaming, …) thaj, naturalno, nava proprie (khelibnaskere, motoră, produkturi, organizacie, putiribnă) thaj akronime (FIDE, NNUE…). **E prevedimata averčhande sar Română thaj English si automatike thaj na si verificime katar nativne vorbitoră.**

Testură: `node tests/fff-r8.test.mjs` (Playwright, rețea blokime, 2 pagini vaś P2P, axe, 1280×800 thaj 360×740) thaj `node tests/engine.test.mjs` (o motoro ando Node: perft, FEN, SAN, draw, mat ande N, ravnipena).

## Ghid le khelibnaskeresko

1. Hasnin e sfera vaś rodipen thaj e filtrură (Sa, Variantură, Leksikono, kategorii) te arakhen jekh lekhipen; klikin pe jekh kartela te phundrel-pe.
2. Ando lil genin e regule; te si motoro, pres "▶ Khel".
3. Skurtă tastaturake (andar o prozoro "?"): `/` fokusil o rodipen; `R` varianta kuri-kana; `B` variantură vaś začinaši; `T` bolil e tema; `A` bolil e mărimea le lekhipnaskeri; `C` phundrel o drom ažutime; `?` ažutor; `Esc` phandel e prozorură; `Enter` vaj `Space` phundrel e kartela fokusime; `Tab` / `Shift+Tab` navigacia.
4. "📚 Kurso" phundrel o drom le 7 dživesengo; o progreso si garuvdo locale, thaj "Reset progreso" les mekhel.
5. Dur o khelibe šaj te eksportines e pozicia vaj o khelibe le "PGN" / "FEN".
6. "Pa kava atlaso →" si informacie pa atlaso, versia thaj autoro; katar odoj šaj te eksportines o lekhipena ando CSV vaj BibTeX.

## Privatnost thaj rețea

- Local: ando `localStorage`, le prefikso `sah-fara-frontiere.` — e stare le atlasosko (`sah-fara-frontiere.state:v2`), o kurso (`sah-fara-frontiere.curriculum:v1`), e tema, e mărimea le lekhipnaskeri, o zuvalo, e notacia thaj o stilo le glifengo, o insigne, e statistiki le khelibnaskere, o ELO le khelibnaskero, e stare le khelibesko akanutni thaj o semnură "bine-ai-venit"/le dikhle turură.
- E funkcii le "Šahosko astal" hasnin čhavă `sff_r8_` alge (preferinți anunciuri/glaso, turniro, seria le dillesi, o cache le problemako le dillesko); o kit FFF del rezervă (eksporto/import/šindipen) thaj o prozoro "Transparența" katar e numero le versiako.
- E jekhi nevi komunikacia rețeaka si o khelibe opcionalo vaś duj khelibnaskere, prin WebRTC direkto maškar o duj khelibnaskere, le semnalizarea manuali thaj, numa te del-pe jekh, jekh serveri STUN (egress declarime: 0).
- Rețea: ando kodo verifikime nane apeluri `fetch` thaj nane skripturi/fonturi ladime katar hosturi externe. E lila si le linkură ko zdrobă (p.ex. Wikipedia, FIDE Handbook, Lichess, chessvariants.com), save phundren-pe numa te klikines pe lende. O lekhipen le aplikaciako phenel: "Works offline, no tracking, no ads".
- O motoro AI phirel locale ando browseri.

## Phirdipen locale / offline

Dur `index.html` (varekac 2,4 MB) thaj phundre les ando browseri; kerel buti bi internet. Numa e linkură ko zdrobă externe trebun jekh konekcia.

## Stare

Stabilo, versia 15.2.0 (2026-10-27). O atlaso (706 variantură + 299 lekhipena andar o leksikono) si kompleto; e motoră khelibnaske kuprinden jekh kotor andar e variantură. O Šahosko astal kuprindel numa o standardo šaho. Jekh modo unifikuime locale multiplayer pe sa e khelibe si planuime, na kerdo. Bolimata: `CHANGELOG.md`.

## Offline

Sa phirel andar o jekh file `index.html`: bi CDN, bi fonturi vaj skripturi externe, bi tracking, bi contură. Jekh service worker garudel e aplikacia vaš o začipen offline. E motoră AI phiren locale ando browseri; o khelibe opcionalo vaś duj khelibnaskere hasnil WebRTC direkto maškar e khelibnaskere (bi serveri).

## Istoria / Changelog
### 14.6.13 — 2026-10-23

- Ținte le pipaske vaš mimo 44 px pe aparatură touch (`pointer:coarse`); e desktop na bolil-pe.

### 14.6.12 — 2026-10-23

- E čhavă le garuvdi locale hasnin akana o prefikso `sah-fara-frontiere.` (`FFF.store.migrate` ko začipen, angla sako genipen): e datele ačhen automatiko, thaj e rezervă vechi `.fff.json` šaj te importin-pe pale.

- **14.6.10 — 2026-10-22:** Zor thaj DOM: e pagina perel katar 8,4 MB ko 3,2 MB thaj katar varekac 22.500 ko varekac 1.700 nodurură DOM ko začipen. E 1.005 kartele si kerde sar skelete ușoare (aria-label, tabindex) thaj o lengo kuprinsi kerel-pe numa kana avel paše katar viewport (IntersectionObserver, margina 1.400 px) thaj mekhel-pe kana dureder, ačhardo lengo mărimea mezurime te na skočil o scroll; o markajo le rodipnasko si aplikuime ko hidratare. E prevedimata le kuprinsiko (en, fr, it, es, pt, de, hu; 5,3 MB) gele ando `i18n/vi18n-<lang>.js`, ladime numa vaš e alosardi čhib (thaj English sar rezervă); o service worker garudel len thaj, kana si nekhutno, e pagina ladel o aver ando fundalo (na te si Save-Data / konekcii ghorne), aštar e aplikacia ačhel kompleto offline; te na šaj te ladil-pe jekh pachet, ladil-pe jekh avizo ando alosardi čhib. Ținte le pipaske vaš 44 px pe pointerură coarse vaš e butonură le realizărilengo, "pa kava", banerosko "bine-ai-venit" thaj ažutori. Nevo test: `tests/lazy.test.mjs`.

### 14.6.9 — 2026-10-22

fff-kit 1.1.4: ținte le pipaske thaj mărimea minimali le lekhipnaskeri; ținte le pipaske thaj mărimea le lekhipnaskeri koriguime.

- 14.6.8 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600.000 iterații, apărarea anti-clickjacking
- 14.6.7 — 2026-10-22: konfirmaciile thaj e rezerve le kopimaske hasnin akana dialogură inline prevedime ande than le confirm()/prompt(); service worker thaj manifest čače vaš o začipen offline; lašipena mobile thaj akcesibilitate: lekhipen kamdur 12 px thaj ținte le pipaske kamdur 24 px.
- **14.6.6 — 2026-10-22:** e tooltipură thaj o etichete le akcesibilitateske vaś e insigne "varianta eksperimentalo" thaj "khelibe phandlo" si akana prevedime ande sa e čhiba (ačhile ando Română).
### 14.6.5 — 2026-10-22
- Koricipena le prevedimengo: o titlo le paginako thaj o meta-tagură phiren pala e čhib le interfetosko; o etichete le butonengo vaś filtrul le tagurengo thaj o etichete le tabloskere/tipurengo si prevedime ande sa e 8 čhiba.

### v14.6.4 — 22 oktombro 2026
- Koriguime lekhipen 460 (Armenia): e trin titluri la Olimpiadako (2006, 2008, 2012) na sas jekh-pala-jekh (Ukraina žutisaja ando 2010) thaj Aronian sas o dujto, na o trito, ando lumja ando 2014; e formulacia "hat-trick" si ladi ando sa e 8 čhiba. Verifikime e 26 lekhipena markime vaś revizia; aver greșeli na arakhle.

### v14.6.3 — 21 oktombro 2026
- Verifikime thaj koriguime 26 lekhipena le atlasosko (p.ex. Olimpiada neoficiali Munchen 1936, biografia le Steinitzosko, o numero le federaciengo); šov koncepte fairy-chess nedokumentuime si len akana jekh notă "koncepto nedokumentuime". Varekac 2.700 etichete maj prevedime ando 7 čhiba averčhande sar Română (3.183 rânduri ando total); e nava proprie, o berš thaj e akronime ačhen bi te bolen.

### v14.6.2 — 19 oktombro 2026
- O "Šahosko astal" thaj leskere funkcii si ande versia akanutni (14.6.0 : e skripta sas ladi mistik ande jekh kuratire maj purani thaj sas pale thodi, le ista phirdipnaja); o testură sas ažutime. O lekhipen le astalesko phirel akana pala e čhib le paginako (e preferința separata vaś čhib sas ladi).
- O kuprinsi le atlasosko prevedime ande 8 čhiba: o lekhipen le regulengo thaj o podtitlo vaś sa e 1005 lekhipena, o kurso, "Pa kava atlaso", e meta-opisanie thaj varekac 430 etichete generice; koriguime: o titlo "ȘAH" sas prevedime čorde sar "šah" (o lašo ando šaho) ande varesave čhiba.

### v14.4.0 — 14 oktombro 2026 (runda 8, C1a)
- "Šahosko astal" vaś o standardo šaho: khelibe P2P vaś duj khelibnaskere (bi serveri), analizatoro locale, provokacia le dillesi determinime katar e data, "soske na šaj te hulavav?", khelibe le tastaturaja le anunciurenca audio, turniro Elo locale; 8 čhiba vaś e nevi lekhipena.
- Kit FFF (core, label, bundle, qr, p2p, tts) le `app.json`; CSP le hashură kalkulime pale; rezervă thaj prozoro "Transparența" katar e numero le versiako; testură `tests/fff-r8.test.mjs` thaj `tests/engine.test.mjs`.
- O atlaso (1005 lekhipena) thaj o modo "▶ Khel" akanutno na bolde (verifikime ande jekh test).

### v14.3.1 — 12 oktombro 2026
- E versia thaj e data le ultime ladipnasko si dikhli ando aplikacia ("Pa kava atlaso", futero); o titlo, o antet, e statistika "Ladime", thaj BibTeX sikaven v14.3.1 / 12 oktombro 2026.

### v14.3 — 11 oktombro 2026
- Pe ekrană tikne (≤820 px) vaj tikne ando ucipen (≤560 px) e bara le komandengi na ačhel-pe phandli opre: pe telefono lelas ≈620 px andar 740 thaj garuvelas e kartele (o klikin pe e angluni kartele na ginsilas len); pe desktop, e kartele si len `scroll-margin-top` te na ačhen tel e bara phandli.
- Jekh indikatoro dikhlo "AI gândil… N s" tel o tabelo ke AI kalkulil (e stare si ačhi anunciime prin regiunea `aria-live` ka ekzistil); respektil `prefers-reduced-motion`.
- O baneri "Bine-ai-venit" pjel akana ko kraj le kuprinsiko (angla "Varianta le dillesi"), na tel e sekcii ažutime.
- E mărimea (≈1,9 MB) ačhel: ~1,05 MB si date (already kompakte) thaj ~230 KB fonturi base64 vaś e buti offline.

### v14.2 — 11 oktombro 2026
- Sigurantsa: e politika CSP na kuprindel maj `'unsafe-inline'`, `'wasm-unsafe-eval'` thaj `blob:` vaś skripturi (e skripturi inline si akana autorizime prin hash SHA-256); `worker-src` si `'none'`.
- Eksporto/import le progresosko locale (insigne, kurso, ELO, preferinți) andar "Pa kava atlaso".
- E versia ažutime ki v14.2 (README, afišarea ando aplikacia, BibTeX).

### v14.1 — 11 oktombro 2026
- Akcesibilitate: o dialogo le detalurengo si akana jekh titlo implicito (nav akcesibilo), o bloko "Žutipe" si jekh regiune etichetime (aside); verifikarea axe bi violări.
- Lino avri o handler inline onclick katar o avizo vaś browser nekompatibilo (thodo jekh listener ande lesko than).
- Data thaj versia ažutime: v14.1, 11 oktombro 2026 (titlo, antet, statistika "Ažutime", BibTeX).

## Licenca

MIT — dikh o file `LICENSE`. O antet ando `index.html` thaj o lekhipen le interfetosko sikaven e ista licenca (jekh mențiune maj purani "CC-BY-SA 4.0" ando interfeto sas lini avri ando audit, 2026-10-11, te nakhel-pe e kontradikcia).

Eksceptia — material le trito partiengo: o rezumă thaj o opisuri varesave variantengo si pe sursi publike (Wikipedia, FIDE, Lichess, chessvariants.com), sikade ando aplikacia sar linkură thaj mulțumiri. E licenca MIT kuprindel o kontribucia originală le autoresko (kodo, selekcia, lekhipena pesko); sa o lekhipen lino vaj adaptuime katar o aver si tel e licenca le sursako (p.ex. CC BY-SA vaś Wikipedia) thaj si te verifikil kon les phirel pale.

## Marki

E nava le khelibengo si nava komerciale le gazdurengo, hasnime deskriptivo; o projekto na si afiliime lenca.

## Autoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf. E aplikacia les sikavel sar autoro, dezvoltatoro thaj muzikantno, le pomeni le projekteskere TROM, Editura Tornada thaj Centrul StrING.

## English summary

Șah fără frontiere si jekh atlaso le šahosko variantengo ando jekh file: 706 variantură thaj 299 lekhipena andar o leksikono, le rodipnaja, filtrurenca, motoră khelibnaske (AI locale, eksporto PGN/FEN, ELO locale), jekh kurso ažutime vaś 7 džives, insigne thaj eksporto CSV/BibTeX. Katar 14.4.0 jekh "Šahosko astal" vaś o standardo šaho ažutil o khelibe vaś duj prin WebRTC (semnalizare manuali, bi serveri), jekh analizatoro locale sovlo, jekh problema le matoskiri le dillesi deterministiko, ravnipena "soske na šaj te hulavav?", khelibe le tastaturaja le anunciurenca vorbime thaj jekh turniro Elo locale (e 706 variantură na si kuprinde). Sa phirel locale; o progreso si garuvdo ando localStorage (čhavă `sah-fara-frontiere.`) thaj nane arakhle kerimata externe ando kodo. Licenca MIT vaś o kontribucia pesko le autoresko (dikh LICENSE); o rezumă lini katar o trito si ačhen tel e licence le sursako.

## Audit

Audit: 2026-10-10 — e pretenzia "bi rețea" verifikime (0 `fetch`/XHR/WebSocket, CSP `connect-src 'self'`, numa linkură `<a>` externe); o kontrasto ando tema parni thaj e semantika le kartelengi koriguime (e butonură le tagurengo ando kartele na si maj phandle ande jekh `role="button"`). E licenca sas unificuime (2026-10-11) thaj pale stabilime sar MIT, thaj `LICENSE` sas thodo. Varesave variantură si markime ando aplikacia sar "eksperimentalo/sintetiko" (bi sursa primară): dikh lengi regulă sar neverifikime.
