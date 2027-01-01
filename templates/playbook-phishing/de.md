# Phishing

Was zu tun ist, wenn jemand eine verdächtige Nachricht meldet, und was folgt, wenn ein Link geklickt, Daten eingegeben oder Geld bezahlt wurde.

## scope

Mails, SMS, Chats und Anrufe an Personen bei {{org}}, die Passwörter, Daten oder Geld erschleichen wollen.

## activation

Starten Sie dieses Playbook mit der ersten Meldung einer verdächtigen Nachricht, auch wenn niemand geklickt hat.
Das IT-Pikett darf Absender und Adressen sperren und Nachrichten aus allen Postfächern entfernen.

## roles

- **Leitung, IT-Pikett:** [[Name, Telefon]], Stellvertretung [[Name, Telefon]]
- **Meldestelle:** [[Mailadresse oder Schaltfläche für verdächtige Nachrichten]]
- **Finanzen:** [[Name, Telefon]], wenn es um eine Zahlung oder Bankverbindung geht
- **Informationssicherheitsbeauftragte Person:** [[Name, Telefon]]
- **Unsere Bank, Nummer für Betrugsfälle:** [[Bank, Telefon]]

## steps

### Meldung anschauen

1. Danken Sie der meldenden Person. Fragen Sie, was sie getan hat: nur gelesen, geklickt, einen Anhang geöffnet, etwas eingegeben, bezahlt?
2. Lassen Sie sich die Nachricht mit vollständigem Header als Anhang geben, nicht weitergeleitet. Öffnen Sie Links und Anhänge nicht an einem normalen Arbeitsplatz.
3. Suchen Sie nach Absender, Betreff und Link, wer die Nachricht sonst noch erhalten hat.

### Stoppen

4. Entfernen Sie die Nachricht aus allen Postfächern.
5. Sperren Sie Absender, Link und die Adresse dahinter im Mailfilter, im Webfilter und in der Firewall.
6. Viele Empfänger? Schicken Sie allen eine kurze Warnung mit einem Bild der Nachricht und den Merkmalen, an denen man sie erkennt.

### Wenn jemand darauf hereingefallen ist

7. Ein Passwort oder MFA-Code wurde eingegeben: Starten Sie sofort das Playbook für kompromittierte Konten. Warten Sie nicht auf Anzeichen eines Missbrauchs.
8. Ein Anhang wurde geöffnet oder ein Programm gestartet: Trennen Sie das Gerät vom Netzwerk und untersuchen Sie es.
9. Geld wurde bezahlt oder eine Bankverbindung geändert: Rufen Sie sofort die Bank an und lassen Sie die Zahlung stoppen. Die ersten Stunden zählen. Erstatten Sie danach Anzeige bei der Polizei.
10. Personendaten oder vertrauliche Daten wurden verschickt: Starten Sie das Playbook für Datenschutzverletzungen.

### Abschliessen

11. Suchen Sie in den Protokollen des Webfilters nach weiteren Personen, die den Link geöffnet und nichts gemeldet haben.
12. Melden Sie die Seite dem Anbieter und in der Schweiz dem Bundesamt für Cybersicherheit (BACS).
13. Sagen Sie der meldenden Person, was daraus geworden ist. Deshalb melden Leute wieder.
14. Erfassen Sie den Incident mit der Anzahl Empfänger, Klicks und Meldungen. Verwenden Sie die Nachricht als Beispiel in der nächsten Schulung.
