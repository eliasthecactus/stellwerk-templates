# Test environments and test data

How test systems are separated from production, and how tests work without real personal data.

## summary

Tests at {{org}} use invented or masked data. Test systems are separated from production and never less protected than the data on them needs.

## content

### Scope

All environments for development, test, training and demonstration, also at suppliers.

### Environments

1. Development, test and production run separately, with accounts, keys and networks of their own.
2. It can be seen at first sight in which environment one is working, for example by colour or name.
3. Test systems send no mails and payments to real recipients.
4. They are not reachable from the internet without protection, get updates and are removed when nobody needs them.

### Data

5. The first choice is invented data that covers all cases.
6. If production data is needed, it is masked before it reaches the test system: names, addresses, contact and account details, AHV numbers, free text.
7. It is checked that nobody can be recognised from the combination of the remaining details.
8. Real data is used unchanged only if the test is impossible otherwise, with the approval of the data owner and data protection, for a limited time and with the protection of production.
9. Each copy of production data is recorded: what, where, why, who and until when.
10. After the test the data is deleted, also in exports, logs and screenshots.

### Responsibilities

- **Test managers** choose the data and delete it afterwards.
- **Data owners** approve copies of production data.
- **IT** provides tools for masking and keeps the environments separate.
- **The information security officer** checks once a year that this policy is followed.
