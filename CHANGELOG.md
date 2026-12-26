# Changelog — Șah fără frontiere

Format: [SemVer](https://semver.org/lang/ro/) MAJOR.MINOR.PATCH. Istoricul detaliat al versiunilor 14.x se află în secțiunea „Istoric / Changelog” din `README.ro.md`.

## 15.4.0 — 2026-12-26

- Teste: numele cache-ului service workerului acceptă sufixul `.u<hash>` (cheia de cache e legată de hash-ul paginii, deci orice republicare e detectată).
- Actualizare automată v2: bara „Este disponibilă o versiune nouă” apare în cele 8 limbi ale interfeței, versiunea nouă se caută la deschidere și la revenirea în filă, iar orice republicare a paginii (nu doar schimbarea numărului de versiune) e detectată; pagina se reîncarcă doar după „Actualizează”.
- Hash de integritate corectat pe eticheta `<html>`.

## 15.3.5 — 2026-12-13

Audit adversarial (13 decembrie 2026):

- **Securitate:** starea citită din `localStorage` (deci și dintr-o copie de progres sau un pachet `.fff.json` primit de la altcineva) nu mai ajunge nevalidată în `innerHTML`: harta Elo păstrează doar numere, iar la reluarea unei partide rândul curent, contoarele de șah și rezerva Crazyhouse sunt validate. Înainte, un fișier ostil putea injecta HTML (linkuri și suprapuneri false; scripturile erau oprite de CSP).
- **SEO:** `rel=canonical`, `og:url`, `og:image` (captura din depozit), card Twitter mare, date structurate JSON-LD `WebApplication`, `meta referrer`, `robots.txt` și `sitemap.xml`.

## 15.3.4 — 2026-11-30

fff-kit 1.8.2 + fff-texturi 1.2.0: bara de distribuire strânsă implicit pe orice ecran; «Buy Me a Coffee» apare după câteva minute de utilizare activă, fără să acopere alte elemente; contrast garantat (WCAG) pentru textul de pe texturile fractale.

## 15.3.3 — 2026-11-19

- Memoria locală (`localStorage`) cu o valoare coruptă (`null`, număr, listă) la cheile realizărilor, statisticilor de joc sau ale hărții ELO făcea să cadă panoul „Realizări” (`Object.keys(null)`) sau să rămână fără hartă ELO; citirile validează acum tipul și pornesc de la zero când valoarea nu e cea așteptată (constatat de bateria adversarială din 19 noiembrie 2026)
- La 320 px, în maghiară, butoanele „Mind / Változatok / Szójegyzék” își rupeau cuvintele („MIN-D”) pentru că nu încăpeau cu umplutura de 14 px; pe ecrane înguste umplutura și spațierea literelor sunt mai mici, iar cele trei butoane încap pe un rând în toate cele 8 limbi (verificat înainte/după la 320 px)

## 15.3.2 — 2026-11-17

- Compatibilitate cu browsere mai vechi (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kitul 1.8.0 aduce stratul de compatibilitate (rezerve pentru API-urile care lipsesc în motoarele vechi), iar sintaxa JavaScript mai nouă decât ES2017 a fost înlocuită cu forme echivalente acolo unde exista; expresiile regulate noi și `import()` trec prin rezerve. Fără modificări de funcționalitate intenționate. Verificat cu parser ES2017 și într-un motor vechi simulat, nu pe dispozitive reale.

## 15.3.1 — 2026-11-15

- New: social-sharing buttons (vertical, on the left edge; no external scripts, plain links opened only on click); the magnifier zoom and “fit screen” bar returns to the right edge, vertically centred; fixed overlapping layout at high zoom (panels sized in vh/vw no longer overflow the screen).

## 15.3.0 — 2026-11-15

- New: accessibility on every screen — the “Aa” button (text size, high contrast, no animations, readable text, underlined links, read aloud), a “Back to top” arrow and “Skip to content”; the window always fits the screen; the magnifier zoom and “fit screen” controls now sit on the left edge (fff-kit 1.6.0).

## 15.2.11 — 2026-11-15

- Nou: texturi fractale hiper-detaliate (fff-texturi 1.1.2) — fundalul și suprafețele mari (carduri, panouri, antete, butoane; filele și dialogurile ascunse la încărcare, când se deschid) primesc un material generat local (WebGL2, fără rețea și fără imagini), care se repetă fără cusătură; culorile aplicației rămân ale ei. Se oprește din dialogul „Transparență” sau cu `?notex=1`.

## 15.2.4 — 2026-11-03

Stratul comun de jocuri (TBL) vine acum dintr-o singură sursă din hub, nu mai e lipit de mână

## 15.2.3 — 2026-11-02 (reîmprospătare kit)

- Nou (kit): **Sincronizare între dispozitive** (`FFF.sync`) — în dialogul «Transparență» (clic pe versiune → Copie de siguranță): conectezi două dispozitive direct (WebRTC, cod/QR, fără server și fără cont) și își schimbă datele aplicației; cea mai recentă valoare câștigă, secretele (chei API, parole) nu se trimit, ștergerile nu se propagă. Aplicarea trece prin importul kitului (confirmare, chei permise, rollback).
- Nou (kit): **Istoric local — «mașina timpului»** (`FFF.history`) — instantanee automate ale datelor (IndexedDB, fără secrete), diferență față de starea curentă și restaurare reversibilă; «Șterge datele aplicației» șterge și istoricul.
- Module adăugate: `qr`, `p2p`, `sync`, `history` (+~140 KB). Versiunea aplicației nu se schimbă.

## 15.2.3 — 2026-11-02

### Surse actualizate (runda 2, verificat la 2026-11-02)
- „Chess.com a achiziționat Play Magnus în 2023” -> 2022 în toate intrările și în cele 8 limbi (tranzacția a fost anunțată pe 24 august 2022 și încheiată pe 16 decembrie 2022; chess.com/news/view/chesscom-acquires-pmg).

## 15.2.2 — 2026-11-02

Actualizare surse (2026-11-02).

### Modificat
- „Șah Standard”: linkul sursă către Legile Șahului FIDE trece de la `handbook.fide.com/chapter/E012018` (ediția 2018, devenită istorică) la `handbook.fide.com/chapter/e012023` (Legile în vigoare din 1 ianuarie 2023; sursă: rcc.fide.com și FIDE Handbook).
- Intrările „Chess AI — State of Art Mai 2026” și „Chess — Recorduri și Statistici Globale 2026” (în toate cele 8 limbi): Stockfish 18 (lansat 31 ianuarie 2026) în loc de Stockfish 17, iar „în pregătire” este acum Stockfish 19 (sursă: stockfishchess.org/blog; Stockfish 19 a apărut pe 5 septembrie 2026).

### Neschimbat
- Cifrele CCRL, predicțiile „Stockfish 18–20 (2027–2030)” și alte afirmații din atlas rămân neverificate.

## 15.2.1 — 2026-10-31

Doar interfață (accesibilitate pe telefon, 360×740): etichetele de filtru 10 → 12 px. Fără alte schimbări de comportament.

## 15.2.0 — 2026-10-27 (anterior: v15.1.0)

### Adăugat
- **Nivelul 4 „expert”** în „Contra motorului”: același motor negamax, cu adâncime 7 și plafon de 1.500.000 de noduri pe mutare. Textele „expert” sunt în cele 8 limbi (fr/it/es/pt/hu/de: traduceri automate, neverificate nativ).
- **Simulare** (`tools/level4-sim.mjs`): nivelul 4 contra nivelului 3, 51 de partide, culori alternate, deschidere aleatoare de 6 jumătăți de mutare per pereche, adjudecare la 140 de jumătăți de mutare (4 partide adjudecate). Rezultat: 28 victorii, 18 remize, 5 înfrângeri, scor 0,726, interval Wilson 95% [0,59; 0,83] (diferență Elo estimată 169, [64; 274]). Nivelul 4 bate semnificativ nivelul 3.
- Teste noi: `tests/level4.test.mjs` (nivelurile 0–3 neschimbate, nivelul 4 determinist și legal, plafonul de noduri, mat în 1 și în 2); `tests/vs-filters.test.mjs` așteaptă acum 5 niveluri.

### Neschimbat
- Nivelurile 0–3 și turneul Elo (care folosește 1–3).

### Neimplementat
- Modul multiplayer unificat între jocuri rămâne planificat.
- Simularea măsoară doar nivelul 4 contra nivelului 3 pe o singură mașină; nu este o evaluare Elo absolută.

## 15.1.0 — 2026-10-27 (anterior: v15.0.0)

### Adăugat
- **Atlas: filtre după dificultate** (Ușor / Mediu / Avansat / Expert) și **după numărul de jucători** (1 / AI, 2, 3+), combinabile între ele și cu căutarea, categoria și filtrul „jucabile / documentate”. Clasificarea jucătorilor se face din câmpul `meta.players` al fiecărei variante; intrările fără valoare precisă (lexicon, „Global”) nu apar la filtrele de jucători.
- **Masa de șah → „Contra motorului”**: partidă împotriva motorului local cu **nivel reglabil** (începător, ușor, mediu, avansat), culoare la alegere, **anularea ultimei mutări**, abandon, descărcare **PGN** și reluarea unei partide dintr-un **PGN** sau dintr-o listă de mutări (SAN englez). Textele sunt în cele 8 limbi (fr/it/es/pt/hu/de: traduceri automate, neverificate nativ).
- Motor: nivelul 0 („începător”) – alege aproape la întâmplare dintre mutări rezonabile; nivelurile 1–3 rămân neschimbate (turneul Elo continuă să folosească 1–3).
- Teste noi: `tests/vs-filters.test.mjs` (filtre, nivel AI, anulare, PGN dus-întors, PGN ilegal respins, abandon) și extinderea `tests/engine.test.mjs` (nivelul 0, PGN-ul motorului se reciteste identic).

### Neschimbat
- Atlasul (1005 intrări), modul „▶ Joacă” din fișe, importul/exportul PGN existent, analiza și revizuirea partidei.
- Offline: un singur `index.html`, fără CDN, fără urmărire, fără conturi; politica CSP are hash-urile scripturilor inline recalculate.

### Cunoscut
- `tests/fff-r8.test.mjs` are nevoie de `axe-core` (variabila `AXE_PATH` sau `npm i -D axe-core`); în mediul de verificare nu era instalat, așa că rularea se oprește la pasul „axe 0 în dialogul P2P”, după ce toate verificările anterioare (pornire, tastatură, provocarea zilei, turneu Elo, perft, jocul în doi) au trecut. Comportamentul este identic înainte și după această versiune.

## 15.0.0 — 2026-10-26
- Import PGN în panoul Analiză, deschideri recunoscute dintr-o listă internă, revizuire cu greșeli etichetate și „Vezi poziția”.
