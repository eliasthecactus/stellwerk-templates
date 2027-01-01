# Assessment of suppliers

How suppliers are divided into classes, which questions they answer before the contract, and how they are checked afterwards.

## summary

{{org}} checks suppliers as thoroughly as their failure or an attack on them would hurt. Few important ones closely, the many others briefly.

## content

### Scope

All companies and persons who supply {{org}} with services, software, devices or staff that touch information or time-critical processes.

### Classes

- **Critical:** failure stops a time-critical process, or the supplier has access to strictly confidential data or administrator rights.
- **Important:** access to confidential data or personal data, or to our network.
- **Normal:** everything else. No assessment beyond the purchase.

### Before the contract

1. The person who needs the service assigns the class, and the information security officer checks it.
2. Critical and important suppliers answer these questions, with evidence:

- Is there a certified ISMS (ISO/IEC 27001) or a report such as SOC 2, and does it cover our service?
- Who is responsible for security, and whom do we reach in an incident, also at night?
- Where is our data, who has access to it, and is it encrypted?
- Are MFA, separated administrator accounts and timely updates standard?
- Which subcontractors are involved, and how are they checked?
- When were backup and emergency plan last tested?
- Which security incidents happened in the last three years, and what was learnt from them?
- How do we get our data back at the end?

3. Gaps are closed before the contract, agreed with a date, or accepted as a risk by the responsible level.
4. The contract contains the security requirements, reports of incidents within [[number, for example 24]] hours, the right to audit, subcontractors only with consent, and the return and deletion of data.

### During the contract

5. Critical suppliers are assessed again every year, and important ones every [[number, for example 3]] years, with current certificates and a conversation.
6. In between, incidents, changes of owner, new subcontractors and news are followed.
7. Is a product or component affected by a known attack on the supply chain? It is treated as an incident.

### At the end

8. Access is locked, devices and data are given back, and the deletion is confirmed.

### Responsibilities

- **Contract owners** know their supplier and obtain the evidence.
- **Purchasing** signs no contract with critical or important suppliers without an assessment.
- **The information security officer** evaluates the answers and keeps the overview.
