# V11 -- a transfer requested from a draft CLEO made

Horizon Ordinance's root holder exported the dealer's chain from the dashboard on 2026-12-17. It holds:

- The request `6b21a6fc47af19f399836775`, a record of its own (`b2b_transfer` 2.23.0 declares `TRANSFER_REQUEST`): v1 `Transfer_Requested` on 2026-12-15, drafted by CLEO (`AI-728A84EC`) under the firearms assistant mandate of package #0 1.63.0 and affirmed by the root holder (`INV-81CC44D5`). The entry names the draft and cognition receipts it came from (`authorityRef.draftedBy`). The request is not a regulated act and carries no firearm: it is made when its record's chain opens, and the manufacturer could confirm it only after that.
- The firearm `6afb76f4f3a5f5958e4bd59e`: v6 `Delivery_Completed` and v7 `Firearm_Acquired_By_FFL` on the dealer's book. Its v6 links to v5 on Ashe'Tech's book (case V12) by `previousEntryHash`.
- The dealer's own chain, v1 to v43, ending with this export's own record.

Expected: PASS -- every entry and affirmation verifies with Invari's published key alone.
