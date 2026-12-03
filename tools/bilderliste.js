// Erstellt daten/galerie.json aus allen Bildern im Ordner bilder/galerie.
// Läuft automatisch bei jeder Veröffentlichung auf Netlify.
const fs = require("fs");
const path = require("path");

const ordner = path.join(__dirname, "..", "bilder", "galerie");
const ziel = path.join(__dirname, "..", "daten", "galerie.json");

let liste = [];
try {
  liste = fs.readdirSync(ordner)
    .filter(f => /\.(jpe?g|png|webp|gif|avif)$/i.test(f))
    .sort((a, b) => a.localeCompare(b, "de", { numeric: true }));
} catch (e) {
  console.log("Kein Galerie-Ordner gefunden, Galerie bleibt leer.");
}

fs.mkdirSync(path.dirname(ziel), { recursive: true });
fs.writeFileSync(ziel, JSON.stringify(liste));
console.log("Galerie: " + liste.length + " Foto(s) gefunden.");
