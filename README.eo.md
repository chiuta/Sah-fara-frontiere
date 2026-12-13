# Șah fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 15.3.3 · **Laste ĝisdatigita:** 2026-11-22

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlaso/enciklopedio de ŝakaj variantoj: 706 variantoj kaj 299 vortaraj eroj, kun ludeblaj motoroj por kelkaj el ili.

**Reta aplikaĵo:** https://chiuta.github.io/Sah-fara-frontiere/

![Ekrankopio](screenshot.en.png)

**Novaĵo en 15.2.0:** motora nivelo 4 ("spertulo", profundo 7, limo de 1,5 M da nodoj); en simulado de 51 ludoj kontraŭ nivelo 3 ĝi gajnis 0,73 (Wilson 95% [0,59; 0,83]). La niveloj 0-3 restas senŝanĝaj.

**Novaĵo en 15.1.0:** filtriloj laŭ malfacileco kaj nombro de ludantoj en la atlaso, kaj nova langeto "Kontraŭ la motoro" en la Ŝaktablo (alĝustigebla motora nivelo, reprenado de movo, elŝuto de PGN, daŭrigo el PGN). Vidu `CHANGELOG.md`.

## Kio ĝi estas

Șah fără frontiere ("Ŝako sen limoj") estas atlaso en unu HTML-dosiero (v14.6.4, laste ĝisdatigita la 2026-11-22; la enhavo de la atlaso estas datita 2026-11-22; farita por la laborrenkonto Atlantykron 2026) kun 1005 eroj: 706 ŝakaj variantoj (enretaj, modernaj, historiaj, regionaj, geometriaj, fe-ŝakaj, grandtabulaj, kun artefarita intelekto) kaj 299 vortaraj terminoj (historio, artefarita intelekto, ludantoj, malfermoj). Laŭ la sekcio "Pri ĉi tiu atlaso", la dosiero estas generita per Python-skripto kaj JSON-datumdosiero, sen ekzekutaj dependecoj, realigita en iteracioj helpataj de artefarita intelekto.

## Funkcioj

- Serĉo kaj filtriloj: Ĉiuj / Variantoj / Vortaro; kategorioj (Enretaj, Modernaj, Historiaj, Regionaj, Geometriaj, Fe-ŝakaj, Grandtabulaj, Kun AI); "Ĉiuj eroj", "Nur ludeblaj", "Nur dokumentitaj"; fontomarkiloj (kontrolita fonto, rilata ludo el Chaturanga, eksperimenta/sinteza) kaj malfacilaj niveloj.
- Zorge elektitaj kolektoj: "Varianto de la tago" (elektita determinisme), "Esencaĵoj", "Ekzotaj", "Novaj geometrioj".
- Butonoj "Komencantoj" kaj "Surprizu min" (hazarda varianto).
- Folio por ĉiu ero, kun "▶ Ludi" por variantoj havantaj motoron: interaga tabulo, "Reguloj: ON", "AI" kaj "AI vs AI", "Malfari", "Restarigi", "Paŝo", "Turni", sono, notacio (CJK / WXF), plena ekrano, elporto de "PGN" kaj "FEN"; loka ELO-rangotabelo.
- "Kurso": gvidata 7-taga vojo kaj 17 malŝloseblaj atingoj (insignoj).
- "Elporti CSV (ĉiuj eroj)" kaj "Citi kiel BibTeX"; butono "Ligilo" por kunhavigo.
- Malhela/hela etoso, tri tekstograndecoj, zomo.
- "Savkopio de progreso" (en "Pri ĉi tiu atlaso"): elportas kaj enportas al/el JSON-dosiero la progreson, insignojn, ELO kaj lokajn preferojn (la ŝlosilojn `sah-fara-frontiere.`); ĉe enporto la dosiero estas validigita kaj oni petas konfirmon.

## Novaj funkcioj (14.4.0) — "Ŝaktablo"

Ili malfermiĝas per la butono "Ŝaktablo" apud "Kurso", en dialogo kun kvin langetoj. **Amplekso:** ĉiuj novaj funkcioj koncernas **norman ŝakon** (FIDE-reguloj, propra motoro, validigita per perft); la 706 variantoj en la atlaso ne estas kovritaj (ili konservas sian reĝimon "▶ Ludi" senŝanĝe).

- **Dupersona ludo per FFF.p2p** — du personoj, WebRTC rekte inter retumiloj, **sen servilo**: vi permane interŝanĝas du kodojn (kopio/algluo aŭ QR-kodo), poste la ludo funkcias en "lockstep": la gastiganto (Blankaj) validigas kaj numeras ĉiun movon, la gasto (Nigraj) aplikas ĝin post la eĥo de la gastiganto; ĉe diverĝo la plena stato estas resendita. Remizo kaj nova ludo per propono kun akcepto/rifuzo, rezigno, elporto de PGN, sendo de la ludo al la analizilo. **Limoj:** neniu ŝakhorloĝo; neniu reprenado de movo; neniu babilejo; la ludo ne daŭras post reŝargo de la paĝo; la kontraŭuloj vidas reciproke la IP-adreson; simetriaj NAT-oj (porteblaj/entreprenaj retoj) postulas STUN/TURN, kiuj povas esti aldonitaj laŭvole (defaŭlte malplenaj) — tiuokaze la publika IP atingas tiun servilon.
- **Loka analizilo** — "Analizi pozicion" (taksado en peonoj, plej bona movo, rangotabelo de la plej bonaj movoj, deviga maton eksplicite anoncita kiam trovita) kaj "Analizi ludon" (markas la movojn multe pli malfortajn ol la plej bona). Vi povas enporti/elporti FEN kaj PGN. Alfa-beta serĉo kun fiksa profundo (determinisma, sendependa de la horloĝo); ĝi **ne** estas turnira motoro (ĝi ne estas Stockfish) kaj la taksado estas proksimuma.
- **Defio de la tago** — problemo "deviga mato en 1 aŭ 2" generita **determinisme el la dato** (sama por ĉiuj en la sama tago, sen reto); la motoro kontrolas, ke ekzistas ĝuste unu venka unua movo. Malĝusta movo: mesaĝo kun la kialo kaj, ĉe mato en 2, la defendo de la kontraŭulo. Serio de solvitaj tagoj (loka). Se la generado trovas neniun pozicion, la aplikaĵo uzas fiksan rezervan problemon kaj diras tion.
- **"Kial mi ne povas movi?"** — vi tuŝas pecon aŭ kampon kaj la aplikaĵo klarigas per vortoj: malplena kampo, peco de la kontraŭulo, geometrio de la peco, blokita vojo, la propra reĝo restus en ŝako, ruko ne permesata (reĝo movita, turo movita, atakita kampo, pecoj inter ili), en passant, promocio, ktp.; butono kaj la klavo `W`.
- **Klavara kaj aŭda anoncado** — tabulo kun 64 etikeditaj butonoj, sagoj + Enter, komandkampo (SAN aŭ koordinatoj, ekz. `Nf3`, `e2e4`), la klavoj `L` (lasta movo), `S` (stato), `M` (movopovaj pecoj), `W` (kial mi ne povas movi); anoncoj en regiono `aria-live` kaj, laŭvole, voĉo (Web Speech, se la retumilo havas voĉon; alie ĝi eksplicite diras, ke ne ekzistas).
- **Loka Elo-turniro** — Mi, facila/meza/altnivela AI kaj aliaj homoj ĉe la sama tabulo, round-robin; matĉoj estas ludataj sur la tabulo aŭ simulataj AI–AI; Elo-rangotabelo rekalkulata el la rezultoj, elporto kaj enporto de JSON/CSV. La Elo-skalo estas **interna** al la turniro, ne komparebla kun FIDE. En la AI–AI-simulado la altnivela nivelo uzas profundon 3 (ne 5), la unuaj 4 duonmovoj estas hazardaj el la semo de la matĉo, kaj la ludo haltas ĉe 200 duonmovoj (remizo) — ankaŭ deklarite en la interfaco.

**La motoro kaj ĝia forto.** La niveloj: facila = profundo 1 kun elekto inter preskaŭ egalaj movoj; meza = profundo 2; altnivela = profundo 5 kun buĝeto de nodoj. En kontrolaj matĉoj (3 hazardaj malfermoj × 2 koloroj, 160 duonmovoj): la facila gajnis 12–0 kontraŭ hazardaj movoj, la altnivela gajnis 6–0 kontraŭ la meza kaj 6–0 kontraŭ la facila. Malgrandaj specimenoj: ili indikas la ordon, ne mezureblan forton en Elo. Remizo per triobla ripeto, la regulo de 50 movoj kaj nesufiĉa materialo estas aplikataj aŭtomate. Neniu horloĝo.

**Lingvoj.** La interfaco, la dialogoj de la FFF-ilaro kaj la Ŝaktablo sekvas la lingvon de la paĝo kaj disponeblas en la rumana, angla, franca, itala, hispana, portugala, hungara kaj germana; la elektilo en la kontrolbreto (aŭ tiu en la langeto Alirebleco de la tablo) ŝanĝas la tutan paĝon. La enhavo de la atlaso estas tradukita jene: la regultekston kaj la subtitolon de ĉiuj 1005 eroj (706 variantoj + 299 vortaraj eroj) ekzistas en ĉiuj 8 lingvoj, same kiel la kurson, la sekcion "Pri ĉi tiu atlaso", la meta-priskribon kaj ĉirkaŭ 430 ĝeneralajn etikedojn. **Ankoraŭ en la rumana:** ĉirkaŭ 4000 unufoje uzataj etikedoj (unikaj frazoj, ekz. "960 pozicioj"), kelkaj etikedoj kiuj estas anglaj nomoj aŭ terminoj (Lichess, Streaming, …) kaj, nature, propraj nomoj (ludantoj, motoroj, produktoj, organizoj, malfermoj) kaj akronimoj (FIDE, NNUE…). **La tradukoj krom la rumana kaj la angla estas aŭtomataj kaj ne kontrolitaj de denaskaj parolantoj.**

Testoj: `node tests/fff-r8.test.mjs` (Playwright, reto blokita, 2 paĝoj por P2P, axe, 1280×800 kaj 360×740) kaj `node tests/engine.test.mjs` (la motoro en Node: perft, FEN, SAN, remizoj, mato en N, klarigoj).

## Uzgvido

1. Uzu la serĉkampon kaj la filtrilojn (Ĉiuj, Variantoj, Vortaro, kategorioj) por trovi eron; klaku kartonon por malfermi ĝin.
2. En la folio legu la regulojn; se ekzistas motoro, premu "▶ Ludi".
3. Klavkombinoj (el la fenestro "?"): `/` fokusas la serĉon; `R` hazarda varianto; `B` variantoj por komencantoj; `T` ŝanĝas la etoson; `A` ŝanĝas la tekstograndecon; `C` malfermas la gvidatan vojon; `?` helpo; `Esc` fermas la fenestrojn; `Enter` aŭ `Space` malfermas la fokusitan kartonon; `Tab` / `Shift+Tab` navigado.
4. "📚 Kurso" malfermas la 7-tagan vojon; la progreso estas konservata loke, kaj "Restarigi progreson" forigas ĝin.
5. Dum ludo vi povas elporti la pozicion aŭ la ludon per "PGN" / "FEN".
6. "Pri ĉi tiu atlaso →" enhavas informojn pri la atlaso, versio kaj aŭtoro; de tie la eroj povas esti elportitaj al CSV aŭ BibTeX.

## Privateco kaj reto

- Loke: en `localStorage`, kun la prefikso `sah-fara-frontiere.` — la stato de la atlaso (`sah-fara-frontiere.state:v2`), la kurso (`sah-fara-frontiere.curriculum:v1`), la etoso, tekstograndeco, sono, notacio kaj stilo de glifoj, la insignoj, ludstatistikoj, la ELO de la ludanto, la stato de la nuna ludo kaj la signoj "bonvenon"/vidita-gvido.
- La funkcioj de la "Ŝaktablo" uzas apartajn ŝlosilojn `sff_r8_` (preferoj pri anoncoj/voĉo, turniro, ĉiutaga serio, la kaŝmemoro de la problemo de la tago); la FFF-ilaro aldonas savkopion (elporto/enporto/forigo) kaj la fenestron "Travidebleco" el la versionumero.
- La sola nova reta komunikado estas la laŭvola dupersona ludo, per WebRTC rekte inter la du ludantoj, kun permana signalado kaj, nur se vi enigas unu, STUN-servilo (deklarita eliro: 0).
- Reto: en la kontrolita kodo ne ekzistas vokoj de `fetch` nek skriptoj/tiparoj ŝargitaj de eksteraj gastigantoj. La folioj enhavas ligilojn al fontoj (ekzemple Wikipedia, FIDE Handbook, Lichess, chessvariants.com), kiuj malfermiĝas nur se vi klakas ilin. La teksto de la aplikaĵo deklaras: "Works offline, no tracking, no ads".
- La AI-motoro funkcias loke en la retumilo.

## Loka/nekonektita funkciado

Elŝutu `index.html` (ĉirkaŭ 2,4 MB) kaj malfermu ĝin en retumilo; ĝi funkcias sen interreto. Nur la ligiloj al eksteraj fontoj postulas konekton.

## Stato

Stabila, versio 15.2.0 (2026-10-27). La atlaso (706 variantoj + 299 vortaraj eroj) estas kompleta; ludeblaj motoroj kovras parton de la variantoj. La Ŝaktablo kovras nur normalan ŝakon. Unuigita loka multludanta reĝimo tra la ludoj estas planata, ne realigita. Ŝanĝoj: `CHANGELOG.md`.

## Nekonektite

Ĉio funkcias el la unika dosiero `index.html`: neniu CDN, neniuj eksteraj tiparoj aŭ skriptoj, neniu spurado, neniuj kontoj. Service worker kaŝmemoras la aplikaĵon por nekonektita starto. La AI-motoroj funkcias loke en la retumilo; la laŭvola dupersona ludo uzas WebRTC rekte inter la ludantoj (sen servilo).

## Historio / Ŝanĝoprotokolo
### 14.6.13 — 2026-10-23

- Tuŝceloj de almenaŭ 44 px sur tuŝaj aparatoj (`pointer:coarse`); labortablo senŝanĝa.

### 14.6.12 — 2026-10-23

- La ŝlosiloj de loka stokado nun uzas la prefikson `sah-fara-frontiere.` (`FFF.store.migrate` ĉe starto, antaŭ ĉiu legado): ekzistantaj datumoj estas konservataj aŭtomate, kaj malnovaj `.fff.json`-savkopioj ankoraŭ povas esti enportataj.

- **14.6.10 — 2026-10-22:** Pezo kaj DOM: la paĝo falas de 8,4 MB al 3,2 MB kaj de ĉirkaŭ 22 500 al ĉirkaŭ 1 700 DOM-nodoj ĉe starto. La 1 005 kartoj estas kreitaj kiel malpezaj skeletoj (aria-label, tabindex) kaj ilia enhavo estas konstruata nur kiam ili alproksimiĝas al la vidujo (IntersectionObserver, rando de 1 400 px) kaj liberigata kiam ili foriĝas, konservante sian mezuritan alton por ke la rulumado ne saltu; la elstarigo de serĉo estas aplikata ĉe hidratigo. La enhavaj tradukoj (en, fr, it, es, pt, de, hu; 5,3 MB) translokiĝis al `i18n/vi18n-<lang>.js`, ŝargitaj nur por la elektita lingvo (plus la angla kiel rezerva); la service worker kaŝmemoras ilin kaj, kiam senokupa, la paĝo elŝutas la reston fone (preterlasite kun Save-Data / malrapidaj konektoj), tiel ke la aplikaĵo restas plene nekonektita; se pako ne povas esti ŝargita, avizo en la elektita lingvo estas montrata. Nova testo: `tests/lazy.test.mjs`.

### 14.6.9 — 2026-10-22

fff-kit 1.1.4: tuŝceloj kaj minimuma tekstograndeco; tuŝceloj kaj tekstograndeco korektitaj.

- 14.6.8 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iteracioj, protekto kontraŭ clickjacking
- 14.6.7 — 2026-10-22: konfirmoj kaj kopiaj rezervoj nun uzas tradukitajn enliniajn dialogojn anstataŭ confirm()/prompt(); vera service worker kaj manifesto por nekonektita starto; poluro por poŝtelefonoj kaj alirebleco: teksto de almenaŭ 12 px kaj tuŝceloj de almenaŭ 24 px.
- **14.6.6 — 2026-10-22:** la ŝpruchelpiloj kaj alirebleco-etikedoj de la insignoj "eksperimenta variantoj" kaj "rilata ludo" nun estas tradukitaj en ĉiujn lingvojn (ili restis en la rumana).
### 14.6.5 — 2026-10-22
- Tradukaj korektoj: paĝotitolo kaj meta-etikedoj sekvas la interfacan lingvon; butonetikedoj de etikeda filtrilo kaj etikedoj de tabulo/tipo estas tradukitaj en ĉiuj 8 lingvoj.

### v14.6.4 — 22 oktobro 2026
- Korektita ero 460 (Armenio): la tri titoloj de Olimpiado (2006, 2008, 2012) ne estis sinsekvaj (Ukrainio gajnis en 2010) kaj Aronian estis dua, ne tria, en la mondo en 2014; la formulo "hat-trick" estis forigita en ĉiuj 8 lingvoj. Kontrolitaj faktoj en la 26 eroj markitaj por reviziado; neniuj pliaj eraroj trovitaj.

### v14.6.3 — 21 oktobro 2026
- Faktokontrolitaj kaj korektitaj 26 eroj de la atlaso (ekz. la neoficiala Olimpiado de Munkeno 1936, la biografio de Steinitz, la nombro de federacioj); ses neatestitaj fe-ŝakaj konceptoj nun portas noton "koncepto ne atestita". Ankoraŭ ĉirkaŭ 2 700 etikedoj tradukitaj en la 7 ne-rumanajn lingvojn (3 183 vicoj entute); propraj nomoj, jaroj kaj akronimoj restas senŝanĝaj.

### v14.6.2 — 19 oktobro 2026
- La "Ŝaktablo" kaj ĝiaj funkcioj (dupersona ludo, analizilo, defio de la tago, "kial mi ne povas movi?", klavara kaj aŭda ludo, loka Elo-turniro) ĉeestas en la nuna versio: la skripto estis forigita erare en pli frua purigado kaj restarigita (14.6.0) kun la sama konduto; la testoj estis ĝisdatigitaj. La tekstoj de la tablo nun sekvas la lingvon de la paĝo (la aparta lingva prefero estis forigita).
- Enhavo de la atlaso tradukita en 8 lingvojn: regultekston kaj subtitolo de ĉiuj 1005 eroj, la kurso, "Pri ĉi tiu atlaso", la meta-priskribo kaj ĉirkaŭ 430 ĝeneralaj etikedoj; riparite: la titolo "ȘAH" estis erare tradukita kiel "ŝako" (la minaco kontraŭ reĝo) en kelkaj lingvoj.

### v14.4.0 — 14 oktobro 2026 (rondo 8, C1a)
- "Ŝaktablo" por norma ŝako: dupersona P2P-ludo (sen servilo), loka analizilo, defio de la tago determinita laŭ la dato, "kial mi ne povas movi?", klavara ludo kun aŭdaj anoncoj, loka Elo-turniro; 8 lingvoj por la novaj tekstoj.
- FFF-ilaro (core, label, bundle, qr, p2p, tts) kun `app.json`; CSP kun rekalkulitaj haŝoj; savkopio kaj la fenestro "Travidebleco" el la versionumero; testoj `tests/fff-r8.test.mjs` kaj `tests/engine.test.mjs`.
- La atlaso (1005 eroj) kaj la ekzistanta reĝimo "▶ Ludi" estas senŝanĝaj (kontrolite en testo).

### v14.3.1 — 12 oktobro 2026
- La versio kaj la dato de lasta ĝisdatigo estas montrataj en la aplikaĵo ("Pri ĉi tiu atlaso", piedlinio); la titolo, kaplinio, la statistiko "Ĝisdatigita" kaj BibTeX montras v14.3.1 / 12 oktobro 2026.

### v14.3 — 11 oktobro 2026
- Sur mallarĝaj (≤820 px) aŭ malaltaj (≤560 px) ekranoj la komandbreto ne plu restas algluita supre: sur telefono ĝi prenis ≈620 px el 740 kaj kovris la kartojn (klakado sur la unuaj kartoj ne plu atingis ilin); sur labortablo, la kartoj havas `scroll-margin-top` por ne resti sub la algluita breto.
- Vida indikilo "AI pensas… N s" sub la tabulo dum la AI kalkulas (la stato daŭre estas anoncata per la ekzistanta regiono `aria-live`); ĝi respektas `prefers-reduced-motion`.
- La rubando "Bonvenon" nun aperas ĉe la supro de la enhavo (antaŭ "Varianto de la tago"), ne sub la zorge elektitaj sekcioj.
- La grandeco (≈1,9 MB) restas: ~1,05 MB estas datumoj (jam kompaktaj) kaj ~230 KB de base64-tiparoj por nekonektita funkciado.

### v14.2 — 11 oktobro 2026
- Sekureco: la CSP-politiko ne plu enhavas `'unsafe-inline'`, `'wasm-unsafe-eval'` kaj `blob:` por skriptoj (enliniaj skriptoj nun estas rajtigitaj per SHA-256-haŝo); `worker-src` estas `'none'`.
- Elporto/enporto de loka progreso (insignoj, kurso, ELO, preferoj) el "Pri ĉi tiu atlaso".
- Versio ĝisdatigita al v14.2 (README, montrado en la aplikaĵo, BibTeX).

### v14.1 — 11 oktobro 2026
- Alirebleco: la dialogo de detaloj nun havas implican titolon (alireblan nomon), la bloko "Subteno" estas etikedita regiono (aside); axe-kontrolo sen malobservoj.
- Forigita la enlinia onclick-traktilo de la averto pri nekongrua retumilo (anstataŭigita per aŭskultanto).
- Dato kaj versio ĝisdatigitaj: v14.1, 11 oktobro 2026 (titolo, kaplinio, la statistiko "Ĝisdatigita", BibTeX).

## Licenco

MIT — vidu la dosieron `LICENSE`. La kaplinio en `index.html` kaj la interfaca teksto indikas la saman licencon (pli frua mencio de "CC-BY-SA 4.0" en la interfaco estis forigita dum la revizio, 2026-10-11, por forigi la kontraŭdiron).

Escepto — materialo de triaj: la resumoj kaj priskriboj de kelkaj variantoj baziĝas sur publikaj fontoj (Wikipedia, FIDE, Lichess, chessvariants.com), indikitaj en la aplikaĵo kiel ligiloj kaj dankoj. La MIT-licenco kovras la originalan kontribuon de la aŭtoro (kodo, elekto, propraj tekstoj); ĉiu teksto prenita aŭ adaptita de triaj restas sub la licenco de la fonto (ekz. CC BY-SA por Wikipedia) kaj devas esti kontrolita de tiu, kiu reuzas ĝin.

## Varmarkoj

La nomoj de ludoj estas komercaj nomoj de iliaj posedantoj, uzataj priskribe; la projekto ne estas asociita kun ili.

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf. La aplikaĵo prezentas lin kiel aŭtoron, programiston kaj muzikiston, kun mencioj de la projekto TROM, Editura Tornada kaj Centrul StrING.

## Resumo en la angla

Șah fără frontiere estas atlaso de ŝakaj variantoj en unu dosiero: 706 variantoj plus 299 vortaraj eroj, kun serĉo, filtriloj, ludeblaj motoroj (loka AI, elporto de PGN/FEN, loka ELO), 7-taga gvidata kurso, insignoj kaj elporto de CSV/BibTeX. Ekde 14.4.0 "Ŝaktablo" por norma ŝako aldonas dupersonan ludon per WebRTC (permana signalado, sen servilo), simplan lokan analizilon, determinisman ĉiutagan matan problemon, klarigojn "kial mi ne povas movi?", klavaran ludon kun parolitaj anoncoj kaj lokan Elo-turniron (la 706 variantoj ne estas kovritaj). Ĉio funkcias loke; la progreso estas konservata en localStorage (ŝlosiloj `sah-fara-frontiere.`) kaj neniuj eksteraj petoj estis trovitaj en la kodo. Licencita MIT por la propra kontribuo de la aŭtoro (vidu LICENSE); resumoj derivitaj de triaj konservas siajn fontajn licencojn.

## Revizio

Revizio: 2026-10-10 — la aserto "neniu reto" kontrolita (0 `fetch`/XHR/WebSocket, CSP `connect-src 'self'`, nur eksteraj `<a>`-ligiloj); kontrasto de la hela etoso kaj semantiko de kartoj korektitaj (la etikedaj butonoj en kartoj ne plu estas nestitaj ene de `role="button"`). La licenco estis unuigita (2026-10-11) kaj poste establita kiel MIT, kaj `LICENSE` estis aldonita. Kelkaj variantoj estas markitaj en la aplikaĵo kiel "eksperimentaj/sintezaj" (sen primara fonto): traktu iliajn regulojn kiel nekontrolitajn.
