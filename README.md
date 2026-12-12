# toolshop-e2e

[![Playwright Tests](https://github.com/pmatusik93/toolshop-e2e/actions/workflows/playwright.yml/badge.svg)](https://github.com/pmatusik93/toolshop-e2e/actions/workflows/playwright.yml)
[![Raport](https://img.shields.io/badge/raport-Playwright-blue)](https://pmatusik93.github.io/toolshop-e2e/)

Portfolio projektu automatyzacji testów UI i API sklepu demo
[Practice Software Testing (Toolshop)](https://practicesoftwaretesting.com).
Autor: Paweł Matusik

## Stack

- Playwright + TypeScript
- GH Actions (uruchomienie przy każdym push i pull request)
- dotenv (konfiguracja lokalna), GitHub Secrets (CI)
- Prettier

## Pokrycie testami

| ID     | Typ   | Scenariusz                                            | Status |
| ------ | ----- | ----------------------------------------------------- | ------ |
| TC-001 | Smoke | Strona główna ładuje listę produktów                  | ✅     |
| TC-002 | Smoke | Logowanie poprawnymi danymi                           | ✅     |
| TC-003 | Smoke | Wyszukiwarka zwraca wyniki                            | ✅     |
| TC-004 | API   | `GET /products` zwraca listę produktów                | ✅     |
| TC-005 | API   | `POST /users/login` ze złym hasłem → 401              | ✅     |
| TC-006 | API   | `POST /users/login` z pustymi polami → 401            | ✅     |
| TC-007 | API   | `POST /users/register` nowy unikalny użytkownik → 201 | ✅     |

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
cp .env.example .env   # opcjonalnie - domyślne adresy działają bez pliku
npx playwright test
npx playwright show-report
```

Zmienne środowiskowe (opcjonalne, `.env`):

| Zmienna    | Opis                                  |
| ---------- | ------------------------------------- |
| `BASE_URL` | adres UI (domyślnie strona publiczna) |
| `API_URL`  | adres API (domyślnie API publiczne)   |

Testy nie wymagają sekretów: użytkownicy testowi są tworzeni przez API w trakcie testu.

## CI

Workflow `.github/workflows/playwright.yml` uruchamia testy tylko na Chromium aby zaoszczędzić czas.
Po każdym przebiegu na `main` raport HTML jest publikowany na GitHub Pages:
**[Najnowszy raport z testów](https://pmatusik93.github.io/toolshop-e2e/)**.
Raport jest też zapisywany jako artefakt przebiegu (Actions → wybrany run → `playwright-report`).

## Plan rozwoju

- [ ] Testy regresyjne: wyszukiwarka, katalog, koszyk
- [ ] Page Object Model i fixtures
- [ ] Scenariusz E2E: zakup produktu
- [ ] Kolejne testy API (404, logowanie, `/users/me`)
- [ ] Nightly (cron) i raport na GitHub Pages
- [ ] Testy wydajnościowe JMeter

## Ograniczenia

Testy działają na publicznej, współdzielonej instancji demo, więc dane
i konta mogą się zmieniać. Dlatego każdy test jest niezależny (sam tworzy potrzebnego
użytkownika przez API z unikalnym e-mailem i hasłem), a CI ponawia nieudane próby.
Zwykły użytkownik nie może usuwać kont (`DELETE /users/{id}` → 403), więc każdy przebieg
zostawia kilka kont testowych w bazie demo.

**Cloudflare:** publiczna strona chroniona jest przez Cloudflare, który czasami blokuje
ruch z GitHub Actions ekranem „Performing security verification”. Test, który to wykryje,
jest w raporcie oznaczony jako _skipped_ z powodem (zamiast fałszywego błędu).
Lokalnie testy przechodzą. Docelowe rozwiązanie: własna instancja Toolshop w Dockerze (plan rozwoju).
