# Șah fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 15.3.3 · **Posledná aktualizácia:** 2026-11-22

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlas/encyklopédia šachových variantov: 706 variantov a 299 hesiel lexikónu, s hrateľnými enginmi pre niektoré z nich.

**Živá aplikácia:** https://chiuta.github.io/Sah-fara-frontiere/

![Snímka obrazovky](screenshot.en.png)

**Novinka vo verzii 15.2.0:** engine úrovne 4 („expert“, hĺbka 7, limit 1,5 M uzlov); v simulácii 51 partií proti úrovni 3 dosiahol 0,73 (Wilson 95 % [0,59, 0,83]). Úrovne 0 – 3 sú nezmenené.

**Novinka vo verzii 15.1.0:** filtre podľa obťažnosti a počtu hráčov v atlase a nová karta „Proti enginu“ v Šachovom stole (nastaviteľná úroveň enginu, vrátenie ťahu, stiahnutie PGN, pokračovanie z PGN). Pozri `CHANGELOG.md`.

## Čo to je

Șah fără frontiere („Šach bez hraníc“) je atlas v jedinom súbore HTML (v14.6.4, naposledy aktualizovaný 2026-11-22; obsah atlasu je datovaný 2026-11-22; vytvorený pre workshop Atlantykron 2026) s 1005 heslami: 706 šachových variantov (online, moderné, historické, regionálne, geometrické, rozprávkové, na veľkých doskách, s umelou inteligenciou) a 299 pojmov lexikónu (história, umelá inteligencia, hráči, otvorenia). Podľa sekcie „O tomto atlase“ sa súbor generuje zo skriptu v Pythone a dátového súboru JSON, bez závislostí za behu, a bol implementovaný v iteráciách s pomocou umelej inteligencie.

## Funkcie

- Vyhľadávanie a filtre: Všetko / Varianty / Lexikón; kategórie (Online, Moderné, Historické, Regionálne, Geometrické, Rozprávkové, Veľké dosky, S umelou inteligenciou); „Všetky heslá“, „Iba hrateľné“, „Iba zdokumentované“; značky zdrojov (overený zdroj, súvisiaca hra z Čaturangy, experimentálne/syntetické) a úrovne obťažnosti.
- Zostavené zbierky: „Variant dňa“ (vyberaný deterministicky), „Základné“, „Exotické“, „Nové geometrie“.
- Tlačidlá „Začiatočníci“ a „Prekvap ma“ (náhodný variant).
- Karta pre každé heslo, s „▶ Hrať“ pre varianty, ktoré majú engine: interaktívna doska, „Pravidlá: ZAP.“, „AI“ a „AI proti AI“, „Späť“, „Reset“, „Krok“, „Otočiť“, zvuk, notácia (CJK / WXF), celá obrazovka, export „PGN“ a „FEN“; lokálne poradie ELO.
- „Kurz“: sprevádzaná 7-dňová cesta a 17 odomykateľných úspechov (odznakov).
- „Exportovať CSV (všetky heslá)“ a „Citovať ako BibTeX“; tlačidlo „Odkaz“ na zdieľanie.
- Tmavý/svetlý motív, tri veľkosti textu, priblíženie.
- „Záloha pokroku“ (v „O tomto atlase“): exportuje a importuje do/zo súboru JSON pokrok, odznaky, ELO a lokálne predvoľby (kľúče `sah-fara-frontiere.`); pri importe sa súbor overí a vyžiada sa potvrdenie.

## Nové funkcie (14.4.0) — „Šachový stôl“

Otvárajú sa tlačidlom „Šachový stôl“ vedľa „Kurz“, v dialógu s piatimi kartami. **Rozsah:** všetky nové funkcie sa týkajú **štandardného šachu** (pravidlá FIDE, vlastný engine, overený pomocou perft); 706 variantov v atlase nie je pokrytých (zachovávajú svoj režim „▶ Hrať“ nezmenený).

- **Hra dvoch hráčov cez FFF.p2p** — dve osoby, WebRTC priamo medzi prehliadačmi, **bez servera**: ručne si vymeníte dva kódy (kopírovať/vložiť alebo QR kód), potom hra beží v režime „lockstep“: hostiteľ (biely) overí a očísluje každý ťah, hosť (čierny) ho použije po ozvene hostiteľa; pri rozchode sa znovu pošle celý stav. Remíza a nová hra ponukou s prijatím/odmietnutím, vzdanie sa, export PGN, odoslanie partie do analyzátora. **Obmedzenia:** žiadne šachové hodiny; žiadne vrátenie ťahu; žiadny chat; hra sa po opätovnom načítaní stránky neobnoví; protivníci vidia IP adresu toho druhého; symetrické NAT (mobilné/podnikové siete) vyžadujú STUN/TURN, ktoré možno voliteľne pridať (štandardne prázdne) — v takom prípade sa verejná IP adresa dostane na ten server.
- **Lokálny analyzátor** — „Analyzovať pozíciu“ (hodnotenie v pešiakoch, najlepší ťah, poradie najlepších ťahov, vynútený mat sa výslovne oznámi, keď sa nájde) a „Analyzovať partiu“ (označí ťahy oveľa slabšie ako najlepší). Môžete načítať/exportovať FEN a PGN. Alfa-beta prehľadávanie s pevnou hĺbkou (deterministické, nezávislé od hodín); **nie je** to turnajový engine (nie je to Stockfish) a hodnotenie je približné.
- **Úloha dňa** — úloha „vynútený mat na 1 alebo 2 ťahy“ generovaná **deterministicky podľa dátumu** (rovnaká pre všetkých v ten istý deň, bez siete); engine overí, že existuje presne jeden víťazný prvý ťah. Nesprávny ťah: správa s dôvodom a pri mate na 2 aj obrana súpera. Séria vyriešených dní (lokálne). Ak generovanie nenájde pozíciu, aplikácia použije pevnú záložnú úlohu a oznámi to.
- **„Prečo sa nemôžem pohnúť?“** — dotknete sa figúry alebo poľa a aplikácia slovami vysvetlí: prázdne pole, súperova figúra, geometria figúry, blokovaná cesta, vlastný kráľ by zostal v šachu, rošáda nie je povolená (kráľ sa pohol, veža sa pohla, napadnuté pole, figúry medzi nimi), en passant, premena atď.; tlačidlo a kláves `W`.
- **Klávesnica a zvukové oznamy** — doska s 64 označenými tlačidlami, šípky + Enter, príkazové pole (SAN alebo súradnice, napr. `Nf3`, `e2e4`), klávesy `L` (posledný ťah), `S` (stav), `M` (figúry, ktoré sa môžu pohnúť), `W` (prečo sa nemôžem pohnúť); oznamy v oblasti `aria-live` a voliteľne hlas (Web Speech, ak má prehliadač hlas; inak výslovne uvedie, že žiadny nie je).
- **Lokálny turnaj Elo** — ja, ľahká/stredná/pokročilá AI a ďalší ľudia pri tej istej doske, každý s každým; zápasy sa hrajú na doske alebo sa simulujú AI–AI; poradie Elo sa prepočíta z výsledkov, export a import JSON/CSV. Škála Elo je **interná** pre turnaj, nie je porovnateľná s FIDE. V simulácii AI–AI používa pokročilá úroveň hĺbku 3 (nie 5), prvé 4 polťahy sú náhodné podľa počiatočnej hodnoty zápasu a partia sa zastaví po 200 polťahoch (remíza) — uvedené aj v rozhraní.

**Engine a jeho sila.** Úrovne: ľahká = hĺbka 1 s výberom spomedzi takmer rovnocenných ťahov; stredná = hĺbka 2; pokročilá = hĺbka 5 s limitom uzlov. V kontrolných zápasoch (3 náhodné otvorenia × 2 farby, 160 polťahov): ľahká vyhrala 12 – 0 proti náhodným ťahom, pokročilá vyhrala 6 – 0 proti strednej a 6 – 0 proti ľahkej. Malé vzorky: ukazujú poradie, nie merateľnú silu v Elo. Remíza trojnásobným opakovaním, pravidlom 50 ťahov a nedostatočným materiálom sa uplatňuje automaticky. Bez hodín.

**Jazyky.** Rozhranie, dialógy súpravy FFF a Šachový stôl sledujú jazyk stránky a sú dostupné v rumunčine, angličtine, francúzštine, taliančine, španielčine, portugalčine, maďarčine a nemčine; výber jazyka v paneli ovládania (alebo ten v karte Prístupnosť stola) prepína celú stránku. Obsah atlasu je preložený takto: text pravidiel a podnadpis všetkých 1005 hesiel (706 variantov + 299 hesiel lexikónu) existujú vo všetkých 8 jazykoch, rovnako ako kurz, sekcia „O tomto atlase“, meta popis a približne 430 všeobecných značiek. **Stále v rumunčine:** približne 4000 jednorazových značiek (jedinečné frázy, napr. „960 pozícií“), niektoré značky, ktoré sú anglické názvy alebo termíny (Lichess, Streaming, …) a prirodzene vlastné mená (hráči, enginy, produkty, organizácie, otvorenia) a skratky (FIDE, NNUE…). **Preklady okrem rumunčiny a angličtiny sú automatické a neoverili ich rodení hovoriaci.**

Testy: `node tests/fff-r8.test.mjs` (Playwright, sieť zablokovaná, 2 stránky pre P2P, axe, 1280×800 a 360×740) a `node tests/engine.test.mjs` (engine v Node: perft, FEN, SAN, remízy, mat v N, vysvetlenia).

## Používateľská príručka

1. Pomocou vyhľadávacieho poľa a filtrov (Všetko, Varianty, Lexikón, kategórie) nájdite heslo; kliknutím na kartu ho otvorte.
2. V karte si prečítajte pravidlá; ak existuje engine, stlačte „▶ Hrať“.
3. Klávesové skratky (z okna „?“): `/` presunie fokus na vyhľadávanie; `R` náhodný variant; `B` varianty pre začiatočníkov; `T` prepína motív; `A` prepína veľkosť textu; `C` otvára sprevádzanú cestu; `?` pomocník; `Esc` zatvára okná; `Enter` alebo `Space` otvorí kartu vo fokuse; `Tab` / `Shift+Tab` navigácia.
4. „📚 Kurz“ otvorí 7-dňovú cestu; pokrok sa ukladá lokálne a „Resetovať pokrok“ ho vymaže.
5. Počas partie môžete exportovať pozíciu alebo partiu cez „PGN“ / „FEN“.
6. „O tomto atlase →“ obsahuje informácie o atlase, verzii a autorovi; odtiaľ možno heslá exportovať do CSV alebo BibTeX.

## Súkromie a sieť

- Lokálne: v `localStorage`, s predponou `sah-fara-frontiere.` — stav atlasu (`sah-fara-frontiere.state:v2`), kurz (`sah-fara-frontiere.curriculum:v1`), motív, veľkosť textu, zvuk, notácia a štýl glyfov, odznaky, štatistiky partií, ELO hráča, aktuálny stav hry a značky „uvítania“/zobrazenej prehliadky.
- Funkcie „Šachového stola“ používajú samostatné kľúče `sff_r8_` (predvoľby oznamov/hlasu, turnaj, denná séria, vyrovnávacia pamäť úlohy dňa); súprava FFF pridáva zálohu (export/import/vymazanie) a okno „Transparentnosť“ z čísla verzie.
- Jedinou novou sieťovou komunikáciou je voliteľná hra dvoch hráčov, cez WebRTC priamo medzi dvoma hráčmi, s ručnou signalizáciou a iba ak ho zadáte, so serverom STUN (deklarovaný egress: 0).
- Sieť: v skontrolovanom kóde nie sú žiadne volania `fetch` ani skripty/písma načítané z externých hostiteľov. Karty obsahujú odkazy na zdroje (napríklad Wikipedia, FIDE Handbook, Lichess, chessvariants.com), ktoré sa otvoria, iba ak na ne kliknete. Text aplikácie uvádza: „Funguje offline, bez sledovania, bez reklám“.
- Engine AI beží lokálne v prehliadači.

## Spustenie lokálne / offline

Stiahnite `index.html` (približne 2,4 MB) a otvorte ho v prehliadači; funguje bez internetu. Pripojenie vyžadujú iba odkazy na externé zdroje.

## Stav

Stabilná, verzia 15.2.0 (2026-10-27). Atlas (706 variantov + 299 hesiel lexikónu) je kompletný; hrateľné enginy pokrývajú časť variantov. Šachový stôl pokrýva iba štandardný šach. Jednotný lokálny multiplayerový režim pre všetky hry je plánovaný, nie implementovaný. Zmeny: `CHANGELOG.md`.

## Offline

Všetko beží z jediného súboru `index.html`: bez CDN, bez externých písiem alebo skriptov, bez sledovania, bez účtov. Service worker ukladá aplikáciu do vyrovnávacej pamäte na štart offline. Enginy AI bežia lokálne v prehliadači; voliteľná hra dvoch hráčov používa WebRTC priamo medzi hráčmi (bez servera).

## História / Zoznam zmien
### 14.6.13 — 2026-10-23

- Dotykové plochy s veľkosťou aspoň 44 px na dotykových zariadeniach (`pointer:coarse`); na stolnom počítači bez zmeny.

### 14.6.12 — 2026-10-23

- Kľúče lokálneho úložiska teraz používajú predponu `sah-fara-frontiere.` (`FFF.store.migrate` pri štarte, pred akýmkoľvek čítaním): existujúce údaje sa zachovajú automaticky a staré zálohy `.fff.json` možno stále importovať.

- **14.6.10 — 2026-10-22:** Hmotnosť a DOM: stránka klesla z 8,4 MB na 3,2 MB a z približne 22 500 na približne 1 700 uzlov DOM pri štarte. 1 005 kariet sa vytvára ako ľahké kostry (aria-label, tabindex) a ich obsah sa zostaví, až keď sa priblížia k viditeľnej oblasti (IntersectionObserver, okraj 1 400 px), a uvoľní sa, keď sa vzdialia, pričom si zachovajú nameranú výšku, aby posúvanie neskákalo; zvýraznenie vyhľadávania sa použije pri hydratácii. Preklady obsahu (en, fr, it, es, pt, de, hu; 5,3 MB) sa presunuli do `i18n/vi18n-<lang>.js`, načítavaných iba pre zvolený jazyk (plus angličtina ako záloha); service worker ich ukladá do vyrovnávacej pamäte a v nečinnosti si stránka na pozadí stiahne ostatné (preskočí sa pri Save-Data / pomalých pripojeniach), takže aplikácia zostáva plne offline; ak sa balík nepodarí načítať, zobrazí sa upozornenie vo zvolenom jazyku. Dotykové plochy 44 px na hrubých ukazovateľoch pre tlačidlá úspechov, o aplikácii, uvítacieho bannera a pomocníka. Nový test: `tests/lazy.test.mjs`.

### 14.6.9 — 2026-10-22

fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu; dotykové plochy a veľkosť textu opravené.

- 14.6.8 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iterácií, ochrana proti clickjackingu
- 14.6.7 — 2026-10-22: potvrdenia a záložné kopírovanie teraz používajú preložené vložené dialógy namiesto confirm()/prompt(); skutočný service worker a manifest na štart offline; vylepšenia pre mobily a prístupnosť: text aspoň 12 px a dotykové plochy aspoň 24 px.
- **14.6.6 — 2026-10-22:** popisky a štítky prístupnosti odznakov „experimentálny variant“ a „súvisiaca hra“ sú teraz preložené do všetkých jazykov (zostali v rumunčine).
### 14.6.5 — 2026-10-22
- Opravy prekladov: titulok stránky a meta značky sledujú jazyk rozhrania; popisy tlačidiel filtra značiek a označenia dosky/typu sú preložené do všetkých 8 jazykov.

### v14.6.4 — 22. októbra 2026
- Opravené heslo 460 (Arménsko): tri olympijské tituly (2006, 2008, 2012) neboli po sebe (Ukrajina vyhrala v roku 2010) a Aronian bol v roku 2014 druhý, nie tretí na svete; formulácia „hat-trick“ bola odstránená vo všetkých 8 jazykoch. Overených 26 hesiel označených na kontrolu; ďalšie chyby sa nenašli.

### v14.6.3 — 21. októbra 2026
- Overených a opravených 26 hesiel atlasu (napr. neoficiálna olympiáda v Mníchove 1936, Steinitzov životopis, počet federácií); šesť nepotvrdených konceptov rozprávkového šachu má teraz poznámku „koncept nie je doložený“. Preložených ďalších približne 2 700 označení do 7 jazykov okrem rumunčiny (spolu 3 183 riadkov); vlastné mená, roky a skratky zostávajú nezmenené.

### v14.6.2 — 19. októbra 2026
- „Šachový stôl“ a jeho funkcie (hra dvoch hráčov, analyzátor, úloha dňa, „prečo sa nemôžem pohnúť?“, hra klávesnicou a zvukom, lokálny turnaj Elo) sú prítomné v aktuálnej verzii: skript bol omylom odstránený pri skoršom upratovaní a obnovený (14.6.0) s rovnakým správaním; testy boli aktualizované. Texty stola teraz sledujú jazyk stránky (samostatná jazyková predvoľba bola odstránená).
- Obsah atlasu preložený do 8 jazykov: text pravidiel a podnadpis všetkých 1005 hesiel, kurz, „O tomto atlase“, meta popis a približne 430 všeobecných značiek; opravené: titulok „ȘAH“ bol v niektorých jazykoch nesprávne preložený ako „šach“ (šachový ťah).

### v14.4.0 — 14. októbra 2026 (kolo 8, C1a)
- „Šachový stôl“ pre štandardný šach: hra dvoch hráčov P2P (bez servera), lokálny analyzátor, úloha dňa určená dátumom, „prečo sa nemôžem pohnúť?“, hra klávesnicou so zvukovými oznamami, lokálny turnaj Elo; 8 jazykov pre nové texty.
- Súprava FFF (core, label, bundle, qr, p2p, tts) s `app.json`; CSP s prepočítanými hašmi; záloha a okno „Transparentnosť“ z čísla verzie; testy `tests/fff-r8.test.mjs` a `tests/engine.test.mjs`.
- Atlas (1005 hesiel) a existujúci režim „▶ Hrať“ sú nezmenené (overené testom).

### v14.3.1 — 12. októbra 2026
- Verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii („O tomto atlase“, pätička); titulok, hlavička, štatistika „Aktualizované“ a BibTeX zobrazujú v14.3.1 / 12. októbra 2026.

### v14.3 — 11. októbra 2026
- Na úzkych (≤820 px) alebo nízkych (≤560 px) obrazovkách lišta príkazov už nezostáva prilepená hore: na telefóne zaberala ≈620 px zo 740 a zakrývala karty (kliknutie na prvé karty sa k nim už nedostalo); na stolnom počítači majú karty `scroll-margin-top`, aby nezostali pod pevnou lištou.
- Vizuálny indikátor „AI premýšľa… N s“ pod doskou, kým AI počíta (stav sa naďalej oznamuje cez existujúcu oblasť `aria-live`); rešpektuje `prefers-reduced-motion`.
- Banner „Vitajte“ sa teraz zobrazuje na začiatku obsahu (pred „Variantom dňa“), nie pod zostavenými sekciami.
- Veľkosť (≈1,9 MB) zostáva: ~1,05 MB sú dáta (už kompaktné) a ~230 KB písma base64 pre prácu offline.

### v14.2 — 11. októbra 2026
- Bezpečnosť: politika CSP už neobsahuje `'unsafe-inline'`, `'wasm-unsafe-eval'` a `blob:` pre skripty (vložené skripty sa teraz povoľujú haš SHA-256); `worker-src` je `'none'`.
- Export/import lokálneho pokroku (odznaky, kurz, ELO, predvoľby) z „O tomto atlase“.
- Verzia aktualizovaná na v14.2 (README, zobrazenie v aplikácii, BibTeX).

### v14.1 — 11. októbra 2026
- Prístupnosť: dialóg s podrobnosťami má teraz implicitný titulok (prístupný názov), blok „Podpora“ je označená oblasť (aside); kontrola axe bez porušení.
- Odstránený vložený obslužný onclick z upozornenia na nekompatibilný prehliadač (nahradený listenerom).
- Dátum a verzia aktualizované: v14.1, 11. októbra 2026 (titulok, hlavička, štatistika „Aktualizované“, BibTeX).

## Licencia

MIT — pozri súbor `LICENSE`. Hlavička v `index.html` a text rozhrania uvádzajú tú istú licenciu (skoršia zmienka „CC-BY-SA 4.0“ v rozhraní bola odstránená počas auditu, 2026-10-11, aby sa odstránil rozpor).

Výnimka — materiál tretích strán: zhrnutia a opisy niektorých variantov vychádzajú z verejných zdrojov (Wikipedia, FIDE, Lichess, chessvariants.com), uvedených v aplikácii ako odkazy a poďakovania. Licencia MIT pokrýva pôvodný autorov príspevok (kód, výber, vlastné texty); každý text prevzatý alebo upravený od tretích strán zostáva pod licenciou zdroja (napr. CC BY-SA pre Wikipedia) a musí ho skontrolovať každý, kto ho opätovne použije.

## Ochranné známky

Názvy hier sú obchodné názvy ich držiteľov, použité opisne; projekt nie je s nimi nijako prepojený.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf. Aplikácia ho uvádza ako autora, vývojára a hudobníka, so zmienkami o projekte TROM, Editura Tornada a Centrul StrING.

## Zhrnutie v angličtine

Șah fără frontiere je jednosúborový atlas šachových variantov: 706 variantov plus 299 hesiel lexikónu, s vyhľadávaním, filtrami, hrateľnými enginmi (lokálna AI, export PGN/FEN, lokálne ELO), 7-dňovým sprevádzaným kurzom, odznakmi a exportom CSV/BibTeX. Od verzie 14.4.0 „Šachový stôl“ pre štandardný šach pridáva hru dvoch hráčov cez WebRTC (ručná signalizácia, bez servera), jednoduchý lokálny analyzátor, deterministickú dennú úlohu na mat, vysvetlenia „prečo sa nemôžem pohnúť?“, hru klávesnicou s hovorenými oznamami a lokálny turnaj Elo (706 variantov nie je pokrytých). Všetko beží lokálne; pokrok sa uchováva v localStorage (kľúče `sah-fara-frontiere.`) a v kóde sa nenašli žiadne externé požiadavky. Licencované pod MIT pre autorov vlastný príspevok (pozri LICENSE); zhrnutia odvodené od tretích strán si zachovávajú licencie svojich zdrojov.

## Audit

Audit: 2026-10-10 — tvrdenie „bez siete“ overené (0 `fetch`/XHR/WebSocket, CSP `connect-src 'self'`, iba externé odkazy `<a>`); kontrast svetlého motívu a sémantika kariet opravené (tlačidlá značiek v kartách už nie sú vnorené do `role="button"`). Licencia bola zjednotená (2026-10-11) a neskôr stanovená ako MIT a pridaný bol `LICENSE`. Niektoré varianty sú v aplikácii označené ako „experimentálne/syntetické“ (bez primárneho zdroja): ich pravidlá považujte za neoverené.
