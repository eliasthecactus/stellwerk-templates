# Passwörter und Anmeldung

Anforderungen an Passwörter, Mehrfaktor-Authentisierung, Passkeys und Dienstkonten, ausgerichtet auf das, was in der Praxis wirkt.

## summary

Lange und einmalige Passwörter in einem Passwortmanager, überall ein zweiter Faktor und kein erzwungener Wechsel ohne Grund: So meldet man sich bei {{org}} an.

## content

### Geltungsbereich

Alle Konten für Systeme und Dienste von {{org}}, von Personen und von Maschinen.

### Für alle

1. Ein Passwort hat mindestens [[Anzahl, zum Beispiel 14]] Zeichen. Länge zählt mehr als Sonderzeichen, zum Beispiel vier zufällige Wörter.
2. Jedes Passwort wird nur für ein Konto verwendet und nie geschäftlich und privat zugleich.
3. Passwörter werden im Passwortmanager gespeichert: [[Produkt]]. Nicht auf Papier, in Dateien oder ungeschützt im Browser.
4. Niemand gibt ein Passwort weiter, weder an Vorgesetzte noch an die IT. Es fragt auch niemand danach.
5. Ein Passwort wird geändert, wenn es jemand anderes kennen könnte, und nicht nach Kalender.
6. MFA-Anfragen werden nur bestätigt, wenn man sich gerade selbst anmeldet. Alle anderen werden gemeldet.

### Für die Systeme

7. Alle Dienste sind wo immer möglich an die zentrale Anmeldung angeschlossen.
8. MFA ist Pflicht für jeden Zugang von aussen, für Cloud-Dienste und für alle Administratorkonten. Passkeys oder Sicherheitsschlüssel werden bevorzugt, SMS vermieden.
9. Neue Passwörter werden gegen Listen bekannter geleakter Passwörter geprüft.
10. Nach [[Anzahl, zum Beispiel 10]] Fehlversuchen wird die Anmeldung verzögert oder gesperrt.
11. Voreingestellte Passwörter von Geräten und Programmen werden vor der Verwendung geändert.
12. Systeme speichern Passwörter nur als Hash mit einem modernen Verfahren wie Argon2id, nie im Klartext.

### Ausgeben und zurücksetzen

13. Erstpasswörter sind zufällig, einmalig gültig und werden getrennt vom Benutzernamen übermittelt.
14. Bevor ein Passwort oder MFA zurückgesetzt wird, prüft der Service Desk die Identität: [[Verfahren, zum Beispiel Rückruf auf eine bekannte Nummer]].

### Maschinen

15. Dienstkonten haben eine verantwortliche Person, nur die nötigen Rechte und keine interaktive Anmeldung. Ihre Geheimnisse liegen in einem Tresor und werden einmal pro Jahr gewechselt.
16. Eine Ausnahme braucht eine Begründung, ein Enddatum und die Genehmigung durch [[Name oder Funktion]]. Sie wird in Stellwerk erfasst.

### Verantwortlichkeiten

- **Die IT** richtet diese Anforderungen technisch ein, damit sich niemand daran erinnern muss.
- **Die informationssicherheitsbeauftragte Person** prüft einmal pro Jahr, ob diese Richtlinie eingehalten wird.
