# T8 -- Tamper test: a payment rewritten

V4's export with one sealed fact rewritten: in v3 `Beneficiary_Paid`, the amount paid
to the beneficiary is changed from 250000 to 25000 -- a bank that paid a tenth of
what it owed, its record edited to keep the duty discharged. Nothing else differs.
The section roots and the master root still match, because they are computed over the
entry hashes, which the forger left alone.

## Run it

```
node verify-all.js T8
```

Expected: `RESULT: FAIL` -- v3's `content does not match entryHash`. A duty is
discharged by a sealed entry; what it says it paid cannot be changed afterwards without
the change showing on that entry.
