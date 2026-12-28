# FDVU-akademiet v3.0 – Faglig fordypning

[Åpne kurset på GitHub Pages](https://langfjurru.github.io/FDVU-akademiet/)

Et uavhengig, norskspråklig forberedende selvstudium for Fagskolen Innlandets FDVU-ingeniør (FTB08N). Grunnlaget er påbygget på 60 studiepoeng i studieplanen for høsten 2026, kontrollert 28.12.2026. Kurset er ikke et offisielt studietilbud eller en formell vurdering.

## Nytt i v3.0

- Alle syv emner: 33 opprinnelige grunnøkter og 33 nye fordypningsøkter, med tre nivåer for faglig progresjon.
- 99 nye fagseksjoner og 99 nye oppgaver med begrunnede svar. Opprinnelige økter og emneprøver beholdes.
- Utvidet fagbibliotek med kildehenvisninger, tilgangsmerking og supplerende lesestoff; søk, ordliste, repetisjon, notater og bokmerker.
- Gjennomgående fiktive campusbygg, datasett, regneeksempler og beslutningsgrunnlag for hovedprosjekt.
- Klarspråk, korte avsnitt, lesetilpasning, tastaturnavigasjon og mobiltilpasset layout.
- Lokal lagring av progresjon og eksport/import. Opprinnelige økt- og prøve-ID-er er beholdt. Ingen konto eller sentral lagring av svar.

## Publisert utgave

Denne grenen publiserer en ferdig generert, selvstendig index.html med v3-koden og kurskapitlene innebygget. De opprinnelige datafilene under data/ brukes fortsatt til nedlastinger. Kildekode i assets/, emner/ og tests/ samt de tidligere kilde- og testrapportene er historiske. Den nye modulære kildekoden, byggeskriptet, utvidede datafiler og testene følger den separate v3 ZIP-sikkerhetskopien.

## Lokal test og publisering

Klon eller last ned repositoriet. Kjør     python -m http.server 8000

Åpne http://localhost:8000/. Ved GitHub Pages velger du Settings → Pages → Deploy from a branch → main → /(root). Se [GitHubs offisielle veiledning](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

Den modulære v3-pakken inneholder egne automatiske tester for kursdata, ID-er, oppgaver og versjonskompatibilitet. Begge testene (test-v2-data.cjs og test-v3.cjs) besto før publisering.

## Faglig avgrensning

Kurset gir et faglig forarbeid, men erstatter ikke den normerte utdanningen, undervisning, pensumlitteratur, formelle vurderinger eller profesjonell faglig kvalitetssikring. Se fagbiblioteket og kildebeskrivelsene i kurset. KILDEKONTROLL.md i denne grenen gjelder den opprinnelige kursversjonen; oppdatert kontroll følger den modulære v3-pakken. Fiktive tall og bygg benyttes i kursoppgavene.
