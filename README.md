# Turnajový generátor

Mobilní aplikace pro snadnou organizaci sportovních či herních turnajů systémem „každý s každým“, zapisování výsledků a automatický výpočet průběžné i konečné tabulky pořadí. Vytvořeno jako závěrečný projekt do předmětu **Programování mobilních aplikací (AP5PM)** na Fakultě aplikované informatiky Univerzity Tomáše Bati ve Zlíně.

## Hlavní funkce

- **Správa účastníků turnaje:** Přidávání a odebírání hráčů s kontrolou prázdných a duplicitních jmen.
- **Generátor rozpisu zápasů:** Automatické vygenerování všech vzájemných utkání každý s každým (s potvrzovacím dialogem při přepsání rozehraného turnaje a možností jeho vymazání).
- **Zapisování a úprava skóre:** Zadávání výsledků přes nativní dialog s validací vstupů (kontrola nezáporných čísel) a vizuálním rozlišením odehraných zápasů.
- **Automatická tabulka pořadí:** Reaktivní přepočet bodů (3 b. za výhru, 1 b. za remízu, 0 b. za prohru), odehraných zápasů, bilance V/R/P a skóre s řazením podle bodů, rozdílu skóre a vstřelených branek/bodů.
- **Perzistence a nativní funkce zařízení:**
  - Automatické ukládání a obnovení stavu turnaje v úložišti zařízení (`@capacitor/preferences`).
  - Nativní systémové sdílení konečné tabulky výsledků (`@capacitor/share`).
  - Haptická odezva při generování turnaje a ukládání výsledků (`@capacitor/haptics`).

## Použité technologie

- **Framework:** Ionic 9 + Angular 22 (Zoneless mode, Angular Signals)
- **Jazyk:** TypeScript
- **Nativní runtime a pluginy:** Capacitor 8 (`@capacitor/android`, `@capacitor/preferences`, `@capacitor/share`, `@capacitor/haptics`)
- **Cílová platforma:** Android (APK)

## Postup sestavení a spuštění

### Spuštění ve webovém prohlížeči (vývojový režim)

1. Naklonujte repozitář a nainstalujte závislosti:
   `npm install`
2. Spusťte lokální vývojový server:
   `ionic serve`

### Sestavení pro Android (APK)

1. Sestavte produkční webovou verzi a synchronizujte soubory do Android projektu:
   `npm run build && npx cap sync android`
2. Otevřete složku `android/` v **Android Studiu**.
3. V horním menu vyberte **Build -> Build Bundle(s) / APK(s) -> Build APK(s)**.
4. Výsledný instalační soubor `app-debug.apk` se vygeneruje do složky `android/app/build/outputs/apk/debug/`.

## Autor a zpracování projektu

- **Šimon Rudolf Hrabina** – samostatné zpracování celého projektu (návrh architektury, aplikační logika v `TournamentService` s využitím Angular Signals, uživatelské rozhraní stránek `Účet`, `Zápasy` a `Tabulka`, integrace nativních Capacitor pluginů `Preferences`, `Share` a `Haptics`, návrh ikony a sestavení výsledného Android APK balíčku).
