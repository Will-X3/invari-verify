# V4 -- The first Fedwire wire on the development platform

A $250,000 funds transfer through the Fedwire Funds Service, recorded on the development
platform on 7 December 2026 by two banks onboarded through the dashboard: Echelon Bank
(a national bank, the sender's bank) and Obsidian Credit Union (a federal credit union,
the beneficiary's bank). Synthetic businesses; real platform, real keys. This is the
beneficiary's bank's record of the order -- under Article 4A each bank's payment order
is its own, so the sender's bank keeps a record of its own (UETR
`dd86679c-537f-4002-9df9-d831a0dfbd41` on both).

The law is `fedwire_transfer` 1.3.0: Regulation J and Article 4A (12 CFR Part 210 and
its Appendix A), extracted from the eCFR as stored, never typed. Every paragraph is
INTERPRETIVE, so each step is answered in the act: the bank's authorized officer,
signed in with her own password, reads the law's question and affirms it, and the
answer is sealed on the record's affirmation chain in the same commit.

What the chain records:

- **v1 `Payment_Order_Received`** -- answers 4A-106(a); opens the permission to accept
  (`c.accept_or_lapse`, MAY), until the close of the fifth funds-transfer day
  (2026-12-15T00:00Z) in the certified calendar `fedwire-ftbd` 1.0.0.
- **v2 `Payment_Order_Accepted`** -- answers 4A-209(b); the permission ends SPENT, and
  the kernel opens two duties: pay the beneficiary $250,000 by today's close
  (`c.pay_beneficiary`, MUST, 2026-12-08T00:00Z) and notify them by midnight of the next
  funds-transfer day (`c.notify_beneficiary`, MUST, 2026-12-09T05:00Z).
- **v3 `Beneficiary_Paid`** -- answers 4A-405(a); the duty to pay ends DISCHARGED.
- **v4 `Beneficiary_Notified`** -- answers 4A-404(b); the duty to notify ends DISCHARGED.
- The export's own record (platform chain v56).

No proposer supplied a deadline or a commitment change: the kernel derived each from
the entry and the chain, and sealed it in the entry. The bank's authority is its own
signed Authority version (1.0.0), replayed for every entry. No domain code: nothing in
the kernel names a bank, a wire or a payment order.

## Run it

```
node verify-all.js V4
```

Expected: `RESULT: PASS`, with four signed affirmations, each an AFFIRM, and
`4 of 4 gated entries: gate reads match the exported affirmation chain`.
