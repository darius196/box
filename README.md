# Sprechtrainer: Handy-Seite

Statische Seite ohne fremde Skripte. Zugangsdaten stehen nicht in den Dateien.

| Datei | Wozu |
|---|---|
| `index.html` | Aussehen und Logik |
| `karten.js`, `toene.bin` | Texte und Tonaufnahmen (erzeugt von `tools/sprech_bauen.py`) |
| `mqtt.min.js` | MQTT-Bibliothek (mqtt.js 5.10.1) |
| `sw.js` | hält die Seite offline bereit; bei Änderungen die Versionsnummer erhöhen |

Lokal testen: `python3 -m http.server 8765 --directory app`, dann http://localhost:8765.

Verbindung zur Box: Ende-zu-Ende verschlüsselt (AES-256-GCM). Adressen unter `lovebox/<ID>/`:
- `runde` Box → Handy: aktueller Zustand (Phase, Kartennummer, Fortschritt)
- `befehl` Handy → Box: `{"n","cmd","z","id"}` mit `tipp`, `nochmal`, `uhr`, `verstanden`, `touchtest`
- `online` Box → Handy: `1` / `0`

Sprachaufnahmen und diktierter Text bleiben im Arbeitsspeicher und werden weder gespeichert noch gesendet.
