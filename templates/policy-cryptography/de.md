# Verschlüsselung und Schlüssel

Wo Verschlüsselung Pflicht ist, welche Verfahren erlaubt sind und wie Schlüssel und Zertifikate erstellt, aufbewahrt und ersetzt werden.

## summary

{{org}} verschlüsselt Informationen unterwegs und am Speicherort, verwendet nur bewährte Verfahren und weiss, wer welchen Schlüssel hat.

## content

### Geltungsbereich

Alle Systeme, Geräte, Verbindungen und Dienste, die Informationen von {{org}} speichern oder übertragen.

### Wo

1. Laptops, Mobilgeräte, Wechseldatenträger und Backups sind vollständig verschlüsselt.
2. Jede Verbindung über Netzwerke, die wir nicht kontrollieren, ist verschlüsselt. Im eigenen Netzwerk gilt dies für Anmeldungen und vertrauliche Daten.
3. Vertrauliche Daten in Datenbanken und Cloud-Diensten sind verschlüsselt. Bei streng vertraulichen Daten halten wir die Schlüssel selbst.

### Wie

4. Erlaubt sind: AES mit mindestens 128 Bit, TLS 1.2 oder neuer, SHA-256 oder stärker, RSA ab 3072 Bit, elliptische Kurven ab 256 Bit.
5. Nicht mehr erlaubt sind: DES, 3DES, RC4, MD5, SHA-1, SSL und TLS vor 1.2. Selbst entwickelte Verfahren sind nie erlaubt.
6. Die Liste wird einmal pro Jahr überprüft. Für Daten, die länger als zehn Jahre geheim bleiben müssen, wird der Wechsel auf Post-Quanten-Verfahren geplant.

### Schlüssel

7. Schlüssel werden mit einer guten Zufallsquelle erstellt und nur für einen Zweck verwendet. Test und Produktion haben verschiedene Schlüssel.
8. Sie werden in [[Schlüsselspeicher]] aufbewahrt, nie im Code, in Mails oder neben den verschlüsselten Daten.
9. Der Zugriff darauf ist auf wenige Personen beschränkt und wird protokolliert. Für Schlüssel, die alles öffnen, braucht es zwei Personen.
10. Von Schlüsseln, ohne die Daten verloren wären, liegt eine versiegelte Kopie an einem anderen Ort: [[Ort]].
11. Schlüssel werden nach Ablauf ersetzt, beim Austritt von Personen, die sie kannten, und sofort, wenn sie offengelegt sein könnten.

### Zertifikate

12. Jedes Zertifikat steht mit verantwortlicher Person und Ablaufdatum in einem Register. Erneuert wird wo möglich automatisch, mit einer Warnung 30 Tage im Voraus.

### Verantwortlichkeiten

- **Die IT** richtet die Verschlüsselung ein und verwaltet Schlüssel und Zertifikate.
- **Die informationssicherheitsbeauftragte Person** prüft einmal pro Jahr, ob diese Richtlinie eingehalten wird.
