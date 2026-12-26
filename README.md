# Lüften

Web-App, die sagt, ob und wann sich Lüften lohnt: vergleicht Außenwetter mit Temperatur und Luftfeuchtigkeit in der Wohnung, berechnet die Feuchte nach dem Lüften und zeigt die besten Zeiten des Tages. Ohne Konto, ohne eigenen Server.

**Öffnen:** https://thepith.github.io/luften/

Im Browsermenü kannst du die App mit „Zum Startbildschirm“ oder „App installieren“ wie eine normale App ablegen. Für das aktuelle Wetter braucht sie Internet.

## Bedienung

- **Ort:** Suche nach Name oder Postleitzahl, oder verwende deinen Standort.
- **Innenwerte:** Ohne Eingabe rechnet die App mit 20 °C. Mit deiner Luftfeuchtigkeit wird die Empfehlung genauer, und du siehst Vorher und Nachher.
- **Wann am besten:** Graph der nächsten 16 Stunden. Antippen oder Wischen zeigt die Werte einer Stunde.
- **Igel:** Sein Gesicht und das Fenster zeigen die Empfehlung, Kleidung und Himmel das Wetter.
- **Hinweise:** Regen, Schnee, starke Böen (ab 50 km/h) und Sturmböen (ab 65 km/h).
- **Einstellungen:** guter Bereich der Luftfeuchtigkeit (40 bis 60 %) und Standardtemperatur.

## Berechnung

Entscheidend ist der Wassergehalt der Luft, nicht die relative Feuchte draußen. Die App berechnet den Dampfdruck mit der Magnus-Formel und rechnet ihn auf die Innentemperatur um. „Kurz“ bedeutet, dass die halbe Raumluft ausgetauscht wird.

Als beste Zeit gilt die günstige Stunde zwischen 6 und 23 Uhr mit dem kleinsten Temperaturunterschied. Ist es drinnen mindestens 4 °C wärmer als die Standardtemperatur, gilt stattdessen die kühlste Stunde.

Das sind Schätzungen: Wände, Möbel, Personen und die Dauer des Lüftens verändern das Ergebnis.

## Daten

Ort, Innenwerte und Einstellungen liegen nur auf deinem Gerät. Für das Wetter gehen die Koordinaten an [Open-Meteo](https://open-meteo.com/), beim Standort auf etwa 1 km gerundet. Bei der Ortssuche geht der Suchtext dorthin.

Wetterdaten: Open-Meteo ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.de)), Ortsdaten: [GeoNames](https://www.geonames.org/).

## Tests

```
node --test tests/*.test.mjs
```
