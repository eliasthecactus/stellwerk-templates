# Überlastungsangriff (DDoS)

Was zu tun ist, wenn eine Website, ein Dienst oder der Internetanschluss mit Anfragen überflutet wird und niemand mehr damit arbeiten kann.

## scope

Websites, Kundenportale, Fernzugriff und Internetanschlüsse von {{org}}, egal ob wir sie betreiben oder ein Anbieter.

## activation

Starten Sie dieses Playbook, wenn ein Dienst langsam oder nicht erreichbar ist und die Zahl der Anfragen oder der Datenverkehr weit über dem Üblichen liegt, oder wenn jemand einen Angriff androht und Geld verlangt.
Schliessen Sie zuerst aus, dass eine eigene Änderung, ein defektes Gerät oder eine erfolgreiche Werbeaktion die Ursache ist.

## roles

- **Leitung, IT-Pikett:** [[Name, Telefon]], Stellvertretung [[Name, Telefon]]
- **Internetanbieter, Notfallnummer:** [[Name oder Anbieter, Telefon]]
- **Hosting oder Schutzdienst:** [[Name oder Anbieter, Telefon]]
- **Informationssicherheitsbeauftragte Person:** [[Name, Telefon]], entscheidet über Meldungen und weitere Schritte
- **Kommunikation:** [[Name, Telefon]], beantwortet als einzige Stelle Anfragen von Medien und Kundschaft

## steps

### In den ersten 30 Minuten

1. Eröffnen Sie in Stellwerk einen Incident und halten Sie fest, wer was wann gemeldet hat. Ergänzen Sie jeden Schritt mit der Uhrzeit.
2. Stellen Sie fest, was betroffen ist: eine Seite, ein Server, die Namensauflösung oder der ganze Anschluss. Sichern Sie Grafiken und Protokolle, sie werden später gebraucht.
3. Rufen Sie den Internetanbieter und den Schutzdienst an. Nennen Sie Adresse, Beginn und Art des Datenverkehrs und verlangen Sie, dass er gefiltert wird, bevor er uns erreicht.
4. Informieren Sie den Service Desk und die Betroffenen, was nicht funktioniert und wann die nächste Meldung folgt.

### Schaden begrenzen

5. Begrenzen Sie die Zahl der Anfragen pro Adresse, sperren Sie nicht benötigte Länder und Protokolle und schalten Sie aufwendige Funktionen wie die Suche ab.
6. Trennen Sie, was weiterlaufen muss: Legen Sie Fernzugriff, Telefonie und Mail auf einen anderen Anschluss, falls die Website denselben benutzt.
7. Schalten Sie bei einem anderen Anbieter eine einfache Statusseite mit einer Telefonnummer für dringende Anliegen auf.
8. Beobachten Sie die übrigen Systeme genau. Ein Überlastungsangriff soll manchmal von einem Einbruch ablenken.

### Erpressung und Meldungen

9. Bezahlen Sie nicht und antworten Sie nicht auf eine Erpressung. Bewahren Sie die Nachricht mit dem vollständigen Header auf.
10. Erstatten Sie Anzeige bei der Polizei und prüfen Sie, welche weiteren Meldungen nötig sind: [[Behörden, Kunden, Versicherung]].

### Zurück zum Normalbetrieb

11. Heben Sie die Einschränkungen nacheinander auf und beobachten Sie den Datenverkehr mindestens 24 Stunden lang. Solche Angriffe kommen oft in Wellen.
12. Halten Sie Ursache und Erkenntnisse im Incident fest. Erstellen Sie für alles, was sich ändern muss, eine Aufgabe.
