# Netzwerksicherheit

Wie Netzwerke unterteilt und geschützt werden, was die Firewall durchlässt und wie WLAN, Fernzugriff und Gäste geregelt sind.

## summary

Das Netzwerk von {{org}} ist in Zonen unterteilt. Dazwischen ist nur das Nötige offen, damit Eindringlinge nicht weit kommen.

## content

### Geltungsbereich

Alle Netzwerke von {{org}}, drahtgebunden und drahtlos, an allen Standorten und in der Cloud, sowie die Verbindungen zu anderen.

### Zonen

1. Getrennte Zonen gibt es mindestens für: Arbeitsplätze, Server, Administration, aus dem Internet erreichbare Dienste, Gäste, Gebäudetechnik und Steuerungen, Backup.
2. Zwischen den Zonen ist alles verboten, was nicht ausdrücklich erlaubt ist.
3. Ein Netzwerkplan zeigt Zonen, Verbindungen und Geräte und wird bei jeder Änderung nachgeführt.

### Firewall

4. Jede Regel hat einen Grund, eine verantwortliche Person und ein Datum. Die Regeln werden alle [[Anzahl, zum Beispiel 6]] Monate überprüft, unbenutzte werden entfernt.
5. Aus dem Internet sind nur Dienste erreichbar, die dafür gedacht sind. Administrationsoberflächen sind es nie.
6. Auch der Verkehr von innen nach aussen ist beschränkt und wird protokolliert.

### Zugang

7. Nur bekannte Geräte kommen ins interne Netzwerk. Unbenutzte Anschlüsse sind abgeschaltet.
8. Das interne WLAN verlangt eine persönliche Anmeldung oder ein Gerätezertifikat, mit WPA2-Enterprise oder neuer.
9. Gäste und private Geräte verwenden das Gastnetz, das nur ins Internet führt.
10. Fernzugriff läuft nur über [[freigegebene Lösung]], mit MFA.

### Betrieb

11. Netzwerkgeräte sind gehärtet, aktuell und nur aus der Administrationszone verwaltbar. Ihre Konfiguration wird gesichert.
12. Bekannte schädliche Websites und Adressen sind gesperrt. Weitere Kategorien werden nur mit betrieblichem Grund gesperrt.
13. Verträge mit Netzwerkanbietern halten fest, welche Sicherheit, Verfügbarkeit und Unterstützung sie zusichern.
14. Das Netzwerk wird auf ungewöhnliche Verbindungen und unbekannte Geräte überwacht.
15. Eine Ausnahme braucht eine Begründung, ein Enddatum und die Genehmigung durch [[Name oder Funktion]]. Sie wird in Stellwerk erfasst.

### Verantwortlichkeiten

- **Die Netzwerkadministration** [[Name oder Funktion]] betreibt das Netzwerk und führt Plan und Regeln.
- **Die informationssicherheitsbeauftragte Person** prüft einmal pro Jahr, ob diese Richtlinie eingehalten wird.
