# TAAIent – Nederlands leren met sAAm
**Versie 4.1 — bulk-audio-update, 20 december 2026 (audio nog onvolledig)**

Samen woorden, samen verder.

## Installatie op GitHub Pages
1. Download en pak de ZIP uit. Bewaar eerst een kopie van de huidige repository.
2. Upload de uitgepakte bestanden direct naar de hoofdmap van repository `taalent`. Laat de submappen `assets/` intact. Zorg dat ook `.nojekyll` aanwezig is.
3. Kies zo nodig Settings → Pages → Deploy from a branch → main → / (root) → Save.
4. Open https://teraasupportlab.github.io/taalent/ zodra Pages gepubliceerd is. Deze oplevering heeft zelf niets gepubliceerd.

## Inhoud
Alle 15 modules zijn geopend. De 26 eerdere lessen en de bestaande bronbestanden voor sAAm, het Ter AA-logo, de figuren, de vertalingen van modules 1–3 en de 60 lokale MP3's zijn behouden. De 120 nieuwe lessen bestaan uit korte Nederlandse beginnersuitleg, woordkaarten met grote pictogrammen, contextvragen, oefeningen, feedback, lesquiz en cumulatieve eindtoets per module.

| Module | Onderwerp | Lessen |
|---|---|---:|
| 01 | Alfabet en klanken | 10 |
| 02 | Kennismaken en begroeten | 8 |
| 03 | Getallen, kleuren en vormen | 8 |
| 04 | Tijd, dagen en maanden | 8 |
| 05 | Het menselijk lichaam | 8 |
| 06 | Familie en vrienden | 8 |
| 07 | Eten en drinken | 10 |
| 08 | Wonen | 8 |
| 09 | Boodschappen doen | 10 |
| 10 | Reizen en vervoer | 10 |
| 11 | Op school | 10 |
| 12 | Werk en stage | 12 |
| 13 | Zinnen maken | 12 |
| 14 | Gesprekken voeren | 12 |
| 15 | Lezen en schrijven | 12 |
| | Totaal | 146 |

## Ondersteuningstalen
Nederlands, Oekraïens, Arabisch, Engels, Pools, Turks, Somalisch, Tigrinya, Dari, Perzisch, Spaans, Darija (Marokkaans-Arabisch) en Deens. De interface, lestitels en algemene leerinstructies zijn in alle 13 talen beschikbaar. In modules 4–15 zijn de lesuitleg, voorbeeldsituaties en veel vragen opzettelijk Nederlands. Er is per module een vertaalde leerinstructie en er zijn 254 extra meertalige woordenboekrijen, aangevuld met bestaande woordenlijsten. Alle 120 nieuwe lessen hebben nu ook een gelokaliseerde lestitel; alle nieuwe woordkaarten en voorbeelden, inclusief de twee betekenissen van bord, hebben een beschikbare betekenis in alle 12 andere ondersteuningstalen. De Nederlandse uitleg blijft bewust zichtbaar naast de vertaalde leerinstructie. Dit is nog geen volledige vertaling van elke afzonderlijke uitlegzin of contextvraag. Laat de conceptvertalingen door moedertaalsprekers en een NT2-docent beoordelen, onder meer de benamingen van de Gregoriaanse maanden in Tigrinya. Pictogrammen zijn lokale systeememoji en CSS-figuren, geen externe afbeeldingen; de vorm van emoji kan per apparaat verschillen.

## Uitspraak – nog niet volledig
De website speelt uitsluitend lokale menselijke opnames af. Geen browserstem, geen externe streaming. Op 19 december 2026 bevat het pakket de eerder verkregen 26 alfabetclips en 34 woord-/zinclips; alle 60 MP3-bestanden zijn technisch gedecodeerd. Er zijn geen nieuwe opnames gedownload tijdens de bouw van 4.0: netwerktoegang tot de audiobestanden was geblokkeerd. Acht extra bronpagina's zijn gecontroleerd, maar de audiobytes ontbreken nog.

- 🔇 betekent dat de opname ontbreekt. De teller bij de luisterknop geeft aan hoeveel voorbeelden lokaal beschikbaar zijn; ontbrekende voorbeelden zijn niet afspeelbaar.
- Luistervragen waarvoor geen lokale opname beschikbaar is worden overgeslagen. Als in een les daardoor geen enkele vraag overblijft, wordt tijdelijk een schrijfoefening getoond. De resultaten in deze tussenversie zijn daarom geen volledige beoordeling van luistervaardigheid.
- `assets/words/SOURCES.json` bevat 175 eerder of nieuw gecontroleerde woord-/zinbronvermeldingen, waaronder 34 lokale bestanden. `assets/alphabet/BRON.txt` vermeldt de alfabetbron. Licentievermelding: `assets/words/BRONNEN.txt`.
- `assets/words/AUDIO-STATUS.json` bevat de 398 unieke aangevraagde fragmenten (inclusief de 26 letters): 60 lokaal, 141 met bekende bron maar nog niet lokaal, en 197 waarvoor een passende bron nog niet is geverifieerd. De laatste groep is een zoeklijst, geen bewering dat voor ieder item een geschikte opname bestaat.
- 29 van de 120 nieuwe lessen hebben ten minste één lokaal fragment doordat bekende opnames worden hergebruikt. Volledige uitspraakdekking is dus nog een belangrijke open taak.
- Bij latere toevoeging van bestanden: verifieer de precieze uitspraak, herkomst en hergebruiklicentie; respecteer bronlimieten; sla op in `assets/words/`; vul `local` in `SOURCES.json` in; update `word-audio.js`, `BRONNEN.txt` en `AUDIO-STATUS.json`. Zodra `word-audio.js` naar een geldig lokaal bestand verwijst, wordt de audio automatisch actief in woordkaarten en luistervragen. Gebruik geen synthetische stem als vervanging.

**Audio-update 20 december 2026:** 13 extra bronpagina's met passende Nederlandse tekst, auteur en licentie gecontroleerd. De bronmetadata is opgeslagen; de opnames zelf konden niet worden gedownload (DNS-resolutie van upload.wikimedia.org mislukte). De actuele versie 3.0 bevat geen extra lokale opnames. Alle 60 bestaande MP3's zijn behouden en opnieuw technisch gedecodeerd. Nieuwe bronvermeldingen zijn nog niet op gehoor gecontroleerd en worden niet afgespeeld.

**Aanvullende audio-update 20 december 2026:** tien extra bronpagina’s met auteur, licentie, bestandslink en versiehistorie gecontroleerd: aankomst, aardappel, appel, auto, bed, vader, koffie, les, wij, datum. De bestanden konden niet worden opgehaald: DNS-resolutie van upload.wikimedia.org faalde opnieuw; een tweede downloadmogelijkheid leverde ook geen bestand. Geen nieuwe uitspraak op gehoor gecontroleerd. De 60 lokale MP3’s zijn behouden; 138 aanvullende bronvermeldingen zijn nog niet lokaal en 200 items hebben nog geen geverifieerde bron.

## Oefenen, toetsen en voortgang
De oefen- en lesquiz gebruiken dezelfde vragenpool, de quiz in willekeurige volgorde. In modules 13–15 zijn 29 interactieve zinsbouwopdrachten toegevoegd, waarvan 11 ook terugkomen in cumulatieve toetsen: klik de woorden in de juiste volgorde, verwijder een verkeerd gekozen woord en controleer de zin. Er zijn nu 1.345 vragenpoolitems, waarvan 934 op dit moment beschikbaar zijn met de lokale audio. De nieuwe zinsbouwvragen zijn geschreven oefeningen, geen extra luisteritems. Vanaf 80% is de les voltooid. De beste score blijft lokaal bewaard onder dezelfde sleutel als in eerdere versies, op hetzelfde domein en dezelfde browser. De laatste les per nieuwe module is een cumulatieve herhaling/eindquiz. Bij gebrek aan lokale audio blijft het een lees- en schrijfversie. Het programma doet geen automatische beoordeling van uitspraak, geen microfoonopname en geen live AI-gesprek. Studenten spreken de voorbeeldzinnen hardop of oefenen met een medestudent. Geen account, centrale opslag of externe analyse.

## Ontwerp en beheer
Desktop: 1000 × 500 CSS-pixels, zonder interne scrollbalken. De layout past de ruimte voor lange teksten aan. Mobiel: responsief, verticaal scrollen waar nodig. Het logo en sAAm zijn ongewijzigd overgenomen uit de goedgekeurde versie 3.0.

- `lessons.js`, `languages.js`, `module2.js`, `module3.js`: bestaande inhoud.
- `extra-data.js`, `modules4-15.js`: nieuwe inhoud, leerinstructies en oefeningen.
- `extra-lessons.txt`, `extra-gloss.txt`, `extra-titles.txt`, `extra-drills.txt`, `extra-order.txt`: bewerkbare brongegevens voor de nieuwe modules. Na wijzigingen genereert `python tools/build-content.py` het bestand `extra-data.js` opnieuw. Python is niet vereist om de website te gebruiken.
- `app.js`, `style.css`, `index.html`: interface, navigatie, toetslogica en lokale audio.
- `TESTVERSLAG.txt`: uitgevoerde technische controles en beperkingen.

Deze conceptmethode is nog niet door NT2-specialisten gevalideerd en is geen officiële taalniveautoets.

**Audio-update 03, 20 december 2026:** drie extra bronvermeldingen (april, februari, banaan) met auteur en licentie gecontroleerd in de Commons-index. Directe downloadlocaties zijn afgeleid van de bestandsnaam en nog niet getest; geen nieuwe opnames beluisterd. Hoofd, keuken en broer zijn alleen aanvullende zoekkandidaten (licenties nog niet gecontroleerd). De download van aangenaam mislukte opnieuw door DNS-resolutie; de tweede downloadmethode gaf eveneens geen bestand. Alle 60 MP3-bestanden zijn behouden. De actuele inventaris is 60 lokaal, 141 met bekende bron maar geen bestand en 197 nog zonder geverifieerde bron (398 totaal). Voor de vier ontbrekende zinnen uit module 1 is geen passende bron gevonden.

## Bulkimport 20 december 2026
De complete Nederlandse Lingua Libre-archiefbundel (Wayback-snapshot 2025-02-24) is opgehaald; 145 exacte overeenkomsten zijn geïmporteerd na controle van de individuele Commons-bronpagina, spreker en licentie. De volledige Shtooka-getallenbundel en de reeds ontvangen bruikbare fragmenten uit de Shtooka-woordenschat- en uitspraakarchieven zijn ook verwerkt. De Shtooka-opnames met metadata Creative Commons BY 3.0 U.S zijn met spreker, copyright en licentie vermeld; voor de oudere Commons-archiefopnames is de individuele bron en auteur gecontroleerd. De overige bronarchieven waren nog niet volledig binnen. Geen synthetische stem; de geïmporteerde opnames zijn technisch gecontroleerd maar nog niet afzonderlijk op gehoor beoordeeld.

De archieven en hun individuele bestanden zijn vermeld in SOURCES.json/BRONNEN.txt; het oorspronkelijke archiefbestand is niet in de website opgenomen. `tools/import-shtooka.py` ondersteunt het verder selecteren van ontbrekende woorden uit lokaal gedownloade Shtooka-tararchieven.

## Niet-commercieel onderwijs – specifieke opnames
Op verzoek en met bevestiging van Peter is TAAIent uitsluitend voor niet-commercieel onderwijs bedoeld. Vijf Tatoeba-opnames (ik leer, ik lees, ik slaap, jij bent, tot morgen) hebben CC BY-NC 4.0; bij verspreiding en hergebruik gelden de afzonderlijke audiolicenties, inclusief het verbod op commercieel gebruik van deze vijf bestanden. De auteurs rose_d en PaulP zijn vermeld in SOURCES.json en BRONNEN.txt. De overige bronlicenties blijven ongewijzigd. De bestanden zijn echt menselijk opgenomen, bron en transcript komen uit de Tatoeba-export.

De lijst INSPREEKLIJST.txt bevat fragmenten waarvoor nog geen vereiste bron is gevonden. Geen synthetische stem of kunstmatige samenvoeging van woorden.

## Actuele audio-update
325 van 398 unieke menselijke fragmenten lokaal; 57 bronvermeldingen zonder lokaal bestand; 16 fragmenten zonder geverifieerde bron. Geen TTS, geen externe streaming. Nieuwe bestanden zijn gedownload en technisch gecontroleerd; uitspraak nog niet onafhankelijk op gehoor gecontroleerd. De oudere aantallen hierboven beschrijven voorgaande tussenversies.

## Module 02 – extra praktijksituaties
Alle acht bestaande lessen hebben een extra dialoogpagina met sAAm en de student, met ondersteuning in de 13 talen. Oefen beide rollen met een klasgenoot. Er zijn 17 nieuwe vragen, waaronder acht woordvolgorde-opdrachten. De bestaande lesnummers en scores blijven behouden. De dialoog gebruikt uitsluitend passende, reeds aanwezige menselijke opnames: 17 van de 26 spreekbeurten hebben audio; de andere negen zijn lees- en spreekoefeningen zonder opname. Er is geen automatische uitspraakbeoordeling toegevoegd. Deze update bevat uitsluitend de gewijzigde bestanden; pak deze over de bestaande 4.1-versie uit.

## Versie 4.2 – praktijk en uitspraak (20 december 2026)
Modules 3–15 zijn uitgebreid: elk van de 128 bestaande lessen heeft één extra praktijkpagina en twee nieuwe quizvragen, inclusief woordvolgorde waar dat passend is. Module 1 en de acht nieuwe gesprekken van module 2 blijven behouden; 146 lessen in totaal. De praktijksituaties en antwoorden zijn bewust in het Nederlands. De algemene praktijkinstructie en vraagtypen zijn in alle 13 talen beschikbaar; de bestaande meertalige woordenkaarten blijven behouden. De grotere letters zijn geïntegreerd. Het nieuwe runtimebestand practice-all.js bevat de praktijksituaties.

12 extra menselijke MP3-opnames toegevoegd: dankjewel, Denemarken, docent, dokter, donkergroen, douche, euro, formulier, geen probleem, goedemiddag, gram en hoe heet u. De eerste elf zijn via de bestaande Wikimedia-bronnen opgehaald en technisch geconverteerd. Wikimedia gaf daarna HTTP 429 met Retry-After: 600; de downloadronde is gestopt. De laatste opname is een exact Tatoeba-exportmatch met CC BY-NC-ND 3.0, waarvan de oorspronkelijke MP3 ongewijzigd is opgenomen. Andere Tatoeba-matches (pardon, lees) gaven HTTP 404. De bronvermeldingen staan in SOURCES.json en BRONNEN.txt.

Actueel: 325/398 unieke fragmenten lokaal (inclusief 26 alfabetletters); 57 bronvermeldingen zonder bestand en 16 fragmenten zonder geverifieerde bron. NOG-TE-DOWNLOADEN.txt bevat de resterende inventaris. Geen TTS, geen kunstmatig samengestelde spraak en geen externe streaming. Opnames niet afzonderlijk op gehoor gecontroleerd. De extra praktijkpagina's hergebruiken bestaande audio; nieuwe Nederlandse contextzinnen zijn tekst-only. De vertalingen en didactische inhoud blijven conceptmateriaal, niet onafhankelijk gevalideerd.

Voor deze update: pak de ZIP uit en upload met behoud van de mappenstructuur naar de bestaande repository taalent. Alleen gewijzigde en nieuwe bestanden zijn opgenomen. De ZIP bevat niet opnieuw alle bestaande lessen en audiobestanden. De inhoud wordt door index.html met cacheversie 4.2-praktijk1 geladen.
