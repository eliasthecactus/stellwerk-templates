# Expired or invalid certificate

What to do when a service fails because its certificate has expired, was revoked or is no longer trusted.

## scope

All certificates {{org}} uses: for websites, interfaces, mail, remote access, signatures and devices.

## activation

Start this playbook when browsers warn of our service, when interfaces or sign-ins suddenly fail, or when a certificate expires within 7 days and nobody is working on it.

## roles

- **Lead, IT on call:** [[name, phone]], deputy [[name, phone]]
- **Certificate administration:** [[name or provider, phone]]
- **Owner of the service:** [[name, phone]], informs the users

## steps

### Find the cause

1. Open an incident in Stellwerk and write down who reported what and when. Add every step with the time.
2. Look at the certificate: name, expiry date, issuer and chain. Check the clock of the server too, a wrong time has the same effect.
3. Was it revoked, or has the key been disclosed? Then it is not a mishap: start the playbook for leaked keys.
4. Find out where else the same certificate is in use, for example on load balancers, mail servers and partner systems.

### Replace it

5. Tell the users what does not work. Do not ask anybody to click the warning away.
6. Create a new key and have a new certificate issued by the usual authority: [[authority, access]].
7. Install it with the full chain in all places from step 4, and restart the services.
8. Do partners check for a fixed certificate? Send them the new one through the agreed channel.
9. Test from outside and from inside, with a browser and with the interfaces.

### Prevent

10. Delete the old key. Switch off checks that were turned off in the rush back on again.
11. Enter the certificate with its owner and expiry date in the register, and set up monitoring with warnings 30 and 7 days ahead.
12. Automate the renewal where possible. Certificates are valid for ever shorter times.
13. Write down the cause and the lessons learned in the incident. Make a task for everything that has to change.
