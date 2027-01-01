# Kompromittierter Server

Was zu tun ist, wenn jemand in einen Server eingedrungen ist: isolieren, Beweise sichern, den Weg finden und neu aufsetzen.

## scope

Server, virtuelle Maschinen, Container und Netzwerkgeräte von {{org}}, im eigenen Rechenzentrum und ausserhalb.

## activation

Starten Sie dieses Playbook, wenn die Schutzsoftware einen Angriff auf einen Server meldet, unbekannte Programme, Aufgaben oder Administratoren auftauchen, ein Server mit unbekannten Adressen kommuniziert oder Protokolle fehlen.

## roles

- **Leitung, IT-Pikett:** [[Name, Telefon]], Stellvertretung [[Name, Telefon]]
- **Server- und Netzwerkadministration:** [[Name, Telefon]]
- **Verantwortliche Person des Systems:** [[Name, Telefon]], entscheidet mit der Leitung über das Abschalten
- **Informationssicherheitsbeauftragte Person:** [[Name, Telefon]], entscheidet über Meldungen und weitere Schritte
- **Externe Forensik:** [[Name oder Anbieter, Telefon]]

## steps

### Isolieren

1. Eröffnen Sie in Stellwerk einen Incident und halten Sie fest, wer was wann gemeldet hat. Ergänzen Sie jeden Schritt mit der Uhrzeit.
2. Isolieren Sie den Server im Netzwerk: Nur wer ihn untersucht, erreicht ihn noch. Schalten Sie ihn nicht aus und starten Sie ihn nicht neu, sonst gehen Spuren im Arbeitsspeicher verloren.
3. Sperren Sie die Adressen, mit denen der Server kommuniziert hat, auf der Firewall.
4. Melden Sie sich nicht mit einem Domänenadministrator daran an. Vielleicht warten die Angreifer genau darauf.

### Beweise sichern

5. Kopieren Sie Arbeitsspeicher und Datenträger oder erstellen Sie einen Snapshot mit Arbeitsspeicher. Halten Sie fest, wer es wann getan hat, und die Prüfsumme.
6. Sichern Sie die Protokolle von Server, Firewall, Anmeldesystem und Backup an einem Ort, den der Server nicht erreicht.
7. Geht der Vorfall über einen Server hinaus oder fehlt intern die Erfahrung? Ziehen Sie jetzt die externe Forensik bei.

### Ausmass klären

8. Finden Sie den Weg hinein: eine Schwachstelle, ein Passwort, ein offener Fernzugriff, ein Lieferant.
9. Suchen Sie auf allen anderen Servern nach denselben Spuren: Dateien, Aufgaben, Konten, Adressen.
10. Behandeln Sie alle Konten, die sich auf dem Server angemeldet haben, als kompromittiert, auch Dienstkonten.
11. Ist es ein Domain Controller oder das Anmeldesystem? Starten Sie zusätzlich den Plan zur Wiederherstellung der Identitäten.
12. Waren Personendaten darauf oder erreichbar? Starten Sie das Playbook für Datenschutzverletzungen.

### Neu aufsetzen

13. Schliessen Sie zuerst den Weg hinein, auf allen Systemen, die ihn haben.
14. Setzen Sie den Server neu auf und stellen Sie nur Daten wieder her. Verwenden Sie ein Backup von vor dem ersten Zugriff.
15. Ersetzen Sie alle Passwörter, Schlüssel und Zertifikate, die darauf waren.
16. Beobachten Sie den Server und seine Nachbarsysteme während 30 Tagen genau.
17. Halten Sie Ursache und Erkenntnisse im Incident fest. Erstellen Sie für alles, was sich ändern muss, eine Aufgabe.
