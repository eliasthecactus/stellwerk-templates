# Gehackte Website

Was zu tun ist, wenn unsere Website verändert wurde, Schadsoftware verteilt oder Besucher zu Betrügern führt, bis zum sauberen Neustart.

## scope

Alle Websites, Webshops und Portale unter den Domains von {{org}}, auch solche, die eine Agentur betreut.

## activation

Starten Sie dieses Playbook, wenn die Website fremde Inhalte zeigt, Browser oder Suchmaschinen davor warnen, Besucher umgeleitet werden oder unbekannte Administratoren oder Dateien auftauchen.

## roles

- **Leitung, IT-Pikett:** [[Name, Telefon]], Stellvertretung [[Name, Telefon]]
- **Agentur oder Hosting-Anbieter:** [[Name oder Anbieter, Telefon]]
- **Verantwortliche Person der Website:** [[Name, Telefon]], entscheidet über das Abschalten und Wiedereinschalten
- **Informationssicherheitsbeauftragte Person:** [[Name, Telefon]], entscheidet über Meldungen und weitere Schritte
- **Kommunikation:** [[Name, Telefon]], beantwortet als einzige Stelle Anfragen von Medien und Kundschaft

## steps

### Besucher schützen

1. Eröffnen Sie in Stellwerk einen Incident und halten Sie fest, wer was wann gemeldet hat. Ergänzen Sie jeden Schritt mit der Uhrzeit.
2. Erstellen Sie Screenshots und sichern Sie Dateien, Datenbank und Protokolle im jetzigen Zustand, bevor jemand etwas repariert.
3. Nehmen Sie die Website vom Netz und zeigen Sie eine statische Wartungsseite von einem anderen Server. Eine gehackte Website darf während der Untersuchung nicht online bleiben.
4. Ändern Sie die Passwörter von Content-Management, Hosting, Datenbank und Dateizugang und beenden Sie alle Sitzungen.

### Ursache finden

5. Suchen Sie in den Protokollen den ersten Zugriff der Angreifer. Alles, was seither geändert wurde, ist verdächtig.
6. Prüfen Sie Plug-ins, Themes und das System selbst auf bekannte Schwachstellen und die Liste der Administratoren auf unbekannte Namen.
7. Konnten die Angreifer auf Kundendaten, Bestellungen, Zahlungsangaben oder Formulareingaben zugreifen? Starten Sie das Playbook für Datenschutzverletzungen.
8. Prüfen Sie, ob andere Systeme dieselben Passwörter verwenden oder auf demselben Server stehen.

### Neu aufsetzen

9. Setzen Sie die Website aus einem sauberen Stand von vor dem Angriff oder aus den Originalquellen neu auf. Löschen Sie nicht einfach die fremden Dateien: Hintertüren werden leicht übersehen.
10. Installieren Sie alle Updates, entfernen Sie Ungenutztes und schalten Sie MFA für alle ein, die Inhalte ändern können.
11. Lassen Sie die Website von einer zweiten Person prüfen, bevor sie wieder online geht.

### Informieren

12. Informieren Sie Besucher offen, falls sie Schadsoftware erhalten oder auf einer falschen Seite Daten eingegeben haben könnten, und sagen Sie, was sie tun sollen.
13. Lassen Sie die Website von Suchmaschinen und Browserherstellern neu prüfen, damit Warnungen verschwinden.
14. Halten Sie Ursache und Erkenntnisse im Incident fest. Erstellen Sie für alles, was sich ändern muss, eine Aufgabe.
