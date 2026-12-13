# Șah fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 15.3.3 · **Ultima renovatio:** 2026-11-22

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlas/encyclopaedia variantium scacchorum: 706 variantes et 299 lemmata lexici, cum machinis lusoriis quibusdam ex iis.

**Applicatio in rete:** https://chiuta.github.io/Sah-fara-frontiere/

![Imago ecrani](screenshot.en.png)

**Novum in 15.2.0:** gradus machinae 4 ("peritus", profunditas 7, terminus 1,5 M nodorum); in simulatione 51 ludorum contra gradum 3 attigit 0,73 (Wilson 95% [0,59; 0,83]). Gradus 0-3 immutati manent.

**Novum in 15.1.0:** filtra secundum difficultatem et numerum lusorum in atlante, et nova tabula "Contra machinam" in Mensa scacchorum (gradus machinae mutabilis, reditus motus, onerationis PGN deductio, continuatio ex PGN). Vide `CHANGELOG.md`.

## Quid sit

Șah fără frontiere ("Scacchi sine finibus") est atlas in uno fasciculo HTML (v14.6.4, ultima renovatio die 2026-11-22; contentum atlantis datum est 2026-11-22; confectum pro officina Atlantykron 2026) cum 1005 lemmatibus: 706 variantes scacchorum (in rete, recentes, historicae, regionales, geometricae, fabulosae, magnarum tabularum, cum intellegentia artificiali) et 299 termini lexici (historia, intellegentia artificialis, lusores, aperturae). Secundum partem "De hoc atlante" fasciculus ex scripto Python et fasciculo datorum JSON generatur, sine dependentiis tempore executionis, iterationibus intellegentia artificiali adiutis perfectus.

## Facultates

- Quaestio et filtra: Omnia / Variantes / Lexicon; categoriae (In rete, Recentes, Historicae, Regionales, Geometricae, Fabulosae, Magnae tabulae, Cum AI); "Omnia lemmata", "Ludibilia tantum", "Documentata tantum"; notae fontium (fons verificatus, ludus cognatus ex Chaturanga, experimentalis/syntheticus) et gradus difficultatis.
- Collectiones selectae: "Varians diei" (deterministice electa), "Essentialia", "Exotica", "Novae geometriae".
- Bullae "Incipientes" et "Mirare me" (varians fortuita).
- Pagina pro omni lemmate, cum "▶ Ludere" pro variantibus quae machinam habent: tabula interactiva, "Regulae: ON", "AI" et "AI vs AI", "Retractare", "Restituere", "Gradus", "Vertere", sonus, notatio (CJK / WXF), tota scaena, exportatio "PGN" et "FEN"; ordo ELO localis.
- "Cursus": iter ductum septem dierum et 17 res gestae reserabiles (insignia).
- "Exportare CSV (omnia lemmata)" et "Citare ut BibTeX"; bulla "Nexus" ad communicandum.
- Thema obscurum/clarum, tres magnitudines textus, ampliatio.
- "Subsidium progressus" (in "De hoc atlante"): exportat et importat in fasciculum JSON vel ex eo progressum, insignia, ELO et praeferentias locales (claves `sah-fara-frontiere.`); in importatione fasciculus validatur et confirmatio petitur.

## Novae facultates (14.4.0) — "Mensa scacchorum"

Aperiuntur bulla "Mensa scacchorum" iuxta "Cursus", in dialogo cum quinque tabulis. **Ambitus:** omnes novae facultates ad **scacchos communes** pertinent (regulae FIDE, machina propria, per perft validata); 706 variantes atlantis non comprehenduntur (modum suum "▶ Ludere" immutatum servant).

- **Ludus duorum per FFF.p2p** — duo homines, WebRTC directe inter navigatra, **sine servitore**: duos codices manu permutatis (exscriptio/insertio vel codex QR), deinde ludus "lockstep" procedit: hospes (Albi) omnem motum validat et numerat, hospes invitatus (Nigri) eum applicat post echo hospitis; in discrepantia status plenus iterum mittitur. Pactio et novus ludus per oblationem cum acceptione/recusatione, cessio, exportatio PGN, missio ludi ad analysatorem. **Limites:** nullum horologium scacchorum; nulla retractatio motus; nullum colloquium; ludus post recarcationem paginae non continuatur; adversarii adresses IP invicem vident; NAT symmetrici (retia mobilia/societatum) STUN/TURN requirunt, quae optione addi possunt (defalta vacua) — tunc IP publicum ad eum servitorem pervenit.
- **Analysator localis** — "Analysare positionem" (aestimatio in peonibus, optimus motus, ordo optimorum motuum, mattum forcatum expresse nuntiatum cum inventum est) et "Analysare ludum" (motus multo debiliores optimo notat). FEN et PGN onerare/exportare potes. Quaestio alpha-beta profunditatis fixae (deterministica, ab horologio independens); **non** est machina certaminum (non est Stockfish) et aestimatio approximata est.
- **Provocatio diei** — problema "mattum forcatum in 1 vel 2" **deterministice ex die** generatum (idem omnibus eodem die, sine rete); machina verificat unum tantum esse primum motum victorem. Motus erroneus: nuntius cum causa et, in matto in 2, defensio adversarii. Series dierum solutorum (localis). Si generatio nullam positionem invenit, applicatio problema fixum subsidiarium adhibet et id dicit.
- **"Cur movere non possum?"** — tangis figuram vel quadratum et applicatio verbis explicat: quadratum vacuum, figura adversarii, geometria figurae, via impedita, rex proprius in scacco maneret, arrocco non permissum (rex motus, turris mota, quadratum oppugnatum, figurae interpositae), en passant, promotio, etc.; bulla et clavis `W`.
- **Nuntii clavibus et sono** — tabula cum 64 bullis inscriptis, sagittae + Enter, campus mandatorum (SAN vel coordinatae, e.g. `Nf3`, `e2e4`), claves `L` (ultimus motus), `S` (status), `M` (figurae quae moveri possunt), `W` (cur movere non possum); nuntii in regione `aria-live` et, optione, vox (Web Speech, si navigatrum vocem habet; alioquin expresse dicit nullam esse).
- **Certamen Elo locale** — Ego, AI facilis/media/provecta et alii homines ad eandem tabulam, round-robin; congressus in tabula luduntur vel AI–AI simulantur; ordo Elo ex eventis recomputatus, exportatio et importatio JSON/CSV. Scala Elo est certamini **interna**, cum FIDE non comparabilis. In simulatione AI–AI gradus provectus profunditate 3 (non 5) utitur, primi 4 semimotus fortuiti sunt ex semine congressus, et ludus ad 200 semimotus desinit (pactio) — etiam in interfacie declaratum.

**Machina et eius vis.** Gradus: facilis = profunditas 1 cum electione inter motus fere aequales; medius = profunditas 2; provectus = profunditas 5 cum copia nodorum definita. In congressibus probationis (3 aperturae fortuitae × 2 colores, 160 semimotus): facilis vicit 12–0 contra motus fortuitos, provectus vicit 6–0 contra medium et 6–0 contra facilem. Exempla parva: ordinem indicant, non vim in Elo mensurabilem. Pactio triplici repetitione, regula 50 motuum et materia insufficiens sponte applicantur. Nullum horologium.

**Linguae.** Interfacies, dialogi instrumenti FFF et Mensa scacchorum linguam paginae sequuntur et praesto sunt lingua Romanica (Dacoromana), Anglica, Francogallica, Italica, Hispanica, Lusitana, Hungarica et Germanica; selector in tabula regulatorum (vel is in tabula Accessus mensae) totam paginam mutat. Contentum atlantis ita translatum est: textus regularum et subtitulus omnium 1005 lemmatum (706 variantes + 299 lemmata lexici) in omnibus 8 linguis exstant, itemque cursus, pars "De hoc atlante", descriptio meta et circiter 430 notae generales. **Adhuc Dacoromane:** circiter 4000 notae singulares (locutiones unicae, e.g. "960 positiones"), quaedam notae quae nomina vel termini Anglici sunt (Lichess, Streaming, …) et, ut par est, nomina propria (lusores, machinae, producta, institutiones, aperturae) et acronyma (FIDE, NNUE…). **Versiones praeter Dacoromanam et Anglicam automaticae sunt et a loquentibus nativis non verificatae.**

Probationes: `node tests/fff-r8.test.mjs` (Playwright, rete clausum, 2 paginae pro P2P, axe, 1280×800 et 360×740) et `node tests/engine.test.mjs` (machina in Node: perft, FEN, SAN, pactiones, mattum in N, explicationes).

## Manuale usus

1. Utere campo quaestionis et filtris (Omnia, Variantes, Lexicon, categoriae) ut lemma invenias; preme tabellam ut aperiatur.
2. In pagina lege regulas; si machina adest, preme "▶ Ludere".
3. Compendia claviaturae (ex fenestra "?"): `/` quaestionem focat; `R` varians fortuita; `B` variantes incipientibus; `T` thema mutat; `A` magnitudinem textus mutat; `C` iter ductum aperit; `?` auxilium; `Esc` fenestras claudit; `Enter` vel `Space` tabellam focatam aperit; `Tab` / `Shift+Tab` navigatio.
4. "📚 Cursus" iter septem dierum aperit; progressus localiter servatur, et "Restituere progressum" eum delet.
5. In ludo positionem vel ludum per "PGN" / "FEN" exportare potes.
6. "De hoc atlante →" informationes de atlante, versione et auctore continet; inde lemmata in CSV vel BibTeX exportari possunt.

## Secretum et rete

- Localiter: in `localStorage`, cum praefixo `sah-fara-frontiere.` — status atlantis (`sah-fara-frontiere.state:v2`), cursus (`sah-fara-frontiere.curriculum:v1`), thema, magnitudo textus, sonus, notatio et stilus glyphorum, insignia, statistica ludorum, ELO lusoris, status ludi currentis et notae "salutationis"/itineris visi.
- Facultates "Mensae scacchorum" claves separatas `sff_r8_` usurpant (praeferentiae nuntiorum/vocis, certamen, series cotidiana, cella problematis diei); instrumentum FFF subsidium (exportatio/importatio/deletio) et fenestram "Perspicuitas" ex numero versionis addit.
- Sola nova communicatio retis est ludus duorum optionalis, per WebRTC directe inter duos lusores, cum signalatione manuali et, tantum si unum inseris, servitore STUN (egressus declaratus: 0).
- Rete: in codice inspecto nullae sunt vocationes `fetch` neque scripta/typi litterarum ab hospitibus externis onerati. Paginae nexus ad fontes continent (exempli gratia Wikipedia, FIDE Handbook, Lichess, chessvariants.com), qui tantum si premis aperiuntur. Textus applicationis declarat: "Works offline, no tracking, no ads".
- Machina AI localiter in navigatro currit.

## Localiter / sine rete currere

Deduc `index.html` (circiter 2,4 MB) et aperi in navigatro; sine interrete operatur. Tantum nexus ad fontes externos conexionem requirunt.

## Status

Stabilis, versio 15.2.0 (2026-10-27). Atlas (706 variantes + 299 lemmata lexici) perfectus est; machinae lusoriae partem variantium comprehendunt. Mensa scacchorum scacchos communes tantum comprehendit. Modus multilusorum localis unificatus per omnes ludos destinatur, non perfectus. Mutationes: `CHANGELOG.md`.

## Sine rete

Omnia ex uno fasciculo `index.html` currunt: nullum CDN, nulli typi litterarum vel scripta externa, nulla vestigatio, nulli rationes. Service worker applicationem reponit ad initium sine rete. Machinae AI localiter in navigatro currunt; ludus duorum optionalis WebRTC directe inter lusores utitur (sine servitore).

## Historia / Tabula mutationum
### 14.6.13 — 2026-10-23

- Scopi tactus saltem 44 px in instrumentis tactilibus (`pointer:coarse`); mensa scriptoria immutata.

### 14.6.12 — 2026-10-23

- Claves memoriae localis nunc praefixo `sah-fara-frontiere.` utuntur (`FFF.store.migrate` in initio, ante omnem lectionem): data exstantia sponte servantur, et subsidia `.fff.json` vetera adhuc importari possunt.

- **14.6.10 — 2026-10-22:** Pondus et DOM: pagina a 8,4 MB ad 3,2 MB et a circiter 22 500 ad circiter 1 700 nodos DOM in initio decrescit. 1 005 tabellae ut sceleta levia creantur (aria-label, tabindex) et contentum earum tantum aedificatur cum ad aream visibilem appropinquant (IntersectionObserver, margo 1 400 px) et dimittitur cum recedunt, altitudine mensurata servata ne volutatio saliat; illuminatio quaestionis in hydratione applicatur. Versiones contenti (en, fr, it, es, pt, de, hu; 5,3 MB) ad `i18n/vi18n-<lang>.js` translatae sunt, tantum pro lingua electa oneratae (praeterea Anglica ut subsidiaria); service worker eas reponit et, otiosa, pagina reliquas in tergo deducit (omissum cum Save-Data / nexibus tardis), ita ut applicatio omnino sine rete maneat; si fasciculus onerari non potest, monitum in lingua electa ostenditur. Nova probatio: `tests/lazy.test.mjs`.

### 14.6.9 — 2026-10-22

fff-kit 1.1.4: scopi tactus et magnitudo textus minima; scopi tactus et magnitudo textus correcti.

- 14.6.8 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iterationes, tutela contra clickjacking
- 14.6.7 — 2026-10-22: confirmationes et subsidia exscriptionis nunc dialogis in linea translatis utuntur loco confirm()/prompt(); verus service worker et manifestum ad initium sine rete; expolitio pro telephoniis mobilibus et accessu: textus saltem 12 px et scopi tactus saltem 24 px.
- **14.6.6 — 2026-10-22:** instrumenta monitoria et inscriptiones accessus insignium "varians experimentalis" et "ludus cognatus" nunc in omnes linguas translata sunt (Dacoromane relicta erant).
### 14.6.5 — 2026-10-22
- Correctiones versionum: titulus paginae et notae meta linguam interfaciei sequuntur; inscriptiones bullarum filtri notarum et inscriptiones tabulae/generis in omnibus 8 linguis translatae sunt.

### v14.6.4 — 22 Octobris 2026
- Lemma 460 (Armenia) correctum: tres tituli Olympiadis (2006, 2008, 2012) non erant continui (Ucraina anno 2010 vicit) et Aronianus anno 2014 secundus, non tertius, in mundo erat; locutio "hat-trick" in omnibus 8 linguis sublata est. Facta verificata in 26 lemmatibus ad recensionem notatis; nulli alii errores inventi.

### v14.6.3 — 21 Octobris 2026
- 26 lemmata atlantis facta verificata et correcta (e.g. Olympias Monacensis anni 1936 non officialis, biographia Steinitzii, numerus foederationum); sex notiones scacchorum fabulosorum non testatae nunc notam "notio non testata" gerunt. Circiter 2 700 inscriptiones aliae in 7 linguas non Dacoromanas translatae (3 183 ordines in universum); nomina propria, anni et acronyma immutata manent.

### v14.6.2 — 19 Octobris 2026
- "Mensa scacchorum" eiusque facultates (ludus duorum, analysator, provocatio diei, "cur movere non possum?", ludus clavibus et sono, certamen Elo locale) in versione currenti adsunt: scriptum errore in purgatione priore remotum erat et restitutum est (14.6.0) eodem modo operandi; probationes renovatae sunt. Textus mensae nunc linguam paginae sequuntur (praeferentia linguae separata sublata est).
- Contentum atlantis in 8 linguas translatum: textus regularum et subtitulus omnium 1005 lemmatum, cursus, "De hoc atlante", descriptio meta et circiter 430 notae generales; correctum: titulus "ȘAH" in quibusdam linguis perperam translatus erat ut "scacchus" (motus scacchorum).

### v14.4.0 — 14 Octobris 2026 (circuitus 8, C1a)
- "Mensa scacchorum" pro scacchis communibus: ludus P2P duorum (sine servitore), analysator localis, provocatio diei ex die determinata, "cur movere non possum?", ludus clavibus cum nuntiis sonoris, certamen Elo locale; 8 linguae pro novis textibus.
- Instrumentum FFF (core, label, bundle, qr, p2p, tts) cum `app.json`; CSP cum hashibus recomputatis; subsidium et fenestra "Perspicuitas" ex numero versionis; probationes `tests/fff-r8.test.mjs` et `tests/engine.test.mjs`.
- Atlas (1005 lemmata) et modus exstans "▶ Ludere" immutati sunt (in probatione verificatum).

### v14.3.1 — 12 Octobris 2026
- Versio et dies ultimae renovationis in applicatione ostenduntur ("De hoc atlante", pes paginae); titulus, caput, statistica "Renovatum" et BibTeX v14.3.1 / 12 Octobris 2026 ostendunt.

### v14.3 — 11 Octobris 2026
- In ecranis angustis (≤820 px) vel brevibus (≤560 px) tabula mandatorum non iam in summo haeret: in telephono ≈620 px ex 740 occupabat et tabellas tegebat (pressio primarum tabellarum eas non iam attingebat); in mensa scriptoria tabellae `scroll-margin-top` habent ne sub tabula haerente maneant.
- Index visualis "AI cogitat… N s" sub tabula dum AI computat (status per regionem `aria-live` exstantem etiam nuntiatur); `prefers-reduced-motion` observat.
- Vexillum "Salve" nunc in summo contenti apparet (ante "Varians diei"), non sub sectionibus selectis.
- Magnitudo (≈1,9 MB) manet: ~1,05 MB sunt data (iam compacta) et ~230 KB typorum litterarum base64 ad operationem sine rete.

### v14.2 — 11 Octobris 2026
- Securitas: norma CSP non iam continet `'unsafe-inline'`, `'wasm-unsafe-eval'` et `blob:` pro scriptis (scripta in linea nunc per hash SHA-256 auctorizantur); `worker-src` est `'none'`.
- Exportatio/importatio progressus localis (insignia, cursus, ELO, praeferentiae) ex "De hoc atlante".
- Versio ad v14.2 renovata (README, ostensio in applicatione, BibTeX).

### v14.1 — 11 Octobris 2026
- Accessus: dialogus detailium nunc titulum implicitum (nomen accessibile) habet, truncus "Subsidium" est regio inscripta (aside); inspectio axe sine violationibus.
- Tractator onclick in linea e monito de navigatro incompatibili remotus (auditore substitutus).
- Dies et versio renovati: v14.1, 11 Octobris 2026 (titulus, caput, statistica "Renovatum", BibTeX).

## Licentia

MIT — vide fasciculum `LICENSE`. Caput in `index.html` et textus interfaciei eandem licentiam indicant (mentio prior "CC-BY-SA 4.0" in interfacie in recognitione sublata est, 2026-10-11, ut repugnantia tolleretur).

Exceptio — materia tertiorum: summaria et descriptiones quarundam variantium fontibus publicis nituntur (Wikipedia, FIDE, Lichess, chessvariants.com), in applicatione ut nexus et gratiarum actiones indicatis. Licentia MIT contributionem originalem auctoris comprehendit (codicem, selectionem, textus proprios); quilibet textus a tertiis sumptus vel adaptatus sub licentia fontis manet (e.g. CC BY-SA pro Wikipedia) et ab eo qui eum reutitur verificandus est.

## Notae mercatoriae

Nomina ludorum nomina mercatoria possessorum suorum sunt, descriptive adhibita; propositum cum eis non coniungitur.

## Auctor

Alexio — Alexandru-Ionuț Chiuță, contactus: alexio@trom.tf. Applicatio eum ut auctorem, evolutorem et musicum exhibet, cum mentionibus propositi TROM, Editura Tornada et Centrul StrING.

## Summarium Anglicum

Șah fără frontiere est atlas variantium scacchorum in uno fasciculo: 706 variantes et 299 lemmata lexici, cum quaestione, filtris, machinis lusoriis (AI localis, exportatio PGN/FEN, ELO localis), cursu ducto septem dierum, insignibus et exportatione CSV/BibTeX. Ab 14.4.0 "Mensa scacchorum" pro scacchis communibus addit ludum duorum per WebRTC (signalatio manualis, sine servitore), analysatorem localem simplicem, problema matti cotidianum deterministicum, explicationes "cur movere non possum?", ludum clavibus cum nuntiis vocalibus et certamen Elo locale (706 variantes non comprehenduntur). Omnia localiter currunt; progressus in localStorage servatur (claves `sah-fara-frontiere.`) et nullae petitiones externae in codice inventae sunt. Sub licentia MIT pro contributione propria auctoris (vide LICENSE); summaria ex tertiis derivata licentias fontium suorum servant.

## Recognitio

Recognitio: 2026-10-10 — adsertio "nullum rete" verificata (0 `fetch`/XHR/WebSocket, CSP `connect-src 'self'`, tantum nexus externi `<a>`); contrastus thematis clari et semantica tabellarum correcta (bullae notarum in tabellis non iam intra `role="button"` nidificantur). Licentia unificata est (2026-10-11) et postea ut MIT constituta, et `LICENSE` additum est. Quaedam variantes in applicatione ut "experimentales/syntheticae" (sine fonte primaria) notantur: regulas earum ut non verificatas tracta.
