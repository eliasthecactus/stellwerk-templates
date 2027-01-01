# Abgelaufenes oder ungültiges Zertifikat

Was zu tun ist, wenn ein Dienst ausfällt, weil sein Zertifikat abgelaufen ist, gesperrt wurde oder nicht mehr als vertrauenswürdig gilt.

## scope

Alle Zertifikate, die {{org}} verwendet: für Websites, Schnittstellen, Mail, Fernzugriff, Signaturen und Geräte.

## activation

Starten Sie dieses Playbook, wenn Browser vor unserem Dienst warnen, Schnittstellen oder Anmeldungen plötzlich ausfallen oder ein Zertifikat innert 7 Tagen abläuft und niemand daran arbeitet.

## roles

- **Leitung, IT-Pikett:** [[Name, Telefon]], Stellvertretung [[Name, Telefon]]
- **Zertifikatsverwaltung:** [[Name oder Anbieter, Telefon]]
- **Verantwortliche Person des Dienstes:** [[Name, Telefon]], informiert die Benutzenden

## steps

### Ursache finden

1. Eröffnen Sie in Stellwerk einen Incident und halten Sie fest, wer was wann gemeldet hat. Ergänzen Sie jeden Schritt mit der Uhrzeit.
2. Sehen Sie sich das Zertifikat an: Name, Ablaufdatum, Aussteller und Kette. Prüfen Sie auch die Uhr des Servers, eine falsche Zeit wirkt gleich.
3. Wurde es gesperrt oder der Schlüssel offengelegt? Dann ist es kein Missgeschick: Starten Sie das Playbook für offengelegte Schlüssel.
4. Klären Sie, wo dasselbe Zertifikat noch eingesetzt wird, zum Beispiel auf Load Balancern, Mailservern und Partnersystemen.

### Ersetzen

5. Informieren Sie die Benutzenden, was nicht funktioniert. Fordern Sie niemanden auf, die Warnung wegzuklicken.
6. Erstellen Sie einen neuen Schlüssel und lassen Sie bei der üblichen Stelle ein neues Zertifikat ausstellen: [[Zertifizierungsstelle, Zugang]].
7. Installieren Sie es mit der vollständigen Kette an allen Orten aus Schritt 4 und starten Sie die Dienste neu.
8. Prüfen Partner auf ein festes Zertifikat? Senden Sie ihnen das neue über den vereinbarten Kanal.
9. Testen Sie von aussen und von innen, mit dem Browser und mit den Schnittstellen.

### Vorbeugen

10. Löschen Sie den alten Schlüssel. Schalten Sie Prüfungen wieder ein, die in der Eile abgeschaltet wurden.
11. Erfassen Sie das Zertifikat mit verantwortlicher Person und Ablaufdatum im Register und richten Sie eine Überwachung mit Warnungen 30 und 7 Tage im Voraus ein.
12. Automatisieren Sie die Erneuerung, wo es geht. Zertifikate sind immer kürzer gültig.
13. Halten Sie Ursache und Erkenntnisse im Incident fest. Erstellen Sie für alles, was sich ändern muss, eine Aufgabe.
