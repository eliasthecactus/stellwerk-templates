# Passwords and sign-in

Requirements for passwords, multi-factor authentication, passkeys and service accounts, in line with what works in practice.

## summary

Long and unique passwords in a password manager, a second factor everywhere, and no forced change without a reason: this is how people sign in at {{org}}.

## content

### Scope

All accounts for systems and services of {{org}}, of persons and of machines.

### For everybody

1. A password has at least [[number, for example 14]] characters. Length counts more than special characters, for example four random words.
2. Each password is used for one account only, and never both for work and privately.
3. Passwords are kept in the password manager: [[product]]. Not on paper, in files or in the browser without protection.
4. Nobody hands on a password, not to managers and not to IT. Nobody asks for it either.
5. A password is changed when somebody else could know it, not by the calendar.
6. MFA prompts are confirmed only when one has just signed in oneself. All others are reported.

### For the systems

7. All services are connected to the central sign-in where possible.
8. MFA is required for all access from outside, for cloud services and for all administrator accounts. Passkeys or security keys are preferred, text messages are avoided.
9. New passwords are checked against lists of known leaked ones.
10. After [[number, for example 10]] failed attempts the sign-in is slowed down or locked.
11. Preset passwords of devices and programs are changed before they are used.
12. Systems store passwords only as a hash with a modern method such as Argon2id, never in plain text.

### Handing out and resetting

13. First passwords are random, valid once and sent separately from the user name.
14. Before a password or MFA is reset, the service desk checks who it is talking to: [[method, for example a call back to a known number]].

### Machines

15. Service accounts have an owner, only the rights they need and no interactive sign-in. Their secrets are in a secrets store and are changed once a year.
16. An exception needs a reason, an end date and the approval of [[name or function]]. It is recorded in Stellwerk.

### Responsibilities

- **IT** sets these requirements up technically, so that nobody has to remember them.
- **The information security officer** checks once a year that this policy is followed.
