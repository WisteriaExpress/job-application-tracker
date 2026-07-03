# Job Application Tracker - opis portfolio

## Nazwa projektu

Job Application Tracker

## Typ projektu

Dashboard frontendowy / aplikacja rekrutacyjna / projekt portfolio.

## Krótki opis

Job Application Tracker to aplikacja do śledzenia zgłoszeń o pracę. Użytkownik widzi listę aplikacji, ich statusy, priorytety, następne kroki i notatki.

Projekt został przygotowany jako praktyczne narzędzie portfolio bezpośrednio powiązane z procesem szukania pracy.

## Cel portfolio

Projekt pokazuje umiejętność zbudowania czytelnej aplikacji typu dashboard.

W porównaniu do wcześniejszych projektów portfolio pokazuje szczególnie:

- filtrowanie danych
- pracę ze stanem
- strukturę statusów
- dashboard rekrutacyjny
- statystyki
- karty danych
- praktyczne myślenie produktowe

## Problem

Podczas szukania pracy łatwo zgubić informacje:

- gdzie wysłano CV
- jaki jest status zgłoszenia
- co trzeba zrobić dalej
- które zgłoszenia są najważniejsze
- które procesy są aktywne
- gdzie warto zrobić follow-up

## Rozwiązanie

Job Application Tracker porządkuje te informacje w jednym dashboardzie.

Aplikacja pokazuje:

- łączną liczbę aplikacji
- liczbę aktywnych procesów
- liczbę aplikacji wysokiego priorytetu
- liczbę ofert
- filtr po statusach
- listę zgłoszeń
- następne kroki
- notatki do każdej aplikacji

## Zakres wersji v0.1

Aktualna wersja:

```text
JAT_v0.1_STATIC_FILTER_DASHBOARD_WORKS_IN_BROWSER
```

Zakres:

- statyczna baza przykładowych aplikacji
- filtrowanie po statusie
- statystyki
- karty zgłoszeń
- priorytety
- następne kroki
- notatki
- responsywny layout
- build produkcyjny

## Decyzje projektowe

| Decyzja | Uzasadnienie |
|---|---|
| Statyczne dane | Szybkie MVP i stabilny build |
| Status filter | Pokazuje realną interakcję |
| Dashboard layout | Dobrze komunikuje proces rekrutacyjny |
| Karty aplikacji | Ułatwiają skanowanie informacji |
| Brak backendu w v0.1 | Zakres pozostaje mały i kontrolowany |
| Dokumentacja portfolio | Projekt ma wspierać nowe CV |

## Co projekt pokazuje technicznie

### 1. React state

Projekt używa `useState` do przechowywania aktywnego filtra statusu.

### 2. Derived data

Projekt używa `useMemo` do obliczania listy aplikacji widocznych po filtrowaniu.

### 3. TypeScript

Statusy aplikacji są ograniczone typem:

```text
Planned | Applied | Interview | Task | Rejected | Offer
```

Dane aplikacji są opisane typem `Application`.

### 4. Data modeling

Każde zgłoszenie zawiera:

- firmę
- stanowisko
- status
- lokalizację
- tryb pracy
- datę
- następny krok
- notatki
- priorytet

### 5. UI

Interfejs zawiera:

- hero
- panel savepointu
- statystyki
- filtr statusów
- listę aplikacji
- karty zgłoszeń
- szczegóły następnych kroków

## Co projekt pokazuje produktowo

Projekt ma jasny przypadek użycia: pomaga zapanować nad procesem szukania pracy.

To nie jest dekoracyjny ekran. Użytkownik może kliknąć status i natychmiast zobaczyć odpowiednią część pipeline’u rekrutacyjnego.

## Wartość do CV

Projekt można opisać jako:

```text
Job Application Tracker - dashboard rekrutacyjny w Next.js, React i TypeScript, umożliwiający filtrowanie zgłoszeń o pracę po statusie, przegląd statystyk, priorytetów, notatek i następnych kroków.
```

## Mocne strony projektu

- bezpośredni związek z celem rekrutacyjnym
- realny problem użytkownika
- czytelny dashboard
- filtrowanie danych
- typowane statusy
- prosty, stabilny zakres
- łatwa dalsza rozbudowa

## Ograniczenia

Wersja v0.1 nie zawiera jeszcze:

- dodawania nowych aplikacji
- edycji wpisów
- localStorage
- eksportu danych
- filtrowania po priorytecie
- sortowania po dacie

## Możliwe dalsze etapy

Wersja v0.2 może dodać:

- formularz dodawania aplikacji
- localStorage
- edycję zgłoszeń
- usuwanie zgłoszeń
- sortowanie po dacie
- filtrowanie po priorytecie
- eksport listy do Markdown

## Podsumowanie portfolio

Job Application Tracker jest praktycznym projektem portfolio, który dobrze wspiera główny cel: przygotowanie nowego CV i wyprawki rekrutacyjnej.

Projekt pokazuje przejście od realnego problemu do działającego dashboardu:

```text
problem -> dane -> statusy -> filtrowanie -> dashboard -> dokumentacja
```