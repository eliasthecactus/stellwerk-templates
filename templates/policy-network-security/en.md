# Network security

How networks are divided and protected, what is allowed through the firewall, and how Wi-Fi, remote access and guests are handled.

## summary

The network of {{org}} is divided into zones. Between them only what is needed is open, so that an intruder does not get far.

## content

### Scope

All networks of {{org}}, wired and wireless, at all sites and in the cloud, and the connections to others.

### Zones

1. There are separate zones at least for: workplaces, servers, administration, services within reach of the internet, guests, building technology and control systems, backup.
2. Between zones everything is forbidden that is not explicitly allowed.
3. A plan of the network shows zones, connections and devices, and is updated with every change.

### Firewall

4. Every rule has a reason, an owner and a date. Rules are reviewed every [[number, for example 6]] months, and unused ones are removed.
5. From the internet only services are reachable that are meant for it. Administration interfaces never are.
6. Traffic from inside to outside is limited and logged too.

### Access

7. Only known devices get into the internal network. Unused sockets are switched off.
8. The internal Wi-Fi requires a personal sign-in or a device certificate, with WPA2-Enterprise or newer.
9. Guests and private devices use the guest network, which leads only to the internet.
10. Remote access runs only over [[approved solution]], with MFA.

### Operation

11. Network devices are hardened, updated and administered only from the administration zone. Their configuration is backed up.
12. Known malicious websites and addresses are blocked. Further categories are blocked only if the business has a reason.
13. Contracts with network providers say which security, availability and support they guarantee.
14. The network is monitored for unusual connections and unknown devices.
15. An exception needs a reason, an end date and the approval of [[name or function]]. It is recorded in Stellwerk.

### Responsibilities

- **Network administration** [[name or function]] operates the network and keeps plan and rules.
- **The information security officer** checks once a year that this policy is followed.
