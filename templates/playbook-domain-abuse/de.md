# Missbrauch unseres Namens oder unserer Domain

Was zu tun ist, wenn Betrüger eine ähnliche Webadresse, einen falschen Shop oder falsche Profile unter unserem Namen verwenden oder unsere Domain übernommen wurde.

## scope

Namen, Marken, Domains und Profile in sozialen Medien von {{org}} sowie Nachahmungen davon.

## activation

Starten Sie dieses Playbook, wenn Kunden nach Mails oder Angeboten fragen, die nicht von uns stammen, eine Seite unsere nachahmt, ein falsches Profil auftaucht oder unsere eigene Domain an einen anderen Ort führt.

## roles

- **Leitung, informationssicherheitsbeauftragte Person:** [[Name, Telefon]], Stellvertretung [[Name, Telefon]]
- **Domain-Verwaltung:** [[Name oder Anbieter, Telefon]]
- **Rechtsberatung:** [[Name oder Anbieter, Telefon]]
- **Kommunikation:** [[Name, Telefon]], beantwortet als einzige Stelle Anfragen von Medien und Kundschaft

## steps

### Beurteilen

1. Eröffnen Sie in Stellwerk einen Incident und halten Sie fest, wer was wann gemeldet hat. Ergänzen Sie jeden Schritt mit der Uhrzeit.
2. Sichern Sie Screenshots mit Adresse und Uhrzeit, die Mail mit vollständigem Header und die Registrierungsdaten der Domain.
3. Wurde unsere eigene Domain geändert? Rufen Sie sofort die Registrierungsstelle an, sperren Sie den Zugang und setzen Sie die Einträge zurück.
4. Klären Sie, was die Betrüger wollen: Passwörter, Zahlungen, Bestellungen oder Personendaten.

### Entfernen lassen

5. Melden Sie die Seite mit Belegen dem Hosting-Anbieter und der Registrierungsstelle. Für .ch-Domains nimmt auch die Registry Meldungen entgegen.
6. Melden Sie die Adresse dem Bundesamt für Cybersicherheit (antiphishing.ch) und den Browserherstellern, damit Besucher gewarnt werden.
7. Melden Sie falsche Profile direkt auf der Plattform, als Inhaberin des Namens.
8. Sperren Sie die Adresse im eigenen Mailsystem und Netzwerk.

### Warnen

9. Warnen Sie die Kundschaft auf unserer Website und sagen Sie, woran sie uns erkennt: [[echte Adressen und Kanäle]].
10. Geben Sie Service Desk und Empfang eine kurze Antwort für Anfragen.
11. Haben Personen Geld oder Daten verloren? Raten Sie ihnen zu einer Anzeige bei der Polizei und zur Information ihrer Bank.

### Vorbeugen

12. Prüfen Sie SPF, DKIM und DMARC für alle unsere Domains, auch für solche, die keine Mails versenden.
13. Schützen Sie den Zugang zur Domain-Verwaltung mit MFA und einer Registrar-Sperre.
14. Prüfen Sie, ob naheliegende Tippfehler-Domains registriert werden sollen, und lassen Sie neue ähnliche Domains beobachten.
15. Halten Sie Ursache und Erkenntnisse im Incident fest. Erstellen Sie für alles, was sich ändern muss, eine Aufgabe.
