# Kompromittiertes Konto

Was zu tun ist, wenn jemand anderes das Passwort oder eine Sitzung eines Benutzerkontos haben könnte, vom ersten Anzeichen bis zum abgeschlossenen Fall.

## scope

Benutzerkonten, Postfächer und Administratorkonten von {{org}}, in eigenen Systemen und in Cloud-Diensten.

## activation

Starten Sie dieses Playbook schon bei einem Verdacht, ein Beweis ist nicht nötig. Typische Anzeichen:
unbekannte Anmeldungen oder Anmeldungen von Orten, an denen die Person nicht ist, MFA-Anfragen, die niemand ausgelöst hat, ein Passwort in einem Datenleck, Mails, welche die Person nicht verschickt hat, neue Weiterleitungsregeln oder eine Meldung der Person.
Wer in der IT Pikett hat, darf das Konto sofort sperren, ohne jemanden zu fragen.

## roles

- **Leitung, IT-Pikett:** [[Name, Telefon]], Stellvertretung [[Name, Telefon]]
- **Informationssicherheitsbeauftragte Person:** [[Name, Telefon]], entscheidet über Meldungen und weitere Schritte
- **Datenschutz:** [[Name, Telefon]], wenn Personendaten betroffen sein können
- **Verwaltung des Anmeldesystems:** [[Name oder Anbieter, Telefon]]
- **Vorgesetzte Person:** wird informiert, wenn das Konto länger als einige Stunden gesperrt bleibt

## steps

### In den ersten 15 Minuten

1. Eröffnen Sie in Stellwerk einen Incident und halten Sie fest, wer was wann gemeldet hat. Ergänzen Sie jeden Schritt mit der Uhrzeit.
2. Rufen Sie die Person auf einer bekannten Nummer an. Schreiben Sie nicht an das betroffene Konto oder Postfach: Die Angreifer könnten mitlesen.
3. Sperren Sie das Konto.
4. Beenden Sie alle Sitzungen und widerrufen Sie alle Tokens des Kontos, im Anmeldesystem und in Diensten mit eigener Anmeldung. Ein neues Passwort allein beendet keine Sitzung.
5. Ist es ein Administratorkonto? Informieren Sie jetzt die informationssicherheitsbeauftragte Person und prüfen Sie auch alle anderen Administratorkonten.

### In den ersten Stunden

6. Sichern Sie die Anmelde- und Audit-Protokolle der letzten 30 Tage ausserhalb des betroffenen Systems. Sie könnten überschrieben werden.
7. Prüfen Sie die MFA-Methoden und registrierten Geräte des Kontos. Entfernen Sie alles, was die Person nicht kennt.
8. Suchen Sie, was Angreifer zurücklassen: Weiterleitungs- und Posteingangsregeln, App-Berechtigungen, API-Tokens, neue Konten, geänderte Bankverbindungen oder Wiederherstellungsadressen.
9. Stellen Sie anhand der Protokolle fest, was das Konto geöffnet, heruntergeladen, geändert und verschickt hat. Suchen Sie dieselben Adressen und Geräte bei anderen Konten.
10. Prüfen Sie das Gerät der Person auf Schadsoftware, bevor sie sich darauf wieder anmeldet. Setzen Sie es im Zweifel neu auf.
11. Wurde vom Konto etwas verschickt? Warnen Sie die Empfänger über einen anderen Kanal, vor allem alle, die eine Rechnung oder einen Link erhalten haben.

### Beurteilen und melden

12. Wurden Personendaten geöffnet oder kopiert? Starten Sie das Playbook für Datenschutzverletzungen. Fristen können bereits laufen.
13. Prüfen Sie, welche weiteren Meldungen nötig sind: [[Behörden, Kunden, Versicherung]].

### Zurück zum Normalbetrieb

14. Setzen Sie ein neues Passwort, das nirgends sonst verwendet wird, richten Sie MFA neu ein und entsperren Sie das Konto gemeinsam mit der Person.
15. Beobachten Sie die Anmeldungen des Kontos während 30 Tagen.
16. Erklären Sie der Person ohne Vorwürfe, was passiert ist. Wem Vorwürfe gemacht werden, meldet das nächste Mal später.
17. Halten Sie Ursache und Erkenntnisse im Incident fest. Erstellen Sie für alles, was sich ändern muss, eine Aufgabe.
