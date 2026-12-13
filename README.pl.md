# Șah fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 15.3.3 · **Ostatnia aktualizacja:** 2026-11-22

Języki interfejsu: **rumuński, angielski, francuski, włoski, hiszpański, portugalski (PT), niemiecki, węgierski**

Atlas/encyklopedia wariantów szachów: 706 wariantów i 299 haseł leksykonu, z grywalnymi silnikami dla niektórych z nich.

**Działająca aplikacja:** https://chiuta.github.io/Sah-fara-frontiere/

![Zrzut ekranu](screenshot.en.png)

**Nowość w 15.2.0:** poziom silnika 4 („ekspert", głębokość 7, limit 1,5 mln węzłów); w symulacji 51 partii przeciwko poziomowi 3 uzyskał wynik 0,73 (Wilson 95% [0,59, 0,83]). Poziomy 0–3 bez zmian.

**Nowość w 15.1.0:** filtry trudności i liczby graczy w atlasie oraz nowa karta „Przeciw silnikowi" w Stole szachowym (regulowany poziom silnika, cofnięcie ruchu, pobranie PGN, wznowienie z PGN). Zob. `CHANGELOG.md`.

## Czym jest

Șah fără frontiere („Szachy bez granic") to atlas w pojedynczym pliku HTML (v14.6.4, ostatnia aktualizacja 2026-11-22; zawartość atlasu datowana na 2026-11-22; stworzony na warsztaty Atlantykron 2026) z 1005 hasłami: 706 wariantów szachów (internetowe, nowoczesne, historyczne, regionalne, geometryczne, bajkowe (fairy), na dużych szachownicach, z AI) oraz 299 terminów leksykonu (historia, AI, gracze, debiuty). Według sekcji „O tym atlasie" plik jest generowany ze skryptu w Pythonie i pliku danych JSON, bez zależności w czasie działania, i powstawał w iteracjach wspomaganych przez AI.

## Funkcje

- Wyszukiwanie i filtry: Wszystko / Warianty / Leksykon; kategorie (Online, Nowoczesne, Historyczne, Regionalne, Geometryczne, Fairy, Duże szachownice, Z AI); „Wszystkie hasła", „Tylko grywalne", „Tylko udokumentowane"; oznaczenia źródeł (zweryfikowane źródło, pokrewna gra z Czaturangi, eksperymentalna/syntetyczna) i poziomy trudności.
- Kuratorskie kolekcje: „Wariant dnia" (wybierany deterministycznie), „Podstawy", „Egzotyczne", „Nowe geometrie".
- Przyciski „Początkujący" i „Zaskocz mnie" (losowy wariant).
- Karta dla każdego hasła, z „▶ Graj" dla wariantów z silnikiem: interaktywna szachownica, „Zasady: WŁ.", „AI" i „AI vs AI", „Cofnij", „Reset", „Krok", „Obróć", dźwięk, notacja (CJK / WXF), pełny ekran, eksport „PGN" i „FEN"; lokalny ranking ELO.
- „Kurs": prowadzona 7-dniowa ścieżka i 17 odblokowywanych osiągnięć (odznak).
- „Eksport CSV (wszystkie hasła)" i „Cytuj jako BibTeX"; przycisk „Link" do udostępniania.
- Ciemny/jasny motyw, trzy rozmiary tekstu, powiększenie.
- „Kopia zapasowa postępów" (w „O tym atlasie"): eksportuje i importuje do/z pliku JSON postępy, odznaki, ELO i lokalne preferencje (klucze `sah-fara-frontiere.`); przy imporcie plik jest walidowany i wymagane jest potwierdzenie.

## Nowe funkcje (14.4.0) — „Stół szachowy"

Otwierają się przyciskiem „Stół szachowy" obok „Kursu", w oknie dialogowym z pięcioma kartami. **Zakres:** wszystkie nowe funkcje dotyczą **szachów standardowych** (zasady FIDE, własny silnik, zwalidowany przez perft); 706 wariantów atlasu nie jest nimi objętych (zachowują niezmieniony tryb „▶ Graj").

- **Gra dla dwóch graczy przez FFF.p2p** — dwie osoby, WebRTC bezpośrednio między przeglądarkami, **bez serwera**: ręcznie wymieniacie dwa kody (kopiuj/wklej lub kod QR), po czym gra toczy się w trybie „lockstep": gospodarz (Biały) waliduje i numeruje każdy ruch, gość (Czarny) stosuje go po echu gospodarza; w razie rozbieżności cały stan jest wysyłany ponownie. Remis i nowa gra przez propozycję z przyjęciem/odrzuceniem, poddanie, eksport PGN, wysłanie partii do analizatora. **Ograniczenia:** brak zegara szachowego; brak cofania ruchu; brak czatu; gra nie wznawia się po ponownym załadowaniu strony; przeciwnicy widzą nawzajem swoje adresy IP; symetryczne NAT (sieci komórkowe/firmowe) wymagają STUN/TURN, które można opcjonalnie dodać (domyślnie puste) — w takim przypadku publiczny adres IP trafia do tego serwera.
- **Lokalny analizator** — „Analizuj pozycję" (ocena w pionkach, najlepszy ruch, ranking najlepszych ruchów, wymuszony mat zapowiedziany wprost, gdy zostanie znaleziony) i „Analizuj partię" (oznacza ruchy znacznie słabsze od najlepszego). Można wczytywać/eksportować FEN i PGN. Przeszukiwanie alfa-beta o stałej głębokości (deterministyczne, niezależne od zegara); to **nie** jest silnik turniejowy (to nie Stockfish), a ocena jest przybliżona.
- **Wyzwanie dnia** — zadanie „wymuszony mat w 1 lub 2 ruchach" generowane **deterministycznie z daty** (takie samo dla wszystkich tego samego dnia, bez sieci); silnik sprawdza, że istnieje dokładnie jeden wygrywający pierwszy ruch. Błędny ruch: komunikat z przyczyną i, dla mata w 2, obroną przeciwnika. Seria rozwiązanych dni (lokalna). Jeśli generowanie nie znajdzie pozycji, aplikacja używa stałego zadania zapasowego i o tym informuje.
- **„Dlaczego nie mogę się ruszyć?"** — dotykasz bierki lub pola, a aplikacja wyjaśnia słowami: puste pole, bierka przeciwnika, geometria bierki, zablokowana droga, własny król pozostałby w szachu, roszada niedozwolona (król się ruszał, wieża się ruszała, atakowane pole, bierki pomiędzy), bicie w przelocie (en passant), promocja itd.; przycisk i klawisz `W`.
- **Klawiatura i komunikaty dźwiękowe** — szachownica z 64 opisanymi przyciskami, strzałki + Enter, pole poleceń (SAN lub współrzędne, np. `Nf3`, `e2e4`), klawisze `L` (ostatni ruch), `S` (stan), `M` (bierki, które mogą się ruszać), `W` (dlaczego nie mogę się ruszyć); komunikaty w obszarze `aria-live` i opcjonalnie głos (Web Speech, jeśli przeglądarka ma głos; w przeciwnym razie wyraźnie informuje, że go nie ma).
- **Lokalny turniej Elo** — Ja, AI łatwe/średnie/zaawansowane i inne osoby przy tej samej szachownicy, system kołowy (round-robin); mecze rozgrywane na szachownicy lub symulowane AI–AI; ranking Elo przeliczany z wyników, eksport i import JSON/CSV. Skala Elo jest **wewnętrzna** dla turnieju, nieporównywalna z FIDE. W symulacji AI–AI poziom zaawansowany używa głębokości 3 (nie 5), pierwsze 4 półruchy są losowe z ziarna meczu, a partia kończy się po 200 półruchach (remis) — co jest także podane w interfejsie.

**Silnik i jego siła.** Poziomy: łatwy = głębokość 1 z wyborem spośród niemal równorzędnych ruchów; średni = głębokość 2; zaawansowany = głębokość 5 z budżetem węzłów. W meczach kontrolnych (3 losowe debiuty × 2 kolory, 160 półruchów): łatwy wygrał 12–0 z losowymi ruchami, zaawansowany wygrał 6–0 ze średnim i 6–0 z łatwym. Małe próby: wskazują kolejność, a nie mierzalną siłę w Elo. Remis przez trzykrotne powtórzenie, reguła 50 posunięć i niewystarczający materiał są stosowane automatycznie. Bez zegara.

**Języki.** Interfejs, okna dialogowe zestawu FFF i Stół szachowy podążają za językiem strony i są dostępne po rumuńsku, angielsku, francusku, włosku, hiszpańsku, portugalsku, węgiersku i niemiecku; selektor na pasku sterowania (lub ten na karcie Dostępność stołu) przełącza całą stronę. Zawartość atlasu jest przetłumaczona następująco: tekst zasad i podtytuł wszystkich 1005 haseł (706 wariantów + 299 haseł leksykonu) istnieją we wszystkich 8 językach, podobnie jak kurs, sekcja „O tym atlasie", meta description i około 430 ogólnych tagów. **Wciąż po rumuńsku:** około 4000 jednorazowych tagów (unikatowe frazy, np. „960 pozycji"), niektóre tagi będące angielskimi nazwami lub terminami (Lichess, Streaming, …) oraz oczywiście nazwy własne (gracze, silniki, produkty, organizacje, debiuty) i akronimy (FIDE, NNUE…). **Tłumaczenia inne niż rumuńskie i angielskie są automatyczne i niezweryfikowane przez native speakerów.**

Testy: `node tests/fff-r8.test.mjs` (Playwright, sieć zablokowana, 2 strony dla P2P, axe, 1280×800 i 360×740) oraz `node tests/engine.test.mjs` (silnik w Node: perft, FEN, SAN, remisy, mat w N, wyjaśnienia).

## Podręcznik użytkownika

1. Użyj pola wyszukiwania i filtrów (Wszystko, Warianty, Leksykon, kategorie), aby znaleźć hasło; kliknij kartę, aby je otworzyć.
2. Na karcie przeczytaj zasady; jeśli jest silnik, naciśnij „▶ Graj".
3. Skróty klawiszowe (z okna „?"): `/` ustawia fokus na wyszukiwaniu; `R` losowy wariant; `B` warianty dla początkujących; `T` przełącza motyw; `A` przełącza rozmiar tekstu; `C` otwiera prowadzoną ścieżkę; `?` pomoc; `Esc` zamyka okna; `Enter` lub `Space` otwiera aktywną kartę; `Tab` / `Shift+Tab` nawigacja.
4. „📚 Kurs" otwiera 7-dniową ścieżkę; postępy zapisywane są lokalnie, a „Resetuj postępy" je usuwa.
5. Podczas gry można wyeksportować pozycję lub partię przyciskami „PGN" / „FEN".
6. „O tym atlasie →" zawiera informacje o atlasie, wersji i autorze; stamtąd hasła można wyeksportować do CSV lub BibTeX.

## Prywatność i sieć

- Lokalnie: w `localStorage`, z prefiksem `sah-fara-frontiere.` — stan atlasu (`sah-fara-frontiere.state:v2`), kurs (`sah-fara-frontiere.curriculum:v1`), motyw, rozmiar tekstu, dźwięk, notacja i styl glifów, odznaki, statystyki gier, ELO gracza, bieżący stan gry oraz znaczniki „powitania"/obejrzanej wycieczki.
- Funkcje „Stołu szachowego" używają osobnych kluczy `sff_r8_` (preferencje komunikatów/głosu, turniej, dzienna seria, pamięć podręczna zadania dnia); zestaw FFF dodaje kopię zapasową (eksport/import/usunięcie) oraz okno „Przejrzystość" od numeru wersji.
- Jedyną nową komunikacją sieciową jest opcjonalna gra dla dwóch graczy, przez WebRTC bezpośrednio między dwoma graczami, z ręczną sygnalizacją i, tylko jeśli go wpiszesz, serwerem STUN (zadeklarowany egress: 0).
- Sieć: w sprawdzonym kodzie nie ma wywołań `fetch` ani skryptów/czcionek ładowanych z zewnętrznych hostów. Karty zawierają linki do źródeł (na przykład Wikipedia, FIDE Handbook, Lichess, chessvariants.com), które otwierają się tylko po kliknięciu. Tekst aplikacji głosi: „Works offline, no tracking, no ads".
- Silnik AI działa lokalnie w przeglądarce.

## Uruchamianie lokalne / offline

Pobierz `index.html` (około 2,4 MB) i otwórz go w przeglądarce; działa bez internetu. Połączenia wymagają jedynie linki do zewnętrznych źródeł.

## Status

Stabilna, wersja 15.2.0 (2026-10-27). Atlas (706 wariantów + 299 haseł leksykonu) jest kompletny; grywalne silniki obejmują część wariantów. Stół szachowy obejmuje wyłącznie szachy standardowe. Ujednolicony lokalny tryb wieloosobowy dla wszystkich gier jest planowany, niezaimplementowany. Zmiany: `CHANGELOG.md`.

## Offline

Wszystko działa z jednego pliku `index.html`: bez CDN, bez zewnętrznych czcionek ani skryptów, bez śledzenia, bez kont. Service worker zapisuje aplikację w pamięci podręcznej na potrzeby uruchomienia offline. Silniki AI działają lokalnie w przeglądarce; opcjonalna gra dla dwóch graczy używa WebRTC bezpośrednio między graczami (bez serwera).

## Historia / Changelog
### 14.6.13 — 2026-10-23

- Cele dotykowe co najmniej 44 px na urządzeniach dotykowych (`pointer:coarse`); desktop bez zmian.

### 14.6.12 — 2026-10-23

- Klucze pamięci lokalnej używają teraz prefiksu `sah-fara-frontiere.` (`FFF.store.migrate` przy starcie, przed jakimkolwiek odczytem): istniejące dane są zachowywane automatycznie, a stare kopie zapasowe `.fff.json` nadal można importować.

- **14.6.10 — 2026-10-22:** Rozmiar i DOM: strona spada z 8,4 MB do 3,2 MB i z około 22 500 do około 1 700 węzłów DOM przy starcie. 1005 kart jest tworzonych jako lekkie szkielety (aria-label, tabindex), a ich zawartość jest budowana dopiero, gdy zbliżają się do viewportu (IntersectionObserver, margines 1 400 px), i zwalniana, gdy się oddalają, z zachowaniem zmierzonej wysokości, aby przewijanie nie skakało; podświetlanie wyszukiwania jest stosowane przy hydratacji. Tłumaczenia treści (en, fr, it, es, pt, de, hu; 5,3 MB) przeniesiono do `i18n/vi18n-<lang>.js`, ładowanych tylko dla wybranego języka (plus angielski jako zapasowy); service worker zapisuje je w pamięci podręcznej, a w stanie bezczynności strona pobiera resztę w tle (pomijane przy Save-Data / wolnych połączeniach), dzięki czemu aplikacja pozostaje w pełni offline; jeśli pakiet nie może zostać załadowany, wyświetlane jest powiadomienie w wybranym języku. Cele dotykowe 44 px dla wskaźników zgrubnych (coarse) przy przyciskach osiągnięć, o aplikacji, banera powitalnego i pomocy. Nowy test: `tests/lazy.test.mjs`.

### 14.6.9 — 2026-10-22

fff-kit 1.1.4: cele dotykowe i minimalny rozmiar tekstu; poprawiono cele dotykowe i rozmiar tekstu.

- 14.6.8 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iteracji, ochrona przed clickjackingiem
- 14.6.7 — 2026-10-22: potwierdzenia i zapasowe kopiowanie używają teraz przetłumaczonych okien wbudowanych zamiast confirm()/prompt(); prawdziwy service worker i manifest do uruchamiania offline; ulepszenia dla urządzeń mobilnych i dostępności: tekst co najmniej 12 px i cele dotykowe co najmniej 24 px.
- **14.6.6 — 2026-10-22:** podpowiedzi i etykiety dostępności odznak „wariant eksperymentalny" i „gra pokrewna" są teraz przetłumaczone na wszystkie języki (pozostawały po rumuńsku).
### 14.6.5 — 2026-10-22
- Poprawki tłumaczeń: tytuł strony i metatagi podążają za językiem interfejsu; etykiety przycisków filtra tagów oraz etykiety szachownicy/typu są przetłumaczone we wszystkich 8 językach.

### v14.6.4 — 22 października 2026
- Poprawiono hasło 460 (Armenia): trzy tytuły olimpijskie (2006, 2008, 2012) nie były kolejne (w 2010 wygrała Ukraina), a Aronian był w 2014 roku drugi, nie trzeci, na świecie; sformułowanie „hat-trick" usunięto we wszystkich 8 językach. Sprawdzono fakty w 26 hasłach oznaczonych do przeglądu; nie znaleziono dalszych błędów.

### v14.6.3 — 21 października 2026
- Sprawdzono fakty i poprawiono 26 haseł atlasu (np. nieoficjalną olimpiadę w Monachium 1936, biografię Steinitza, liczbę federacji); sześć niepotwierdzonych pojęć szachów bajkowych nosi teraz adnotację „pojęcie niepotwierdzone". Przetłumaczono około 2 700 kolejnych etykiet na 7 języków innych niż rumuński (łącznie 3 183 wiersze); nazwy własne, lata i akronimy pozostają bez zmian.

### v14.6.2 — 19 października 2026
- „Stół szachowy" i jego funkcje (gra dla dwóch graczy, analizator, wyzwanie dnia, „dlaczego nie mogę się ruszyć?", gra z klawiatury i dźwiękiem, lokalny turniej Elo) są obecne w bieżącej wersji: skrypt został omyłkowo usunięty podczas wcześniejszego porządkowania i przywrócony (14.6.0) z tym samym zachowaniem; testy zaktualizowano. Teksty stołu podążają teraz za językiem strony (osobną preferencję językową usunięto).
- Zawartość atlasu przetłumaczona na 8 języków: tekst zasad i podtytuł wszystkich 1005 haseł, kurs, „O tym atlasie", meta description i około 430 ogólnych tagów; poprawiono: tytuł „ȘAH" był w niektórych językach błędnie tłumaczony jako „szach" (ruch w szachach).

### v14.4.0 — 14 października 2026 (runda 8, C1a)
- „Stół szachowy" dla szachów standardowych: gra dla dwóch graczy P2P (bez serwera), lokalny analizator, wyzwanie dnia wyznaczane przez datę, „dlaczego nie mogę się ruszyć?", gra z klawiatury z komunikatami dźwiękowymi, lokalny turniej Elo; 8 języków dla nowych tekstów.
- Zestaw FFF (core, label, bundle, qr, p2p, tts) z `app.json`; CSP z przeliczonymi hashami; kopia zapasowa i okno „Przejrzystość" od numeru wersji; testy `tests/fff-r8.test.mjs` i `tests/engine.test.mjs`.
- Atlas (1005 haseł) i istniejący tryb „▶ Graj" bez zmian (zweryfikowano w teście).

### v14.3.1 — 12 października 2026
- Wersja i data ostatniej aktualizacji są wyświetlane w aplikacji („O tym atlasie", stopka); tytuł, nagłówek, statystyka „Zaktualizowano" i BibTeX pokazują v14.3.1 / 12 października 2026.

### v14.3 — 11 października 2026
- Na wąskich (≤820 px) lub niskich (≤560 px) ekranach pasek poleceń nie jest już przyklejony u góry: na telefonie zajmował ≈620 px z 740 i zasłaniał karty (kliknięcie pierwszych kart już do nich nie docierało); na desktopie karty mają `scroll-margin-top`, aby nie zostawały pod przyklejonym paskiem.
- Wizualny wskaźnik „AI myśli… N s" pod szachownicą, gdy AI oblicza (stan jest nadal zapowiadany przez istniejący obszar `aria-live`); respektuje `prefers-reduced-motion`.
- Baner „Witaj" pojawia się teraz na górze treści (przed „Wariantem dnia"), a nie pod sekcjami kuratorskimi.
- Rozmiar (≈1,9 MB) pozostaje: ~1,05 MB to dane (już zwarte), a ~230 KB to czcionki base64 do pracy offline.

### v14.2 — 11 października 2026
- Bezpieczeństwo: polityka CSP nie zawiera już `'unsafe-inline'`, `'wasm-unsafe-eval'` i `blob:` dla skryptów (skrypty wbudowane są teraz autoryzowane hashem SHA-256); `worker-src` to `'none'`.
- Eksport/import lokalnych postępów (odznaki, kurs, ELO, preferencje) z „O tym atlasie".
- Wersja zaktualizowana do v14.2 (README, wyświetlanie w aplikacji, BibTeX).

### v14.1 — 11 października 2026
- Dostępność: okno szczegółów ma teraz niejawny tytuł (nazwa dostępna), blok „Wsparcie" jest oznaczonym regionem (aside); kontrola axe bez naruszeń.
- Usunięto wbudowaną obsługę onclick z ostrzeżenia o niezgodnej przeglądarce (zastąpiono listenerem).
- Zaktualizowano datę i wersję: v14.1, 11 października 2026 (tytuł, nagłówek, statystyka „Zaktualizowano", BibTeX).

## Licencja

MIT — zob. plik `LICENSE`. Nagłówek w `index.html` i tekst interfejsu wskazują tę samą licencję (wcześniejsza wzmianka o „CC-BY-SA 4.0" w interfejsie została usunięta podczas audytu, 2026-10-11, aby wyeliminować sprzeczność).

Wyjątek — materiały stron trzecich: streszczenia i opisy niektórych wariantów opierają się na publicznych źródłach (Wikipedia, FIDE, Lichess, chessvariants.com), wskazanych w aplikacji jako linki i podziękowania. Licencja MIT obejmuje oryginalny wkład autora (kod, dobór, własne teksty); każdy tekst przejęty lub zaadaptowany od osób trzecich pozostaje na licencji źródła (np. CC BY-SA dla Wikipedii) i musi zostać sprawdzony przez osobę, która go ponownie wykorzystuje.

## Znaki towarowe

Nazwy gier są nazwami handlowymi ich właścicieli, używanymi opisowo; projekt nie jest z nimi powiązany.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf. Aplikacja przedstawia go jako autora, programistę i muzyka, z wzmiankami o projekcie TROM, wydawnictwie Tornada i Centrul StrING.

## Streszczenie po angielsku

Șah fără frontiere to jednoplikowy atlas wariantów szachów: 706 wariantów plus 299 haseł leksykonu, z wyszukiwaniem, filtrami, grywalnymi silnikami (lokalne AI, eksport PGN/FEN, lokalny ELO), 7-dniowym prowadzonym kursem, odznakami i eksportem CSV/BibTeX. Od wersji 14.4.0 „Stół szachowy" dla szachów standardowych dodaje grę dla dwóch graczy przez WebRTC (ręczna sygnalizacja, bez serwera), prosty lokalny analizator, deterministyczne dzienne zadanie na mata, wyjaśnienia „dlaczego nie mogę się ruszyć?", grę z klawiatury z komunikatami głosowymi i lokalny turniej Elo (706 wariantów nie jest objętych). Wszystko działa lokalnie; postępy są przechowywane w localStorage (klucze `sah-fara-frontiere.`) i w kodzie nie znaleziono żadnych zewnętrznych żądań. Licencja MIT dla własnego wkładu autora (zob. LICENSE); streszczenia pochodzące od stron trzecich zachowują licencje swoich źródeł.

## Audyt

Audyt: 2026-10-10 — zweryfikowano twierdzenie „bez sieci" (0 `fetch`/XHR/WebSocket, CSP `connect-src 'self'`, tylko zewnętrzne linki `<a>`); poprawiono kontrast w jasnym motywie i semantykę kart (przyciski tagów w kartach nie są już zagnieżdżone w `role="button"`). Licencję ujednolicono (2026-10-11), a później ustalono jako MIT i dodano `LICENSE`. Niektóre warianty są w aplikacji oznaczone jako „eksperymentalne/syntetyczne" (bez źródła pierwotnego): traktuj ich zasady jako niezweryfikowane.
