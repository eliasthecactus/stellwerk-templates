# Recovery of the sign-in system

How Active Directory, Entra ID or another sign-in system comes back after an attack or a failure. Without it nearly nothing works.

## scope

The sign-in systems of {{org}} with their administrators, synchronisation, MFA and certificates.

## activation

Start this plan when nobody can sign in any more, when a domain controller or the cloud directory is compromised, or when strangers had administrator rights in it.

## roles

- **Lead, head of IT:** [[name, phone]], deputy [[name, phone]]
- **Directory administration:** [[name, phone]]
- **Keeper of the emergency accounts:** [[name, phone]], deputy [[name, phone]]
- **External specialists:** [[name or provider, phone]]
- **Information security officer:** [[name, phone]], decides on reports and on further steps

## steps

### Prepare

1. Open an incident in Stellwerk and write down who reported what and when. Add every step with the time.
2. Get the emergency accounts, the recovery password of the directory and this plan from the offline copy: [[place]].
3. Was it an attack? Cut the connections to the internet and between the sites, and work in an isolated network.
4. Choose the backup. After an attack it is from before the first access of the attackers, even if that costs data.

### Restore

5. Restore one domain controller per domain on a freshly installed system, starting with the root domain.
6. Remove all other domain controllers from the directory. They are set up anew later and not restored.
7. Check name resolution and time. Most problems with sign-ins come from there.
8. Cloud directory: sign in with an emergency account, check the administrators, and restore deleted objects from the recycle bin.

### Throw the attackers out

9. Change the passwords of all administrators and service accounts.
10. Change the password of the krbtgt account twice, with enough time between for the replication.
11. Check administrator groups, delegations, group policies, trusts, synchronisation accounts and certificate templates against the documentation.
12. Replace the keys for token signing and the certificates of the sign-in.

### Let people in again

13. Test with a few people: sign-in, MFA, file access, the most important applications.
14. Set up further domain controllers and connect the sites one after the other.
15. After an attack everybody gets a new password, handed over in person or by video after checking who they are.
16. Enter joiners, leavers and changes since the day of the backup again.
17. Make a new backup at once, and put a copy offline.
18. Write down the cause and the lessons learned in the incident. Make a task for everything that has to change.
