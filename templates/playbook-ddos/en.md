# Overload attack (DDoS)

What to do when a website, a service or the internet connection is flooded with requests and nobody can work with it any more.

## scope

Websites, customer portals, remote access and the internet connections of {{org}}, whether we run them or a provider does.

## activation

Start this playbook when a service is slow or unreachable and the number of requests or the traffic is far above normal, or when somebody threatens an attack and demands money.
Rule out first that a change of our own, a broken device or a successful campaign is the cause.

## roles

- **Lead, IT on call:** [[name, phone]], deputy [[name, phone]]
- **Internet provider, emergency line:** [[name or provider, phone]]
- **Hosting or protection service:** [[name or provider, phone]]
- **Information security officer:** [[name, phone]], decides on reports and on further steps
- **Communication:** [[name, phone]], the only one who answers media and customers

## steps

### In the first 30 minutes

1. Open an incident in Stellwerk and write down who reported what and when. Add every step with the time.
2. Find out what is hit: one page, one server, the name resolution or the whole connection. Save graphs and logs, they are needed later.
3. Call the internet provider and the protection service. Tell them the address, the start and the kind of traffic, and ask them to filter it before it reaches us.
4. Tell the service desk and the people affected what does not work and when the next message comes.

### Limit the damage

5. Limit the number of requests per address, block countries and protocols that are not needed, and switch off expensive functions such as the search.
6. Separate what must go on: move remote access, telephony and mail to another connection if the website uses the same one.
7. Put up a simple page with the status at another provider, with a phone number for urgent matters.
8. Watch the other systems closely. An overload attack is sometimes meant to distract from a break-in.

### Blackmail and reports

9. Do not pay and do not answer a blackmailer. Keep the message with its full header.
10. Report the attack to the police and check which other reports are due: [[authorities, customers, insurance]].

### Back to normal

11. Take back the restrictions one after the other and watch the traffic for at least 24 hours. Such attacks often come in waves.
12. Write down the cause and the lessons learned in the incident. Make a task for everything that has to change.
