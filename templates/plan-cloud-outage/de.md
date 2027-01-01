# Ausfall eines Cloud-Dienstes

Wie wir weiterarbeiten, wenn Mail, Dateien, Zusammenarbeit oder eine Fachanwendung in der Cloud für Stunden oder Tage ausfällt.

## scope

Die Cloud-Dienste von {{org}}: [[Dienste]].

## activation

Starten Sie diesen Plan, wenn ein Cloud-Dienst länger als [[Anzahl, zum Beispiel 60]] Minuten ausgefallen ist und der Anbieter keinen oder einen späten Zeitpunkt für die Rückkehr nennt.
Wurde der Dienst angegriffen? Arbeiten Sie zusätzlich mit dem Playbook für Vorfälle bei Lieferanten.

## roles

- **Leitung, IT-Pikett:** [[Name, Telefon]], Stellvertretung [[Name, Telefon]]
- **Verantwortliche Person des Dienstes:** [[Name, Telefon]], entscheidet über die Ersatzlösung
- **Support des Anbieters:** [[Vertragsnummer, Adresse, Telefon]]

## steps

### Beurteilen

1. Prüfen Sie die Statusseite des Anbieters und testen Sie aus einem anderen Netzwerk, ob es an unserem Anschluss liegt.
2. Eröffnen Sie beim Anbieter einen Fall und notieren Sie Nummer und Uhrzeit. Sie zählen für Gutschriften gemäss Vertrag.
3. Klären Sie, was davon abhängt: Anmeldung, Schnittstellen, Telefonie, Backups, Überwachung.
4. Informieren Sie alle über den zweiten Kanal: [[Kanal]].

### Weiterarbeiten

5. Mail: Verwenden Sie [[Ersatzadresse oder Ersatzdienst]]. Die Absender bewahren eingehende Mails einige Tage auf, ändern Sie die Mail-Einträge also nicht zu früh.
6. Dateien: Verwenden Sie die synchronisierten Kopien oder stellen Sie die wichtigsten aus unserem eigenen Backup wieder her: [[Ort]].
7. Sitzungen und Chat: Verwenden Sie das Telefon und [[Ersatzdienst]].
8. Fachanwendungen: Arbeiten Sie mit dem letzten Export und auf Papier und nummerieren Sie die Blätter.
9. Fällt die Anmeldung aus? Verwenden Sie für die nötige Administration die Notfallkonten.
10. Niemand verwendet private Mail- oder Dateidienste für Geschäftsdaten.

### Wenn es Tage dauert

11. Die für den Dienst verantwortliche Person und die Geschäftsleitung entscheiden über einen Wechsel auf einen Ersatz. Vergleichen Sie den Aufwand mit der erwarteten Dauer.
12. Informieren Sie Kunden und Partner, wie wir erreichbar sind.

### Zurück zum Normalbetrieb

13. Prüfen Sie, ob Daten fehlen oder doppelt vorhanden sind, bevor alle wieder arbeiten.
14. Übernehmen Sie Daten aus der Ersatzlösung und löschen Sie sie dort.
15. Verlangen Sie vom Anbieter einen Bericht und Gutschriften. Prüfen Sie, ob der Dienst unsere Anforderungen noch erfüllt.
16. Halten Sie Ursache und Erkenntnisse im Incident fest. Erstellen Sie für alles, was sich ändern muss, eine Aufgabe.
