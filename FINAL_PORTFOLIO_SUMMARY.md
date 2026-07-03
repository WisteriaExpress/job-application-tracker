# Job Application Tracker - finalny opis portfolio
## Nazwa projektu

Job Application Tracker

## Typ projektu

Dashboard frontendowy / aplikacja rekrutacyjna / projekt portfolio.

## Aktualna wersja

```text
JAT_v0.1_STATIC_FILTER_DASHBOARD_WORKS_IN_BROWSER
```

## Krótki opis

Job Application Tracker to aplikacja do śledzenia zgłoszeń o pracę, statusów rekrutacji, priorytetów, notatek i następnych kroków.

Projekt został przygotowany jako praktyczny element portfolio pod nowe CV i wyprawkę rekrutacyjną.

## Problem

Podczas szukania pracy łatwo stracić kontrolę nad procesem.

Kandydat musi pamiętać:

- gdzie wysłał CV
- jaki jest status zgłoszenia
- gdzie czeka na odpowiedź
- gdzie ma rozmowę
- gdzie dostał zadanie
- gdzie warto zrobić follow-up
- które zgłoszenia są najważniejsze

## Rozwiązanie

Job Application Tracker porządkuje cały proces w jednym dashboardzie.

Aplikacja pokazuje:

- listę zgłoszeń
- statusy
- statystyki
- aktywne procesy
- priorytety
- następne kroki
- notatki
- filtrowanie po statusie

## Technologie

- Next.js
- React
- TypeScript
- CSS
- Turbopack

## Główne pliki

```text
app/page.tsx
app/globals.css
app/layout.tsx
```

## Najważniejsze funkcje

1. Lista aplikacji o pracę.
2. Filtrowanie po statusie.
3. Statystyki procesu.
4. Kolorowe statusy.
5. Priorytety.
6. Następny krok dla każdej aplikacji.
7. Notatki.
8. Responsywny dashboard.
9. Typowane dane aplikacji.
10. Czytelny UI do screenshotów.

## Najważniejsza logika

Aplikacja wykonuje prosty przepływ:

```text
status filter -> filtered applications -> dashboard render
```

## Wartość dla portfolio

| Obszar | Wartość |
|---|---|
| React | useState, useMemo, dynamiczne filtrowanie |
| TypeScript | typy statusów i danych |
| UI | dashboard, karty, statystyki |
| Logika | filtrowanie i liczenie metryk |
| Produkt | realny problem rekrutacyjny |
| CV | projekt bezpośrednio wspiera szukanie pracy |

## Opis do CV

Job Application Tracker - dashboard rekrutacyjny w Next.js, React i TypeScript do śledzenia aplikacji o pracę. Projekt zawiera filtrowanie po statusie, statystyki, priorytety, notatki, następne kroki oraz responsywny interfejs.

## Opis do GitHuba

Job application tracking dashboard built with Next.js, React and TypeScript. The app filters applications by recruitment status and displays priorities, notes, next steps and process statistics.

## Opis na LinkedIn

Zbudowałam Job Application Tracker - małą aplikację portfolio w Next.js, React i TypeScript. To dashboard do śledzenia aplikacji o pracę, statusów rekrutacji, priorytetów i następnych kroków. Projekt pokazuje pracę ze stanem, filtrowanie danych, typowanie w TypeScript i czytelny UI dashboardowy.

## Krótki pitch

Dashboard, który pomaga zapanować nad procesem wysyłania CV i śledzenia aplikacji o pracę.

## Najlepsze zdanie na rozmowę

Ten projekt jest bezpośrednio związany z moim celem rekrutacyjnym: zbudowałam narzędzie, które pomaga śledzić aplikacje o pracę, statusy, następne kroki i priorytety.

## Rekomendowane screenshoty

```text
screenshots/job-application-tracker-dashboard.png
screenshots/job-application-tracker-filter.png
screenshots/job-application-tracker-cards.png
```

## Możliwe dalsze rozwijanie

- formularz dodawania aplikacji
- localStorage
- edycja zgłoszeń
- usuwanie zgłoszeń
- filtrowanie po priorytecie
- sortowanie po dacie
- eksport do Markdown
- widok szczegółów aplikacji
- statystyki tygodniowe

## Finalny status

```text
Projekt 004 - Job Application Tracker v0.1 - działające MVP portfolio.
```