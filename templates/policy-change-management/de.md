# Änderungen an Systemen

Wie Änderungen an der IT beantragt, beurteilt, genehmigt, getestet und durchgeführt werden, ohne Papierkrieg für Kleinigkeiten.

## summary

Die meisten Ausfälle beginnen mit einer Änderung. Bei {{org}} hat jede Änderung einen Grund, eine dem Risiko angemessene Genehmigung und einen Weg zurück.

## content

### Geltungsbereich

Alle Änderungen an produktiven Systemen, Netzwerken, Anwendungen, Cloud-Einstellungen und Sicherheitseinstellungen, auch durch Lieferanten.

### Drei Arten

- **Standard:** häufig, bekannt, geringes Risiko, mit Anleitung. Einmal für immer genehmigt, zum Beispiel die monatlichen Updates.
- **Normal:** alles andere. Braucht eine Genehmigung, bevor sie beginnt.
- **Notfall:** um einen Vorfall zu beenden oder zu verhindern. Telefonisch genehmigt und innert eines Arbeitstags nacherfasst.

### Vorbereiten

1. Der Antrag sagt, was weshalb geändert wird, welche Systeme und Personen betroffen sind und wann es stattfindet.
2. Er beurteilt das Risiko, auch für die Sicherheit: Öffnet die Änderung einen Zugang, verschiebt sie Daten oder schwächt sie einen Schutz?
3. Er enthält einen Test und einen Weg zurück, mit dem Zeitpunkt, ab dem dieser gewählt wird.
4. Änderungen werden in einer von der Produktion getrennten Umgebung getestet.

### Genehmigen

5. Normale Änderungen genehmigt [[Name oder Funktion]], solche mit hohem Risiko zusätzlich die für das System verantwortliche Person und die informationssicherheitsbeauftragte Person.
6. Niemand genehmigt die eigene Änderung.

### Durchführen

7. Änderungen finden im Wartungsfenster [[Tage und Zeiten]] statt. Betroffene wissen es [[Anzahl, zum Beispiel 3]] Arbeitstage im Voraus.
8. Vor dem Beginn liegt ein aktuelles Backup oder ein Snapshot vor.
9. Danach wird geprüft, ob alles funktioniert, auch Überwachung, Backup und Schutz.
10. Dokumentation, Asset-Register und Notfallpläne werden nachgeführt. Erst dann ist die Änderung abgeschlossen.
11. Fehlgeschlagene Änderungen und solche, die einen Vorfall ausgelöst haben, werden ohne Vorwürfe besprochen.

### Verantwortlichkeiten

- **Antragstellende** bereiten die Änderung vollständig vor und stehen dafür ein.
- **[[Name oder Funktion]]** führt den Kalender und prüft jeden Monat, ob es Änderungen ohne Antrag gab.
