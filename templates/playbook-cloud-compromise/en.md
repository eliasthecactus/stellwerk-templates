# Break-in to the cloud environment

What to do when strangers have administrator rights in Microsoft 365, Azure, AWS or another cloud, or create resources there.

## scope

All cloud environments and tenants of {{org}}, with the identities, applications, data and servers in them.

## activation

Start this playbook when unknown administrators, applications or servers turn up, when the bill rises for no reason, when protective settings were changed, or when the provider warns us.
Is only one ordinary account affected? Use the playbook for compromised accounts.

## roles

- **Lead, IT on call:** [[name, phone]], deputy [[name, phone]]
- **Cloud administration:** [[name or provider, phone]]
- **Keeper of the emergency accounts:** [[name, phone]], deputy [[name, phone]]
- **Information security officer:** [[name, phone]], decides on reports and on further steps
- **Support of the cloud provider:** [[contract number, address for security incidents]]

## steps

### Take back control

1. Open an incident in Stellwerk and write down who reported what and when. Add every step with the time.
2. Sign in with an emergency account from a clean device. Talk about the incident by phone and not in the chat of the cloud in question.
3. List everybody with administrator rights. Lock every account that is unknown or looks misused, and end all sessions.
4. Lock applications and keys that were added or given rights during the attack. They stay valid when a password is changed.
5. Check federations, trusted domains and trusted networks. Remove what you did not set up.

### Save the traces

6. Export the sign-in and audit logs of all services now. Many are kept for only 30 or 90 days.
7. Stop unknown servers and take a snapshot of them. Do not delete them yet.
8. Open an urgent case with the provider and ask for logs that only the provider has.

### Find out how far it went

9. Find the first access and everything the attackers did afterwards: mail rules, shared links, downloads, new regions, changed settings.
10. Is the cloud connected with our own network? Check the synchronisation and its accounts too.
11. Was personal data reached? Start the playbook for data breaches.

### Clean up

12. Replace all keys, secrets and certificates the attackers could read.
13. Compare the settings with the approved baseline and set them back: [[place of the baseline]].
14. Require phishing-resistant MFA for everybody with administrator rights, and give out rights only for a limited time.
15. Talk to the provider about costs the attackers caused.
16. Write down the cause and the lessons learned in the incident. Make a task for everything that has to change.
