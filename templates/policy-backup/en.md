# Backup policy

What must be backed up, how often, where the copies are kept, how they are protected and how restoring is tested.

## summary

The requirements for backups at {{org}}: every important system can be restored, also after an attack that has reached the backups on the network.

## content

### Scope

All systems and data of {{org}} that are needed for a process or have to be kept by law or contract, including data in cloud services. That a provider keeps its service running does not replace a backup of our data.

### Requirements

1. The owner sets for each system how much data may be lost (RPO) and how long a restore may take (RTO). The backup follows from that.
2. Without other requirements, a backup is made every day and kept for [[number, for example 30]] days, and one per month for [[number, for example 12]] months.
3. There are at least three copies of the data, on two different kinds of storage, and one of them at another site.
4. At least one copy cannot be changed or deleted, also not with the rights of an administrator, or it is kept offline.
5. Backups are encrypted. The keys are kept apart from the backups and can be reached in an emergency.
6. The backup system uses accounts of its own that are not managed by the central sign-in.

### Operation

7. Every backup is monitored. A failed backup is examined on the next working day.
8. New systems go into operation only when their backup is set up and has been tested.
9. Access to backups is as strictly limited as access to the original data.

### Tests

10. Single files are restored every month, and a whole system every six months. The result is recorded in Stellwerk with the time it took.
11. A test that fails is treated as an incident.

### Retention and deletion

12. Backups are deleted at the end of their period. Personal data that had to be deleted must not come back through a restore.
13. An archive is not a backup. What has to be kept for longer by law belongs in the archive: [[system]].

### Responsibilities

- **Owners** set the requirements and confirm the restore test.
- **IT operations** [[name or function]] runs, monitors and tests the backups.
- **The information security officer** checks once a year that this policy is followed.
