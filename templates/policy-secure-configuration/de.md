# Sichere Konfiguration

Wie Systeme vor der Inbetriebnahme gehärtet werden und wie auffällt, wenn jemand später eine Einstellung ändert.

## summary

Systeme von {{org}} gehen nur mit einer freigegebenen Grundkonfiguration in Betrieb: Unnötiges ist abgeschaltet, voreingestellte Passwörter sind weg, und Abweichungen fallen auf.

## content

### Geltungsbereich

Betriebssysteme, Server, Arbeitsplatz- und Mobilgeräte, Netzwerkgeräte, Datenbanken, Anwendungen, Cloud-Dienste und Drucker.

### Grundkonfiguration

1. Für jede Art von System gibt es eine schriftliche Grundkonfiguration, gestützt auf Empfehlungen des Herstellers oder eine anerkannte Quelle wie die CIS Benchmarks: [[Ablageort]].
2. Sie regelt mindestens: Dienste und Ports, Konten und Rechte, Anmeldung, Verschlüsselung, Protokollierung, Updates, Zeit, Schutzsoftware.
3. Nicht benötigte Dienste, Programme, Konten und Beispieldaten werden entfernt.
4. Voreingestellte Passwörter und Schlüssel werden ersetzt, bevor das System ans Netzwerk kommt.
5. [[Name oder Funktion]] gibt die Grundkonfiguration frei. Sie wird einmal pro Jahr und nach jeder neuen Hauptversion überprüft.

### Anwenden

6. Systeme werden wo möglich automatisch aus einer Vorlage oder per Skript eingerichtet und nicht von Hand.
7. Vor der Inbetriebnahme prüft jemand, ob die Grundkonfiguration eingehalten ist. Das Ergebnis wird festgehalten.
8. Änderungen folgen dem Verfahren für Änderungen.

### Prüfen

9. Abweichungen werden automatisch gesucht, mindestens jeden Monat: [[Werkzeug]].
10. Eine Abweichung wird korrigiert, als Ausnahme genehmigt oder in die Grundkonfiguration übernommen. Niemand lässt sie einfach stehen.
11. Weiss niemand, woher eine Änderung stammt, wird sie als Incident untersucht.

### Verantwortlichkeiten

- **Systemadministratorinnen und Systemadministratoren** erstellen die Grundkonfigurationen und wenden sie an.
- **Die informationssicherheitsbeauftragte Person** prüft einmal pro Jahr, ob diese Richtlinie eingehalten wird.
