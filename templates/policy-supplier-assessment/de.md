# Beurteilung von Lieferanten

Wie Lieferanten in Klassen eingeteilt werden, welche Fragen sie vor dem Vertrag beantworten und wie sie danach überprüft werden.

## summary

{{org}} prüft Lieferanten so gründlich, wie uns ihr Ausfall oder ein Angriff auf sie treffen würde. Wenige wichtige genau, die vielen anderen kurz.

## content

### Geltungsbereich

Alle Firmen und Personen, die {{org}} Dienste, Software, Geräte oder Personal liefern, die Informationen oder zeitkritische Prozesse berühren.

### Klassen

- **Kritisch:** Ein Ausfall stoppt einen zeitkritischen Prozess, oder der Lieferant hat Zugriff auf streng vertrauliche Daten oder Administratorrechte.
- **Wichtig:** Zugriff auf vertrauliche Daten, Personendaten oder unser Netzwerk.
- **Normal:** alles andere. Keine Beurteilung über den Einkauf hinaus.

### Vor dem Vertrag

1. Wer den Dienst benötigt, vergibt die Klasse, und die informationssicherheitsbeauftragte Person prüft sie.
2. Kritische und wichtige Lieferanten beantworten diese Fragen mit Nachweisen:

- Gibt es ein zertifiziertes ISMS (ISO/IEC 27001) oder einen Bericht wie SOC 2, und deckt dieser unseren Dienst ab?
- Wer ist für die Sicherheit verantwortlich, und wen erreichen wir bei einem Vorfall, auch nachts?
- Wo liegen unsere Daten, wer hat Zugriff darauf und sind sie verschlüsselt?
- Sind MFA, getrennte Administratorkonten und zeitnahe Updates Standard?
- Welche Unterauftragnehmer sind beteiligt, und wie werden sie geprüft?
- Wann wurden Backup und Notfallplan zuletzt getestet?
- Welche Sicherheitsvorfälle gab es in den letzten drei Jahren, und was wurde daraus gelernt?
- Wie erhalten wir unsere Daten am Ende zurück?

3. Lücken werden vor dem Vertrag geschlossen, mit Termin vereinbart oder von der zuständigen Stufe als Risiko akzeptiert.
4. Der Vertrag enthält die Sicherheitsanforderungen, die Meldung von Vorfällen innert [[Anzahl, zum Beispiel 24]] Stunden, ein Prüfrecht, Unterauftragnehmer nur mit Zustimmung sowie Rückgabe und Löschung von Daten.

### Während des Vertrags

5. Kritische Lieferanten werden jedes Jahr neu beurteilt, wichtige alle [[Anzahl, zum Beispiel 3]] Jahre, mit aktuellen Zertifikaten und einem Gespräch.
6. Dazwischen werden Vorfälle, Eigentümerwechsel, neue Unterauftragnehmer und Meldungen verfolgt.
7. Ist ein Produkt oder Bestandteil von einem bekannten Angriff auf die Lieferkette betroffen? Dies wird als Incident behandelt.

### Am Ende

8. Zugänge werden gesperrt, Geräte und Daten zurückgegeben, und die Löschung wird bestätigt.

### Verantwortlichkeiten

- **Vertragsverantwortliche** kennen ihren Lieferanten und holen die Nachweise ein.
- **Der Einkauf** schliesst ohne Beurteilung keinen Vertrag mit kritischen oder wichtigen Lieferanten ab.
- **Die informationssicherheitsbeauftragte Person** wertet die Antworten aus und führt die Übersicht.
