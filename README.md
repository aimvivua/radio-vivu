# Radio Vivu Reports

Dictate or type findings, get the full radiology report in your department's own format. CT, X-ray, USG and MRI.

**Open the app:** https://aimvivua.github.io/radio-vivu/

## What it does

- **Report:** pick a format, speak or type the findings, press Make report. The impression comes in capitals. A "Check before signing" box lists missing sizes, conflicts and every normal line that was changed. Copy the report or download it as a Word file.
- **Formats:** add, edit, duplicate or delete formats. The last five versions of each are kept.
- **Password:** the app opens with a department password, and formats and keys are encrypted with it (AES-256). It locks after 15 minutes without use. A forgotten password cannot be recovered.
- **Works offline** once opened, except voice typing (in most browsers), Claude and team sync.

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
