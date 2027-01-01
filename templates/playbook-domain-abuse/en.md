# Abuse of our name or domain

What to do when fraudsters use a similar web address, a fake shop or fake profiles under our name, or when our domain is taken over.

## scope

The names, trademarks, domains and social media profiles of {{org}}, and imitations of them.

## activation

Start this playbook when customers ask about mails or offers that do not come from us, when a page imitates ours, when a false profile turns up, or when our own domain leads somewhere else.

## roles

- **Lead, information security officer:** [[name, phone]], deputy [[name, phone]]
- **Domain administration:** [[name or provider, phone]]
- **Legal advice:** [[name or provider, phone]]
- **Communication:** [[name, phone]], the only one who answers media and customers

## steps

### Assess

1. Open an incident in Stellwerk and write down who reported what and when. Add every step with the time.
2. Save screenshots with address and time, the mail with its full header and the registration data of the domain.
3. Is it our own domain that was changed? Call the registrar at once, lock the access and set the entries back.
4. Find out what the fraudsters want: passwords, payments, orders or personal data.

### Have it taken down

5. Report the page to the hosting provider and the registrar, with evidence. For .ch domains, the registry takes reports too.
6. Report the address to the National Cyber Security Centre (antiphishing.ch) and to the browser makers, so that visitors are warned.
7. Report false profiles on the platform itself, as the owner of the name.
8. Block the address in our own mail system and network.

### Warn

9. Warn customers on our website, and tell them how to recognise us: [[real addresses and channels]].
10. Give the service desk and the reception a short answer for questions.
11. Did people lose money or data? Advise them to report it to the police and to inform their bank.

### Prevent

12. Check SPF, DKIM and DMARC for all our domains, also for those that send no mail.
13. Protect the access to the domain administration with MFA and a registrar lock.
14. Consider registering obvious misspellings, and have new similar domains watched.
15. Write down the cause and the lessons learned in the incident. Make a task for everything that has to change.
