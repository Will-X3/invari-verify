# V14 -- the AI company's book

Skynet Cyberdyne Systems is an AI company -- a controller under the GDPR (Art. 4(7)). The platform exported its chain on 2026-12-21 (23:17:02 UTC; platform row v105). Synthetic demo data.

- v1-v4: onboarded, and its root holder, Miles Bennett Dyson, bound to the law's root slot (`account_holder` of `ai_governance`);
- v5 `Authority_Admitted` -- Authority 1.0.0, binding him;
- v6-v7: Dr. Elisia Nyoka invited and onboarded;
- v8 `Authority_Admitted` -- Authority 1.1.0, binding her to `training_operator`, the one slot that may record training; v9 -- Authority 1.2.0, the move to `ai_governance` 1.0.1.

**Its one act on a person's data:** v5 `Data_Trained_On` on Sarah Connor's unit 1 (model `skynet-voice` 1.0.0), recorded by Dr. Nyoka. It follows v4 of Sarah's export (V13) -- `previousEntryHash` `876968b0...` -- and the kernel sealed it as ending her consent `c.train` `SPENT`: one consent, one training.

**What it could not do** -- two refusals in its Enforcement Log, each a signed record (R2, R3):
- recording consent to train on Sarah's unit itself (`AUTHORITY_EVENT_NOT_APPLICABLE`): the law gives consent to the data subject only;
- training on her second unit after she withdrew (`COMMITMENT_NOT_OPEN`): nothing permitted it.

Expected: PASS -- every entry and affirmation verifies with Invari's published key alone.
