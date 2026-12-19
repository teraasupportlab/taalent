# TAAIent – Nederlands leren met sAAm
Samen woorden, samen verder.

## GitHub Pages
1. Maak de repository `TAAIent` aan bij teraasupportlab.
2. Pak de ZIP uit en upload alle bestanden (incl. assets-map) direct in de hoofdmap van de repository.
3. Kies Settings → Pages → Deploy from a branch → main → / (root) → Save.
4. Open https://teraasupportlab.github.io/TAAIent/ zodra Pages gepubliceerd is.

## Versie 1.0
- Vier ondersteuningstalen: Nederlands, Oekraïens, Arabisch en Engels. Doeltaal: Nederlands.
- 15 modulekaarten; module 1 heeft 10 lessen met uitleg, Nederlandse voorleesvoorbeelden, nazeggen, oefeningen, toets en voortgang.
- Modules 2–15 zijn nog niet uitgewerkt.
- De oefeningen en toets gebruiken dezelfde vragenpool, de toets in willekeurige volgorde. De toets geeft feedback per vraag. Vanaf 80% is de les voltooid; beste score blijft lokaal bewaard.
- Voor uitspraak gebruikt deze versie de Web Speech API met een Nederlandse stem op het apparaat. Bij ontbreken van een stem verschijnt een melding. Spreken gebeurt door zelf nazeggen; geen uitspraakbeoordeling of microfoonopname.
- Voortgang staat in localStorage, alleen op het gebruikte apparaat en in dezelfde browser. Geen account, centrale opslag of externe analyse.
- Desktop: 1000 × 500 CSS-pixels. Mobiel: responsief, verticaal scrollen waar nodig.
- sAAm: goedgekeurde groene conceptafbeelding. Ter AA-logo: overgenomen uit de eerder bestaande Ter AA-startpagina.
- Prototype: inhoud, vertalingen, uitspraak en toetsvorm laten valideren door een NT2-docent voordat de methode als formeel onderwijs of beoordeling wordt ingezet. Niet bedoeld als officiële taalniveautoets.

## Bestanden
index.html – interface
style.css – vormgeving
lessons.js – module- en lesinhoud
app.js – navigatie, audio, oefeningen, toets en opslag
assets/ – sAAm en Ter AA-logo

## Versie 1.1 – 13 ondersteuningstalen
De taalkeuze is in het startscherm, het hoofdmenu en in de kopbalk beschikbaar.
Nederlands, Oekraïens, Arabisch, Engels, Pools, Turks, Somalisch, Tigrinya, Dari, Perzisch, Spaans, Darija (Marokkaans-Arabisch) en Deens.
De uitleg, bediening, woordbetekenissen en vragen in module 1 zijn uitgebreid. De nieuwe vertalingen zijn conceptvertalingen en moeten door moedertaalsprekers en een NT2-docent worden nagekeken.
Voortgang blijft behouden bij een taalwissel en bij een update vanuit versie 1.0, mits hetzelfde websiteadres en dezelfde browser worden gebruikt.

## Versie 1.2 – Schone welkomstafbeelding
De tekstballon, oude menukaarten en koptekst zijn verwijderd uit de afbeelding van sAAm. De robot heeft een eigen portret zonder ingebedde interface. Alle dertien ondersteuningstalen en voortgang uit 1.1 blijven behouden.

## Versie 1.3 – Uitspraak alfabet
Alle alfabetletters in les 01.02 worden afgespeeld vanuit 26 vaste MP3-opnames, ook bij luisteren en langzaam afspelen en bij de toetsvragen. De overige woorden worden nog via de Nederlandse browserstem uitgesproken. In les 01.03 wordt de klinker in een voorbeeldwoord afgespeeld in plaats van als losse letternaam.
Opname: Jcwf, Wikimedia Commons, CC BY-SA 4.0, verknipt in 26 clips. Meer info: assets/alphabet/BRON.txt.

## Versie 1.4 – Grotere leskaarten
Letters, voorbeeldwoorden, pictogrammen en antwoordopties hebben grotere afmetingen in alle lessen. De bestaande, goedgekeurde alfabetopnames uit 1.3 zijn ongewijzigd.

## Versie 1.5 – Uitspraak voorbeeldwoorden
55 menselijke Nederlandse opnames (54 losse woorden plus “dank je”) zijn gekoppeld aan de leskaarten, alle luistervragen en het groepsgewijs afspelen. De uitspraak van het alfabet (26 lokale MP3's) is ongewijzigd. Normaal en langzaam afspelen gebruiken dezelfde bronopname, met behoud van toonhoogte.
11 woordopnames worden lokaal meegeleverd; 44 worden online afgespeeld vanaf hun rechtstreekse Wikimedia Commons-bestandsadres, vanwege een tijdelijke downloadlimiet bij die bron. Deze 44 vereisen internet en toegang tot Wikimedia. Bij afspeelfouten verschijnt een foutmelding; er wordt voor deze woorden niet teruggevallen op de browserstem. De vier eigen voorbeeldzinnen (“Ik ben sAAm”, “Ik lees”, “Ik leer”, “Ik leer Nederlands”) zijn nog browserstem omdat geen passende menselijke opname is gevonden.
Herkomst en licentie per woord: assets/words/BRONNEN.txt en SOURCES.json. De bronnen zijn met de Commons API gecontroleerd; de lokale MP3's zijn technisch decodeerbaar. Online afspelen en uitspraak moeten nog in de browser worden beoordeeld.
