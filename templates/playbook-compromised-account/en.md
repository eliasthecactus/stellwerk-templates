# Compromised account

What to do when somebody else may have the password or a session of a user account, from the first sign to the closed case.

## scope

User accounts, mailboxes and administrator accounts of {{org}}, in our own systems and in cloud services.

## activation

Start this playbook on a suspicion already, you do not need proof. Typical signs:
unknown sign-ins or sign-ins from places the person is not at, MFA prompts nobody asked for, a password found in a leak, mails the person did not send, new forwarding rules, or a report from the person.
Whoever is on call in IT may lock the account at once, without asking anybody.

## roles

- **Lead, IT on call:** [[name, phone]], deputy [[name, phone]]
- **Information security officer:** [[name, phone]], decides on reports and on further steps
- **Data protection:** [[name, phone]], when personal data may be affected
- **Administration of the sign-in system:** [[name or provider, phone]]
- **Manager of the person:** is informed when the account stays locked for more than a few hours

## steps

### In the first 15 minutes

1. Open an incident in Stellwerk and write down who reported what and when. Add every step with the time.
2. Call the person on a number you know. Do not write to the account or the mailbox in question: the attacker may read along.
3. Lock the account.
4. End all sessions and revoke all tokens of the account, in the sign-in system and in services with a sign-in of their own. A new password alone does not end a session.
5. Is it an administrator account? Inform the information security officer now and check every other administrator account as well.

### In the first hours

6. Save the sign-in logs and the audit logs of the last 30 days outside the affected system. They may be overwritten.
7. Check the MFA methods and registered devices of the account. Remove everything the person does not recognise.
8. Look for what an attacker leaves behind: forwarding and inbox rules, app permissions, API tokens, new accounts, changed bank details or recovery addresses.
9. Find out from the logs what the account opened, downloaded, changed and sent. Look for the same addresses and devices on other accounts.
10. Check the device of the person for malware before they sign in on it again. If in doubt, set it up from scratch.
11. Was something sent from the account? Warn the recipients by another channel, and above all everybody who was sent an invoice or a link.

### Assess and report

12. Was personal data opened or copied? Start the playbook for data breaches. Deadlines may already be running.
13. Check which other reports are due: [[authorities, customers, insurance]].

### Back to normal

14. Set a new password that is used nowhere else, set up MFA again and unlock the account together with the person.
15. Watch the sign-ins of the account for 30 days.
16. Explain to the person what happened, without blame. People who are blamed report later next time.
17. Write down the cause and the lessons learned in the incident. Make a task for everything that has to change.
