# Șah fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 15.3.3 · **Zadnje ažuriranje:** 2026-11-22

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlas/enciklopedija šahovskih varijanti: 706 varijanti i 299 leksikonskih natuknica, s igrivim enginima za neke od njih.

**Aplikacija uživo:** https://chiuta.github.io/Sah-fara-frontiere/

![Snimka zaslona](screenshot.en.png)

**Novo u 15.2.0:** engine razine 4 („stručnjak“, dubina 7, ograničenje od 1,5 M čvorova); u simulaciji od 51 partije protiv razine 3 postigao je 0,73 (Wilson 95 % [0,59, 0,83]). Razine 0–3 nisu promijenjene.

**Novo u 15.1.0:** filtri po težini i broju igrača u atlasu te nova kartica „Protiv enginea“ u Šahovskom stolu (podesiva razina enginea, povlačenje poteza, preuzimanje PGN-a, nastavak iz PGN-a). Vidi `CHANGELOG.md`.

## Što je to

Șah fără frontiere („Šah bez granica“) je atlas u jednoj HTML datoteci (v14.6.4, zadnji put ažurirano 2026-11-22; sadržaj atlasa datiran je 2026-11-22; izrađen za radionicu Atlantykron 2026) s 1005 natuknica: 706 šahovskih varijanti (online, moderne, povijesne, regionalne, geometrijske, vilinske, za velike ploče, s umjetnom inteligencijom) i 299 leksikonskih pojmova (povijest, umjetna inteligencija, igrači, otvaranja). Prema odjeljku „O ovom atlasu“, datoteka se generira iz Python skripte i JSON datoteke s podacima, bez ovisnosti pri izvođenju, a implementirana je u iteracijama uz pomoć umjetne inteligencije.

## Značajke

- Pretraživanje i filtri: Sve / Varijante / Leksikon; kategorije (Online, Moderne, Povijesne, Regionalne, Geometrijske, Vilinske, Velike ploče, S UI-jem); „Sve natuknice“, „Samo igrive“, „Samo dokumentirane“; oznake izvora (provjereni izvor, srodna igra iz Chaturange, eksperimentalno/sintetičko) i razine težine.
- Uređene zbirke: „Varijanta dana“ (bira se deterministički), „Osnovne“, „Egzotične“, „Nove geometrije“.
- Gumbi „Početnici“ i „Iznenadi me“ (nasumična varijanta).
- List za svaku natuknicu, s „▶ Igraj“ za varijante koje imaju engine: interaktivna ploča, „Pravila: UKLJ.“, „UI“ i „UI protiv UI-ja“, „Poništi“, „Resetiraj“, „Korak“, „Okreni“, zvuk, notacija (CJK / WXF), cijeli zaslon, izvoz „PGN“ i „FEN“; lokalna ELO ljestvica.
- „Tečaj“: vođeni put od 7 dana i 17 otključivih postignuća (značaka).
- „Izvezi CSV (sve natuknice)“ i „Citiraj kao BibTeX“; gumb „Poveznica“ za dijeljenje.
- Tamna/svijetla tema, tri veličine teksta, zumiranje.
- „Sigurnosna kopija napretka“ (u „O ovom atlasu“): izvozi i uvozi u/iz JSON datoteke napredak, značke, ELO i lokalne postavke (ključevi `sah-fara-frontiere.`); pri uvozu datoteka se provjerava i traži se potvrda.

## Nove značajke (14.4.0) — „Šahovski stol“

Otvaraju se gumbom „Šahovski stol“ pored „Tečaj“, u dijalogu s pet kartica. **Opseg:** sve nove značajke odnose se na **standardni šah** (FIDE pravila, vlastiti engine, validiran perftom); 706 varijanti u atlasu nije obuhvaćeno (zadržavaju svoj način „▶ Igraj“ nepromijenjen).

- **Igra za dvoje putem FFF.p2p** — dvije osobe, WebRTC izravno između preglednika, **bez poslužitelja**: ručno razmjenjujete dva koda (kopiraj/zalijepi ili QR kod), zatim igra teče u načinu „lockstep“: domaćin (bijeli) provjerava i numerira svaki potez, gost (crni) ga primjenjuje nakon domaćinova odjeka; pri odstupanju se ponovno šalje cijelo stanje. Remi i nova igra ponudom s prihvaćanjem/odbijanjem, predaja, izvoz PGN-a, slanje partije analizatoru. **Ograničenja:** nema šahovskog sata; nema povlačenja poteza; nema chata; igra se ne nastavlja nakon ponovnog učitavanja stranice; protivnici vide IP adresu jedan drugoga; simetrični NAT-ovi (mobilne/korporativne mreže) zahtijevaju STUN/TURN, koji se može opcionalno dodati (zadano prazno) — u tom slučaju javna IP adresa stiže do tog poslužitelja.
- **Lokalni analizator** — „Analiziraj poziciju“ (procjena u pješacima, najbolji potez, rang-lista najboljih poteza, prisilni mat izričito se najavljuje kad je pronađen) i „Analiziraj partiju“ (označava poteze mnogo slabije od najboljeg). Možete učitati/izvesti FEN i PGN. Alfa-beta pretraživanje fiksne dubine (deterministički, neovisno o satu); **nije** turnirski engine (nije Stockfish) i procjena je približna.
- **Zadatak dana** — zadatak „prisilni mat u 1 ili 2 poteza“ generiran **deterministički iz datuma** (isti za sve istoga dana, bez mreže); engine provjerava da postoji točno jedan pobjednički prvi potez. Pogrešan potez: poruka s razlogom i, za mat u 2, obrana protivnika. Niz riješenih dana (lokalno). Ako generiranje ne pronađe poziciju, aplikacija koristi fiksni pričuvni zadatak i to saopćuje.
- **„Zašto se ne mogu pomaknuti?“** — dodirnete figuru ili polje i aplikacija riječima objašnjava: prazno polje, protivnikova figura, geometrija figure, blokiran put, vlastiti kralj ostao bi u šahu, rokada nije dopuštena (kralj se pomaknuo, top se pomaknuo, napadnuto polje, figure između), en passant, promocija itd.; gumb i tipka `W`.
- **Tipkovnica i zvučne objave** — ploča sa 64 označena gumba, strelice + Enter, polje za naredbe (SAN ili koordinate, npr. `Nf3`, `e2e4`), tipke `L` (zadnji potez), `S` (stanje), `M` (figure koje se mogu pomaknuti), `W` (zašto se ne mogu pomaknuti); objave u području `aria-live` i, opcionalno, glas (Web Speech, ako preglednik ima glas; inače izričito kaže da ga nema).
- **Lokalni Elo turnir** — ja, laki/srednji/napredni UI i drugi ljudi za istom pločom, svatko sa svakim; mečevi se igraju na ploči ili simuliraju UI–UI; Elo ljestvica ponovno se računa iz rezultata, izvoz i uvoz JSON/CSV. Elo ljestvica je **interna** za turnir, nije usporediva s FIDE-om. U simulaciji UI–UI napredna razina koristi dubinu 3 (ne 5), prva 4 polupoteza su nasumična prema početnoj vrijednosti meča, a partija se zaustavlja nakon 200 polupoteza (remi) — navedeno i u sučelju.

**Engine i njegova snaga.** Razine: laka = dubina 1 s izborom među gotovo jednakim potezima; srednja = dubina 2; napredna = dubina 5 s ograničenjem broja čvorova. U kontrolnim mečevima (3 nasumična otvaranja × 2 boje, 160 polupoteza): laka je pobijedila 12–0 protiv nasumičnih poteza, napredna je pobijedila 6–0 protiv srednje i 6–0 protiv lake. Mali uzorci: pokazuju poredak, a ne mjerljivu snagu u Elu. Remi trostrukim ponavljanjem, pravilom 50 poteza i nedovoljnim materijalom primjenjuje se automatski. Bez sata.

**Jezici.** Sučelje, dijalozi FFF kompleta i Šahovski stol prate jezik stranice i dostupni su na rumunjskom, engleskom, francuskom, talijanskom, španjolskom, portugalskom, mađarskom i njemačkom; birač u traci s kontrolama (ili onaj u kartici Pristupačnost stola) prebacuje cijelu stranicu. Sadržaj atlasa preveden je ovako: tekst pravila i podnaslov svih 1005 natuknica (706 varijanti + 299 leksikonskih natuknica) postoje na svih 8 jezika, kao i tečaj, odjeljak „O ovom atlasu“, meta opis i oko 430 općih oznaka. **I dalje na rumunjskom:** oko 4000 jednokratnih oznaka (jedinstvene fraze, npr. „960 pozicija“), neke oznake koje su engleski nazivi ili pojmovi (Lichess, Streaming, …) i, prirodno, vlastita imena (igrači, engini, proizvodi, organizacije, otvaranja) i kratice (FIDE, NNUE…). **Prijevodi osim rumunjskog i engleskog su automatski i nisu provjereni od izvornih govornika.**

Testovi: `node tests/fff-r8.test.mjs` (Playwright, mreža blokirana, 2 stranice za P2P, axe, 1280×800 i 360×740) i `node tests/engine.test.mjs` (engine u Nodeu: perft, FEN, SAN, remiji, mat u N, objašnjenja).

## Korisnički priručnik

1. Koristite polje za pretraživanje i filtre (Sve, Varijante, Leksikon, kategorije) da pronađete natuknicu; kliknite karticu da je otvorite.
2. U listu pročitajte pravila; ako postoji engine, pritisnite „▶ Igraj“.
3. Tipkovnički prečaci (iz prozora „?“): `/` fokusira pretraživanje; `R` nasumična varijanta; `B` varijante za početnike; `T` mijenja temu; `A` mijenja veličinu teksta; `C` otvara vođeni put; `?` pomoć; `Esc` zatvara prozore; `Enter` ili `Space` otvara fokusiranu karticu; `Tab` / `Shift+Tab` navigacija.
4. „📚 Tečaj“ otvara put od 7 dana; napredak se sprema lokalno, a „Resetiraj napredak“ ga briše.
5. Tijekom partije možete izvesti poziciju ili partiju pomoću „PGN“ / „FEN“.
6. „O ovom atlasu →“ sadrži informacije o atlasu, verziji i autoru; odatle se natuknice mogu izvesti u CSV ili BibTeX.

## Privatnost i mreža

- Lokalno: u `localStorage`, s prefiksom `sah-fara-frontiere.` — stanje atlasa (`sah-fara-frontiere.state:v2`), tečaj (`sah-fara-frontiere.curriculum:v1`), tema, veličina teksta, zvuk, notacija i stil glifova, značke, statistika partija, ELO igrača, trenutno stanje igre i oznake „dobrodošlice“/viđene ture.
- Značajke „Šahovskog stola“ koriste zasebne ključeve `sff_r8_` (postavke objava/glasa, turnir, dnevni niz, predmemorija zadatka dana); FFF komplet dodaje sigurnosnu kopiju (izvoz/uvoz/brisanje) i prozor „Transparentnost“ iz broja verzije.
- Jedina nova mrežna komunikacija je opcionalna igra za dvoje, putem WebRTC-a izravno između dvaju igrača, s ručnom signalizacijom i, samo ako ga unesete, STUN poslužiteljem (deklarirani egress: 0).
- Mreža: u provjerenom kodu nema poziva `fetch` niti skripti/fontova učitanih s vanjskih poslužitelja. Listovi sadrže poveznice na izvore (na primjer Wikipedia, FIDE Handbook, Lichess, chessvariants.com), koje se otvaraju samo ako kliknete na njih. Tekst aplikacije glasi: „Radi izvan mreže, bez praćenja, bez oglasa“.
- UI engine radi lokalno u pregledniku.

## Pokretanje lokalno / izvan mreže

Preuzmite `index.html` (oko 2,4 MB) i otvorite ga u pregledniku; radi bez interneta. Samo poveznice na vanjske izvore zahtijevaju vezu.

## Status

Stabilno, verzija 15.2.0 (2026-10-27). Atlas (706 varijanti + 299 leksikonskih natuknica) je potpun; igrivi engini pokrivaju dio varijanti. Šahovski stol pokriva samo standardni šah. Jedinstveni lokalni višeigrački način za sve igre planiran je, nije implementiran. Promjene: `CHANGELOG.md`.

## Izvan mreže

Sve radi iz jedne datoteke `index.html`: bez CDN-a, bez vanjskih fontova ili skripti, bez praćenja, bez računa. Service worker sprema aplikaciju u predmemoriju za pokretanje izvan mreže. UI engini rade lokalno u pregledniku; opcionalna igra za dvoje koristi WebRTC izravno između igrača (bez poslužitelja).

## Povijest / Popis promjena
### 14.6.13 — 2026-10-23

- Dodirne površine od najmanje 44 px na uređajima osjetljivim na dodir (`pointer:coarse`); na stolnom računalu bez promjene.

### 14.6.12 — 2026-10-23

- Ključevi lokalne pohrane sada koriste prefiks `sah-fara-frontiere.` (`FFF.store.migrate` pri pokretanju, prije bilo kakvog čitanja): postojeći podaci čuvaju se automatski, a stare sigurnosne kopije `.fff.json` i dalje se mogu uvesti.

- **14.6.10 — 2026-10-22:** Težina i DOM: stranica pada s 8,4 MB na 3,2 MB i s oko 22 500 na oko 1 700 DOM čvorova pri pokretanju. 1005 kartica stvara se kao lagani kosturi (aria-label, tabindex), a njihov se sadržaj gradi tek kad se približe vidljivom području (IntersectionObserver, margina 1 400 px) i oslobađa kad se udalje, zadržavajući izmjerenu visinu kako pomicanje ne bi skakalo; isticanje pretraživanja primjenjuje se pri hidrataciji. Prijevodi sadržaja (en, fr, it, es, pt, de, hu; 5,3 MB) premješteni su u `i18n/vi18n-<lang>.js`, koji se učitavaju samo za odabrani jezik (plus engleski kao pričuva); service worker ih sprema u predmemoriju i, kad je u mirovanju, stranica preuzima ostale u pozadini (preskače se uz Save-Data / spore veze), tako da aplikacija ostaje potpuno dostupna izvan mreže; ako se paket ne može učitati, prikazuje se obavijest na odabranom jeziku. Dodirne površine od 44 px na grubim pokazivačima za gumbe postignuća, o aplikaciji, banera dobrodošlice i pomoći. Novi test: `tests/lazy.test.mjs`.

### 14.6.9 — 2026-10-22

fff-kit 1.1.4: dodirne površine i minimalna veličina teksta; dodirne površine i veličina teksta ispravljene.

- 14.6.8 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iteracija, zaštita od clickjackinga
- 14.6.7 — 2026-10-22: potvrde i pričuvni načini kopiranja sada koriste prevedene ugrađene dijaloge umjesto confirm()/prompt(); pravi service worker i manifest za pokretanje izvan mreže; dorada za mobilne uređaje i pristupačnost: tekst od najmanje 12 px i dodirne površine od najmanje 24 px.
- **14.6.6 — 2026-10-22:** opisi i oznake pristupačnosti značaka „eksperimentalna varijanta“ i „srodna igra“ sada su prevedeni na sve jezike (bili su ostavljeni na rumunjskom).
### 14.6.5 — 2026-10-22
- Ispravci prijevoda: naslov stranice i meta oznake prate jezik sučelja; natpisi gumba filtra oznaka i oznake ploče/vrste prevedeni su na svih 8 jezika.

### v14.6.4 — 22. listopada 2026.
- Ispravljena natuknica 460 (Armenija): tri olimpijska naslova (2006., 2008., 2012.) nisu bila uzastopna (Ukrajina je pobijedila 2010.) i Aronjan je 2014. bio drugi, a ne treći na svijetu; formulacija „hat-trick“ uklonjena je na svih 8 jezika. Provjerene činjenice za 26 natuknica označenih za pregled; nisu pronađene daljnje pogreške.

### v14.6.3 — 21. listopada 2026.
- Provjerene činjenice i ispravljeno 26 natuknica atlasa (npr. neslužbena olimpijada u Münchenu 1936., Steinitzova biografija, broj federacija); šest nepotvrđenih koncepata vilinskog šaha sada nosi napomenu „koncept nije potvrđen“. Prevedeno još oko 2700 oznaka na 7 jezika osim rumunjskog (ukupno 3183 retka); vlastita imena, godine i kratice ostaju nepromijenjeni.

### v14.6.2 — 19. listopada 2026.
- „Šahovski stol“ i njegove značajke (igra za dvoje, analizator, zadatak dana, „zašto se ne mogu pomaknuti?“, igra tipkovnicom i zvukom, lokalni Elo turnir) prisutni su u trenutnoj verziji: skripta je greškom uklonjena pri ranijem čišćenju i vraćena (14.6.0) s istim ponašanjem; testovi su ažurirani. Tekstovi stola sada prate jezik stranice (zasebna jezična postavka uklonjena je).
- Sadržaj atlasa preveden na 8 jezika: tekst pravila i podnaslov svih 1005 natuknica, tečaj, „O ovom atlasu“, meta opis i oko 430 općih oznaka; ispravljeno: naslov „ȘAH“ bio je u nekim jezicima pogrešno preveden kao „šah“ (potez u šahu).

### v14.4.0 — 14. listopada 2026. (krug 8, C1a)
- „Šahovski stol“ za standardni šah: P2P igra za dvoje (bez poslužitelja), lokalni analizator, zadatak dana određen datumom, „zašto se ne mogu pomaknuti?“, igra tipkovnicom sa zvučnim objavama, lokalni Elo turnir; 8 jezika za nove tekstove.
- FFF komplet (core, label, bundle, qr, p2p, tts) s `app.json`; CSP s ponovno izračunatim hashevima; sigurnosna kopija i prozor „Transparentnost“ iz broja verzije; testovi `tests/fff-r8.test.mjs` i `tests/engine.test.mjs`.
- Atlas (1005 natuknica) i postojeći način „▶ Igraj“ nisu promijenjeni (provjereno testom).

### v14.3.1 — 12. listopada 2026.
- Verzija i datum zadnjeg ažuriranja prikazuju se u aplikaciji („O ovom atlasu“, podnožje); naslov, zaglavlje, statistika „Ažurirano“ i BibTeX prikazuju v14.3.1 / 12. listopada 2026.

### v14.3 — 11. listopada 2026.
- Na uskim (≤820 px) ili niskim (≤560 px) zaslonima traka naredbi više ne ostaje zalijepljena na vrhu: na telefonu je oduzimala ≈620 px od 740 i prekrivala kartice (klik na prve kartice više nije dopirao do njih); na stolnom računalu kartice imaju `scroll-margin-top` da ne ostanu ispod ljepljive trake.
- Vizualni pokazatelj „UI razmišlja… N s“ ispod ploče dok UI računa (stanje se i dalje objavljuje kroz postojeće područje `aria-live`); poštuje `prefers-reduced-motion`.
- Baner „Dobrodošli“ sada se pojavljuje na vrhu sadržaja (prije „Varijante dana“), a ne ispod uređenih odjeljaka.
- Veličina (≈1,9 MB) ostaje: ~1,05 MB su podaci (već kompaktni) i ~230 KB base64 fontova za rad izvan mreže.

### v14.2 — 11. listopada 2026.
- Sigurnost: CSP politika više ne sadrži `'unsafe-inline'`, `'wasm-unsafe-eval'` i `blob:` za skripte (ugrađene skripte sada se odobravaju SHA-256 hashem); `worker-src` je `'none'`.
- Izvoz/uvoz lokalnog napretka (značke, tečaj, ELO, postavke) iz „O ovom atlasu“.
- Verzija ažurirana na v14.2 (README, prikaz u aplikaciji, BibTeX).

### v14.1 — 11. listopada 2026.
- Pristupačnost: dijalog s detaljima sada ima implicitni naslov (pristupačno ime), blok „Podrška“ je označeno područje (aside); axe provjera bez povreda.
- Uklonjen ugrađeni onclick rukovatelj iz upozorenja o nekompatibilnom pregledniku (zamijenjen slušačem).
- Datum i verzija ažurirani: v14.1, 11. listopada 2026. (naslov, zaglavlje, statistika „Ažurirano“, BibTeX).

## Licencija

MIT — vidi datoteku `LICENSE`. Zaglavlje u `index.html` i tekst sučelja navode istu licenciju (ranija oznaka „CC-BY-SA 4.0“ u sučelju uklonjena je tijekom revizije, 2026-10-11, radi uklanjanja proturječja).

Iznimka — materijal trećih strana: sažeci i opisi nekih varijanti oslanjaju se na javne izvore (Wikipedia, FIDE, Lichess, chessvariants.com), navedene u aplikaciji kao poveznice i zahvale. MIT licencija pokriva autorov izvorni doprinos (kod, odabir, vlastite tekstove); svaki tekst preuzet ili prilagođen od trećih strana ostaje pod licencijom izvora (npr. CC BY-SA za Wikipedia) i mora ga provjeriti svatko tko ga ponovno koristi.

## Robne marke

Nazivi igara su trgovački nazivi njihovih nositelja, korišteni opisno; projekt nije povezan s njima.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf. Aplikacija ga predstavlja kao autora, programera i glazbenika, uz spomen projekta TROM, Editura Tornada i Centrul StrING.

## Sažetak na engleskom

Șah fără frontiere je atlas šahovskih varijanti u jednoj datoteci: 706 varijanti plus 299 leksikonskih natuknica, s pretraživanjem, filtrima, igrivim enginima (lokalni UI, izvoz PGN/FEN, lokalni ELO), vođenim tečajem od 7 dana, značkama i izvozom CSV/BibTeX. Od 14.4.0 „Šahovski stol“ za standardni šah dodaje igru za dvoje putem WebRTC-a (ručna signalizacija, bez poslužitelja), jednostavan lokalni analizator, deterministički dnevni zadatak mata, objašnjenja „zašto se ne mogu pomaknuti?“, igru tipkovnicom s izgovorenim objavama i lokalni Elo turnir (706 varijanti nije obuhvaćeno). Sve radi lokalno; napredak se čuva u localStorageu (ključevi `sah-fara-frontiere.`) i u kodu nisu pronađeni vanjski zahtjevi. Licencirano pod MIT za autorov vlastiti doprinos (vidi LICENSE); sažeci preuzeti od trećih strana zadržavaju licencije svojih izvora.

## Revizija

Revizija: 2026-10-10 — tvrdnja „bez mreže“ provjerena (0 `fetch`/XHR/WebSocket, CSP `connect-src 'self'`, samo vanjske `<a>` poveznice); kontrast svijetle teme i semantika kartica ispravljeni (gumbi oznaka u karticama više nisu ugniježđeni unutar `role="button"`). Licencija je ujednačena (2026-10-11) i kasnije utvrđena kao MIT, a dodan je `LICENSE`. Neke varijante u aplikaciji su označene kao „eksperimentalno/sintetičko“ (bez primarnog izvora): njihova pravila smatrajte neprovjerenima.
