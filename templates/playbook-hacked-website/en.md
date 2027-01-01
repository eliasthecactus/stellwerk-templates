# Hacked website

What to do when our website was changed, spreads malware or leads visitors to fraudsters, up to the clean restart.

## scope

All websites, web shops and portals under the domains of {{org}}, including those an agency looks after.

## activation

Start this playbook when the site shows content we did not put there, when browsers or search engines warn of it, when visitors are sent elsewhere, or when unknown administrators or files turn up.

## roles

- **Lead, IT on call:** [[name, phone]], deputy [[name, phone]]
- **Agency or hosting provider:** [[name or provider, phone]]
- **Owner of the website:** [[name, phone]], decides on going offline and online again
- **Information security officer:** [[name, phone]], decides on reports and on further steps
- **Communication:** [[name, phone]], the only one who answers media and customers

## steps

### Protect the visitors

1. Open an incident in Stellwerk and write down who reported what and when. Add every step with the time.
2. Take screenshots and save the files, the database and the logs as they are now, before anybody repairs anything.
3. Take the site offline and show a static maintenance page from another server. A hacked site must not stay online while it is examined.
4. Change the passwords of the content management, the hosting, the database and the file access, and end all sessions.

### Find the cause

5. Look in the logs for the first access of the attackers. Everything changed since then is suspicious.
6. Check plug-ins, themes and the system itself for known vulnerabilities, and the list of administrators for unknown names.
7. Could the attackers reach customer data, orders, payment details or form entries? Start the playbook for data breaches.
8. Check whether other systems use the same passwords or stand on the same server.

### Set up again

9. Set up the site from a clean state from before the attack or from the original sources. Do not simply delete the foreign files: back doors are easily missed.
10. Install all updates, remove what is not used, and switch on MFA for everybody who can change content.
11. Have a second person check the site before it goes online again.

### Inform

12. Tell visitors openly if they may have caught malware or entered data on a false page, and what they should do.
13. Ask search engines and browser makers to check the site again, so that the warnings disappear.
14. Write down the cause and the lessons learned in the incident. Make a task for everything that has to change.
