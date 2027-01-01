# Wiederherstellung des Anmeldesystems

Wie Active Directory, Entra ID oder ein anderes Anmeldesystem nach einem Angriff oder Ausfall zurückkommt. Ohne dieses funktioniert fast nichts.

## scope

Die Anmeldesysteme von {{org}} mit Administratoren, Synchronisation, MFA und Zertifikaten.

## activation

Starten Sie diesen Plan, wenn sich niemand mehr anmelden kann, ein Domain Controller oder das Cloud-Verzeichnis kompromittiert ist oder Fremde darin Administratorrechte hatten.

## roles

- **Leitung, IT-Leitung:** [[Name, Telefon]], Stellvertretung [[Name, Telefon]]
- **Administration des Verzeichnisses:** [[Name, Telefon]]
- **Verwahrung der Notfallkonten:** [[Name, Telefon]], Stellvertretung [[Name, Telefon]]
- **Externe Fachleute:** [[Name oder Anbieter, Telefon]]
- **Informationssicherheitsbeauftragte Person:** [[Name, Telefon]], entscheidet über Meldungen und weitere Schritte

## steps

### Vorbereiten

1. Eröffnen Sie in Stellwerk einen Incident und halten Sie fest, wer was wann gemeldet hat. Ergänzen Sie jeden Schritt mit der Uhrzeit.
2. Holen Sie Notfallkonten, Wiederherstellungskennwort des Verzeichnisses und diesen Plan aus der Offline-Kopie: [[Ort]].
3. War es ein Angriff? Trennen Sie die Verbindungen zum Internet und zwischen den Standorten und arbeiten Sie in einem isolierten Netzwerk.
4. Wählen Sie das Backup. Nach einem Angriff stammt es von vor dem ersten Zugriff der Angreifer, auch wenn dabei Daten verloren gehen.

### Wiederherstellen

5. Stellen Sie pro Domäne einen Domain Controller auf einem frisch installierten System wieder her, beginnend mit der Stammdomäne.
6. Entfernen Sie alle anderen Domain Controller aus dem Verzeichnis. Sie werden später neu aufgesetzt und nicht wiederhergestellt.
7. Prüfen Sie Namensauflösung und Zeit. Die meisten Anmeldeprobleme kommen von dort.
8. Cloud-Verzeichnis: Melden Sie sich mit einem Notfallkonto an, prüfen Sie die Administratoren und stellen Sie gelöschte Objekte aus dem Papierkorb wieder her.

### Angreifer aussperren

9. Ändern Sie die Passwörter aller Administratoren und Dienstkonten.
10. Ändern Sie das Passwort des Kontos krbtgt zweimal, mit genügend Abstand für die Replikation.
11. Prüfen Sie Administratorgruppen, Delegationen, Gruppenrichtlinien, Vertrauensstellungen, Synchronisationskonten und Zertifikatsvorlagen anhand der Dokumentation.
12. Ersetzen Sie die Schlüssel für die Token-Signatur und die Zertifikate der Anmeldung.

### Zugang wieder öffnen

13. Testen Sie mit wenigen Personen: Anmeldung, MFA, Dateizugriff, die wichtigsten Anwendungen.
14. Setzen Sie weitere Domain Controller auf und verbinden Sie die Standorte nacheinander.
15. Nach einem Angriff erhalten alle ein neues Passwort, persönlich oder per Video übergeben, nachdem die Identität geprüft wurde.
16. Tragen Sie Eintritte, Austritte und Änderungen seit dem Tag des Backups nach.
17. Erstellen Sie sofort ein neues Backup und legen Sie eine Kopie offline ab.
18. Halten Sie Ursache und Erkenntnisse im Incident fest. Erstellen Sie für alles, was sich ändern muss, eine Aufgabe.
