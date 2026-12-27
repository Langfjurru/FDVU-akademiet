# FDVU-akademiet

Et uavhengig, norskspråklig forberedende selvstudium for Fagskolen Innlandets FDVU-ingeniør (FTB08N), basert på påbygget på 60 studiepoeng i studieplanen for høst 2026, kontrollert 27.12.2026. Ikke et offisielt kurs, studietilbud eller formell vurdering.

## Innhold

- 7 emner, 33 økter på 30–40 minutter, 165 øvingsspørsmål og 7 emneprøver med gjenbruk av spørsmål fra flere økter.
- Egen kursoversikt, kobling til alle nummererte emneutfall (kortform), fiktiv campuscase og hovedprosjekt.
- Åpne svar egenvurderes, flervalg rettes automatisk. Fullføring merkes av studenten.
- Fremdrift, siste økt/prøve, quizsvar og resultater i localStorage. Eksport/import som JSON. Egenvurderingsscore for hovedprosjektet er en midlertidig kalkulator; last ned CSV for varig skjema.
- Ingen pålogging, eksterne skript, database, telemetri eller backend. Kilder på eksterne nettsteder åpnes ved klikk.
- Skolens 60 studiepoeng er normert til 1 560 timer: dette er et **komprimert forberedende selvstudium**, ikke erstatning for en full utdanning. Korte økter, lenket fordypning og caseoppgaver er grunnlag for videre arbeid.

## Test lokalt

Pakk ut ZIP-filen og åpne mappen `FDVU-akademiet`. Nettstedet er statiske HTML-, CSS- og JS-filer og kan åpnes direkte, men nettleserens lagringsregler for file:// kan variere. Anbefalt test:

```bash
cd FDVU-akademiet
python -m http.server 8000
```

Åpne http://localhost:8000/ og start en økt. Svar, rett, marker fullført og last siden på nytt. Eksporter og importer under Fremdrift. For å teste en undermappe, start server fra mappen over FDVU-akademiet, og åpne http://localhost:8000/FDVU-akademiet/.

## Publiser på GitHub Pages

1. Opprett eller velg et GitHub-repo, eksempelvis `FDVU-akademiet`.
2. Legg **innholdet** i denne mappen i repoets rot (inkludert `index.html`, `.nojekyll`, `assets/`, `emner/`, `data/` og `README.md`). Ikke legg en ekstra mappenivå rundt startfilen dersom du vil ha nettstedet i repoets rot.
3. Commit og push til `main`.
4. I repoet, gå til **Settings → Pages**. Under **Build and deployment** velger du **Deploy from a branch**.
5. Velg `main` og `/(root)`, klikk **Save**. GitHub viser nettadressen når publiseringen har gått gjennom. Den vil normalt være `https://<brukernavn>.github.io/<repo>/`.
6. Gå til adressen, test én økt og eksporter/importer fremdrift. Relative stier og fragmentbasert navigasjon fungerer også i en undermappe på et eksisterende Pages-nettsted.
7. For oppdatering: endre filer under `emner/` eller `assets/`, commit og push på samme gren.

Offisiell veiledning (kontrollert 27.12.2026): https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Filstruktur

- `index.html`: startside med semantisk HTML og relativ sti.
- `assets/style.css`, `assets/app.js`: visning, navigasjon, lagring, retting, dekningsmatrise og case.
- `emner/01-lom.js` … `07-hovedprosjekt.js`: emneinnhold, parafraserte læringsutbytter og quiz.
- `data/kilder.js`: lenket kildeoversikt og felles datamodell.
- `data/campus.json`, `data/lcc.csv`: fiktivt datagrunnlag for øving.
- `data/oppgavemal.md`, `data/vurderingsskjema.csv`: prosjektarbeid.
- `tests/`: kontroll av kursdata og nettlesertest (Node + Playwright, ikke nødvendig for nettstedet).
- `KILDEKONTROLL.md`: kildegrunnlag og begrensninger.
- `TESTRESULTATER.md`: testresultater.

## Fremdrift og personvern

Data lagres i nettleseren per origin (domene, protokoll og port). LocalStorage er ikke backup, og inkognitomodus, blokkert lagring eller sletting av nettstedsdata kan fjerne fremdriften. Bruk eksport før flytting eller bytte av nettleser. Import validerer format og ber om bekreftelse før den erstatter lokale data. JSON kan inneholde fritekstsvar; del den ikke offentlig. Legg aldri reelle NTNU-data, personopplysninger eller interne dokumenter i et offentlig repo. GitHub Pages er offentlig med mindre konfigurasjon/plan gir annet.

## Kildestatus

Se Kilder i nettstedet: siste detaljerte programplan er høst 2026 selv om utdanningssiden viser ny oppstart høst 2027. Hovedprosjekt bruker sist tilgjengelige emnebeskrivelse, høst 2023. De offentlig lesbare pensumdelene har ikke fullstendig detaljerte boklister/kapitler for alle emner. Ikke kjøp litteratur på grunnlag av uverifisert utgave. Åpne supplerende lesekilder er merket, og standarder krever vanligvis særskilt tilgang. Regelverk kan endre seg. Ingen faktisk prosjektbeslutning bør tas alene på bakgrunn av kurscasen.
