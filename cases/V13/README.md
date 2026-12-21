# V13 -- a person's own data book, under GDPR

Sarah Connor is a data subject: her book is her own, and she is its only root holder (a person's book names exactly one responsible person, the person it records). The platform exported her chain on 2026-12-21 (23:16:53 UTC; the export is platform row v104). Synthetic demo data.

Her book runs under `ai_governance` -- a Capability package built from the GDPR's consolidated text (EUR-Lex 02016R0679-20160504). Each unit of her data is a record on her chain:

**Unit 1** (`1b6e5545...`, record `6b28bb94...`)
- v1 `HDU_Created` -- she records a unit of her own data (Art. 4(1), 9(1));
- v2 `License_Granted` -- she licenses Skynet Cyberdyne Systems to hold it for a purpose until a date (Art. 5(1)(b), (e));
- v3 `Training_Licensed` -- she gives explicit consent to training (Art. 6(1)(a), 9(2)(a)). The kernel opens the commitment `c.train`: a permission held by the company, owed to her, until 2027-03-28 00:00 UTC;
- v4 `License_Granted` -- the licence again, under 1.0.1, which hands the unit to the company.

v4's `entryHash` (`876968b0...`) is the `previousEntryHash` of v5 in Skynet's export (V14): the company's training, which spends `c.train`. One chain, v1 to v5, held by two books.

**Unit 2** (`5192fa16...`, record `6b298f1e...`)
- v1 `HDU_Created`, v2 `License_Granted`, v3 `Training_Licensed` (`c.train` opened, until 2027-04-01 00:00 UTC);
- v4 `Consent_Withdrawn` -- she withdraws (Art. 7(3)). `c.train` ends `REVOKED`. The law lets only her end it this way: the ending names `by: COUNTERPARTY`, and the kernel judges it against her book, sealed when the commitment opened.

Twelve signed in-act affirmations: each act's GDPR question, answered by the person making it, sealed with the act.

Her Enforcement Log holds one refusal: her first consent on unit 1 (2026-12-21 05:42 UTC), refused `COMMITMENT_PARTY_MISSING` -- the kernel read her book's id, stored as an ObjectId, as no party. Fixed in admission rules 1.56.0 (EVALUATION 1.32.0); she consented again at v3.

Expected: PASS -- every entry and affirmation verifies with Invari's published key alone.
