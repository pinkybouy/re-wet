# Technical Architecture Manifest

## 1. Wybór Stosu Technologicznego (Tech Stack)
Podejście opiera się na architekturze Serverless / BaaS (Backend-as-a-Service), co jest optymalne dla małych zespołów i szybkiego wdrożenia MVP.

* **Frontend:** `React` w oparciu o framework `Next.js` lub `Vite`.
* **Backend & Baza Danych:** `Supabase` (dostarcza bazę PostgreSQL, API, Storage na zdjęcia).
* **Styling:** `Tailwind CSS` (szybkie budowanie interfejsów Mobile-First bez opuszczania plików komponentów).
* **Emaile Transakcyjne:** API `Resend` (prosta integracja z React i niski próg wejścia).
* **Hosting Frontendu:** `Vercel` (bezpośrednia integracja z repozytorium GitHub).

## 2. Zarządzanie Stanem i Środowiskiem (State & Routing)
* **Filtrowanie:** Parametry filtrów i wyszukiwania muszą być synchronizowane z parametrami URL (tzw. Query Parameters, np. `?brand=oneill&size=MT`). Dzięki temu użytkownik zachowuje swój stan wyszukiwania po kliknięciu "Back" z widoku detali.
* **Optymalizacja obrazów:** Zanim zdjęcia trafią do Supabase Storage, muszą przejść przez kompresję po stronie klienta używając biblioteki (np. `browser-image-compression`), aby zminimalizować koszty transferu.

## 3. Model Danych (Baza Danych PostgreSQL w Supabase)
Struktura tabeli głównej utrzymującej ogłoszenia.
```sql
/* Język: SQL */
/* Środowisko: Baza danych PostgreSQL (Supabase) */

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE listings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now()),
    expires_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now() + interval '30 days'),
    status TEXT DEFAULT 'active' CHECK (status IN ('active', 'sold', 'deleted')),
    
    brand TEXT NOT NULL,
    thickness TEXT NOT NULL,
    condition TEXT NOT NULL,
    size TEXT NOT NULL,
    price INT NOT NULL,
    description TEXT,
    
    contact_email TEXT NOT NULL,
    contact_phone TEXT,
    location TEXT,
    
    management_token UUID DEFAULT uuid_generate_v4() UNIQUE NOT NULL
);

-- Indeksy dla szybkiego działania 'Search & Filter'
CREATE INDEX idx_listings_search ON listings(status, brand, thickness);