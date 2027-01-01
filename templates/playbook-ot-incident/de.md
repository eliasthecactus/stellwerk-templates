# Cybervorfall in einer Steuerungsanlage

Was zu tun ist, wenn Steuerungen, Leitsystem oder Fernwirktechnik angegriffen werden: zuerst die Sicherheit von Menschen und Anlage, dann die Untersuchung.

## scope

Steuerungen, Leitsystem, Schutz- und Fernwirktechnik sowie Engineering-Stationen von {{org}} mit den Netzwerken, die sie verbinden.

## activation

Starten Sie dieses Playbook, wenn eine Anlage etwas tut, das niemand befohlen hat, Anzeige und Wirklichkeit nicht übereinstimmen, Parameter oder Programme geändert wurden, unbekannte Geräte im Netzwerk auftauchen oder das Büronetz angegriffen wird und Verbindungen zur Anlage bestehen.
Die Schichtleitung darf die Anlage jederzeit in einen sicheren Zustand bringen, ohne die IT zu fragen.

## roles

- **Leitung, Anlagenbetrieb:** [[Name, Telefon]], Stellvertretung [[Name, Telefon]], hat bei allem, was die Anlage berührt, das letzte Wort
- **Leittechnik:** [[Name, Telefon]]
- **IT-Pikett:** [[Name, Telefon]]
- **Informationssicherheitsbeauftragte Person:** [[Name, Telefon]], entscheidet über Meldungen und weitere Schritte
- **Hersteller der Steuerung:** [[Name oder Anbieter, Telefon]]
- **Sicherheitsbeauftragte Person (Arbeitssicherheit):** [[Name, Telefon]]

## steps

### Sicherheit zuerst

1. Sind Menschen, Umwelt oder Anlage in Gefahr? Bringen Sie die Anlage in einen sicheren Zustand und räumen Sie den Bereich. Rufen Sie 112, 117, 118 oder 144 an.
2. Prüfen Sie die Werte vor Ort am Gerät selbst. Verlassen Sie sich nicht allein auf die Leitstelle.
3. Entscheiden Sie, ob die Anlage weiterläuft, von Hand betrieben oder abgestellt wird. Verwenden Sie den Plan für den Handbetrieb.

### Trennen

4. Eröffnen Sie in Stellwerk einen Incident und halten Sie fest, wer was wann gemeldet hat. Ergänzen Sie jeden Schritt mit der Uhrzeit.
5. Trennen Sie die Verbindungen der Anlage zum Büronetz, zum Internet und zur Fernwartung: [[Ort des Schalters oder Steckers]].
6. Schalten Sie Steuerungen nicht aus und scannen Sie sie nicht ohne die Leittechnik. Beides kann die Anlage zum Stillstand bringen.
7. Halten Sie Engineering-Laptops und USB-Sticks, die kürzlich angeschlossen waren, von allen Anlagen fern.

### Untersuchen

8. Sichern Sie Protokolle von Leitsystem, Firewalls und Fernzugriff und fotografieren Sie Anzeigen.
9. Vergleichen Sie Programme und Parameter der Steuerungen mit dem letzten freigegebenen Stand: [[Ablageort der Sicherungen]].
10. Ziehen Sie den Hersteller bei, per Telefon und nicht über die betroffene Fernwartung.

### Melden

11. Betreiberinnen kritischer Infrastrukturen melden den Angriff innert 24 Stunden nach der Entdeckung dem Bundesamt für Cybersicherheit (BACS).
12. Informieren Sie alle, die von der Anlage abhängen: [[Netzbetreiber, Aufsichtsbehörde, Unterlieger, Blaulichtorganisationen]].

### Wieder in Betrieb nehmen

13. Setzen Sie betroffene Stationen neu auf und laden Sie Programme nur aus dem freigegebenen Stand.
14. Testen Sie die Sicherheitsfunktionen, bevor die Anlage wieder automatisch läuft. Der Anlagenbetrieb gibt schriftlich frei.
15. Verbinden Sie die Netzwerke nacheinander wieder und beobachten Sie sie genau.
16. Halten Sie Ursache und Erkenntnisse im Incident fest. Erstellen Sie für alles, was sich ändern muss, eine Aufgabe.
