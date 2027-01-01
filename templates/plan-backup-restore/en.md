# Backup and restore

What is backed up, where the copies are, and how systems and data are restored in the right order, from a single file to everything.

## scope

Servers, databases, file shares, configurations and data in cloud services of {{org}}.
Not covered: data that is stored only on workplaces. It is not backed up.

## activation

Start this plan when data was deleted or damaged, when a system cannot be repaired within its recovery time, or when the crisis team orders a rebuild.
IT operations restores single files without further approval. The owner decides on restoring a whole system, because everything after the last backup is lost.

## roles

- **Lead, IT operations:** [[name, phone]], deputy [[name, phone]]
- **Backup system:** [[name or provider, phone]]
- **Owners of the systems:** see the asset in Stellwerk
- **Access to the offline copy:** [[two names, phone]]
- **Emergency accounts and encryption keys of the backups:** [[place, who has access]]

## steps

### What we have

1. Backup system: [[product, address, documentation]]
2. Daily copies: [[where, how long they are kept]]
3. Copy at another site or provider: [[where, how long it is kept]]
4. Copy that cannot be changed or reached over the network: [[where, how often it is made]]

### Prepare

5. Find out what is missing, since when, and why. Do not restore before the cause is removed.
6. Attack suspected: stop, and work with the playbook for ransomware. Use only backups from before the attack.
7. Choose the backup: the last one that is surely good. Tell the owner what will be missing, and get their decision.
8. Keep the damaged state, if there is room for it. It may be needed.

### Restore

9. Restore to another place first, not over the original.
10. Several systems: keep to this order: [[1. network and sign-in, 2. databases, 3. applications, 4. file shares]].
11. Check that the system starts, that the data is complete and that the newest entries are as old as expected.
12. Let the owner test it with real tasks, and have them confirm in writing that it may be used.
13. Connect it to the other systems again and check interfaces and scheduled jobs.

### Close

14. Write down the start, the end, the backup used and what was lost. Compare with the recovery time and recovery point of the process.
15. Check that the restored system is being backed up again.

### Prove it regularly

16. Every month, restore a few files at random. Every half year, restore a whole system, and record it as an exercise in Stellwerk.
