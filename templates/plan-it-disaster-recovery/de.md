# IT-Notfallplan (Disaster Recovery)

Wie die IT nach einem Totalausfall des Rechenzentrums oder der zentralen Systeme zurückkehrt: in welcher Reihenfolge, durch wen und auf welcher Infrastruktur.

## scope

Die zentrale IT von {{org}}: Netzwerk, Speicher, Virtualisierung, Anmeldung, Mail, Telefonie und die Anwendungen der zeitkritischen Prozesse.

## activation

Starten Sie diesen Plan, wenn mehrere zentrale Systeme gleichzeitig ausgefallen sind und eine Reparatur vor Ort länger als [[Anzahl, zum Beispiel 4]] Stunden dauert.
Die IT-Leitung entscheidet über den Wechsel an den Ersatzstandort. Ist ein Angriff die Ursache? Arbeiten Sie zuerst mit dem Playbook für Ransomware: Ein Wechsel könnte die Angreifer mitnehmen.

## roles

- **Leitung, IT-Leitung:** [[Name, Telefon]], Stellvertretung [[Name, Telefon]]
- **Netzwerk und Telefonie:** [[Name, Telefon]]
- **Server, Speicher und Backup:** [[Name, Telefon]]
- **Anwendungen:** [[Name, Telefon]]
- **Ersatzstandort oder Hosting-Anbieter:** [[Name oder Anbieter, Telefon]]
- **Hardwarelieferant mit Liefergarantie:** [[Name oder Anbieter, Telefon]]

## steps

### Entscheiden

1. Eröffnen Sie in Stellwerk einen Incident und halten Sie fest, wer was wann gemeldet hat. Ergänzen Sie jeden Schritt mit der Uhrzeit.
2. Nehmen Sie diesen Plan, die Netzwerkpläne und die Notfallpasswörter aus der Offline-Kopie: [[Ort]].
3. Schätzen Sie die Dauer der Reparatur und vergleichen Sie sie mit der tolerierbaren Ausfallzeit der Prozesse. Entscheiden Sie über den Wechsel und notieren Sie die Uhrzeit.
4. Informieren Sie Krisenstab, Prozessverantwortliche und Service Desk. Sagen Sie, wann die nächste Meldung folgt.

### Grundlage schaffen

5. Stellen Sie sicher, dass der alte Standort keine Daten mehr schreibt, bevor der neue startet.
6. Starten Sie das Netzwerk: Internet, Firewall, interne Netze, Namensauflösung, Zeit.
7. Starten Sie das Anmeldesystem und prüfen Sie, ob sich Administratoren anmelden können.
8. Starten Sie Speicher, Virtualisierung und Backup-System. Prüfen Sie den Stand der Daten und teilen Sie den Prozessverantwortlichen mit, was verloren ist.

### Anwendungen zurückbringen

9. Starten Sie die Anwendungen in dieser Reihenfolge: [[1. System, 2. System, 3. System]]. Sie richtet sich nach der tolerierbaren Ausfallzeit und den Abhängigkeiten.
10. Lassen Sie jede Anwendung von der für den Prozess verantwortlichen Person testen, bevor alle anderen Zugang erhalten.
11. Starten Sie Schnittstellen zu Partnern zuletzt und prüfen Sie auf doppelte oder fehlende Übertragungen.
12. Schalten Sie auch am Ersatzstandort Malware-Schutz, Überwachung und Backup ein. Er ist jetzt die Produktion.

### Zurückkehren

13. Planen Sie die Rückkehr als eigene Änderung mit Termin, Test und Rückfallebene. Beeilen Sie sich nicht.
14. Kopieren Sie die Daten zurück, vergleichen Sie sie, schalten Sie um und halten Sie den Ersatzstandort mindestens eine Woche bereit.
15. Halten Sie für jedes System die tatsächliche Dauer fest und vergleichen Sie sie mit dem Ziel. Erstellen Sie für alles, was zu lange gedauert hat, eine Aufgabe.
