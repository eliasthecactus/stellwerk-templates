# Logging and monitoring

Which events systems record, how long logs are kept, who may read them and what triggers an alert.

## summary

Without logs nobody can say what happened. {{org}} records what matters for security, protects it against changes, and looks at it.

## content

### Scope

Servers, workplace devices, network, sign-in systems, applications and cloud services of {{org}}.

### Record

1. The following is recorded at least: successful and failed sign-ins, changes to rights, accounts and settings, actions of administrators, access to confidential data, alerts of the protection, start and stop of services.
2. Each entry says who, what, when, from where and with which result.
3. Passwords, keys and contents of messages are not logged.
4. All systems take the time from the same source: [[time server]].

### Keep and protect

5. Logs are sent to a central place at once: [[system]]. Administrators of the source cannot change them there.
6. They are kept for [[number, for example 12]] months, the last [[number, for example 3]] of them directly searchable, and then deleted.
7. If a system stops sending logs, this is an alert too.

### Evaluate

8. These events trigger an alert at once: new administrators, sign-ins with emergency accounts, switched-off protection, many failed sign-ins, sign-ins from unusual places, large transfers of data.
9. Alerts are looked at within [[number, for example 60]] minutes, during [[times, for example office hours or around the clock]].
10. The rules are adjusted every three months: too many false alerts make people blind.

### Protect people

11. Logs serve security and not the monitoring of behaviour or performance (ArGV 3 Art. 26). Employees know what is recorded.
12. Evaluations of a single person are made only with a concrete suspicion and after approval by the information security officer and human resources.

### Responsibilities

- **IT** operates logging and monitoring and responds to alerts.
- **Owners of the systems** say which events matter in their application.
- **The information security officer** checks once a year that this policy is followed.
