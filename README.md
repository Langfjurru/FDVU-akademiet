# FDVU-akademiet v4.0 – Fagstudium

[Åpne akademiet på GitHub Pages](https://langfjurru.github.io/FDVU-akademiet/)

Et selvstendig, norskspråklig selvstudium inspirert av [studieplan FTB08N](https://studiekatalog.edutorium.no/fagskolen-innlandet/nb/program/FTB08N/2026-host), kontrollert 02.01.2027. De sju emnene i påbygget er beholdt. Ikke akkreditert eller godkjent av fagskolen.

## Nytt i v4.0

* 33 moduler, 133 leseøkter: 66 tidligere grunn-/fordypningsøkter omorganisert og 67 nye fagkapitler med forklarende avsnitt, metoder og regneeksempler.
* 399 plasserte kapittelspørsmål (3 per leseøkt), inklusive 201 nye.
* 33 avsluttende arbeidskrav à 15 delspørsmål (495 plasserte spørsmål). Hvert krav består av teori, anvendelse, analyse og et nytt, tilpasset praktisk case med 5 deloppgaver. De 330 tidligere spørsmålene gjenbrukes i arbeidskravene; de 7 emneprøvene beholdes.
* Lest, kunnskapssjekk, egenvurdert arbeidskrav og fullført modul er adskilt. Flervalg rettes, fritekst vurderes selv. Gå fritt tilbake til fagstoffet; åpning alene gir ingen fullføring.
* Lokal lagring, eksport/import, eksport av enkeltarbeidskrav, lesetilpasninger, opplesing (nettleseravhengig), faglig søk, notater og bokmerker.
* Fagstoff om bl.a. økonomi, areal, tekniske systemer, energiledelse, BIM/IFC–FDV, vedlikehold, prosjektstyring, og praktisk hovedprosjekt.

## Innhold i tall

| Emne | Moduler | Ord v3 | Nye ord | Ord v4 | Leseøkter | Arbeidskravspørsmål |
|---|---:|---:|---:|---:|---:|---:|
| LØM-emnet | 6 | 4 004 | 2 668 | 6 672 | 24 | 90 |
| Forvaltning av eiendom | 5 | 3 276 | 1 687 | 4 963 | 20 | 75 |
| Drift av eiendom | 4 | 2 576 | 1 786 | 4 362 | 17 | 60 |
| Kommunikasjon 2 | 4 | 2 574 | 1 224 | 3 798 | 16 | 60 |
| Vedlikehold og rehabilitering av eiendom | 5 | 3 370 | 1 567 | 4 937 | 20 | 75 |
| Utvikling av eiendom | 5 | 3 155 | 1 434 | 4 589 | 20 | 75 |
| Hovedprosjekt | 4 | 2 603 | 1 180 | 3 783 | 16 | 60 |
| Totalt | 33 | 21 558 | 11 546 | 33 104 | 133 | 495 |

Ord er telt i fagavsnitt og gjennomarbeidede eksempler som inngår i v4-leseløpet. Overskrifter, begrepslister, spørsmål, svar, navigasjon, kildehenvisningslister og caseoppgavetekst er utelatt. V3-sammenligningen benytter samme oppregning av tidligere tekst som i v4-leseløpet; eksisterende overlapp mellom grunn- og fordypningsstoff er ikke deduplisert. Tallene er målt med test-v4.cjs. Totalt +53,6 % sammenlignbar lesetekst. V4 har 70 registrerte supplerende/plan-kilder mot 67 i v3 (3 nye).

| Målepunkt | v3.0 | v4.0 |
|---|---:|---:|
| Emner | 7 | 7 |
| Moduler/temaøkter | 33 | 33 |
| Hovedlesevisninger | 66 | 133 |
| Øvingsspørsmål (unike, ekskl. gjenbruk i prøve) | 330 | 696 |
| Korte emneprøver | 7 | 7 |
| Avsluttende modulkrav (15 delspørsmål) | 0 | 33 |
| Nye integrerte case i arbeidskrav | 0 | 33 |
| Registrerte kilder | 67 | 70 |
| Anslått samlet aktiv selvstudietid | 16–35 t | 53–108 t |

Studietid er en illustrativ beregning: 120 ord/min, 2–5 min per kort kontrollspørsmål, 60–120 min per arbeidskrav og 20–35 min per emneprøve. Ekstern lesing, repetisjon, lengre praksis og hovedprosjekt kommer i tillegg. Ikke fagskolens normerte timeverk.

## Publisering og bygging

Dette prosjektet kan kjøres helt statisk. Kjør `python -m http.server 8000` fra prosjektmappen, og åpne http://localhost:8000. Kjør `python build-content-v4.py` etter endringer i tekstfilene under fagstoff-v4/. Du kan deretter kjøre `python build-publish.py` for å generere `dist/index.html` med alle skript, tekster og stilark innebygd. Publiser denne som rotens index.html på eksisterende GitHub Pages; behold de opprinnelige datafilene. Alternativt publiser hele den modulære prosjektmappen på GitHub Pages.

Den modulære ZIP-kildekoden inneholder fagstoff-v4/ (redigerbar tekst og generert JS), v4-ui.js, v4-shared-ui.js, kurs-v4.js, kurs-v4.css, byggeskript, automatiske tester, stats og dokumentasjon. V2- og v3-kildekode er beholdt i sikkerhetskopien.

Test: `node test-v2-data.cjs`, `node test-v3.cjs`, `node test-v4.cjs`. Se TESTRESULTATER-v4.md.

## Fremdrift

V3-lagringen med nøkkelen fdvu-akademiet-ftb08n-v1 er kompatibel. Nye kapittel- og arbeidskrav-ID-er har separat progresjon; gamle svar er tilgjengelige via «Tidligere økter» på hver modul. Eksport/import inkluderer gamle og nye svar, markeringer, egenvurdering, notater og bokmerker. Lokale svar synkroniseres ikke og kan forsvinne ved sletting av nettleserdata. Eksporter regelmessig. Ikke legg sensitive data i kursbesvarelser.

## Faglig avgrensning og videre arbeid

V4 er en gjennomført faglig og pedagogisk oppgradering på alle 33 temaer. Ambisjonen i utviklingsbriefen om 3 000–6 000 ord **per tema** og 6–10 kapitler per modul er ikke nådd: her er 4–5 leseøkter per tema, og 33 104 ord samlet. Det gjenstår ytterligere innholdsfordypning, flere oppgavetyper (bl.a. flervalg med flere riktige alternativer) og fagfellevurdering. Alle emner har nå en sammenhengende studievei og arbeidskrav. Fagteksten er egenprodusert; standardtekster er ikke kopiert. Kontroll av utvalgte offentlige kilder er dokumentert i KILDEKONTROLL-v4.md, men alle eksisterende lenker og standardutgaver er ikke re-verifisert, og lisenspliktig fulltekst er ikke lest. Oppgaver er fiktive øvinger og erstatter ikke kvalifisert fagvurdering.
