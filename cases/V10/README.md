# V10 -- an order handed on, nothing typed at the receiving bank

Echelon Bank's root holder exported the bank's chain from the dashboard on 2026-12-15. It holds order `ed2b052b-4a01-4b1e-9818-3472a32b48f4`, the first under `fedwire_transfer` 1.7.0:

- Obsidian Credit Union received the order and executed it on 2026-12-14, recording -- as 1.7.0 declares -- the bank it issued its own order to (Echelon), the amount (42000) and the payment date (2026-12-15). Execution hands the order to that bank (`handsTo`).
- Echelon saw it arriving in its Inventory and opened its own record of it from Obsidian's act: the UETR, Obsidian as sender and the payment date filled in, nothing typed (v1).
- Echelon accepted it on its payment date (v2), paid the beneficiary about six hours before the duty's deadline (v3), and notified the beneficiary (v4) from a draft CLEO (`AI-728A84EC`) made under the Fedwire assistant and the bank's officer affirmed, answering UCC 4A-404(b) herself. Every deadline ended DISCHARGED, none late.

Not in this file: Obsidian's two entries (its own chain; its export joins this one by UETR), and CLEO's earlier draft of the acceptance, which the kernel refused (`COMMITMENT_PARTY_MISSING`, the beneficiary absent) -- it is in Echelon's Enforcement Log, not its ledger.

Expected: PASS -- every entry and affirmation verifies with Invari's published key alone.
