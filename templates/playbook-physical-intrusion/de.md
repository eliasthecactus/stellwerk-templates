# Einbruch oder fremde Person im Gebäude

Was nach einem Einbruch zu tun ist oder wenn eine fremde Person in geschützten Räumen war: zuerst die Menschen, dann die Spuren, dann die Informationen.

## scope

Alle Gebäude und Räume von {{org}}, auch Serverräume, Archive und Aussenanlagen.

## activation

Starten Sie dieses Playbook nach einem Alarm, bei beschädigten Türen oder Fenstern, wenn etwas fehlt oder wenn eine Person ohne Berechtigung in einem geschützten Bereich war.
Ist die Person noch da oder wissen Sie es nicht? Gehen Sie nicht hinein. Rufen Sie 117 an und warten Sie draussen.

## roles

- **Leitung, Gebäudemanagement:** [[Name, Telefon]], Stellvertretung [[Name, Telefon]]
- **Polizei:** 117
- **IT-Pikett:** [[Name, Telefon]], prüft Geräte und Serverräume
- **Schlösser, Glas und Alarmanlage:** [[Name oder Anbieter, Telefon]]
- **Informationssicherheitsbeauftragte Person:** [[Name, Telefon]], entscheidet über Meldungen und weitere Schritte

## steps

### Sicherheit zuerst

1. Niemand bringt sich in Gefahr. Halten Sie niemanden fest, merken Sie sich aber Aussehen und Fluchtrichtung.
2. Rufen Sie die Polizei und warten Sie auf sie, bevor Sie das Gebäude betreten.
3. Berühren Sie nichts und sperren Sie den Bereich ab, bis die Polizei die Spuren gesichert hat.

### Bestand aufnehmen

4. Eröffnen Sie in Stellwerk einen Incident und halten Sie fest, wer was wann gemeldet hat. Ergänzen Sie jeden Schritt mit der Uhrzeit.
5. Fotografieren Sie und erstellen Sie eine Liste, was fehlt oder beschädigt ist, mit Seriennummern aus dem Asset-Register.
6. Sichern Sie die Aufzeichnungen von Kameras, Alarmanlage und Schliesssystem, bevor sie überschrieben werden.
7. Prüfen Sie, ob etwas hinzugekommen ist: unbekannte Geräte an Steckdosen, Netzwerkanschlüssen, Tastaturen und Druckern.

### Informationen schützen

8. Fehlen Geräte? Starten Sie für jedes das Playbook für verlorene Geräte.
9. Fehlen Papiere, Datenträger, Schlüssel oder Badges? Halten Sie fest, was darauf war, sperren Sie Badges und lassen Sie Schlösser ersetzen.
10. War jemand im Serverraum oder an einem nicht gesperrten Computer? Behandeln Sie die Systeme dort als kompromittiert, bis sie geprüft sind.
11. Können Personendaten eingesehen oder mitgenommen worden sein? Starten Sie das Playbook für Datenschutzverletzungen.

### Zurück zum Normalbetrieb

12. Lassen Sie Türen, Fenster und Alarmanlage am selben Tag reparieren oder das Gebäude bewachen.
13. Erstatten Sie Strafanzeige und informieren Sie die Versicherung: [[Versicherung, Policennummer]].
14. Informieren Sie die Mitarbeitenden und bieten Sie Personen Unterstützung an, die den Eindringlingen begegnet sind.
15. Halten Sie Ursache und Erkenntnisse im Incident fest. Erstellen Sie für alles, was sich ändern muss, eine Aufgabe.
