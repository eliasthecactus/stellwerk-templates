# Cyber incident in an industrial control system

What to do when control systems, process control or remote stations are attacked: safety of people and plant first, then the investigation.

## scope

Control systems, process control, protection and remote control technology, and engineering stations of {{org}}, with the networks that connect them.

## activation

Start this playbook when a plant does something nobody ordered, when displays and reality do not match, when parameters or programs were changed, when unknown devices turn up in the network, or when the office network is attacked and connections to the plant exist.
The shift lead may bring the plant into a safe state at any time, without asking IT.

## roles

- **Lead, plant operation:** [[name, phone]], deputy [[name, phone]], has the last word on everything that touches the plant
- **Control engineering:** [[name, phone]]
- **IT on call:** [[name, phone]]
- **Information security officer:** [[name, phone]], decides on reports and on further steps
- **Manufacturer of the control system:** [[name or provider, phone]]
- **Safety officer:** [[name, phone]]

## steps

### Safety first

1. Are people, the environment or the plant in danger? Bring the plant into a safe state and clear the area. Call 112, 117, 118 or 144.
2. Check the values on site, at the device itself. Do not rely on the control room alone.
3. Decide whether the plant runs on, is operated by hand or is shut down. Use the plan for manual operation.

### Isolate

4. Open an incident in Stellwerk and write down who reported what and when. Add every step with the time.
5. Cut the connections between the plant and the office network, the internet and remote maintenance: [[place of the switch or plug]].
6. Do not switch off control systems and do not scan them without control engineering. Both can stop the plant.
7. Keep engineering laptops and USB sticks that were connected lately away from all plants.

### Examine

8. Save the logs of the process control, the firewalls and the remote access, and photograph displays.
9. Compare programs and parameters of the controllers with the last approved state: [[place of the backup copies]].
10. Ask the manufacturer for help, by phone and not through the remote maintenance in question.

### Report

11. Operators of critical infrastructure report the attack to the National Cyber Security Centre (NCSC) within 24 hours of discovering it.
12. Inform everybody who depends on the plant: [[grid operator, supervisory authority, downstream parties, emergency services]].

### Start again

13. Set up affected stations from scratch and load programs only from the approved state.
14. Test the safety functions before the plant goes back to automatic operation. Plant operation gives the release in writing.
15. Connect the networks again one after the other and watch them closely.
16. Write down the cause and the lessons learned in the incident. Make a task for everything that has to change.
