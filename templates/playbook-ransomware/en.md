# Ransomware

What to do when files are encrypted or somebody demands a ransom: stop the spread, decide, and rebuild from clean backups.

## scope

All systems of {{org}}: workplaces, servers, virtualisation, backups and cloud services.

## activation

Start this playbook when files cannot be opened and have new endings, when a ransom note appears, when protection software reports ransomware, or when many files change at the same time.
IT on call may disconnect systems and whole networks at once. The crisis team decides everything after that.

## roles

- **Lead, head of IT:** [[name, phone]], deputy [[name, phone]]
- **Crisis team:** [[name, phone]], is called in every case
- **Incident response partner:** [[company, phone for emergencies, contract number]]
- **Cyber insurance:** [[company, phone, policy number]]
- **Communication:** [[name, phone]], the only one who speaks to media and customers
- **Data protection:** [[name, phone]]

## steps

### In the first 30 minutes

1. Disconnect affected systems from the network: pull the cable, switch off Wi-Fi. Do not switch them off, the memory may hold evidence and keys.
2. Separate the backups from the network and make sure that nobody can delete them. This matters more than anything else.
3. Disconnect the network between sites and to partners when you cannot say how far it has spread. Cut the internet connection when in doubt.
4. Call the crisis team, the incident response partner and the insurance. The insurance may want to agree to steps beforehand.
5. Use channels that do not depend on our systems: phone, or [[channel for emergencies]]. The attacker may read mail and chat.

### Get an overview

6. Write down in the incident which systems are affected, which are clean and which are unknown. Treat unknown as affected.
7. Keep evidence: a photo of the note, one encrypted file, logs, and a copy of an affected system.
8. Lock all administrator accounts that were used on affected systems. Work with new ones from a clean device.
9. Find out with the partner how the attacker came in and since when. Backups from after that day may be infected.
10. Check whether data was copied. Today, most groups also threaten to publish it.

### Decide and report

11. The crisis team decides which processes come first and starts the recovery plans for them.
12. Do not answer the attacker and do not pay without the crisis team, the police and the insurance. A payment guarantees neither the data nor silence.
13. File a report with the cantonal police.
14. Operators of critical infrastructure in Switzerland report a cyberattack to the Federal Office for Cyber Security (BACS) within 24 hours of discovering it. Does this apply to us: [[yes or no, who reports]].
15. Is personal data affected? Start the playbook for data breaches.
16. Inform staff, customers and partners with one agreed text: what happened, what does not work, when there will be news.

### Rebuild

17. Close the way the attacker came in before anything goes back into the network.
18. Set up systems from scratch or from a backup that was made before the attack and was checked. Do not clean affected systems.
19. Begin with the sign-in system, then network services, then the processes in the order of the crisis team.
20. Change all passwords: administrators and service accounts first, then everybody.
21. Connect a system only when it is patched, protected and watched.

### Afterwards

22. Watch closely for at least 90 days. Attackers often come back.
23. Hold a review within two weeks, and write down lessons learned and tasks in the incident.
