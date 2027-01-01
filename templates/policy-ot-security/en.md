# Security of industrial control systems

Rules for control systems, process control and remote maintenance, where the safety of people and the availability of the plant come first.

## summary

Control systems of {{org}} move real things. They are separated from the office network, changed only with approval, and can be operated by hand if necessary.

## content

### Scope

Control systems, process control, protection and remote control technology, sensors, engineering stations and building technology of {{org}}.

### Principles

1. The order is: safety of people and environment, availability, integrity, confidentiality.
2. No security measure may hinder a protective function or an emergency stop.
3. The requirements that apply to our plants are known and met: [[requirements, for example the ICT minimum standard under StromVV Art. 5a]].

### Overview

4. All components are recorded with place, firmware version, connection and responsible person.

### Separate

5. Control networks are separated from the office network and the internet. Data passes only through a zone in between.
6. Within the plant there are zones, so that a fault or an attack does not spread from one plant to the next.
7. The connection to the outside can be cut by hand at any time. Everybody on shift knows how: [[place of the switch]].

### Access

8. Cabinets, control rooms and network sockets are locked.
9. Each person has an account of their own. Where a device cannot do this, the access is limited and recorded in another way.
10. Remote maintenance is off, and is switched on by the operators for each job, with MFA, recording and a time limit.
11. External laptops and USB sticks are checked at a separate station before they are connected.

### Change and update

12. Changes to programs and parameters need an approval by plant operation, a test and a way back.
13. Updates are installed in planned shutdowns and after approval by the manufacturer. Until then the system is protected in another way.
14. The last approved state of all programs is kept offline and tested once a year.

### Watch and practise

15. The network traffic in the plant is monitored passively, without active scans.
16. Manual operation and the cutting of connections are practised once a year.
17. New plants are ordered with security requirements, for example on the basis of IEC 62443.

### Responsibilities

- **Plant operation** [[name or function]] is responsible for the security of the plants.
- **Control engineering and IT** work together and know each other's systems.
- **The information security officer** checks once a year that this policy is followed.
