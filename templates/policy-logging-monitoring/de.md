# Protokollierung und Überwachung

Welche Ereignisse Systeme aufzeichnen, wie lange Protokolle aufbewahrt werden, wer sie lesen darf und was einen Alarm auslöst.

## summary

Ohne Protokolle kann niemand sagen, was passiert ist. {{org}} zeichnet auf, was für die Sicherheit zählt, schützt es vor Veränderung und wertet es aus.

## content

### Geltungsbereich

Server, Arbeitsplatzgeräte, Netzwerk, Anmeldesysteme, Anwendungen und Cloud-Dienste von {{org}}.

### Aufzeichnen

1. Aufgezeichnet werden mindestens: erfolgreiche und fehlgeschlagene Anmeldungen, Änderungen an Rechten, Konten und Einstellungen, Handlungen mit Administratorrechten, Zugriffe auf vertrauliche Daten, Alarme des Schutzes, Start und Stopp von Diensten.
2. Jeder Eintrag sagt: wer, was, wann, von wo und mit welchem Ergebnis.
3. Passwörter, Schlüssel und Inhalte von Nachrichten werden nicht protokolliert.
4. Alle Systeme beziehen die Zeit aus derselben Quelle: [[Zeitserver]].

### Aufbewahren und schützen

5. Protokolle werden sofort an einen zentralen Ort übermittelt: [[System]]. Wer die Quelle administriert, kann sie dort nicht verändern.
6. Sie werden [[Anzahl, zum Beispiel 12]] Monate aufbewahrt, davon die letzten [[Anzahl, zum Beispiel 3]] direkt durchsuchbar, und danach gelöscht.
7. Liefert ein System keine Protokolle mehr, ist auch das ein Alarm.

### Auswerten

8. Diese Ereignisse lösen sofort einen Alarm aus: neue Administratoren, Anmeldungen mit Notfallkonten, ausgeschalteter Schutz, viele Fehlanmeldungen, Anmeldungen von ungewöhnlichen Orten, grosse Datenübertragungen.
9. Alarme werden innert [[Anzahl, zum Beispiel 60]] Minuten angeschaut, zu diesen Zeiten: [[Zeiten, zum Beispiel Bürozeiten oder rund um die Uhr]].
10. Die Regeln werden alle drei Monate angepasst: Zu viele Fehlalarme machen blind.

### Personen schützen

11. Protokolle dienen der Sicherheit und nicht der Überwachung von Verhalten oder Leistung (ArGV 3 Art. 26). Mitarbeitende wissen, was aufgezeichnet wird.
12. Auswertungen zu einer einzelnen Person erfolgen nur bei konkretem Verdacht und nach Freigabe durch die informationssicherheitsbeauftragte Person und die Personalabteilung.

### Verantwortlichkeiten

- **Die IT** betreibt Protokollierung und Überwachung und reagiert auf Alarme.
- **Verantwortliche der Systeme** legen fest, welche Ereignisse in ihrer Anwendung wichtig sind.
- **Die informationssicherheitsbeauftragte Person** prüft einmal pro Jahr, ob diese Richtlinie eingehalten wird.
