# Job Application Tracker

Job Application Tracker to mała aplikacja portfolio do śledzenia aplikacji o pracę, statusów rekrutacji, następnych kroków, priorytetów i notatek.

Projekt został przygotowany jako praktyczny dashboard frontendowy wspierający proces szukania pracy i budowania nowego CV.

## Aktualny status

```text
JAT_v0.1_STATIC_FILTER_DASHBOARD_WORKS_IN_BROWSER
```

Status:

```text
Dzialajace MVP portfolio
```

## Cel projektu

Celem projektu jest pokazanie małej, praktycznej aplikacji, która rozwiązuje realny problem: organizowanie zgłoszeń rekrutacyjnych.

Projekt jest częścią serii aplikacji portfolio budowanych pod:

- nowe CV
- GitHub
- LinkedIn
- rozmowy rekrutacyjne
- pełną wyprawkę do szukania pracy

## Główne funkcje

- dashboard aplikacji o pracę
- lista zgłoszeń rekrutacyjnych
- statusy procesu
- filtrowanie po statusie
- statystyki
- priorytety
- następny krok dla każdej aplikacji
- notatki rekrutacyjne
- responsywny layout
- stabilny build produkcyjny

## Statusy

Aplikacja obsługuje statusy:

```text
Planned
Applied
Interview
Task
Rejected
Offer
```

## Technologie

- Next.js
- React
- TypeScript
- CSS
- Turbopack

## Struktura projektu

```text
app/
├── globals.css
├── layout.tsx
└── page.tsx
```

## Uruchomienie lokalne

```bash
npm install
npm run dev
```

Adres lokalny:

```text
http://localhost:3000
```

## Build produkcyjny

```bash
npm run build
```

## Co pokazuje projekt

| Obszar | Co pokazuje |
|---|---|
| React | stan aplikacji i filtrowanie |
| TypeScript | typy statusów i danych aplikacji |
| UI | dashboard, karty, statystyki |
| Logika | filtrowanie po statusie i liczenie metryk |
| Produkt | realny problem związany z rekrutacją |
| Portfolio | projekt bezpośrednio wspierający nowe CV |

## Decyzje projektowe

Projekt jest celowo mały i statyczny.

Wersja v0.1 nie używa backendu ani bazy danych, ponieważ celem MVP jest pokazanie:

- czytelnego UI
- pracy ze stanem
- filtrowania danych
- struktury informacji
- praktycznego zastosowania
- stabilnego builda

## Możliwe dalsze rozwijanie

- dodanie formularza nowej aplikacji
- zapis danych w localStorage
- edycja zgłoszeń
- usuwanie zgłoszeń
- sortowanie po dacie
- filtrowanie po priorytecie
- eksport listy aplikacji
- statystyki tygodniowe
- widok szczegółów zgłoszenia

## Autorstwo

Projekt przygotowany jako część portfolio budowanego pod nowe CV i wyprawkę rekrutacyjną.