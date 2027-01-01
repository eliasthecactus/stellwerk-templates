# Administrator rights

Who gets extended rights, how they are separated from everyday work, limited in time and monitored, and how emergency accounts are handled.

## summary

Administrator rights are the main goal of attackers. {{org}} gives them to few people, in accounts of their own, for a limited time and with a trace.

## content

### Scope

All rights that go beyond normal use: administrators of systems, networks, databases, cloud services and applications, and the service accounts with such rights.

### Give

1. Administrator rights are requested, given a reason and approved by the owner of the system. Nobody approves their own.
2. They are limited to the task and the system. Rights over everything are given to at most [[number, for example 4]] people.
3. Where technically possible, the rights are activated only when needed and end by themselves after some hours.

### Use

4. Administrators have a separate account in their own name. Shared accounts are not allowed.
5. With this account nobody reads mail, surfs the web or writes documents.
6. Administration is done from a secured device or a jump server.
7. Systems are divided into tiers. An account for the directory never signs in on a workplace device.
8. MFA with a passkey or a security key is required.
9. Employees have no administrator rights on their own computer. Exceptions are limited in time.
10. Tools that can go round protective functions are available only to those who need them.

### Monitor

11. Sign-ins and changes with administrator rights are logged in a place administrators cannot change.
12. New members of administrator groups trigger an alert.
13. All administrator rights are reviewed every three months.

### Emergency accounts

14. There are two emergency accounts that work without the central sign-in. Their access data is sealed at two places: [[places]].
15. Each use triggers an alert and is justified in writing. Afterwards the password is changed. They are tested every six months.

### Responsibilities

- **Owners of the systems** approve and review the rights.
- **Administrators** keep their accounts apart and report mistakes at once.
- **The information security officer** checks once a year that this policy is followed.
