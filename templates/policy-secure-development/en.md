# Secure development

Rules for software we write or have written: requirements, code, tests, open source components and the way into production.

## summary

Software of {{org}} is planned, written and tested with security in mind. Four eyes and automatic checks stand between an idea and production.

## content

### Scope

All software developed by or for {{org}}: applications, interfaces, scripts, macros, infrastructure as code and low-code.

### Plan

1. Security requirements are written before the first line of code: sign-in, rights, data, logging, misuse.
2. For important applications the team thinks through how somebody would attack them, and plans against it.
3. The architecture follows simple principles: least rights, several layers, secure by default, distrust every input.

### Write

4. The team follows a guide for secure code and knows the OWASP Top 10: [[guide]].
5. All code is in a version control system: [[system]]. Access is personal, with MFA and only for those who need it.
6. Passwords and keys never stand in the code. An automatic check prevents it.
7. Every change is looked at by a second person before it is taken over.

### Components of others

8. Open source and other libraries are used if they are maintained and the licence fits.
9. A list of all components (SBOM) is created with each version and checked daily against known vulnerabilities.

### Test

10. With each change automatic tests run, including for security: code analysis, components, secrets.
11. Applications within reach of the internet or with confidential data get a penetration test before going live and after large changes.
12. Critical and high findings are fixed before going live.

### Bring into production

13. Development, test and production are separate, with different accounts and keys.
14. The way into production is automatic and traceable. Nobody changes code directly in production.

### Development by others

15. Contracts contain these rules, the right to check, the rights to the code and a duty to fix security defects.

### Responsibilities

- **The development team** is responsible for the security of its software over its whole life.
- **Product owners** plan time for security and accept no open high risks by themselves.
- **The information security officer** checks once a year that this policy is followed.
