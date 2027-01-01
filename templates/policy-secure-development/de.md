# Sichere Entwicklung

Regeln für Software, die wir schreiben oder schreiben lassen: Anforderungen, Code, Tests, Open-Source-Komponenten und der Weg in die Produktion.

## summary

Software von {{org}} wird mit Blick auf die Sicherheit geplant, geschrieben und getestet. Zwischen Idee und Produktion stehen vier Augen und automatische Prüfungen.

## content

### Geltungsbereich

Alle von oder für {{org}} entwickelte Software: Anwendungen, Schnittstellen, Skripte, Makros, Infrastruktur als Code und Low-Code.

### Planen

1. Sicherheitsanforderungen stehen vor der ersten Zeile Code fest: Anmeldung, Rechte, Daten, Protokollierung, Missbrauch.
2. Bei wichtigen Anwendungen überlegt das Team, wie jemand sie angreifen würde, und plant dagegen.
3. Die Architektur folgt einfachen Grundsätzen: geringste Rechte, mehrere Schichten, sichere Voreinstellung, Misstrauen gegenüber jeder Eingabe.

### Schreiben

4. Das Team folgt einem Leitfaden für sicheren Code und kennt die OWASP Top 10: [[Leitfaden]].
5. Aller Code liegt in einer Versionsverwaltung: [[System]]. Der Zugriff ist persönlich, mit MFA und nur für jene, die ihn brauchen.
6. Passwörter und Schlüssel stehen nie im Code. Eine automatische Prüfung verhindert es.
7. Jede Änderung wird von einer zweiten Person geprüft, bevor sie übernommen wird.

### Fremde Komponenten

8. Open Source und andere Bibliotheken werden verwendet, wenn sie gepflegt werden und die Lizenz passt.
9. Mit jeder Version wird eine Liste aller Komponenten (SBOM) erstellt und täglich gegen bekannte Schwachstellen geprüft.

### Testen

10. Bei jeder Änderung laufen automatische Tests, auch zur Sicherheit: Codeanalyse, Komponenten, Geheimnisse.
11. Anwendungen, die aus dem Internet erreichbar sind oder vertrauliche Daten enthalten, erhalten vor der Inbetriebnahme und nach grossen Änderungen einen Penetrationstest.
12. Kritische und hohe Feststellungen werden vor der Inbetriebnahme behoben.

### In die Produktion bringen

13. Entwicklung, Test und Produktion sind getrennt, mit verschiedenen Konten und Schlüsseln.
14. Der Weg in die Produktion ist automatisiert und nachvollziehbar. Niemand ändert Code direkt in der Produktion.

### Entwicklung durch andere

15. Verträge enthalten diese Regeln, ein Prüfrecht, die Rechte am Code und die Pflicht, Sicherheitsmängel zu beheben.

### Verantwortlichkeiten

- **Das Entwicklungsteam** ist während der gesamten Lebensdauer für die Sicherheit seiner Software verantwortlich.
- **Produktverantwortliche** planen Zeit für Sicherheit ein und akzeptieren offene hohe Risiken nicht selbst.
- **Die informationssicherheitsbeauftragte Person** prüft einmal pro Jahr, ob diese Richtlinie eingehalten wird.
