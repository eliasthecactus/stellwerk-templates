# Vorfall bei einem Lieferanten

Was zu tun ist, wenn ein Lieferant angegriffen wurde, Daten verloren hat oder ausfällt: uns schützen, die Folgen für uns klären und weiterarbeiten.

## scope

Lieferanten und Cloud-Dienste, die Daten von {{org}} haben, auf unsere Systeme zugreifen oder von denen ein Prozess abhängt.

## activation

Starten Sie dieses Playbook, wenn ein Lieferant einen Vorfall meldet, wenn die Medien darüber berichten oder wenn ein Dienst, von dem wir abhängen, länger als [[Anzahl]] Stunden ausfällt.
Das IT-Pikett darf den Zugriff eines Lieferanten auf unsere Systeme sofort trennen.

## roles

- **Leitung, für den Lieferanten verantwortliche Person in Stellwerk:** siehe Lieferanteneintrag
- **Informationssicherheitsbeauftragte Person:** [[Name, Telefon]], Stellvertretung [[Name, Telefon]]
- **IT-Betrieb:** [[Name, Telefon]], für Verbindungen und Zugriffe
- **Datenschutz:** [[Name, Telefon]], wenn dort Personendaten bearbeitet werden
- **Verträge und Recht:** [[Name, Telefon]]

## steps

### Uns schützen

1. Eröffnen Sie einen Incident und verknüpfen Sie den Lieferanten. Halten Sie fest, was bekannt ist und aus welcher Quelle.
2. Lieferant angegriffen: Trennen Sie seinen Fernzugriff, sperren Sie seine Konten bei uns und stoppen Sie automatische Verbindungen, bis seine Systeme sicher sind.
3. Ändern Sie Passwörter, Schlüssel und Tokens, die der Lieferant hatte oder die dort gespeichert waren.
4. Seien Sie vorsichtig bei Mails und Anrufen im Namen des Lieferanten. Ändern Sie jetzt keine Bankverbindung ohne Rückruf.

### Was bedeutet es für uns

5. Fragen Sie den Lieferanten schriftlich und mit Frist: was wann passiert ist, ob unsere Daten oder Zugänge betroffen sind, was er unternimmt und wann wir wieder von ihm hören.
6. Prüfen Sie in Stellwerk, welche Prozesse und Assets vom Lieferanten abhängen und welche Daten er hat.
7. Suchen Sie in unseren eigenen Protokollen nach ungewöhnlichen Zugriffen über Verbindungen und Konten des Lieferanten.
8. Personendaten betroffen: Starten Sie das Playbook für Datenschutzverletzungen. Unsere Fristen laufen ab dem Moment, in dem wir davon wissen, nicht ab dem Schlussbericht des Lieferanten.

### Weiterarbeiten

9. Dienst ausgefallen: Lösen Sie die Kontinuitätspläne der abhängigen Prozesse aus. Entscheiden Sie bis [[Zeitlimite]], ob wir auf eine Alternative wechseln.
10. Informieren Sie Benutzer und Kunden, wenn sie etwas bemerken oder etwas tun müssen.

### Zurück zum Normalbetrieb

11. Verlangen Sie eine schriftliche Bestätigung, dass die Ursache behoben ist, bevor Sie den Zugriff wieder öffnen. Öffnen Sie nur, was nötig ist.
12. Verlangen Sie den Schlussbericht. Prüfen Sie, was der Vertrag zu Meldungen, Konventionalstrafen und Kündigung sagt.
13. Beurteilen Sie den Lieferanten neu und passen Sie Risiko, Vertrag und Alternative an.
