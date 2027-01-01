# Backup and restore

One file, made on the device, kept by the learner.

## The file

```json
{
  "format": "meshmesh-backup",
  "version": 1,
  "appVersion": "12.0",
  "createdAt": "2027-01-01T09:00:00.000Z",
  "checksum": "1a2b3c4d5e6f7a8b",
  "data": { "meshmesh:profile.v1": { ... }, ... }
}
```

The checksum is a 64-bit FNV-style hash over the canonical JSON of `data`. It
catches a file edited by hand, cut short in a copy, or damaged in transit.

## Export

Settings → Backup and restore → Make a backup. The screen shows the number of
parts, the size in kilobytes and the date, and prints the text in a selectable
box with a copy button. Nothing is uploaded; there is no share target and no
server.

## Restore

Paste the text, press Check the file, and the app reports:

| Situation | What the app says and does |
| --- | --- |
| Valid backup | lists what would come back and offers Restore; nothing changes until the learner confirms |
| Cut short or not JSON | refuses: "the file is not valid JSON" |
| JSON but not a backup | refuses: "this is not a Meshmesh backup" |
| Newer than the app | refuses and says so |
| Edited after export | refuses: the checksum does not match |
| One part fails its validator | refuses the whole file and names how many parts are not valid |
| Keys the app does not know | ignored, never written |
| Empty device | export says there is nothing to back up |

A refused file leaves the device exactly as it was, because every value is
validated before anything is written.

## Proven, not described

`test/backup.test.mjs` runs the whole set against a fake `localStorage`: export,
inspect, wipe, restore, and the four refusal cases, plus unknown keys and the
empty device. The browser suite opens the screen, makes a backup and checks the
file carries its format name, its parts and its size.
