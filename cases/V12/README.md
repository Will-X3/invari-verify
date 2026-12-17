# V12 -- the same transfer, from the manufacturer's book

Ashe'Tech Manufacturing's root holder exported its chain from the dashboard on 2026-12-17. The firearm `6afb76f4f3a5f5958e4bd59e` runs v1 to v5 here:

- v1 `Firearm_Manufactured` (2026-11-16);
- v2 `Transfer_Reserved` for Horizon's request (2026-12-15), only after the request in V11 was made;
- v3 `Custody_Assigned_To_Third_Party_Carrier`, v4 `Firearm_Shipped` and v5 `Delivery_Completed` (2026-12-15).

v5's `entryHash` (`df4b4975...`) is the `previousEntryHash` of v6 in Horizon's export (V11): the two exports join into one chain, v1 to v7, held by two businesses.

Expected: PASS -- every entry and affirmation verifies with Invari's published key alone.
