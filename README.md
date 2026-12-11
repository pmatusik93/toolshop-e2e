# toolshop-e2e

[![Playwright Tests](https://github.com/pmatusik93/toolshop-e2e/actions/workflows/playwright.yml/badge.svg)](https://github.com/pmatusik93/toolshop-e2e/actions/workflows/playwright.yml)

Portfolio projektu automatyzacji testów UI i API sklepu demo
[Practice Software Testing (Toolshop)](https://practicesoftwaretesting.com).
Autor: Paweł Matusik

## Stack

- [Playwright](https://playwright.dev) + TypeScript
- GitHub Actions (uruchomienie przy każdym push i pull request)
- dotenv (konfiguracja lokalna), GitHub Secrets (CI)

## Pokrycie testami

| ID     | Typ   | Scenariusz                             | Status |
| ------ | ----- | -------------------------------------- | ------ |
| TC-001 | Smoke | Strona główna ładuje listę produktów   | ✅     |
| TC-002 | Smoke | Logowanie poprawnymi danymi            | ✅     |
| TC-003 | Smoke | Wyszukiwarka zwraca wyniki             | ✅     |
| TC-004 | API   | `GET /products` zwraca listę produktów | ✅     |
| TC-005 | API   | 

## Struktura projektu

```
tests/
├─ smoke/        # szybkie testy "czy aplikacja żyje"
├─ api/          # testy REST API
├─ functional/   # (w planach) testy regresyjne
└─ e2e/          # (w planach) pełne scenariusze
```

## Uruchomienie lokalne

```bash
npm ci
npx playwright install chromium
cp .env.example .env   # uzupełnij USER_EMAIL i USER_PASSWORD
npx playwright test
npx playwright show-report
```

Zmienne środowiskowe (`.env`, w CI GitHub Secrets):

| Zmienna         | Opis                                                   |
| --------------- | ------------------------------------------------------ |
| `USER_EMAIL`    | e-mail konta testowego (zarejestruj własne na stronie) |
| `USER_PASSWORD` | hasło konta testowego                                  |
| `BASE_URL`      | opcjonalnie, adres UI (domyślnie strona publiczna)     |
| `API_URL`       | opcjonalnie, adres API (domyślnie API publiczne)       |

## CI

Workflow `.github/workflows/playwright.yml` uruchamia testy tylko na Chromium aby zaoszczędzić czas.
Raport HTML jest zapisywany jako artefakt przebiegu (Actions → wybrany run → `playwright-report`).

## Plan rozwoju

- [ ] Testy regresyjne: wyszukiwarka, katalog, koszyk
- [ ] Page Object Model i fixtures
- [ ] Scenariusz E2E: zakup produktu
- [ ] Kolejne testy API (404, logowanie, `/users/me`)
- [ ] Nightly (cron) i raport na GitHub Pages
- [ ] Testy wydajnościowe JMeter

## Ograniczenia

Testy działają na publicznej, współdzielonej instancji demo, więc dane
i konta mogą się zmieniać. Dlatego każdy test jest niezależny, a CI ponawia nieudane próby.
