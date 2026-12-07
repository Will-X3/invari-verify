# V6 -- The first wire recorded through the screens

A $25,000 funds transfer through the Fedwire Funds Service, recorded on 7 December 2026
by the same two synthetic banks as V4 -- Echelon Bank, the sender's bank, and Obsidian
Credit Union, the beneficiary's bank -- but this time entirely in the dashboard
(Hieroglyphs), with no script. UETR `621018dc-7a15-4239-90d4-2577ea7843cd` on both
records. This is the beneficiary's bank's record; under Article 4A the sender's bank
keeps its own (it received the order and executed it, under its own version of the law).

What is new against V4 is where the act was formed. The screen holds no domain code: the
form for each act was drawn from the declarations of `fedwire_transfer` 1.3.0 -- the
record's identity, and for each commitment the act opens or the duty it discharges, the
parties, the amount, the dates and the opening check -- and the question each act asks
came from the law. The officer, signed in with her own password, filled the form and
affirmed the question; the kernel decided the act at commit, exactly as it decides any
other entry.

What the chain records:

- **v1 `Payment_Order_Received`** -- opens the record (the domain's declared opening
  act); answers 4A-106(a); opens the permission to accept (`c.accept_or_lapse`, MAY).
- **v2 `Payment_Order_Accepted`** -- answers 4A-209(b); the permission ends SPENT and the
  kernel opens the duties to pay the beneficiary $25,000 (`c.pay_beneficiary`, MUST) and,
  the order being to an account, to notify them (`c.notify_beneficiary`, MUST).
- **v3 `Beneficiary_Paid`** -- answers 4A-405(a); the duty to pay ends DISCHARGED.
- **v4 `Beneficiary_Notified`** -- answers 4A-404(b); the duty to notify ends DISCHARGED.
- The export's own record (on the platform chain).

No deadline or commitment change was typed by anyone: the kernel derived each from the
entry and the chain and sealed it in the entry. The bank's authority is its own signed
Authority version (1.0.0), its officer acting in the root slot.

## Run it

```
node verify-all.js V6
```

Expected: `RESULT: PASS`, with four signed affirmations, each an AFFIRM, and
`4 of 4 gated entries: gate reads match the exported affirmation chain`.
