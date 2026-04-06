# Product Requirements Document (PRD) - Watersports C2C Marketplace

## 1. Executive Summary
Aplikacja to mobilny (Mobile-First) rynek Consumer-to-Consumer (C2C) dedykowany społeczności sportów wodnych. Służy do kupna i sprzedaży używanych pianek neoprenowych. 
**Główny wyróżnik:** Zero-Login friction (brak klasycznych kont użytkowników) oraz model biznesowy oparty na dobrowolnych donacjach ("Support the project") zamiast opłat za wystawienie lub paywalli.

## 2. Aktorzy i Uprawnienia
* **Guest (Kupujący):** Przegląda `Home Feed`, korzysta z `Search & Filter`, przegląda `Product Detail View` i odsłania dane kontaktowe (CTA: "Contact Seller").
* **Anonymous Seller (Sprzedawca):** Przechodzi przez proces `Add Listing`, wgrywa zdjęcia, dodaje specyfikację. Zarządza swoim ogłoszeniem za pomocą wygenerowanego przez system unikalnego linku (Token URL) przesyłanego na adres e-mail.
* **System (Zautomatyzowany administrator):** Odpowiada za wysyłanie e-maili transakcyjnych, ukrywanie danych kontaktowych przed botami oraz automatyczne usuwanie/wygaszanie starych ogłoszeń.

## 3. Architektura Podstron (Views) i Funkcjonalności
### 3.1. Home Feed
* **Domyślny widok:** Leniwie ładowana (Lazy Loading) lista najnowszych ogłoszeń w formie kart (Cards).
* **Card UI:** Duże zdjęcie (Thumbnail), Cena, Marka, Grubość (Thickness).
* **Nawigacja:** Stałe menu dolne (Bottom Navigation) z opcjami: `Home`, `Sell`, `About`.

### 3.2. Search & Filter
* **Działanie:** Odświeżanie wyników na żywo bez przeładowywania strony głównej.
* **Kluczowe filtry:** Brand, Thickness (3/2, 4/3, 5/4, etc.), Condition (Good/Fair/Poor), Location, Gender/Type, Size.

### 3.3. Product Detail View
* **Elementy wizualne:** Przewijana karuzela zdjęć (maks. 4).
* **Informacje:** Lista parametrów, opis sprzętu od sprzedawcy.
* **Interakcja krytyczna:** Zakamuflowane dane kontaktowe. Odsłonięcie następuje po kliknięciu "Contact Seller" (zabezpieczenie przed scrapingiem).

### 3.4. Add Listing Flow (Kreator)
* **Step 1 (Photos):** Upload do 4 zdjęć z kompresją po stronie klienta.
* **Step 2 (Specs):** Wybór parametrów z predefiniowanych list rozwijanych (Dropdowns) oraz ustalenie ceny.
* **Step 3 (Contact):** Podanie adresu e-mail (do zarządzania i kontaktu) oraz opcjonalnie numeru telefonu.
* **Success View ("Support Community"):** Podziękowanie, informacja o wysłaniu linku zarządzającego na e-mail oraz przyciski do szybkiej dotacji (np. BLIK/Stripe) z dobrze widocznym przyciskiem "Skip".

### 3.5. Zarządzanie Cyklem Życia Ogłoszenia (Lifecycle Logic)
* **Zarządzanie bez konta:** Użytkownik otwiera e-mail z tematem "Manage your listing" i klika unikalny link.
* **Dostępne akcje:** `Mark as Sold` (ukrywa przed kupującymi, zamazuje status), `Delete` (trwałe usunięcie), `Extend` (odnowienie daty wygasania).
* **Wygasanie (Expiration):** Automatyczne ukrywanie ogłoszenia po 30 dniach od publikacji, jeśli użytkownik nie kliknie "Extend".