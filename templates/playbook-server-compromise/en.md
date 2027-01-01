# Compromised server

What to do when somebody has broken into a server: isolate it, save evidence, find the way in and set it up again.

## scope

Servers, virtual machines, containers and network devices of {{org}}, in our own data centre and elsewhere.

## activation

Start this playbook when the protection reports an attack on a server, when unknown programs, tasks or administrators are found, when a server talks to unknown addresses, or when logs are missing.

## roles

- **Lead, IT on call:** [[name, phone]], deputy [[name, phone]]
- **Server and network administration:** [[name, phone]]
- **Owner of the system:** [[name, phone]], decides with the lead on switching it off
- **Information security officer:** [[name, phone]], decides on reports and on further steps
- **External forensics:** [[name or provider, phone]]

## steps

### Isolate

1. Open an incident in Stellwerk and write down who reported what and when. Add every step with the time.
2. Isolate the server in the network: only the people who examine it still reach it. Do not switch it off and do not restart it, or traces in the memory are lost.
3. Block the addresses the server talked to at the firewall.
4. Do not sign in to it with a domain administrator. The attackers may be waiting for exactly that.

### Secure evidence

5. Copy the memory and the disks, or take a snapshot with memory. Write down who did it, when, and the checksum.
6. Save the logs of the server, the firewall, the sign-in system and the backup in a place the server cannot reach.
7. Does the incident go beyond one server, or is there no experience in the house? Call the external forensics now.

### Find out how far it went

8. Find the way in: a vulnerability, a password, an open remote access, a supplier.
9. Search all other servers for the same traces: files, tasks, accounts, addresses.
10. Treat all accounts that signed in on the server as compromised, including service accounts.
11. Is it a domain controller or the sign-in system? Start the plan for the recovery of identities as well.
12. Was personal data on it or within reach? Start the playbook for data breaches.

### Set up again

13. Close the way in first, on all systems that have it.
14. Set up the server from scratch and restore only data. Use a backup from before the first access.
15. Replace all passwords, keys and certificates that were on it.
16. Watch the server and its neighbours closely for 30 days.
17. Write down the cause and the lessons learned in the incident. Make a task for everything that has to change.
