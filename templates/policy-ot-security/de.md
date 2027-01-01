# Sicherheit von Steuerungsanlagen

Regeln für Steuerungen, Leitsysteme und Fernwartung, bei denen die Sicherheit von Menschen und die Verfügbarkeit der Anlage zuerst kommen.

## summary

Steuerungen von {{org}} bewegen reale Dinge. Sie sind vom Büronetz getrennt, werden nur mit Freigabe verändert und lassen sich nötigenfalls von Hand betreiben.

## content

### Geltungsbereich

Steuerungen, Leitsysteme, Schutz- und Fernwirktechnik, Sensoren, Engineering-Stationen und Gebäudetechnik von {{org}}.

### Grundsätze

1. Die Reihenfolge lautet: Sicherheit von Mensch und Umwelt, Verfügbarkeit, Integrität, Vertraulichkeit.
2. Keine Sicherheitsmassnahme darf eine Schutzfunktion oder einen Not-Halt behindern.
3. Die für unsere Anlagen geltenden Vorgaben sind bekannt und erfüllt: [[Vorgaben, zum Beispiel IKT-Minimalstandard gemäss StromVV Art. 5a]].

### Übersicht

4. Alle Komponenten sind mit Ort, Firmwareversion, Verbindung und zuständiger Person erfasst.

### Trennen

5. Steuerungsnetze sind vom Büronetz und vom Internet getrennt. Daten gelangen nur über eine Zwischenzone hindurch.
6. Innerhalb der Anlagen gibt es Zonen, damit sich eine Störung oder ein Angriff nicht von einer Anlage zur nächsten ausbreitet.
7. Die Verbindung nach aussen lässt sich jederzeit von Hand trennen. Die ganze Schicht weiss wie: [[Ort des Schalters]].

### Zugang

8. Schaltschränke, Leitstellen und Netzwerkanschlüsse sind verschlossen.
9. Jede Person hat ein eigenes Konto. Wo ein Gerät dies nicht kann, wird der Zugang anders beschränkt und aufgezeichnet.
10. Die Fernwartung ist ausgeschaltet und wird vom Betrieb für jeden Auftrag freigeschaltet, mit MFA, Aufzeichnung und Zeitlimit.
11. Fremde Laptops und USB-Sticks werden an einer separaten Station geprüft, bevor sie angeschlossen werden.

### Ändern und aktualisieren

12. Änderungen an Programmen und Parametern brauchen eine Freigabe des Anlagenbetriebs, einen Test und einen Weg zurück.
13. Updates werden in geplanten Stillständen und nach Freigabe des Herstellers installiert. Bis dahin wird das System anders geschützt.
14. Der letzte freigegebene Stand aller Programme liegt offline vor und wird einmal pro Jahr getestet.

### Beobachten und üben

15. Der Netzwerkverkehr in der Anlage wird passiv überwacht, ohne aktive Scans.
16. Handbetrieb und Trennen der Verbindungen werden einmal pro Jahr geübt.
17. Neue Anlagen werden mit Sicherheitsanforderungen bestellt, zum Beispiel auf Grundlage von IEC 62443.

### Verantwortlichkeiten

- **Der Anlagenbetrieb** [[Name oder Funktion]] ist für die Sicherheit der Anlagen verantwortlich.
- **Leittechnik und IT** arbeiten zusammen und kennen gegenseitig ihre Systeme.
- **Die informationssicherheitsbeauftragte Person** prüft einmal pro Jahr, ob diese Richtlinie eingehalten wird.
