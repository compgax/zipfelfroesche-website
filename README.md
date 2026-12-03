# Die Zipfelfrösche – Website

So pflegst du die Seite. Alles geht direkt auf github.com, auch am Handy.
Nach dem Speichern ("Commit changes") ist die Änderung nach ca. 1 Minute online.

## Termine
Datei `daten/termine.txt` öffnen, Stift-Symbol, eine Zeile pro Auftritt:

    2027-06-05 | 20:00 | Sommerfest | Festzelt, Hall | Eintritt frei

Aufbau: Datum (JJJJ-MM-TT) | Uhrzeit | Titel | Ort | Hinweis (optional, z. B. "ausverkauft").
Vergangene Termine verschwinden automatisch.

## Videos
Datei `daten/videos.txt`: pro Zeile ein YouTube-Link, das neueste zuerst.

## Fotos
- Galerie: Bilder in den Ordner `bilder/galerie` hochladen (Add file > Upload files). Sie erscheinen automatisch.
- Musiker: Foto in `bilder/musiker` hochladen, den Dateinamen in `daten/musiker.txt` bei `foto:` eintragen.
- Bandfoto Startseite: `bilder/band.jpg`  (Querformat, ca. 1920 px breit)
- Zipfelfrosch: `bilder/logo.png`  (PNG mit transparentem Hintergrund)
Tipp: Fotos vorher auf ca. 1600 px Breite verkleinern, dann lädt die Seite schnell.

## Texte und Links
Datei `daten/einstellungen.txt`: Bandtexte sowie Links zu YouTube, Facebook, Instagram, Spotify.
Links, die leer bleiben, werden nicht angezeigt.

## Musiker (Namen, Instrumente, Texte)
Datei `daten/musiker.txt`: ein Block pro Person, Blöcke mit --- trennen.

## Wichtig
- Zeilen mit # am Anfang sind Kommentare und werden ignoriert.
- Dateinamen von Fotos ohne Umlaute und Sonderzeichen wählen (z. B. hans.jpg).
- `netlify.toml` und der Ordner `tools` nicht löschen.
