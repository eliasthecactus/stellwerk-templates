# Secure configuration

How systems are hardened before they go into operation, and how it is noticed when somebody changes a setting later.

## summary

Systems of {{org}} go into operation only with an approved baseline: what is not needed is off, preset passwords are gone, and deviations are noticed.

## content

### Scope

Operating systems, servers, workplace and mobile devices, network devices, databases, applications, cloud services and printers.

### Baseline

1. For each kind of system there is a written baseline, based on the recommendations of the manufacturer or a recognised source such as the CIS Benchmarks: [[place]].
2. It covers at least: services and ports, accounts and rights, sign-in, encryption, logging, updates, time, protection software.
3. Services, programs, accounts and sample data that are not needed are removed.
4. Preset passwords and keys are replaced before the system is connected to the network.
5. [[name or function]] approves the baseline. It is reviewed once a year and after each new main version.

### Apply

6. Systems are set up automatically from a template or by script where possible, not by hand.
7. Before going into operation somebody checks that the baseline is met. The result is recorded.
8. Changes follow the procedure for changes.

### Check

9. Deviations are searched for automatically, at least every month: [[tool]].
10. A deviation is corrected, approved as an exception or taken into the baseline. Nobody leaves it as it is.
11. If nobody knows who made a change, it is examined as an incident.

### Responsibilities

- **System administrators** write the baselines and apply them.
- **The information security officer** checks once a year that this policy is followed.
