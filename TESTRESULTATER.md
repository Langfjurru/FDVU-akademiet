# Verifikasjon 27.12.2026

| Test | Resultat |
|---|---|
| Emnefordeling | Bestått: 7 emner, 60 stp. |
| Øktstruktur | Bestått: 33 økter, 165 spørsmål, tidsanslag, kilder, mål, forklaringer og fordypningsoppgaver. |
| Emneutfall | Bestått: 147 parafraserte utfall, alle koblet til minst én økt. Dette er strukturell dekningskontroll, ikke faglig godkjenning. |
| Kilde- og ressurslenker | Program og emnebeskrivelser verifisert via nettinnhenting. De 36 opprinnelige nettsidene i kildeoversikten åpnet i kildeverktøy; ny vern-/bokreferanser kontrollert separat. Ingen dokumentert garanti for senere tilgjengelighet. |
| Relative filstier | Bestått: HTTP-test fra /FDVU-akademiet/; index.html og 14 relative ressurser/datalenker returnerte 200. |
| Quiz og fremdrift | Bestått i Node med simulert DOM/localStorage: alle øktvisninger og prøver, rette flervalg, skrive og serialisere svar, fullføre økt, simulert reload og fortsett, import/reset og avvise ugyldig import; 147 matriserader, LCC-beregning. |
| Faktisk nettleser, tastatur og visuell mobiltest | **Ikke gjennomført**: lokal Chromium mangler den kjørbare binærfilen og den eksterne nettleseren tillot ikke åpning av lokal fil. HTML har radio/fieldset/legend, tekstområder, responsive CSS, synlig fokus og menytast; dette er ikke en full tilgjengelighets- eller nettleserverifisering. |
| Publisering | Ikke utført etter brukerens ønske. |

Kjør tester fra prosjektmappen:

```bash
node tests/content-test.cjs
node tests/logic-test.cjs
```

Full nettlesertest (krever Node, Playwright og fungerende Chromium):

1. Start testserver fra **mappen over** FDVU-akademiet: `python -m http.server 8765`.
2. Installer Playwright i et egnet utviklingsmiljø (f.eks. `npm install --no-save playwright` og `npx playwright install chromium`).
3. Sett miljøvariabelen `CHROMIUM_PATH` hvis en annen Chromium-binær skal brukes; nettadressen kan tilpasses med `TEST_URL`. Kjør `node tests/browser-test.cjs` i prosjektet. Testen sjekker quiz, reload, eksport/import, reset, dekningsmatrise, LCC, prosjektrubrikk, lokale filer, mobilbredde og tastatur.
4. Kontroller skjermbilder/visning også manuelt i Chrome/Edge og mobilnettleser før publisering.

Det var ikke mulig å bekrefte nettleserens faktiske lokale lagring eller visuelt resultat i dette miljøet. Simulert lokal lagring og ren kodelogikk bestod.
