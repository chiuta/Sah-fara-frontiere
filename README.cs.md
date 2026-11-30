# Șah fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 15.3.3 · **Poslední aktualizace:** 2026-11-22

Jazyky rozhraní: **rumunština, angličtina, francouzština, italština, španělština, portugalština (PT), němčina, maďarština**

Atlas/encyklopedie šachových variant: 706 variant a 299 hesel slovníčku, u některých z nich s hratelnými enginy.

**Živá aplikace:** https://chiuta.github.io/Sah-fara-frontiere/

![Snímek obrazovky](screenshot.en.png)

**Novinka ve verzi 15.2.0:** úroveň enginu 4 („expert", hloubka 7, limit 1,5 M uzlů); v simulaci 51 partií proti úrovni 3 získala 0,73 (Wilson 95 % [0,59, 0,83]). Úrovně 0–3 zůstávají beze změny.

**Novinka ve verzi 15.1.0:** filtry podle obtížnosti a počtu hráčů v atlasu a nová záložka „Proti enginu" v Šachovém stole (nastavitelná úroveň enginu, vrácení tahu, stažení PGN, pokračování z PGN). Viz `CHANGELOG.md`.

## Co to je

Șah fără frontiere („Šach bez hranic") je atlas v jediném souboru HTML (v14.6.4, naposledy aktualizováno 2026-11-22; obsah atlasu je datován 2026-11-22; vytvořeno pro workshop Atlantykron 2026) s 1005 hesly: 706 šachových variant (online, moderní, historické, regionální, geometrické, pohádkové (fairy), na velkých šachovnicích, s umělou inteligencí) a 299 pojmů slovníčku (historie, umělá inteligence, hráči, zahájení). Podle sekce „O tomto atlasu" je soubor generován skriptem v Pythonu a datovým souborem JSON, bez závislostí za běhu, a byl vytvářen v iteracích s pomocí umělé inteligence.

## Funkce

- Vyhledávání a filtry: Vše / Varianty / Slovníček; kategorie (Online, Moderní, Historické, Regionální, Geometrické, Fairy, Velké šachovnice, S umělou inteligencí); „Všechna hesla", „Pouze hratelné", „Pouze zdokumentované"; značky zdrojů (ověřený zdroj, příbuzná hra z Čaturangy, experimentální/syntetická) a úrovně obtížnosti.
- Kurátorské sbírky: „Varianta dne" (vybírána deterministicky), „Základy", „Exotické", „Nové geometrie".
- Tlačítka „Začátečníci" a „Překvap mě" (náhodná varianta).
- Karta ke každému heslu, u variant s enginem s tlačítkem „▶ Hrát": interaktivní šachovnice, „Pravidla: ZAP", „AI" a „AI vs AI", „Zpět", „Reset", „Krok", „Otočit", zvuk, notace (CJK / WXF), celá obrazovka, export „PGN" a „FEN"; místní žebříček ELO.
- „Kurz": vedená 7denní cesta a 17 odemykatelných úspěchů (odznaků).
- „Export CSV (všechna hesla)" a „Citovat jako BibTeX"; tlačítko „Odkaz" ke sdílení.
- Tmavý/světlý motiv, tři velikosti textu, zvětšení.
- „Záloha postupu" (v „O tomto atlasu"): exportuje a importuje do/ze souboru JSON postup, odznaky, ELO a místní předvolby (klíče `sah-fara-frontiere.`); při importu se soubor ověří a vyžádá se potvrzení.

## Nové funkce (14.4.0) — „Šachový stůl"

Otevírají se tlačítkem „Šachový stůl" vedle „Kurzu", v dialogu s pěti záložkami. **Rozsah:** všechny nové funkce se týkají **standardního šachu** (pravidla FIDE, vlastní engine, ověřený pomocí perft); 706 variant atlasu se netýká (ponechávají beze změny režim „▶ Hrát").

- **Hra dvou hráčů přes FFF.p2p** — dva lidé, WebRTC přímo mezi prohlížeči, **bez serveru**: ručně si vyměníte dva kódy (kopírování/vložení nebo QR kód), poté hra běží v režimu „lockstep": hostitel (Bílý) každý tah ověří a očísluje, host (Černý) jej použije po ozvěně hostitele; při rozdílu se znovu odešle celý stav. Remíza a nová hra nabídkou s přijetím/odmítnutím, vzdání se, export PGN, odeslání partie do analyzátoru. **Omezení:** žádné šachové hodiny; žádné vrácení tahu; žádný chat; hra se po opětovném načtení stránky neobnoví; soupeři vidí IP adresu toho druhého; symetrické NAT (mobilní/firemní sítě) vyžadují STUN/TURN, které lze volitelně přidat (ve výchozím stavu prázdné) — v takovém případě se veřejná IP dostane k tomuto serveru.
- **Místní analyzátor** — „Analyzovat pozici" (hodnocení v pěšcích, nejlepší tah, pořadí nejlepších tahů, vynucený mat výslovně oznámený, pokud je nalezen) a „Analyzovat partii" (označí tahy mnohem slabší než nejlepší). Lze načítat/exportovat FEN a PGN. Prohledávání alfa-beta s pevnou hloubkou (deterministické, nezávislé na hodinách); **není** to turnajový engine (není to Stockfish) a hodnocení je přibližné.
- **Úloha dne** — úloha „vynucený mat v 1 nebo 2 tazích" generovaná **deterministicky z data** (stejná pro všechny ve stejný den, bez sítě); engine ověřuje, že existuje právě jeden vítězný první tah. Špatný tah: zpráva s důvodem a u matu ve 2 tazích obrana soupeře. Série vyřešených dní (místní). Pokud generování nenajde pozici, aplikace použije pevnou náhradní úlohu a oznámí to.
- **„Proč nemohu táhnout?"** — dotknete se figury nebo pole a aplikace slovy vysvětlí: prázdné pole, soupeřova figura, geometrie figury, zablokovaná cesta, vlastní král by zůstal v šachu, rošáda není povolena (král se hýbal, věž se hýbala, napadené pole, figury mezi nimi), braní mimochodem (en passant), proměna atd.; tlačítko a klávesa `W`.
- **Klávesnice a zvuková oznámení** — šachovnice se 64 označenými tlačítky, šipky + Enter, příkazové pole (SAN nebo souřadnice, např. `Nf3`, `e2e4`), klávesy `L` (poslední tah), `S` (stav), `M` (figury, které mohou táhnout), `W` (proč nemohu táhnout); oznámení v oblasti `aria-live` a volitelně hlas (Web Speech, pokud má prohlížeč hlas; jinak výslovně uvede, že žádný není).
- **Místní turnaj Elo** — Já, AI snadná/střední/pokročilá a další lidé u téže šachovnice, každý s každým (round-robin); zápasy se hrají na šachovnici nebo se simulují AI–AI; žebříček Elo se přepočítá z výsledků, export a import JSON/CSV. Stupnice Elo je **vnitřní** pro turnaj, nelze ji srovnávat s FIDE. V simulaci AI–AI používá pokročilá úroveň hloubku 3 (ne 5), první 4 půltahy jsou náhodné ze seedu zápasu a partie se zastaví po 200 půltazích (remíza) — uvedeno i v rozhraní.

**Engine a jeho síla.** Úrovně: snadná = hloubka 1 s výběrem mezi téměř rovnocennými tahy; střední = hloubka 2; pokročilá = hloubka 5 s rozpočtem uzlů. V kontrolních zápasech (3 náhodná zahájení × 2 barvy, 160 půltahů): snadná vyhrála 12–0 proti náhodným tahům, pokročilá vyhrála 6–0 proti střední a 6–0 proti snadné. Malé vzorky: ukazují pořadí, nikoli měřitelnou sílu v Elo. Remíza trojím opakováním, pravidlo 50 tahů a nedostatečný materiál se uplatňují automaticky. Bez hodin.

**Jazyky.** Rozhraní, dialogy sady FFF a Šachový stůl se řídí jazykem stránky a jsou dostupné v rumunštině, angličtině, francouzštině, italštině, španělštině, portugalštině, maďarštině a němčině; volič v liště ovládání (nebo ten v záložce Přístupnost stolu) přepíná celou stránku. Obsah atlasu je přeložen takto: text pravidel a podtitul všech 1005 hesel (706 variant + 299 hesel slovníčku) existují ve všech 8 jazycích, stejně jako kurz, sekce „O tomto atlasu", meta description a asi 430 obecných štítků. **Stále v rumunštině:** asi 4000 jednorázových štítků (jedinečné fráze, např. „960 pozic"), některé štítky, které jsou anglickými názvy nebo termíny (Lichess, Streaming, …) a samozřejmě vlastní jména (hráči, enginy, produkty, organizace, zahájení) a zkratky (FIDE, NNUE…). **Překlady jiné než do rumunštiny a angličtiny jsou automatické a nebyly ověřeny rodilými mluvčími.**

Testy: `node tests/fff-r8.test.mjs` (Playwright, síť zablokována, 2 stránky pro P2P, axe, 1280×800 a 360×740) a `node tests/engine.test.mjs` (engine v Node: perft, FEN, SAN, remízy, mat v N, vysvětlení).

## Uživatelská příručka

1. Pomocí vyhledávacího pole a filtrů (Vše, Varianty, Slovníček, kategorie) najděte heslo; kliknutím na kartu je otevřete.
2. Na kartě si přečtěte pravidla; pokud je k dispozici engine, stiskněte „▶ Hrát".
3. Klávesové zkratky (z okna „?"): `/` zaměří vyhledávání; `R` náhodná varianta; `B` varianty pro začátečníky; `T` přepíná motiv; `A` přepíná velikost textu; `C` otevře vedenou cestu; `?` nápověda; `Esc` zavře okna; `Enter` nebo `Space` otevře zaměřenou kartu; `Tab` / `Shift+Tab` navigace.
4. „📚 Kurz" otevře 7denní cestu; postup se ukládá lokálně a „Resetovat postup" jej smaže.
5. Během hry lze pozici nebo partii exportovat pomocí „PGN" / „FEN".
6. „O tomto atlasu →" obsahuje informace o atlasu, verzi a autorovi; odtud lze hesla exportovat do CSV nebo BibTeX.

## Soukromí a síť

- Lokálně: v `localStorage`, s předponou `sah-fara-frontiere.` — stav atlasu (`sah-fara-frontiere.state:v2`), kurz (`sah-fara-frontiere.curriculum:v1`), motiv, velikost textu, zvuk, notace a styl glyfů, odznaky, statistiky her, ELO hráče, aktuální stav hry a značky „uvítání"/zhlédnuté prohlídky.
- Funkce „Šachového stolu" používají samostatné klíče `sff_r8_` (předvolby oznámení/hlasu, turnaj, denní série, mezipaměť úlohy dne); sada FFF přidává zálohu (export/import/smazání) a okno „Transparentnost" od čísla verze.
- Jedinou novou síťovou komunikací je volitelná hra dvou hráčů přes WebRTC přímo mezi oběma hráči, s ruční signalizací a pouze pokud jej zadáte, se serverem STUN (deklarovaný egress: 0).
- Síť: v zkontrolovaném kódu nejsou žádná volání `fetch` ani skripty/písma načítaná z externích hostitelů. Karty obsahují odkazy na zdroje (například Wikipedie, FIDE Handbook, Lichess, chessvariants.com), které se otevřou, jen když na ně kliknete. Text aplikace uvádí: „Works offline, no tracking, no ads".
- Engine AI běží lokálně v prohlížeči.

## Spuštění lokálně / offline

Stáhněte `index.html` (asi 2,4 MB) a otevřete jej v prohlížeči; funguje bez internetu. Připojení vyžadují pouze odkazy na externí zdroje.

## Stav

Stabilní, verze 15.2.0 (2026-10-27). Atlas (706 variant + 299 hesel slovníčku) je úplný; hratelné enginy pokrývají část variant. Šachový stůl pokrývá pouze standardní šach. Jednotný místní režim pro více hráčů napříč hrami je plánován, není implementován. Změny: `CHANGELOG.md`.

## Offline

Vše běží z jediného souboru `index.html`: bez CDN, bez externích písem nebo skriptů, bez sledování, bez účtů. Service worker ukládá aplikaci do mezipaměti pro spuštění offline. Enginy AI běží lokálně v prohlížeči; volitelná hra dvou hráčů používá WebRTC přímo mezi hráči (bez serveru).

## Historie / Changelog
### 14.6.13 — 2026-10-23

- Dotykové cíle alespoň 44 px na dotykových zařízeních (`pointer:coarse`); desktop zůstává beze změny.

### 14.6.12 — 2026-10-23

- Klíče místního úložiště nyní používají předponu `sah-fara-frontiere.` (`FFF.store.migrate` při spuštění, před jakýmkoli čtením): stávající data se zachovají automaticky a staré zálohy `.fff.json` lze stále importovat.

- **14.6.10 — 2026-10-22:** Velikost a DOM: stránka klesá z 8,4 MB na 3,2 MB a z asi 22 500 na asi 1 700 uzlů DOM při startu. 1005 karet se vytváří jako lehké kostry (aria-label, tabindex) a jejich obsah se sestaví, teprve když se přiblíží k viewportu (IntersectionObserver, okraj 1 400 px), a uvolní se, když se vzdálí, přičemž si ponechají změřenou výšku, aby posouvání neskákalo; zvýraznění vyhledávání se použije při hydrataci. Překlady obsahu (en, fr, it, es, pt, de, hu; 5,3 MB) byly přesunuty do `i18n/vi18n-<lang>.js`, načítaných jen pro zvolený jazyk (plus angličtina jako záloha); service worker je ukládá do mezipaměti a v nečinnosti stránka stáhne zbytek na pozadí (přeskočeno při Save-Data / pomalém připojení), takže aplikace zůstává plně offline; pokud se balíček nepodaří načíst, zobrazí se upozornění ve zvoleném jazyce. Dotykové cíle 44 px na hrubých ukazovátkách u tlačítek úspěchů, o aplikaci, uvítacího banneru a nápovědy. Nový test: `tests/lazy.test.mjs`.

### 14.6.9 — 2026-10-22

fff-kit 1.1.4: dotykové cíle a minimální velikost textu; opraveny dotykové cíle a velikost textu.

- 14.6.8 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iterací, ochrana proti clickjackingu
- 14.6.7 — 2026-10-22: potvrzení a záložní kopírování nyní používají přeložené vložené dialogy místo confirm()/prompt(); skutečný service worker a manifest pro spuštění offline; vylepšení pro mobily a přístupnost: text alespoň 12 px a dotykové cíle alespoň 24 px.
- **14.6.6 — 2026-10-22:** popisky a přístupnostní štítky odznaků „experimentální varianta" a „příbuzná hra" jsou nyní přeloženy do všech jazyků (zůstávaly v rumunštině).
### 14.6.5 — 2026-10-22
- Opravy překladů: titulek stránky a meta značky se řídí jazykem rozhraní; popisky tlačítek filtru štítků a popisky šachovnice/typu jsou přeloženy ve všech 8 jazycích.

### v14.6.4 — 22. října 2026
- Opraveno heslo 460 (Arménie): tři olympijské tituly (2006, 2008, 2012) nebyly po sobě jdoucí (v roce 2010 vyhrála Ukrajina) a Aronian byl v roce 2014 na světě druhý, nikoli třetí; formulace „hat-trick" byla odstraněna ve všech 8 jazycích. Ověřeno 26 hesel označených k revizi; žádné další chyby nenalezeny.

### v14.6.3 — 21. října 2026
- Ověřeno a opraveno 26 hesel atlasu (např. neoficiální olympiáda v Mnichově 1936, Steinitzův životopis, počet federací); šest nedoložených konceptů pohádkového šachu nyní nese poznámku „koncept nedoložen". Přeloženo asi 2 700 dalších popisků do 7 jazyků jiných než rumunština (celkem 3 183 řádků); vlastní jména, roky a zkratky zůstávají beze změny.

### v14.6.2 — 19. října 2026
- „Šachový stůl" a jeho funkce (hra dvou hráčů, analyzátor, úloha dne, „proč nemohu táhnout?", hra klávesnicí a zvukem, místní turnaj Elo) jsou v aktuální verzi přítomny: skript byl při dřívějším úklidu omylem odstraněn a byl obnoven (14.6.0) se stejným chováním; testy byly aktualizovány. Texty stolu nyní následují jazyk stránky (samostatná jazyková předvolba byla odstraněna).
- Obsah atlasu přeložen do 8 jazyků: text pravidel a podtitul všech 1005 hesel, kurz, „O tomto atlasu", meta description a asi 430 obecných štítků; opraveno: titulek „ȘAH" byl v některých jazycích chybně přeložen jako „šach" (tah v šachu).

### v14.4.0 — 14. října 2026 (kolo 8, C1a)
- „Šachový stůl" pro standardní šach: hra dvou hráčů P2P (bez serveru), místní analyzátor, úloha dne určená datem, „proč nemohu táhnout?", hra klávesnicí se zvukovými oznámeními, místní turnaj Elo; 8 jazyků pro nové texty.
- Sada FFF (core, label, bundle, qr, p2p, tts) s `app.json`; CSP s přepočítanými hashi; záloha a okno „Transparentnost" od čísla verze; testy `tests/fff-r8.test.mjs` a `tests/engine.test.mjs`.
- Atlas (1005 hesel) a stávající režim „▶ Hrát" zůstávají beze změny (ověřeno v testu).

### v14.3.1 — 12. října 2026
- Verze a datum poslední aktualizace se zobrazují v aplikaci („O tomto atlasu", zápatí); titulek, záhlaví, statistika „Aktualizováno" a BibTeX zobrazují v14.3.1 / 12. října 2026.

### v14.3 — 11. října 2026
- Na úzkých (≤820 px) nebo nízkých (≤560 px) obrazovkách již příkazová lišta nezůstává přilepená nahoře: na telefonu zabírala ≈620 px ze 740 a zakrývala karty (kliknutí na první karty je už nezasáhlo); na desktopu mají karty `scroll-margin-top`, aby nezůstávaly pod přilepenou lištou.
- Vizuální indikátor „AI přemýšlí… N s" pod šachovnicí, zatímco AI počítá (stav se stále oznamuje prostřednictvím stávající oblasti `aria-live`); respektuje `prefers-reduced-motion`.
- Banner „Vítejte" se nyní zobrazuje nahoře v obsahu (před „Varianta dne"), nikoli pod kurátorskými sekcemi.
- Velikost (≈1,9 MB) zůstává: ~1,05 MB jsou data (již kompaktní) a ~230 KB písma base64 pro provoz offline.

### v14.2 — 11. října 2026
- Zabezpečení: politika CSP již neobsahuje `'unsafe-inline'`, `'wasm-unsafe-eval'` a `blob:` pro skripty (vložené skripty jsou nyní povoleny hashem SHA-256); `worker-src` je `'none'`.
- Export/import místního postupu (odznaky, kurz, ELO, předvolby) z „O tomto atlasu".
- Verze aktualizována na v14.2 (README, zobrazení v aplikaci, BibTeX).

### v14.1 — 11. října 2026
- Přístupnost: dialog podrobností má nyní implicitní titulek (přístupný název), blok „Podpora" je označená oblast (aside); kontrola axe bez porušení.
- Odstraněn vložený handler onclick z upozornění na nekompatibilní prohlížeč (nahrazen listenerem).
- Datum a verze aktualizovány: v14.1, 11. října 2026 (titulek, záhlaví, statistika „Aktualizováno", BibTeX).

## Licence

MIT — viz soubor `LICENSE`. Záhlaví v `index.html` a text rozhraní uvádějí stejnou licenci (dřívější zmínka o „CC-BY-SA 4.0" v rozhraní byla odstraněna během auditu, 2026-10-11, aby se odstranil rozpor).

Výjimka — materiál třetích stran: shrnutí a popisy některých variant vycházejí z veřejných zdrojů (Wikipedie, FIDE, Lichess, chessvariants.com), uvedených v aplikaci jako odkazy a poděkování. Licence MIT pokrývá původní příspěvek autora (kód, výběr, vlastní texty); jakýkoli text převzatý nebo upravený od třetích stran zůstává pod licencí zdroje (např. CC BY-SA pro Wikipedii) a musí jej zkontrolovat ten, kdo jej znovu používá.

## Ochranné známky

Názvy her jsou obchodní názvy jejich držitelů, používané popisně; projekt s nimi není nijak spojen.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf. Aplikace jej představuje jako autora, vývojáře a hudebníka, se zmínkami o projektu TROM, nakladatelství Tornada a Centrul StrING.

## Shrnutí v angličtině

Șah fără frontiere je atlas šachových variant v jediném souboru: 706 variant plus 299 hesel slovníčku, s vyhledáváním, filtry, hratelnými enginy (místní AI, export PGN/FEN, místní ELO), 7denním vedeným kurzem, odznaky a exportem CSV/BibTeX. Od verze 14.4.0 přidává „Šachový stůl" pro standardní šach hru dvou hráčů přes WebRTC (ruční signalizace, bez serveru), jednoduchý místní analyzátor, deterministickou denní úlohu na mat, vysvětlení „proč nemohu táhnout?", hru klávesnicí s hlasovými oznámeními a místní turnaj Elo (706 variant se netýká). Vše běží lokálně; postup se uchovává v localStorage (klíče `sah-fara-frontiere.`) a v kódu nebyly nalezeny žádné externí požadavky. Licencováno MIT pro vlastní příspěvek autora (viz LICENSE); shrnutí odvozená od třetích stran si ponechávají licence svých zdrojů.

## Audit

Audit: 2026-10-10 — ověřeno tvrzení „bez sítě" (0 `fetch`/XHR/WebSocket, CSP `connect-src 'self'`, pouze externí odkazy `<a>`); opraveny kontrast ve světlém motivu a sémantika karet (tlačítka štítků v kartách již nejsou vnořena do `role="button"`). Licence byla sjednocena (2026-10-11) a později stanovena jako MIT a byl přidán `LICENSE`. Některé varianty jsou v aplikaci označeny jako „experimentální/syntetické" (bez primárního zdroje): jejich pravidla považujte za neověřená.
