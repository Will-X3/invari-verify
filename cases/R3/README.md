# R3 -- training after consent was withdrawn, refused

**Refusal:** `glyph.commitments` (`COMMITMENT_NOT_OPEN`)
**Law 02 -- Contemporaneous Validity**
**Record:** `6b29ae0783de902ed6321499` -- refused 2026-12-21 22:53:59 UTC

## What happened

Sarah Connor consented to training on her unit 2 (v3, opening `c.train` for Skynet Cyberdyne Systems) and then withdrew it (v4, `c.train` `REVOKED` -- GDPR Art. 7(3)). Five minutes later Dr. Elisia Nyoka proposed `Data_Trained_On` on that unit from the company's book, exactly as the dashboard's Record button sends it: model, version, and her Art. 7(1) affirmation.

The kernel refused it -- `Data_Trained_On ends c.train, which has already ended`. The permission was valid at v3 and not at the moment of the attempt; the kernel judged it at that moment. Recorded and signed on the company's Enforcement Log.

(The message cites the commitment's own basis, Art. 5(1)(e). The ending's basis -- Art. 7(3), withdrawal -- is not yet carried into the refusal; a later version of the law will name it.)

## Run it

```
node verify-all.js R3
```

Expected: `RESULT: PASS -- a refusal signed by Invari, outcome and reason included`
