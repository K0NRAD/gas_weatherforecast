# weatherforecast

Google Apps Script Projekt – TypeScript + tsc + clasp 3.x (ohne Rollup).

## Ersteinrichtung (einmalig)

```bash
# 1. Abhängigkeiten installieren
npm install

# 2. Bei Google einloggen (falls noch nicht geschehen)
clasp login

# 3. Neues Google Sheet anlegen
#    → sheets.new im Browser öffnen
#    → Sheet-ID aus der URL kopieren:
#      https://docs.google.com/spreadsheets/d/<SPREADSHEET_ID>/edit

# 4. GAS-Projekt mit dem Sheet verknüpfen
#    Legt .clasp.json mit echter scriptId an
clasp create --title "weatherforecast" --type sheets \
  --parentId 1mjuhwIIKGxgQ9vc2mDppycEMM5-6jxXo-lomCqmjMg0 --rootDir dist

# 5. Ersten Push ausführen
npm run push
```

## Täglicher Workflow

```bash
npm run push    # TypeScript kompilieren + Upload zu GAS
npm run pull    # Änderungen vom GAS-Server lokal holen
npm run open    # Script-Editor im Browser öffnen
npm run logs    # Google Cloud Logging Ausgaben anzeigen
```

## Neue Datei hinzufügen

```bash
# Einfach anlegen – kein import, kein export, keine weitere Konfiguration.
# tsc kompiliert sie automatisch, clasp lädt sie automatisch hoch.
touch src/meinmodul.ts
```

## Warum kein import/export?

GAS lädt alle hochgeladenen .js-Dateien in einen **gemeinsamen globalen Scope**.
Das bedeutet: Funktionen aus `menu.ts` können direkt `helloSheet()` aus `main.ts`
aufrufen – ohne Import. Das ist das native GAS-Modell.

Wenn du npm-Pakete oder echte ES-Module brauchst → Rollup-Variante verwenden.

## Projektstruktur

```
src/
├── appsscript.json   ← GAS-Manifest (Timezone, Permissions, Runtime)
├── main.ts           ← Geschäftslogik
└── menu.ts           ← onOpen() + UI-Funktionen

dist/                 ← Build-Output (nicht in Git)
├── main.js           ← von tsc kompiliert
├── menu.js           ← von tsc kompiliert
└── appsscript.json   ← Kopie aus src/
```

## Häufige Fehler & Lösungen

| Fehler | Ursache | Lösung |
|--------|---------|--------|
| `Script is already up to date` | Build fehlgeschlagen, dist/ leer | `npm run build` separat prüfen |
| `Script is already up to date` | .claspignore vorhanden | .claspignore löschen |
| `Request contains an invalid argument` | clasp create fehlt noch | `clasp create` mit --parentId ausführen |
| `Unknown command "clasp open"` | clasp 3.x Breaking Change | `clasp open-script` verwenden |
| Ausführen-Button deaktiviert | OAuth noch nicht erteilt | Funktion einmalig manuell im GAS-Editor ausführen |
| `Cannot find name 'X'` | Tippfehler im Funktionsnamen | Funktionsname in beiden Dateien prüfen |
