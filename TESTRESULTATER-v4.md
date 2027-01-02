# Testresultater v4.0 – 02.01.2027

- node test-v2-data.cjs: PASS. 33 økter, 231 tidligere spørsmål, 147 emneutfall og tidligere migrering i simulert DOM.
- node test-v3.cjs: PASS. 7 emner, 33 fordypninger, bibliotek, søk, LCC, case, prosjekt, historiske spørsmål og lokal progresjon i simulert DOM.
- node test-v4.cjs: PASS. Leser skriptlisten i faktisk v4-index. 33 moduloversikter, 133 kapittelvisninger med 3 spørsmål, 33 arbeidskrav med 15 nummererte spørsmål, 7 emneprøver og 7 bibliotekvisninger. Tester korrekt flervalg, lagring, lest/egenvurdert/gjennomført, at ufullstendige moduler ikke markeres fullført, at endrede svar fjerner fullførtmarkering, søketreff i nytt fagstoff, migrering av v3-notater og tidligere markeringer.
- node --check på kurs-v4.js, v4-ui.js og v4-shared-ui.js: PASS.
- python build-content-v4.py: PASS. Alle 33 moduler har minst to nye kapitler med tre fagavsnitt eller mer og tre spørsmål per kapittel, ett case og fem caseoppgaver.
- python build-publish.py: PASS. Selvstendig HTML generert.
- Lokal Chromium-oppstart feilet fordi /usr/lib/chromium/chromium mangler. Simulert DOM er ikke det samme som full nettleser- eller tilgjengelighetstest. Live kontroll utføres hvis publisering lykkes.
- Beregningskontroll: budsjett, pris/volum, EV/PV/AC, kapasitets-, energi-, renholds-, nåverdi- og LCC-eksemplene er øvingsregnestykker med oppgitte premisser. Ikke en sertifisert fagfellevurdering.
- Ikke utført: omfattende manuell testing av alle 133 sider i fysisk nettleser, alle eksport/import-varianter, norsk talesyntese, skjermleser og alle mobilbredder.
