# softwarekstatt.at – Homepage

Statische Website für [www.softwarekstatt.at](https://www.softwarekstatt.at): Startseite mit Projektübersicht und je eine Seite pro Projekt, auf Deutsch und Englisch. Kein Build-Schritt, keine externen Abhängigkeiten.

## Projekte ein- und ausblenden

In `projekte.js` den Wert des Projekts auf `true` (sichtbar) oder `false` (ausgeblendet) setzen. Ausgeblendet verschwinden Karte und Links, und die Projektseite leitet zur Startseite um.

Der Text bleibt dabei in diesem öffentlichen Repository lesbar. Um ein Projekt ganz zu entfernen, zusätzlich `projekte/<name>.html`, seine Karte in `index.html`, seine Links unter „Weitere Projekte“ und seine Bilder löschen.

## Dateien

```
index.html      Startseite
impressum.html  Impressum und Datenschutz
projekte/       eine Seite pro Projekt
projekte.js     Sichtbarkeit der Projekte
site.js         Sprachwahl und Ausblenden
style.css       Gestaltung
assets/         Bilder und Schrift (Manrope, OFL)
```

Texte stehen immer paarweise im HTML: `<span lang="de">…</span><span lang="en">…</span>`.

## Neues Projekt

Eine bestehende Seite in `projekte/` kopieren, `data-page` anpassen, in `projekte.js` eintragen, eine Karte in `index.html` ergänzen und auf den anderen Projektseiten verlinken.
