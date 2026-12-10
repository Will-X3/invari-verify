# V7 -- A firearm record opened from New record

A Daniel Defense MP15 (serial `MB500-77001`, 5.56, rifle) taken into the acquisition
record on 9 December 2026 by Horizon Ordinance, a synthetic licensed dealer, entirely in
the dashboard (Hieroglyphs), from the New record screen. The licensee's responsible
person, signed in with her own password, opened the record; no script was used.

What is new is where the form came from. The screen holds no domain code: the fields it
asked for -- serial numbers (one or several per opening), manufacturer, model, caliber,
the type of firearm, the source's name, licence number and address, and the date of
receipt -- were drawn from the record-creation fields that `b2b_transfer` 2.20.0
declares. The type is a choice from the platform's list; the dealer's own name is fixed
by the server, not typed. The opening act itself is the domain's declared one.

What the chain records:

- **v1 `Firearm_Acquired_By_FFL`** -- opens the record under 27 CFR 478.125(e): the
  firearm's description, the source (a licensee, with its licence number) and the date
  of receipt. The kernel judged the entry at commit, as it judges any other: the
  dealer's Authority version (1.16.0), the officer acting in the root slot, and the
  law's conditions on the act.
- The export's own record (on the platform chain).

The source's name and address are held as commitments to private data (`pdRef` /
`pdCommit`), so the export carries no personal data in the clear.

## Run it

```
node verify-all.js V7
```

Expected: `RESULT: PASS`, with two entries checked: the record's v1, and the platform
chain's v58 (a partial chain; its link to v57 is outside this export).
