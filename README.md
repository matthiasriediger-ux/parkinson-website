# Parkinson Selbsthilfegruppe – statische Website

Eine responsive, statische Website im grünen/naturnahen Designkonzept. Es gibt kein Backend, keine Datenbank, kein Login und kein CMS.

## Lokal starten

Die Website lädt ihre Inhaltsdateien (`data/*.json`) mit `fetch()`. Deshalb bitte nicht einfach `index.html` per Doppelklick öffnen, sondern einen lokalen Webserver starten.

### Option 1: Python
Im Projektordner im Terminal ausführen:

```bash
python -m http.server 8000
```

Dann im Browser öffnen: http://localhost:8000

### Option 2: VS Code
Die Erweiterung **Live Server** installieren, `index.html` öffnen und **Open with Live Server** wählen.

## Inhalte pflegen

### Gemeinsamer Kopf- und Fußbereich

Navigation und Seitenfuß werden zentral in `partials/header.html` und `partials/footer.html` gepflegt. `js/main.js` fügt beide Dateien auf jeder Seite ein und markiert automatisch den aktuellen Navigationspunkt. Änderungen an diesen Dateien erscheinen damit überall.

### Beiträge
Datei: `data/articles.json`

- Einen vorhandenen Eintrag kopieren.
- `slug` eindeutig und ohne Leerzeichen vergeben.
- Titel, Datum, Beschreibung und Bildpfad anpassen.
- Der Text steht im Feld `content`. `type` ist entweder `paragraph` oder `heading`.
- Bilder in `images/` ablegen.
- Der Link zur Detailansicht wird automatisch erzeugt: `artikel.html?slug=DEIN-SLUG`.

### Termine
Datei: `data/events.json`

- Eintrag kopieren und Titel, Datum (`YYYY-MM-DD`), Uhrzeit, Ort und Beschreibung ändern.
- Vergangene Termine werden automatisch ausgeblendet.
- Die Liste sortiert automatisch nach Datum.

### Downloads
Datei: `data/downloads.json`

- PDF-Datei in den Ordner `downloads/` kopieren.
- Den Dateipfad im Feld `file` eintragen.
- Titel, Beschreibung und Dateigröße anpassen.
- Die drei vorhandenen Download-Einträge sind Platzhalter und müssen ersetzt oder gelöscht werden.

## Veröffentlichen

Alle Dateien und Ordner auf den Webspace hochladen. Die `index.html` muss im öffentlichen Web-Verzeichnis liegen. Es wird ein normaler statischer Webspace benötigt, der HTML, CSS, JavaScript, JSON und PDF-Dateien ausliefert.

## Vor dem Livegang unbedingt anpassen

1. Name, Logo und Kontaktdaten der Gruppe.
2. Treffpunkt und alle Beispieldaten in `data/events.json`.
3. Platzhalter-Downloads in `data/downloads.json` und echte PDF-Dateien.
4. Beispielbeiträge in `data/articles.json` fachlich prüfen und durch eigene Inhalte ersetzen.
5. `impressum.html` und `datenschutz.html` vollständig auf die tatsächlichen Verantwortlichen, den Hostinganbieter und die tatsächlich eingesetzten Dienste anpassen. Die enthaltenen Texte sind nur Platzhalter und keine Rechtsberatung.
6. Prüfen, ob Google Fonts extern geladen werden dürfen. Für eine datensparsame Variante die Schriftdateien lokal hosten oder die Google-Fonts-Zeile in `css/style.css` entfernen; dann greift die Systemschrift.

## Hinweise

- Die Seite nutzt keine Cookies, kein Tracking und keine externe JavaScript-Bibliothek.
- Google Fonts werden im CSS extern eingebunden (siehe Hinweis oben).
- JSON-Dateien können auf dem Webserver direkt ausgeliefert werden. Zum Bearbeiten genügt ein Texteditor.
- Die Seite ist barrierearm angelegt (semantische Bereiche, Tastaturfokus, Skip-Link, mobile Navigation, reduzierte Animationen), ersetzt aber keinen professionellen Accessibility-Test.
- Medizinische Beispieltexte sind allgemeine Platzhalter und müssen vor Veröffentlichung geprüft werden.
