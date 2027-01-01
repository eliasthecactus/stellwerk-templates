# Zugriffsrichtlinie

Wer worauf Zugriff erhält, wer das freigibt, wie Konten geschützt sind und wann ein Zugriff endet, auch für Administratoren und externe Personen.

## summary

Wie Zugriffe auf Systeme und Daten von {{org}} erteilt, geschützt, überprüft und entzogen werden.

## content

### Geltungsbereich

Alle Systeme und Daten von {{org}}, im eigenen Rechenzentrum und in der Cloud, sowie alle Konten: persönliche, administrative, technische und solche externer Personen.

### Grundsätze

1. Der Zugriff richtet sich nach der Aufgabe. Alle erhalten, was ihre Arbeit erfordert, und nichts auf Vorrat.
2. Jedes Konto gehört einer Person. Gemeinsame Konten sind eine Ausnahme mit verantwortlicher Person und Enddatum.
3. Zugriffe werden über Rollen und Gruppen erteilt, nicht an einzelne Personen.
4. Wer einen Zugriff beantragt, gibt ihn nicht selbst frei.

### Erteilen und entziehen

5. Die vorgesetzte Person beantragt den Zugriff, die für das System verantwortliche Person gibt ihn frei und die IT richtet ihn ein. Der Antrag wird aufbewahrt: [[Werkzeug]].
6. Wechselt jemand die Funktion, wird der alte Zugriff entzogen und nicht nur der neue ergänzt.
7. Bei einem Austritt werden die Konten spätestens am Ende des letzten Arbeitstages gesperrt, bei einer fristlosen Kündigung sofort.
8. Konten externer Personen haben ein Enddatum von höchstens [[Anzahl]] Monaten und eine verantwortliche Person bei uns.

### Anmeldung

9. Multi-Faktor-Authentifizierung ist Pflicht für alle Zugriffe von aussen, für alle Cloud-Dienste und für alle administrativen Konten.
10. Passwörter haben mindestens [[Anzahl, zum Beispiel 14]] Zeichen, werden nur für einen Dienst verwendet und bei einem Verdacht geändert, nicht nach Kalender.
11. Systeme nutzen die zentrale Anmeldung, wo immer das möglich ist.
12. Nach mehreren Fehlversuchen wird die Anmeldung verzögert oder gesperrt.

### Administrative Zugriffe

13. Administratoren haben für die Administration ein eigenes Konto und verwenden es für nichts anderes, weder für Mail noch zum Surfen.
14. Administrative Zugriffe sind auf Personen beschränkt, die sie brauchen, und werden protokolliert.
15. Es gibt mindestens zwei Notfallkonten. Ihre Zugangsdaten liegen in [[Ort]], und jede Verwendung wird untersucht.

### Technische Konten

16. Jedes technische Konto hat eine verantwortliche Person, einen Zweck und nur die nötigen Rechte. Seine Zugangsdaten liegen im Passwortmanager oder Secret Store, nicht in Skripts.

### Überprüfung

17. Verantwortliche überprüfen die Zugriffe auf ihre Systeme mindestens einmal pro Jahr, administrative Zugriffe alle sechs Monate. Die Überprüfung wird in Stellwerk festgehalten.
18. Konten, die 90 Tage lang nicht verwendet wurden, werden gesperrt.

### Ausnahmen

Ausnahmen werden mit Begründung und Enddatum beantragt und von der informationssicherheitsbeauftragten Person genehmigt.
