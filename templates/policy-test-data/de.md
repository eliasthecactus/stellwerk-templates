# Testumgebungen und Testdaten

Wie Testsysteme von der Produktion getrennt werden und wie Tests ohne echte Personendaten auskommen.

## summary

Tests bei {{org}} verwenden erfundene oder maskierte Daten. Testsysteme sind von der Produktion getrennt und so gut geschützt, wie es ihre Daten verlangen.

## content

### Geltungsbereich

Alle Umgebungen für Entwicklung, Test, Schulung und Vorführung, auch bei Lieferanten.

### Umgebungen

1. Entwicklung, Test und Produktion laufen getrennt, mit eigenen Konten, Schlüsseln und Netzwerken.
2. Auf den ersten Blick ist erkennbar, in welcher Umgebung gearbeitet wird, zum Beispiel durch Farbe oder Name.
3. Testsysteme verschicken keine Mails und Zahlungen an echte Empfänger.
4. Sie sind nicht ungeschützt aus dem Internet erreichbar, erhalten Updates und werden entfernt, wenn sie niemand mehr braucht.

### Daten

5. Erste Wahl sind erfundene Daten, die alle Fälle abdecken.
6. Werden produktive Daten gebraucht, werden sie maskiert, bevor sie ins Testsystem gelangen: Namen, Adressen, Kontakt- und Kontoangaben, AHV-Nummern, Freitexte.
7. Es wird geprüft, dass sich aus der Kombination der verbleibenden Angaben niemand erkennen lässt.
8. Echte Daten werden nur unverändert verwendet, wenn der Test sonst unmöglich ist, mit Freigabe der für die Daten verantwortlichen Person und des Datenschutzes, befristet und mit dem Schutz der Produktion.
9. Jede Kopie produktiver Daten wird erfasst: was, wo, wozu, wer und bis wann.
10. Nach dem Test werden die Daten gelöscht, auch in Exporten, Protokollen und Screenshots.

### Verantwortlichkeiten

- **Testverantwortliche** wählen die Daten und löschen sie danach.
- **Datenverantwortliche** genehmigen Kopien produktiver Daten.
- **Die IT** stellt Werkzeuge zum Maskieren bereit und hält die Umgebungen getrennt.
- **Die informationssicherheitsbeauftragte Person** prüft einmal pro Jahr, ob diese Richtlinie eingehalten wird.
