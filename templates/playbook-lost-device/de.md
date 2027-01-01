# Verlorenes oder gestohlenes Gerät

Was zu tun ist, wenn ein Laptop, Telefon, Datenträger oder Badge fehlt: sperren, löschen, beurteilen und ersetzen.

## scope

Laptops, Telefone, Tablets, Datenträger, Sicherheitsschlüssel und Badges mit Zugriff auf Daten von {{org}}, auch private Geräte, die für die Arbeit verwendet werden.

## activation

Starten Sie dieses Playbook, sobald jemand ein Gerät vermisst. Warten Sie nicht ab, ob es wieder auftaucht.
Das IT-Pikett darf ein Gerät sperren und löschen. Auf einem privaten Gerät werden nur die Geschäftsdaten gelöscht.

## roles

- **Leitung, IT-Pikett:** [[Name, Telefon]], Stellvertretung [[Name, Telefon]]
- **Informationssicherheitsbeauftragte Person:** [[Name, Telefon]], wenn das Gerät nicht verschlüsselt war
- **Gebäude und Badges:** [[Name, Telefon]]
- **Mobilfunkanbieter, Nummer für Sperrungen:** [[Anbieter, Telefon]]
- **Versicherung:** [[Firma, Telefon, Policennummer]]

## steps

### Sofort

1. Fragen Sie die Person, wann und wo sie das Gerät zuletzt hatte, ob es eingeschaltet und entsperrt war und ob ein Passwort, eine PIN oder ein Sicherheitsschlüssel dabei war.
2. Sperren Sie das Gerät in der Geräteverwaltung und markieren Sie es als verloren. Orten Sie es nur gemeinsam mit der Person.
3. Beenden Sie alle Sitzungen der Person auf diesem Gerät. Ändern Sie das Passwort, wenn es jemand gesehen haben könnte oder das Gerät entsperrt war.
4. Entfernen Sie das Gerät aus den MFA-Methoden der Person. Lassen Sie die SIM-Karte sperren.
5. Sperren Sie Badges und Schlüssel, die dabei waren.

### Am selben Tag

6. Ist das Gerät verschlüsselt, und war es gesperrt oder ausgeschaltet? Prüfen Sie das in der Geräteverwaltung, verlassen Sie sich nicht auf die Erinnerung.
7. Löschen Sie das Gerät aus der Ferne, wenn es nicht innert [[Anzahl]] Stunden auftaucht, oder sofort, wenn es nicht verschlüsselt war.
8. Halten Sie fest, welche Daten darauf gespeichert und nicht nur darüber erreichbar waren: Mails, Downloads, synchronisierte Ordner.
9. Gestohlen: Die Person erstattet Anzeige bei der Polizei. Die Versicherung braucht die Anzeige und die Seriennummer.

### Beurteilen

10. Verschlüsselt und gesperrt: Die Daten sind nicht zugänglich. Erfassen Sie den Incident, eine weitere Meldung ist in der Regel nicht nötig.
11. Nicht verschlüsselt, entsperrt oder unklar: Starten Sie das Playbook für Datenschutzverletzungen.

### Ersetzen

12. Geben Sie der Person ein neues Gerät, das über die Geräteverwaltung eingerichtet ist.
13. Das Gerät taucht wieder auf: Löschen Sie es und setzen Sie es neu auf, bevor es verwendet wird.
14. Aktualisieren Sie das Asset in Stellwerk und schliessen Sie den Incident ab. War das Gerät nicht verschlüsselt? Klären Sie, warum, und bei welchen anderen das auch so ist.
