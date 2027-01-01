# Ransomware

Was zu tun ist, wenn Dateien verschlüsselt sind oder jemand Lösegeld fordert: Ausbreitung stoppen, entscheiden und aus sauberen Backups neu aufbauen.

## scope

Alle Systeme von {{org}}: Arbeitsplätze, Server, Virtualisierung, Backups und Cloud-Dienste.

## activation

Starten Sie dieses Playbook, wenn sich Dateien nicht öffnen lassen und neue Endungen haben, wenn eine Lösegeldforderung erscheint, wenn die Schutzsoftware Ransomware meldet oder wenn sich viele Dateien gleichzeitig ändern.
Das IT-Pikett darf Systeme und ganze Netzwerke sofort trennen. Alles Weitere entscheidet der Krisenstab.

## roles

- **Leitung, IT-Leitung:** [[Name, Telefon]], Stellvertretung [[Name, Telefon]]
- **Krisenstab:** [[Name, Telefon]], wird in jedem Fall aufgeboten
- **Partner für Incident Response:** [[Firma, Notfallnummer, Vertragsnummer]]
- **Cyberversicherung:** [[Firma, Telefon, Policennummer]]
- **Kommunikation:** [[Name, Telefon]], spricht als einzige Stelle mit Medien und Kunden
- **Datenschutz:** [[Name, Telefon]]

## steps

### In den ersten 30 Minuten

1. Trennen Sie betroffene Systeme vom Netzwerk: Kabel ausziehen, WLAN ausschalten. Schalten Sie die Systeme nicht aus, im Arbeitsspeicher können Beweise und Schlüssel liegen.
2. Trennen Sie die Backups vom Netzwerk und stellen Sie sicher, dass niemand sie löschen kann. Das ist wichtiger als alles andere.
3. Trennen Sie die Verbindungen zwischen Standorten und zu Partnern, wenn Sie nicht sagen können, wie weit sich der Angriff ausgebreitet hat. Trennen Sie im Zweifel die Internetverbindung.
4. Rufen Sie den Krisenstab, den Partner für Incident Response und die Versicherung an. Die Versicherung will Schritten unter Umständen vorher zustimmen.
5. Verwenden Sie Kanäle, die nicht von unseren Systemen abhängen: Telefon oder [[Kanal für Notfälle]]. Die Angreifer könnten Mail und Chat mitlesen.

### Überblick verschaffen

6. Halten Sie im Incident fest, welche Systeme betroffen, welche sauber und welche unklar sind. Behandeln Sie unklare wie betroffene.
7. Sichern Sie Beweise: ein Foto der Forderung, eine verschlüsselte Datei, Protokolle und eine Kopie eines betroffenen Systems.
8. Sperren Sie alle Administratorkonten, die auf betroffenen Systemen verwendet wurden. Arbeiten Sie mit neuen Konten von einem sauberen Gerät aus.
9. Klären Sie mit dem Partner, wie und seit wann die Angreifer im Netz sind. Backups, die danach entstanden sind, können infiziert sein.
10. Prüfen Sie, ob Daten kopiert wurden. Die meisten Gruppen drohen heute auch mit der Veröffentlichung.

### Entscheiden und melden

11. Der Krisenstab entscheidet, welche Prozesse zuerst kommen, und löst deren Wiederherstellungspläne aus.
12. Antworten Sie den Angreifern nicht und bezahlen Sie nichts ohne Krisenstab, Polizei und Versicherung. Eine Zahlung garantiert weder die Daten noch Verschwiegenheit.
13. Erstatten Sie Anzeige bei der Kantonspolizei.
14. Betreiberinnen kritischer Infrastrukturen in der Schweiz melden einen Cyberangriff innert 24 Stunden nach der Entdeckung dem Bundesamt für Cybersicherheit (BACS). Gilt das für uns: [[ja oder nein, wer meldet]].
15. Sind Personendaten betroffen? Starten Sie das Playbook für Datenschutzverletzungen.
16. Informieren Sie Mitarbeitende, Kunden und Partner mit einem abgestimmten Text: was passiert ist, was nicht funktioniert, wann es Neuigkeiten gibt.

### Neu aufbauen

17. Schliessen Sie den Weg, über den die Angreifer gekommen sind, bevor etwas zurück ins Netzwerk geht.
18. Setzen Sie Systeme neu auf oder stellen Sie sie aus einem geprüften Backup von vor dem Angriff wieder her. Bereinigen Sie betroffene Systeme nicht.
19. Beginnen Sie mit dem Anmeldesystem, dann folgen die Netzwerkdienste und danach die Prozesse in der Reihenfolge des Krisenstabs.
20. Ändern Sie alle Passwörter: zuerst Administratoren und Dienstkonten, dann alle anderen.
21. Verbinden Sie ein System erst, wenn es aktualisiert, geschützt und überwacht ist.

### Danach

22. Überwachen Sie die Systeme mindestens 90 Tage lang eng. Angreifer kommen oft zurück.
23. Führen Sie innert zwei Wochen eine Nachbesprechung durch und halten Sie Erkenntnisse und Aufgaben im Incident fest.
