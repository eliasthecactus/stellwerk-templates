# Phishing

What to do when somebody reports a suspicious message, and what follows when a link was clicked, data was entered or money was paid.

## scope

Mails, text messages, chats and calls to people at {{org}} that try to obtain passwords, data or money.

## activation

Start this playbook with the first report of a suspicious message, also when nobody has clicked.
IT on call may block senders and addresses and remove messages from all mailboxes.

## roles

- **Lead, IT on call:** [[name, phone]], deputy [[name, phone]]
- **Where to report:** [[mail address or button for suspicious messages]]
- **Finance:** [[name, phone]], when a payment or bank details are involved
- **Information security officer:** [[name, phone]]
- **Our bank, number for fraud:** [[bank, phone]]

## steps

### Look at the report

1. Thank the person who reported. Ask what they did: only read, clicked, opened an attachment, entered something, paid?
2. Get the message with its full header as an attachment, not forwarded. Do not open links or attachments on a normal workplace.
3. Look up who else got the message, by sender, subject and link.

### Stop it

4. Remove the message from all mailboxes.
5. Block the sender, the link and the address behind it in the mail filter, the web filter and the firewall.
6. Many recipients? Send everybody a short warning with a picture of the message and how to recognise it.

### If somebody fell for it

7. A password or an MFA code was entered: start the playbook for compromised accounts now. Do not wait for signs of misuse.
8. An attachment was opened or a program started: disconnect the device from the network and examine it.
9. Money was paid or bank details were changed: call the bank at once and ask it to stop the payment. The first hours count. Then file a report with the police.
10. Personal or confidential data was sent: start the playbook for data breaches.

### Close

11. Look in the logs of the web filter for others who opened the link and have not reported it.
12. Report the page to its provider, and in Switzerland to the Federal Office for Cyber Security (BACS).
13. Tell the person who reported what came of it. That is why people report again.
14. Record the incident, with the number of recipients, clicks and reports. Use the message as an example in the next training.
