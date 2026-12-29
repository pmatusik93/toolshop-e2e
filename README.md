# toolshop-e2e (work in progress)

[![Playwright Tests](https://github.com/pmatusik93/toolshop-e2e/actions/workflows/playwright.yml/badge.svg)](https://github.com/pmatusik93/toolshop-e2e/actions/workflows/playwright.yml)
[![Raport](https://img.shields.io/badge/raport-Playwright-blue)](https://pmatusik93.github.io/toolshop-e2e/)

Portfolio projektu automatyzacji testów UI i API sklepu demo
[Practice Software Testing (Toolshop)](https://practicesoftwaretesting.com).
Autor: Paweł Matusik

## W skrócie

- **19 testów automatycznych** (UI + API) w Playwright + TypeScript, ze wzorcem AAA i tagami `@smoke` / `@regression`
- **CI w GitHub Actions** dla zmian na `main` / `master` oraz pull requestów do tych gałęzi i **raport online**: [najnowszy raport](https://pmatusik93.github.io/toolshop-e2e/)
- Szczere **ograniczenia** środowiska (Cloudflare, publiczna baza) opisane niżej

## Stack

- Playwright + TypeScript
- GH Actions (push i pull request do `main` / `master`), raport na GitHub Pages
- dotenv (opcjonalna konfiguracja lokalna)

## Pokrycie testami

| ID     | Typ | Poziom   | Scenariusz                                            | Status |
| ------ | --- | -------- | ----------------------------------------------------- | ------ |
| TC-001 | UI  | Smoke    | Strona główna ładuje listę produktów                  | ✅     |
| TC-002 | UI  | Smoke    | Rejestracja przez API i logowanie przez UI            | ✅     |
| TC-003 | UI  | Smoke    | Wyszukiwarka zwraca wyniki                            | ✅     |
| TC-004 | API | Smoke    | `GET /products` zwraca listę produktów                | ✅     |
| TC-005 | API | Regresja | `POST /users/login` ze złym hasłem → 401              | ✅     |
| TC-006 | API | Regresja | `POST /users/login` z pustymi polami → 401            | ✅     |
| TC-007 | API | Regresja | `POST /users/register` nowy unikalny użytkownik → 201 | ✅     |
| TC-008 | API | Regresja | `GET /products/nonexistent` → 404                     | ✅     |
| TC-009 | API | Regresja | `GET /users/me` bez tokenu → 401                      | ✅     |
| TC-010 | API | Regresja | `POST /users/login` poprawne dane → 200 i token       | ✅     |
| TC-011 | API | Smoke + Regresja | `GET /categories` zwraca listę kategorii             | ✅     |
| TC-012 | API | Smoke + Regresja | `GET /brands` zwraca listę marek                      | ✅     |
| TC-013 | API | Regresja | `GET /users/me` z tokenem zwraca poprawny profil      | ✅     |
| TC-014 | UI  | Regresja | Wyszukiwanie nieistniejącego produktu                 | ✅     |
| TC-015 | UI  | Smoke    | Filtrowanie produktów po kategorii                   | ✅     |
| TC-016 | UI  | Smoke    | Otwarcie szczegółów produktu                          | ✅     |
| TC-017 | UI  | Smoke    | Dodanie pierwszego produktu do koszyka                | ✅     |
| TC-018 | UI  | Smoke    | Zmiana ilości produktu w koszyku z 1 na 2             | ✅     |
| TC-019 | UI  | Smoke    | Usunięcie produktu z koszyka                          | ✅     |

Testy mają tagi obszaru i trybu uruchomienia (`@ui`, `@api`, `@smoke`, `@regression`), np. `npx playwright test --grep @smoke`.

## Obserwacje

- Logowanie z pustymi polami zwraca 401 (a nie 422 jak walidacja formularza rejestracji).
- Hasła z publicznych wycieków są odrzucane przy rejestracji (422).

## Struktura projektu

```
.github/
└─ workflows/
   └─ playwright.yml  # CI i publikacja raportu HTML
api/
└─ ApiClient.ts       # wspólne operacje rejestracji i logowania przez API
tests/
├─ smoke/             # podstawowe testy UI, np. dostępność strony i logowanie
├─ ui/                # testy funkcjonalne interfejsu, np. katalog produktów
└─ api/               # testy REST API (products, users)
playwright.config.ts   # konfiguracja przeglądarki, raportu i zmiennych środowiskowych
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

- [ ] Kolejne testy regresyjne koszyka i checkoutu
- [ ] Page Object Model i fixtures
- [ ] Scenariusz E2E: zakup produktu
- [ ] Kolejne testy API (m.in. zabezpieczenie `DELETE /users/{id}` → 403)
- [ ] Nightly (cron)
- [ ] Testy wydajnościowe JMeter

## Ograniczenia

Testy działają na publicznej, współdzielonej instancji demo, więc dane
i konta mogą się zmieniać. Każdy scenariusz wymagający użytkownika sam tworzy konto
przez API z unikalnym e-mailem i hasłem, a CI ponawia nieudane próby.
Zwykły użytkownik nie może usuwać kont (`DELETE /users/{id}` → 403), więc każdy przebieg
zostawia kilka kont testowych w bazie demo.

**Cloudflare:** publiczna strona chroniona jest przez Cloudflare, który czasami blokuje
ruch z GitHub Actions ekranem „Performing security verification”. Test, który to wykryje,
jest w raporcie oznaczony jako _skipped_ z powodem (zamiast fałszywego błędu).
Lokalnie testy przechodzą. Docelowe rozwiązanie: własna instancja Toolshop w Dockerze (plan rozwoju).
