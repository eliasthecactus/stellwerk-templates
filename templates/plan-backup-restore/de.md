# Backup und Wiederherstellung

Was gesichert wird, wo die Kopien liegen und wie Systeme und Daten in der richtigen Reihenfolge wiederhergestellt werden, von der einzelnen Datei bis zum Ganzen.

## scope

Server, Datenbanken, Dateiablagen, Konfigurationen und Daten in Cloud-Diensten von {{org}}.
Nicht abgedeckt: Daten, die nur auf Arbeitsplätzen gespeichert sind. Sie werden nicht gesichert.

## activation

Starten Sie diesen Plan, wenn Daten gelöscht oder beschädigt wurden, wenn sich ein System nicht innerhalb seiner Wiederherstellungszeit reparieren lässt oder wenn der Krisenstab einen Neuaufbau anordnet.
Der IT-Betrieb stellt einzelne Dateien ohne weitere Freigabe wieder her. Über die Wiederherstellung eines ganzen Systems entscheidet die verantwortliche Person, weil alles nach dem letzten Backup verloren geht.

## roles

- **Leitung, IT-Betrieb:** [[Name, Telefon]], Stellvertretung [[Name, Telefon]]
- **Backup-System:** [[Name oder Anbieter, Telefon]]
- **Verantwortliche der Systeme:** siehe Asset in Stellwerk
- **Zugang zur Offline-Kopie:** [[zwei Namen, Telefon]]
- **Notfallkonten und Schlüssel der Backups:** [[Ort, wer Zugang hat]]

## steps

### Was wir haben

1. Backup-System: [[Produkt, Adresse, Dokumentation]]
2. Tägliche Kopien: [[wo, wie lange sie aufbewahrt werden]]
3. Kopie an einem anderen Standort oder bei einem Anbieter: [[wo, wie lange sie aufbewahrt wird]]
4. Kopie, die nicht verändert und nicht über das Netzwerk erreicht werden kann: [[wo, wie oft sie erstellt wird]]

### Vorbereiten

5. Klären Sie, was seit wann und warum fehlt. Stellen Sie nichts wieder her, bevor die Ursache behoben ist.
6. Verdacht auf einen Angriff: Stoppen Sie und arbeiten Sie mit dem Playbook für Ransomware. Verwenden Sie nur Backups von vor dem Angriff.
7. Wählen Sie das Backup: das letzte, das sicher in Ordnung ist. Sagen Sie der verantwortlichen Person, was fehlen wird, und holen Sie ihren Entscheid ein.
8. Bewahren Sie den beschädigten Zustand auf, wenn der Platz reicht. Er wird vielleicht noch gebraucht.

### Wiederherstellen

9. Stellen Sie zuerst an einem anderen Ort wieder her, nicht über das Original.
10. Mehrere Systeme: Halten Sie diese Reihenfolge ein: [[1. Netzwerk und Anmeldung, 2. Datenbanken, 3. Anwendungen, 4. Dateiablagen]].
11. Prüfen Sie, dass das System startet, dass die Daten vollständig sind und dass die neusten Einträge so alt sind wie erwartet.
12. Lassen Sie die verantwortliche Person mit echten Aufgaben testen und schriftlich bestätigen, dass das System verwendet werden darf.
13. Verbinden Sie es wieder mit den anderen Systemen und prüfen Sie Schnittstellen und geplante Aufträge.

### Abschliessen

14. Halten Sie Beginn, Ende, verwendetes Backup und Verlust fest. Vergleichen Sie mit Wiederherstellungszeit und Wiederherstellungspunkt des Prozesses.
15. Prüfen Sie, dass das wiederhergestellte System wieder gesichert wird.

### Regelmässig beweisen

16. Stellen Sie jeden Monat einige zufällige Dateien wieder her. Stellen Sie jedes halbe Jahr ein ganzes System wieder her und erfassen Sie das in Stellwerk als Übung.
