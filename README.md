# Radio Vivu Reports

Dictate or type findings, get the full radiology report in your department's own format. CT, X-ray, USG and MRI.

**Open the app:** https://aimvivua.github.io/radio-vivu/

## What it does

- **Report, dictate freely:** pick a format, speak or type the findings, press Make report. The impression comes in capitals.
- **Report, section by section:** every heading starts as normal. Fill the boxes for measurements and press Change only where something is abnormal. Quick findings add the sentence and the impression line.
- **Check report:** looks for side mismatch between findings and impression, sizes that do not match, blanks, wrong terms for the scan, organs that do not fit the patient's sex, cm typed for mm in stones, and urgent findings with no record of who was informed. It is an aid, not a second reader.
- **Critical finding:** records who was informed, how, when and whether it was read back.
- **Obstetric scans:** the PCPNDT declaration is part of every obstetric format. Copy and Word are blocked if the report mentions the sex of the foetus. Form F must still be filled separately.
- **Formats:** 48 CT and 40 USG standard formats by section, with a few for X-ray and MRI. Edit any of them to make your department's version. The last five versions are kept.
- **Tools:** 22 calculators and scores that write a line for the report, and a table of normal measurements.
- **Teach me this case:** with a Claude key, a Hinglish lesson on pathology, radiology and management.
- **Password:** the app opens with a department password, and saved formats and keys are encrypted with it (AES-256). It locks after 15 minutes without use. A forgotten password cannot be recovered.
- **Works offline** once opened, except voice typing (in most browsers), Claude and team sync.

### Tools and their sources

Dating (LMP; Robinson CRL), biometry (Hadlock 1984, 1985, 1991), early pregnancy loss (SRU), AFI, cerebroplacental ratio, ACR TI-RADS 2017, ellipsoid volume, carotid stenosis (SRU 2003 and the 2021 cut-off), resistive index, ABC/2 and ICH score, ASPECTS, Evans index, Fleischner 2017, 25 point CT severity score, adrenal washout, modified CT severity index, Bosniak 2019, AAST 2018 (spleen, liver), NASCET, eGFR (CKD-EPI 2021).

The standard formats and reference values are original text and need review by the department's radiologist before routine use.

## Two ways of writing the report

- **Built-in (free, no account):** places each finding under the right heading and removes the normal line it contradicts. It is a simple rule-based tool. Use English, one finding per sentence, and name the organ and side.
- **Claude (optional):** add a Claude API key under Manage. It understands Hindi and Hinglish and writes fuller reports. Findings, age and sex are sent to Anthropic. Usage is billed to the key's owner.

## Sharing formats with the team

The team library is one encrypted file, `data/library.json`, in this repository. Every device picks up changes when the app is unlocked and every five minutes.

To publish changes from a device:

1. On GitHub open Settings, Developer settings, Fine-grained tokens, Generate new token.
2. Repository access: Only select repositories, `radio-vivu`. Permissions: Contents, Read and write. Set an expiry date.
3. In the app open Manage, paste the token, press Save keys on this device.

A device without a token can use the library and edit its own copy. To share those edits, download a backup and have a device with a token restore it. The token can also change the app's own files, so give it only to people you trust. Never put a token or API key in this repository.

## Install

- **Android or computer (Chrome or Edge):** open the link and choose Install app.
- **iPhone (Safari):** Share, Add to Home Screen.

## Patient privacy and safety

Patient name, ID and reports are not saved. Do not dictate a patient's name: the browser's speech service processes the audio. Every report is a draft that the reporting doctor must compare with the images and sign.

---

Created by **Raahi**
