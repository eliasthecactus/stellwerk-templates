# Leaked key or password of a system

What to do when an API key, a certificate key or a service password ended up in a code repository, a chat, a ticket or a log.

## scope

Keys, tokens, certificates and passwords that systems and programs of {{org}} use to sign in, sign or encrypt.

## activation

Start this playbook as soon as a secret was visible to somebody who should not have it, even for a short time. In public repositories programs find such keys within minutes.
For the password of a person, use the playbook for compromised accounts.

## roles

- **Lead, IT on call:** [[name, phone]], deputy [[name, phone]]
- **Owner of the system:** [[name, phone]], knows what depends on the key
- **Development:** [[name, phone]], changes code and deployment
- **Information security officer:** [[name, phone]], decides on reports and on further steps

## steps

### Make it worthless

1. Open an incident in Stellwerk and write down who reported what and when. Add every step with the time.
2. Find out what the secret opens: which system, with which rights, from where.
3. Revoke it at once if it gives access to production or personal data, even if something stops working. Otherwise first create a new one, switch over and then revoke the old one.
4. Check that the old secret really no longer works.
5. Is it the key of a certificate? Have the certificate revoked and a new one issued with a new key.

### Was it used?

6. Look in the logs for every use since the day it became visible, above all from unknown addresses.
7. Look for what an intruder would create: new accounts, keys, servers, permissions. Check the bill of cloud services as well.
8. Was it used by strangers? Inform the information security officer. Was personal data reached? Start the playbook for data breaches.

### Clean up

9. Remove the secret from the code, the chat or the ticket. In a repository it stays in the history: revoking is what protects, not deleting.
10. Search for other secrets in the same place and treat them the same way.
11. Put the new one into the secrets store: [[system]]. Programs read it from there and not from a file in the code.

### Afterwards

12. Switch on a check that refuses secrets before they get into a repository.
13. Limit the rights of the new secret to what is needed, and give it an end date.
14. Write down the cause and the lessons learned in the incident. Make a task for everything that has to change.
