# Changelog

W tym pliku zapisane są najważniejsze zmiany w projekcie Job Application Tracker.

## JAT_v0.1_STATIC_FILTER_DASHBOARD_WORKS_IN_BROWSER

Status:

```text
Working in browser
```

### Dodano

- dashboard aplikacji o pracę
- statyczną bazę przykładowych zgłoszeń
- statusy rekrutacyjne:
  - Planned
  - Applied
  - Interview
  - Task
  - Rejected
  - Offer
- panel filtrowania po statusie
- statystyki:
  - Total applications
  - Active processes
  - High priority
  - Offers
- karty aplikacji
- priorytety
- tryb pracy:
  - Remote
  - Hybrid
  - On-site
- następne kroki
- notatki
- responsywny layout
- dokumentację portfolio

### Potwierdzono

- aplikacja działa w przeglądarce
- filtrowanie po statusie działa
- dashboard renderuje dane
- UI jest gotowy do screenshotów
- build produkcyjny przechodzi

## JAT_v0.1_STATIC_FILTER_DASHBOARD_BUILD_PASSED

Status:

```text
Build passed
```

### Dodano

- pełny plik `app/page.tsx`
- pełny plik `app/globals.css`
- pełny plik `app/layout.tsx`
- strukturę dashboardu
- typy TypeScript
- logikę filtrowania
- style statusów

### Potwierdzono

- `npm run build` przechodzi poprawnie

## JAT_v0.0_PROJECT_APPROVED

Status:

```text
Approved
```

### Ustalono

- Projekt 004 będzie aplikacją do śledzenia zgłoszeń o pracę
- projekt ma wspierać przygotowanie nowego CV
- aplikacja ma pokazywać filtrowanie, statusy i dashboard
- zakres MVP będzie statyczny i stabilny
- projekt będzie częścią portfolio rekrutacyjnego