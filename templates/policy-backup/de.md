# Backup-Richtlinie

Was wie oft gesichert werden muss, wo die Kopien liegen, wie sie geschützt sind und wie die Wiederherstellung getestet wird.

## summary

Die Anforderungen an Backups bei {{org}}: Jedes wichtige System lässt sich wiederherstellen, auch nach einem Angriff, der die Backups im Netzwerk erreicht hat.

## content

### Geltungsbereich

Alle Systeme und Daten von {{org}}, die für einen Prozess gebraucht werden oder aufgrund von Gesetz oder Vertrag aufzubewahren sind, auch Daten in Cloud-Diensten. Dass ein Anbieter seinen Dienst am Laufen hält, ersetzt kein Backup unserer Daten.

### Anforderungen

1. Die verantwortliche Person legt für jedes System fest, wie viele Daten verloren gehen dürfen (RPO) und wie lange eine Wiederherstellung dauern darf (RTO). Daraus ergibt sich das Backup.
2. Ohne andere Vorgaben wird täglich gesichert und die Kopie [[Anzahl, zum Beispiel 30]] Tage aufbewahrt, eine pro Monat [[Anzahl, zum Beispiel 12]] Monate.
3. Es gibt mindestens drei Kopien der Daten auf zwei verschiedenen Arten von Speicher, eine davon an einem anderen Standort.
4. Mindestens eine Kopie lässt sich nicht verändern oder löschen, auch nicht mit Administratorrechten, oder sie wird offline aufbewahrt.
5. Backups sind verschlüsselt. Die Schlüssel werden getrennt von den Backups aufbewahrt und sind im Notfall erreichbar.
6. Das Backup-System verwendet eigene Konten, die nicht von der zentralen Anmeldung verwaltet werden.

### Betrieb

7. Jedes Backup wird überwacht. Ein fehlgeschlagenes Backup wird am nächsten Arbeitstag untersucht.
8. Neue Systeme gehen erst in Betrieb, wenn ihr Backup eingerichtet und getestet ist.
9. Der Zugriff auf Backups ist so streng beschränkt wie der Zugriff auf die Originaldaten.

### Tests

10. Jeden Monat werden einzelne Dateien wiederhergestellt, alle sechs Monate ein ganzes System. Das Ergebnis wird mit der benötigten Zeit in Stellwerk festgehalten.
11. Ein fehlgeschlagener Test wird wie ein Incident behandelt.

### Aufbewahrung und Löschung

12. Backups werden am Ende ihrer Frist gelöscht. Personendaten, die gelöscht werden mussten, dürfen durch eine Wiederherstellung nicht zurückkommen.
13. Ein Archiv ist kein Backup. Was von Gesetzes wegen länger aufzubewahren ist, gehört ins Archiv: [[System]].

### Verantwortlichkeiten

- **Verantwortliche der Systeme** legen die Anforderungen fest und bestätigen den Wiederherstellungstest.
- **Der IT-Betrieb** [[Name oder Funktion]] betreibt, überwacht und testet die Backups.
- **Die informationssicherheitsbeauftragte Person** prüft einmal pro Jahr, ob diese Richtlinie eingehalten wird.
