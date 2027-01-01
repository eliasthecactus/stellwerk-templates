# Einbruch in die Cloud-Umgebung

Was zu tun ist, wenn Fremde in Microsoft 365, Azure, AWS oder einer anderen Cloud Administratorrechte haben oder dort Ressourcen anlegen.

## scope

Alle Cloud-Umgebungen und Mandanten von {{org}} mit den Identitäten, Anwendungen, Daten und Servern darin.

## activation

Starten Sie dieses Playbook, wenn unbekannte Administratoren, Anwendungen oder Server auftauchen, die Rechnung grundlos steigt, Schutzeinstellungen geändert wurden oder der Anbieter uns warnt.
Ist nur ein gewöhnliches Konto betroffen? Verwenden Sie das Playbook für kompromittierte Konten.

## roles

- **Leitung, IT-Pikett:** [[Name, Telefon]], Stellvertretung [[Name, Telefon]]
- **Cloud-Administration:** [[Name oder Anbieter, Telefon]]
- **Verwahrung der Notfallkonten:** [[Name, Telefon]], Stellvertretung [[Name, Telefon]]
- **Informationssicherheitsbeauftragte Person:** [[Name, Telefon]], entscheidet über Meldungen und weitere Schritte
- **Support des Cloud-Anbieters:** [[Vertragsnummer, Adresse für Sicherheitsvorfälle]]

## steps

### Kontrolle zurückgewinnen

1. Eröffnen Sie in Stellwerk einen Incident und halten Sie fest, wer was wann gemeldet hat. Ergänzen Sie jeden Schritt mit der Uhrzeit.
2. Melden Sie sich mit einem Notfallkonto von einem sauberen Gerät aus an. Besprechen Sie den Vorfall per Telefon und nicht im Chat der betroffenen Cloud.
3. Listen Sie alle Konten mit Administratorrechten auf. Sperren Sie jedes unbekannte oder missbrauchte Konto und beenden Sie alle Sitzungen.
4. Sperren Sie Anwendungen und Schlüssel, die während des Angriffs hinzugefügt oder berechtigt wurden. Sie bleiben auch nach einer Passwortänderung gültig.
5. Prüfen Sie Föderationen, vertrauenswürdige Domains und vertrauenswürdige Netzwerke. Entfernen Sie, was Sie nicht eingerichtet haben.

### Spuren sichern

6. Exportieren Sie jetzt die Anmelde- und Audit-Protokolle aller Dienste. Viele werden nur 30 oder 90 Tage aufbewahrt.
7. Halten Sie unbekannte Server an und erstellen Sie einen Snapshot. Löschen Sie sie noch nicht.
8. Eröffnen Sie beim Anbieter einen dringenden Fall und verlangen Sie Protokolle, die nur der Anbieter hat.

### Ausmass klären

9. Finden Sie den ersten Zugriff und alles, was die Angreifer danach getan haben: Mailregeln, geteilte Links, Downloads, neue Regionen, geänderte Einstellungen.
10. Ist die Cloud mit unserem eigenen Netzwerk verbunden? Prüfen Sie auch die Synchronisation und ihre Konten.
11. Waren Personendaten erreichbar? Starten Sie das Playbook für Datenschutzverletzungen.

### Bereinigen

12. Ersetzen Sie alle Schlüssel, Geheimnisse und Zertifikate, welche die Angreifer lesen konnten.
13. Vergleichen Sie die Einstellungen mit der freigegebenen Grundkonfiguration und setzen Sie sie zurück: [[Ablageort der Grundkonfiguration]].
14. Verlangen Sie für alle mit Administratorrechten MFA, die Phishing standhält, und vergeben Sie Rechte nur auf Zeit.
15. Klären Sie mit dem Anbieter die Kosten, welche die Angreifer verursacht haben.
16. Halten Sie Ursache und Erkenntnisse im Incident fest. Erstellen Sie für alles, was sich ändern muss, eine Aufgabe.
