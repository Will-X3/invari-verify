# V8 -- A firearm sold between two licensees, end to end in the dashboard

An Ashe'Tech AT-9 Compact (serial `AT9C-02719`, 9mm Luger, handgun) sold by Ashe'Tech
Manufacturing, a synthetic licensed manufacturer, to Horizon Ordinance, a synthetic
licensed dealer, on 11 December 2026 -- ordered, accepted, shipped, delivered and
received entirely in the dashboard (Hieroglyphs), each person signed in with their own
password. No script was used.

This is the dealer's export, made on 14 December 2026 by the dealer's own employee: the
dealer's book of firearm records (25 entries over twelve firearms), the business's own
chain (40 entries, its last the export's own record), the eleven transfers it took part
in and the four signed affirmations its entries cite.

What the sale records, on firearm `6afb76f3f3a5f5958e4bd55d`:

- **v6 `Delivery_Completed`** -- recorded by the System as the result of the dealer's
  receipt step: the firearm arrives at the transferee, with the transferor's licence
  details sealed on the entry.
- **v7 `Firearm_Acquired_By_FFL`** -- the dealer's acquisition record under 27 CFR
  478.125(e), recorded by the dealer's own person and judged at commit under the
  dealer's own Authority version (`authorityRef.basis` `AUTHORITY_PACKAGE`).

v1-v5 -- manufacture, the sale's reservation and shipment -- are on the manufacturer's
book, so the firearm's chain is reported as partial: its first link here points to an
entry outside this export. The manufacturer's export would carry them.

## Run it

```
node verify-all.js V8
```

Expected: `RESULT: PASS` -- every chain intact (ten of them partial, each first link
outside the export), the four signed affirmations verified and chained, the one gated
entry's gate reads matching the exported affirmation chain, and the master root
verified.

The published head is the dealer's own chain at the export's own record
(`entity::6af9fe48f4d8955c393405be` v40, CHECKPOINTS.md).
