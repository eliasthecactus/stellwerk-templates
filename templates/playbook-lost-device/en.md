# Lost or stolen device

What to do when a laptop, phone, storage device or badge is missing: lock, wipe, assess and replace.

## scope

Laptops, phones, tablets, storage devices, security keys and badges with access to data of {{org}}, also private devices used for work.

## activation

Start this playbook as soon as somebody misses a device. Do not wait to see whether it turns up.
IT on call may lock and wipe a device. For a private device, only the work data is wiped.

## roles

- **Lead, IT on call:** [[name, phone]], deputy [[name, phone]]
- **Information security officer:** [[name, phone]], when the device was not encrypted
- **Building and badges:** [[name, phone]]
- **Mobile provider, number for locking:** [[provider, phone]]
- **Insurance:** [[company, phone, policy number]]

## steps

### At once

1. Ask the person when and where they last had the device, whether it was on and unlocked, and whether a password, PIN or security key was with it.
2. Lock the device in the device management and mark it as lost. Try to locate it only together with the person.
3. End all sessions of the person on this device. Change the password when somebody could have seen it or when the device was unlocked.
4. Remove the device from the MFA methods of the person. Have the SIM card locked.
5. Lock badges and keys that were with it.

### On the same day

6. Is the device encrypted, and was it locked or switched off? Check in the device management, do not rely on memory.
7. Wipe the device remotely if it does not turn up within [[number]] hours, or at once when it was not encrypted.
8. Write down which data was stored on it and not only reachable from it: mails, downloads, synchronised folders.
9. Stolen: the person files a report with the police. The insurance needs the report and the serial number.

### Assess

10. Encrypted and locked: the data is out of reach. Record the incident, no further report is usually needed.
11. Not encrypted, unlocked or not clear: start the playbook for data breaches.

### Replace

12. Give the person a new device that is set up through the device management.
13. The device turns up again: wipe it and set it up from scratch before it is used.
14. Update the asset in Stellwerk and close the incident. Was the device not encrypted? Find out why, and which others are not.
