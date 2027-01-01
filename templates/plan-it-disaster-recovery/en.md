# IT disaster recovery plan

How IT comes back after a total failure of the data centre or the central systems: in which order, by whom and on which equipment.

## scope

The central IT of {{org}}: network, storage, virtualisation, sign-in, mail, telephony and the applications of the time-critical processes.

## activation

Start this plan when several central systems are down at once and a repair on site will take longer than [[number, for example 4]] hours.
The head of IT decides on switching to the replacement site. Is an attack the cause? Work with the playbook for ransomware first: a switch could take the attackers along.

## roles

- **Lead, head of IT:** [[name, phone]], deputy [[name, phone]]
- **Network and telephony:** [[name, phone]]
- **Servers, storage and backup:** [[name, phone]]
- **Applications:** [[name, phone]]
- **Replacement site or hosting provider:** [[name or provider, phone]]
- **Hardware supplier with delivery guarantee:** [[name or provider, phone]]

## steps

### Decide

1. Open an incident in Stellwerk and write down who reported what and when. Add every step with the time.
2. Take this plan, the network diagrams and the emergency passwords from the offline copy: [[place]].
3. Estimate how long the repair takes, and compare it with the tolerable downtime of the processes. Decide on the switch and note the time.
4. Inform the crisis team, the process owners and the service desk. Say when the next message comes.

### Build the foundation

5. Make sure that the old site no longer writes data before the new one starts.
6. Start the network: internet, firewall, internal networks, name resolution, time.
7. Start the sign-in system and check that administrators can sign in.
8. Start storage, virtualisation and the backup system. Check how old the data is and tell the process owners what is lost.

### Bring back the applications

9. Start the applications in this order: [[1. system, 2. system, 3. system]]. The order follows the tolerable downtime and what depends on what.
10. Have the process owner test every application before all others get access.
11. Start interfaces to partners last, and check for double or missing transfers.
12. Switch on malware protection, monitoring and backup at the replacement site too. It is now the production.

### Return

13. Plan the way back as a change of its own, with a date, a test and a way out. Do not hurry.
14. Copy the data back, compare it, switch over, and keep the replacement site ready for at least a week.
15. Write down the real time for every system and compare it with the target. Make a task for everything that took too long.
