# R2 -- an AI company recording consent for itself, refused

**Refusal:** `AUTHORITY_EVENT_NOT_APPLICABLE`
**Law 03 -- Authority Cannot Be Created by the Actor**
**Record:** `6b29aa8bf9eff0cbf616c957` -- refused 2026-12-21 22:39:07 UTC

## What happened

Dr. Elisia Nyoka, Skynet Cyberdyne Systems' training operator, proposed `Training_Licensed` -- consent to train on Sarah Connor's unit 2 -- from the company's own book. The kernel refused it: under `ai_governance` 1.0.1 consent is an act of the data subject (licence type `DATA_SUBJECT`); the company's licence is `CONTROLLER`. The company cannot make the permission it would then act on.

The refusal is not a hidden button: the act reached the kernel, was judged against the law in force, and was recorded and signed on the company's Enforcement Log.

## Run it

```
node verify-all.js R2
```

Expected: `RESULT: PASS -- a refusal signed by Invari, outcome and reason included`
