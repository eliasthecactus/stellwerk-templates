# Offengelegter Schlüssel oder offengelegtes Systempasswort

Was zu tun ist, wenn ein API-Schlüssel, ein Zertifikatsschlüssel oder ein Dienstpasswort in einem Code-Repository, Chat, Ticket oder Protokoll gelandet ist.

## scope

Schlüssel, Tokens, Zertifikate und Passwörter, mit denen sich Systeme und Programme von {{org}} anmelden, signieren oder verschlüsseln.

## activation

Starten Sie dieses Playbook, sobald ein Geheimnis für Unbefugte sichtbar war, auch nur kurz. In öffentlichen Repositories finden Programme solche Schlüssel innert Minuten.
Für das Passwort einer Person verwenden Sie das Playbook für kompromittierte Konten.

## roles

- **Leitung, IT-Pikett:** [[Name, Telefon]], Stellvertretung [[Name, Telefon]]
- **Verantwortliche Person des Systems:** [[Name, Telefon]], weiss, was vom Schlüssel abhängt
- **Entwicklung:** [[Name, Telefon]], ändert Code und Auslieferung
- **Informationssicherheitsbeauftragte Person:** [[Name, Telefon]], entscheidet über Meldungen und weitere Schritte

## steps

### Wertlos machen

1. Eröffnen Sie in Stellwerk einen Incident und halten Sie fest, wer was wann gemeldet hat. Ergänzen Sie jeden Schritt mit der Uhrzeit.
2. Stellen Sie fest, was das Geheimnis öffnet: welches System, mit welchen Rechten, von wo aus.
3. Widerrufen Sie es sofort, wenn es Zugang zur Produktion oder zu Personendaten gibt, auch wenn dadurch etwas ausfällt. Erstellen Sie sonst zuerst ein neues, stellen Sie um und widerrufen Sie danach das alte.
4. Prüfen Sie, dass das alte Geheimnis wirklich nicht mehr funktioniert.
5. Ist es der Schlüssel eines Zertifikats? Lassen Sie das Zertifikat sperren und mit einem neuen Schlüssel ein neues ausstellen.

### Wurde es benutzt?

6. Suchen Sie in den Protokollen jede Verwendung seit dem Tag, an dem es sichtbar wurde, vor allem von unbekannten Adressen.
7. Suchen Sie, was Eindringlinge anlegen würden: neue Konten, Schlüssel, Server, Berechtigungen. Prüfen Sie auch die Rechnung von Cloud-Diensten.
8. Wurde es von Fremden verwendet? Informieren Sie die informationssicherheitsbeauftragte Person. Waren Personendaten erreichbar? Starten Sie das Playbook für Datenschutzverletzungen.

### Aufräumen

9. Entfernen Sie das Geheimnis aus Code, Chat oder Ticket. In einem Repository bleibt es im Verlauf: Das Widerrufen schützt, nicht das Löschen.
10. Suchen Sie am selben Ort nach weiteren Geheimnissen und behandeln Sie diese gleich.
11. Legen Sie das neue im Tresor für Geheimnisse ab: [[System]]. Programme lesen es dort und nicht aus einer Datei im Code.

### Danach

12. Schalten Sie eine Prüfung ein, die Geheimnisse abweist, bevor sie in ein Repository gelangen.
13. Beschränken Sie die Rechte des neuen Geheimnisses auf das Nötige und geben Sie ihm ein Ablaufdatum.
14. Halten Sie Ursache und Erkenntnisse im Incident fest. Erstellen Sie für alles, was sich ändern muss, eine Aufgabe.
