# Przypadki testowe

Aplikacja: [Practice Software Testing (Toolshop)](https://practicesoftwaretesting.com),
API: `https://api.practicesoftwaretesting.com` (Swagger: `/api/documentation`).

Przypadki `TC-001`..`TC-009` są zautomatyzowane (Playwright, ten sam ID w kodzie).
Przypadki `MT-01`..`MT-05` są manualne (do wykonania ręcznie, bez automatu).

## Przegląd

| ID     | Tytuł                                    | Priorytet | Typ | Automat |
| ------ | ---------------------------------------- | --------- | --- | ------- |
| TC-001 | Strona główna wyświetla listę produktów  | Wysoki    | UI  | tak     |
| TC-002 | Logowanie poprawnymi danymi              | Wysoki    | UI  | tak     |
| TC-003 | Wyszukiwarka zwraca wyniki               | Średni    | UI  | tak     |
| TC-004 | Pobranie listy produktów przez API       | Wysoki    | API | tak     |
| TC-005 | Logowanie przez API ze złym hasłem       | Wysoki    | API | tak     |
| TC-006 | Logowanie przez API z pustymi polami     | Średni    | API | tak     |
| TC-007 | Rejestracja nowego użytkownika przez API | Wysoki    | API | tak     |
| TC-008 | Pobranie nieistniejącego produktu        | Średni    | API | tak     |
| TC-009 | Dostęp do profilu bez tokenu             | Wysoki    | API | tak     |
| MT-01  | Dodanie produktu do koszyka              | Wysoki    | UI  | nie     |
| MT-02  | Zmiana ilości produktu w koszyku         | Średni    | UI  | nie     |
| MT-03  | Filtrowanie produktów po kategorii       | Średni    | UI  | nie     |
| MT-04  | Rejestracja z błędnym formatem e-mail    | Średni    | UI  | nie     |
| MT-05  | Wylogowanie użytkownika                  | Średni    | UI  | nie     |

## Przypadki zautomatyzowane

### TC-001: Strona główna wyświetla listę produktów

- **Priorytet:** Wysoki
- **Warunki wstępne:** brak
- **Kroki:**
  1. Otwórz stronę główną.
- **Oczekiwany rezultat:** widoczna lista 9 produktów (pierwsza strona).

### TC-002: Logowanie poprawnymi danymi

- **Priorytet:** Wysoki
- **Warunki wstępne:** istnieje konto użytkownika (w automacie tworzone przez API)
- **Kroki:**
  1. Otwórz `/auth/login`.
  2. Wpisz e-mail i hasło konta.
  3. Kliknij „Login”.
- **Oczekiwany rezultat:** przekierowanie na `/account`, w nagłówku widoczne menu użytkownika.

### TC-003: Wyszukiwarka zwraca wyniki

- **Priorytet:** Średni
- **Warunki wstępne:** brak
- **Kroki:**
  1. Otwórz stronę główną.
  2. Wpisz „Pliers” w polu wyszukiwania.
  3. Kliknij „Search”.
- **Oczekiwany rezultat:** pierwszy wynik zawiera nazwę „Pliers”.

### TC-004: Pobranie listy produktów przez API

- **Priorytet:** Wysoki
- **Kroki:**
  1. Wyślij `GET /products`.
- **Oczekiwany rezultat:** status 200, `data` niepusta, pierwszy element ma pola `id`, `name`, `price`.

### TC-005: Logowanie przez API ze złym hasłem

- **Priorytet:** Wysoki
- **Dane testowe:** nieistniejący e-mail, dowolne hasło
- **Kroki:**
  1. Wyślij `POST /users/login` z błędnymi danymi.
- **Oczekiwany rezultat:** status 401, w odpowiedzi pole `error`, brak `access_token`.

### TC-006: Logowanie przez API z pustymi polami

- **Priorytet:** Średni
- **Kroki:**
  1. Wyślij `POST /users/login` z `email: ""` i `password: ""`.
- **Oczekiwany rezultat:** status 401, `error` zawiera „Invalid login request”, brak `access_token`.
- **Uwaga:** walidacja puste pole zwraca 401, a nie 422 (patrz „Obserwacje” w README).

### TC-007: Rejestracja nowego użytkownika przez API

- **Priorytet:** Wysoki
- **Dane testowe:** unikalny e-mail i hasło (generowane w każdym przebiegu)
- **Kroki:**
  1. Wyślij `POST /users/register` z kompletnymi danymi użytkownika.
- **Oczekiwany rezultat:** status 201, odpowiedź zawiera podany e-mail i nie zawiera hasła.

### TC-008: Pobranie nieistniejącego produktu

- **Priorytet:** Średni
- **Kroki:**
  1. Wyślij `GET /products/nonexistent`.
- **Oczekiwany rezultat:** status 404, w odpowiedzi pole `message`.

### TC-009: Dostęp do profilu bez tokenu

- **Priorytet:** Wysoki
- **Kroki:**
  1. Wyślij `GET /users/me` bez nagłówka `Authorization`.
- **Oczekiwany rezultat:** status 401, w odpowiedzi pole `message`.

## Przypadki manualne

### MT-01: Dodanie produktu do koszyka

- **Priorytet:** Wysoki
- **Warunki wstępne:** strona główna otwarta, użytkownik niezalogowany
- **Kroki:**
  1. Kliknij produkt „Pliers”.
  2. Kliknij „Add to cart”.
  3. Otwórz koszyk.
- **Oczekiwany rezultat:** koszyk zawiera 1 szt. „Pliers”, a suma jest równa cenie produktu.

### MT-02: Zmiana ilości produktu w koszyku

- **Priorytet:** Średni
- **Warunki wstępne:** w koszyku znajduje się 1 produkt
- **Kroki:**
  1. Otwórz koszyk.
  2. Zmień ilość na 3.
- **Oczekiwany rezultat:** suma pozycji i suma koszyka przeliczają się na 3 × cena.

### MT-03: Filtrowanie produktów po kategorii

- **Priorytet:** Średni
- **Warunki wstępne:** strona główna otwarta
- **Kroki:**
  1. W panelu filtrów zaznacz jedną kategorię.
- **Oczekiwany rezultat:** lista zawiera tylko produkty z wybranej kategorii, a liczba wyników się zmienia.

### MT-04: Rejestracja z błędnym formatem e-mail

- **Priorytet:** Średni
- **Warunki wstępne:** otwarty formularz `/auth/register`
- **Dane testowe:** e-mail `abc.example.com` (bez `@`), pozostałe pola poprawne
- **Kroki:**
  1. Wypełnij formularz.
  2. Kliknij „Register”.
- **Oczekiwany rezultat:** konto nie zostaje utworzone, przy polu e-mail widoczny komunikat o błędnym formacie.

### MT-05: Wylogowanie użytkownika

- **Priorytet:** Średni
- **Warunki wstępne:** użytkownik zalogowany
- **Kroki:**
  1. Rozwiń menu użytkownika.
  2. Kliknij „Sign out”.
- **Oczekiwany rezultat:** użytkownik wylogowany, przekierowanie na stronę logowania, po wejściu na `/account` wymagane ponowne logowanie.
