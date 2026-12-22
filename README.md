# invari-verify

Evidence you can check without trusting Invari.

Each folder in `cases/` is real evidence from Invari.kOS: a proposal it **refused**,
exported with its signed chain and its signed receipt -- or, in A cases, a regulated
act it **accepted** together with the signed human judgments behind it -- plus the
verifier source. You need only
Node.js (any current LTS) and Invari's public key. No npm install, no network, no
Invari server.

All data is synthetic, pre-pilot test data.

## Run every case

```
node verify-all.js
```

```
Case    Expected   Got
------  ---------  -------  ------------
A1      PASS       PASS     as expected
A2      PASS       PASS     as expected
A3      PASS       PASS     as expected
M1      PASS       PASS     as expected
M2      PASS       PASS     as expected
M3      PASS       PASS     as expected
M6      PASS       PASS     as expected
R1      PASS       PASS     as expected
T1      FAIL       FAIL     as expected
T2      FAIL       FAIL     as expected
T3      FAIL       FAIL     as expected
T4      FAIL       FAIL     as expected
T5      FAIL       FAIL     as expected
T6      FAIL       FAIL     as expected
T7      FAIL       FAIL     as expected
T8      FAIL       FAIL     as expected
V1      PASS       PASS     as expected
V2      PASS       PASS     as expected
V3      PASS       PASS     as expected
V4      PASS       PASS     as expected
V6      PASS       PASS     as expected
V7      PASS       PASS     as expected

ALL CASES AS EXPECTED
```

Run one case with its full output: `node verify-all.js M1`

Check the published .Glyph files (the vocabulary, the frame layout and the conditions
grammar the kernel judges by):

```
node verify-glyph.js
```

It recomputes the hash of every file in `glyph/`, checks that each file's versions form
one unbroken chain, and compares every version with the row published in
[CHECKPOINTS.md](CHECKPOINTS.md). It ends `RESULT: PASS` or names what failed.

## Don't trust this folder's key

`public-keys.json` must match the key published at
<https://invari.systems/#verify-yourself>. A forged repository could ship its own key.
Compare them before you trust any PASS.

## Cases

| Case | What it shows | Law | Expected |
|------|---------------|-----|----------|
| [A1](cases/A1) | A licensee's onboarding, and the three signed affirmations (license verified, legitimacy judged, onboarding authorized) the ledger entry cites | -- | PASS |
| [A2](cases/A2) | An onboarding whose four gates the kernel checked **inside the commit**, at its own pinned time, and the gate reads it sealed in the entry | 02, 05, 06 | PASS |
| [A3](cases/A3) | An affirmation withdrawn and given again: the whole affirmation chain, and the entry cites the one in force, not the withdrawn one | 02, 06 | PASS |
| [M1](cases/M1) | A second "manufactured" event for an asset that already has one (`MANUFACTURE_NOT_GENESIS`) | 06 History Cannot Be Erased | PASS |
| [M2](cases/M2) | A stale proposal: formed against v10 after v11 was committed (`STALE_VERSION`) | 02 Contemporaneous Validity | PASS |
| [M3](cases/M3) | A sale to a customer without an executed Form 4473 (27 CFR 478.124) | 04, 07 | PASS |
| [M6](cases/M6) | Acquiring a firearm already in the licensee's inventory (`DUPLICATE_ACQUISITION`) | 08 Composition Cannot Manufacture Authority | PASS |
| [R1](cases/R1) | Receiving a transfer already completed -- a workflow refusal, recorded and signed (`TRANSFER_RECEIVE_REFUSED`) | 06 | PASS |
| [R2](cases/R2) | An AI company recording consent to train on a person's data, for itself -- refused by the law, recorded and signed (`AUTHORITY_EVENT_NOT_APPLICABLE`) | 03 | PASS |
| [R3](cases/R3) | An AI company training on a person's data after she withdrew her consent -- refused by the kernel, recorded and signed (`COMMITMENT_NOT_OPEN`) | 02 | PASS |
| [T1](cases/T1) | M1 with one sealed field edited -- a tamper test | 06 | **FAIL** |
| [T2](cases/T2) | R1 with its signed message edited -- a tamper test | 06 | **FAIL** |
| [T3](cases/T3) | A1 with one affirmation's prompt rewritten and every root recomputed -- a tamper test | -- | **FAIL** |
| [T4](cases/T4) | V1 with one entry's `contextBundleHash` edited and every root recomputed -- a tamper test | 05, 06 | **FAIL** |
| [T5](cases/T5) | A2 with the newest affirmation removed and every root recomputed -- the chain still looks whole; the sealed gate reads catch it | 02, 06 | **FAIL** |
| [T6](cases/T6) | A3 with the withdrawal removed and every root recomputed -- a withdrawn judgment brought back | 06 | **FAIL** |
| [T7](cases/T7) | V2 with the dealer's receiving-clerk title widened to record `Firearm_Manufactured` inside its sealed Authority version -- a tamper test | 06, 08 | **FAIL** |
| [T8](cases/T8) | V4 with the beneficiary's payment rewritten from $250,000 to $25,000, the roots left as they were -- a tamper test | 05, 06 | **FAIL** |
| [V1](cases/V1) | Entry format v5: v4 entries and v5 entries carrying sealed context anchors, in one licensee export | 05 Consequence Requires Provenance, 06 | PASS |
| [V2](cases/V2) | Entry format v7 under the platform's own package (package #0): a licensed dealer onboarded, the job titles the kernel derived from its sealed licence (a dealer gets acquisition titles, never manufacture), named by the owner, and a clerk hired by job title | 05, 06, 08 Composition Cannot Manufacture Authority | PASS |
| [V3](cases/V3) | One firearm across both eras: a legacy import judged by the hand-written policies of the time (entry format 7), then a transfer judged only by the law's declared conditions and received by an employee under a job title (entry format 9) | 05, 06, 08 | PASS |
| [V4](cases/V4) | The first Fedwire wire on the development platform: a second regulated domain, with no domain code -- the beneficiary's bank receives, accepts, pays and notifies, each step answered in the act by its officer under the bank's own Authority version; the kernel derives and discharges the Article 4A deadlines (entry format 9, `fedwire_transfer` 1.3.0) | 03, 05, 06 | PASS |
| [V6](cases/V6) | The first wire recorded through the screens: the beneficiary's bank opens its record and receives, accepts, pays and notifies in the dashboard, each form drawn from the law's declarations and each step answered in the act; the kernel decides at commit (`fedwire_transfer` 1.3.0) | 03, 05, 06 | PASS |
| [V7](cases/V7) | A firearm record opened from New record: the dealer's form drawn from the record-creation fields the law declares, the source and date of receipt judged at commit (`b2b_transfer` 2.20.0) | 03, 05, 06 | PASS |
| [V8](cases/V8) | A firearm sold between two licensees end to end in the dashboard: the dealer's export -- its book, its own chain and the transfers -- the acquisition judged at commit under the dealer's own Authority version (`b2b_transfer` 2.22.0) | 03, 05, 06 | PASS |
| [V9](cases/V9) | A bank exports its own book through the dashboard: Obsidian Credit Union's chain -- onboarding, four Authority versions, three payment orders under `fedwire_transfer` 1.3.0 and 1.5.0 with the deadlines the kernel set, and the bank officer's in-act answer behind every act -- sealed with its own export record | 03, 05, 06 | PASS |
| [V10](cases/V10) | An order handed from one bank to another under `fedwire_transfer` 1.7.0, nothing typed at the receiving bank: Echelon Bank's chain with order ed2b052b -- received from Obsidian's execution, accepted on its payment date, paid before the duty's deadline, notified from a draft CLEO made and the bank's officer affirmed | 01, 03, 05, 06, 07 | PASS |
| [V11](cases/V11) | A firearm transfer requested from a draft CLEO made and the dealer's root holder affirmed (`b2b_transfer` 2.23.0): Horizon Ordinance's chain -- the request as its own record, then the firearm received and acquired | 01, 03, 05, 06, 07 | PASS |
| [V12](cases/V12) | The same transfer on the manufacturer's book: Ashe'Tech's chain -- made, reserved for the request, shipped and delivered; its last entry is the one V11's first links to | 03, 05, 06 | PASS |
| [V13](cases/V13) | A person's own data book under the GDPR: Sarah Connor's chain -- two units licensed to an AI company; consent spent by one training on one, consent withdrawn on the other (`ai_governance`) | 02, 05, 06 | PASS |
| [V14](cases/V14) | The AI company's book: Skynet Cyberdyne Systems' chain -- its people bound under the law, its one training (v5, joining V13's unit 1 at v4), and the two refusals R2 and R3 | 03, 05, 06 | PASS |

M cases are refused by the kernel: the evidence is a signed proposal, a receipt and
the chain. R cases are refused by the workflow before anything reaches the kernel, so
there is no receipt: the evidence is the sealed refusal record, checked by
`kernel/tools/verifyRefusalRecord.js`. A and V cases are accepted acts: the evidence is a
whole chain export, checked by `kernel/tools/verifyExport.js` -- every ledger entry,
every signed affirmation, and that each affirmation the entry cites is an AFFIRM.

## What a PASS checks

1. **The chain.** Every entry's hash recomputes from its own content (SHA-256 over
   `invari.kos.ledger.entry.v4\n` + canonical JSON), every Ed25519 signature verifies
   under the published key, versions start at v1 and every `previousEntryHash` links.
   An entry in format v5 must also carry its context anchors (`contextBundleHash`,
   `contextSnapshotTimestamp`), which are inside that hash (V1, T4). An entry in
   format v6 (from 10 November 2026) must also carry `natureBundleRef` -- the
   `{ bundleId, version, hash }` of the certified bundle that governed it, its `hash`
   equal to the entry's `natureBundleHash` (or null when no bundle governed). An entry in
   format v7 (from 12 November 2026) must also carry `platformPolicyRef` -- the
   `{ mode, version, platformHash }` of the platform policy the kernel evaluated it
   under: mode `PACKAGE` names the admitted version of the platform's own package
   (package #0) and its hash; mode `CODE_PRE_PACKAGE`, before any version is admitted,
   has both null. Like the anchors, it is inside the entry hash. Whether that version
   was in fact the one in force at the entry's time is checked by the platform's
   `verifyChains` against the platform chain, not by this folder.
   Times never go backwards: no entry's `eventTimestamp` is earlier than the entry
   before it on its chain (the kernel refuses such a commit from 22 November 2026;
   every export is held to the same rule, whatever its date).
2. **The receipt.** Its `inputCommitHash` recomputes from `{tenantId, proposal}` and
   its signature verifies: Invari's kernel issued a receipt for exactly this proposal.
3. The proposal was for this asset, formed against the stated version, by the tenant
   that held it.
4. No entry on the chain was written from this receipt.
5. The signed proposal names the head it was evaluated against, and (with
   `expectHead`) that head equals the checkpoint in [CHECKPOINTS.md](CHECKPOINTS.md).

For an export (A and V cases), also:

6. **Affirmation chains** (exports from 3.3.0 on). Each human judgment is a link in its
   subject's chain: numbered 1..n with no gap, each naming the hash of the one before,
   every withdrawal (RETRACT) pointing back at an earlier AFFIRM of the same gate. The
   export carries the whole chain of every subject an entry cites, and each cited
   affirmation must still have been in force -- the gate's latest record -- when the
   entry was committed (A3, T6).
7. **Gate reads.** An entry whose gates the kernel checked inside the commit carries
   `gateReads`: what it read of the affirmation chain at that moment, sealed in the
   entry. The chain in the export must agree -- the head it read, each gate record, and
   `evidenceRefs` exactly those records. This is what catches a deleted *newest* record,
   which leaves no gap behind it (A2, T5).

**Stale proposals (M2).** The signed bundle carries the version the proposer *claimed*
and the head the kernel *actually evaluated against*. For a stale proposal those differ
-- that difference is the evidence. The verifier accepts it only if the signed head is a
**later** version on the same chain and the receipt's signed timestamp falls after that
version and before the next one, so it really was the head at the moment of refusal.
A signed head that is an earlier version, or a timestamp outside that window, fails.

## What it does NOT prove -- stated plainly

- **The .Glyph conditions behind an accepted act are not re-run from here yet.** Since
  17 November 2026 the kernel judges certain rules as .Glyph conditions, written in the
  grammar in `glyph/` and carried by a certified bundle or by package #0. Their verdicts
  are sealed inside the entry's `policyBundleHash`, but an export does not yet carry the
  conditions or their trace. This folder checks the grammar they are written in, not
  each judgment.

- **Who was allowed to act is not replayed from here.** Each entry seals the decision
  the kernel made about its actor (`authorityRef`: the Authority version, the binding,
  the power, and since 23 November 2026 for corrections the `upward` ranks -- a
  correction comes only from above the person who made the entry). This folder checks
  that decision is sealed, inside the entry hash; replaying it against the business's
  Authority versions and the platform rules is done by the platform's `verifyChains`.

- **The receipt's outcome is not yet signed.** "REJECTED" and the reason code are
  written when the receipt is finalized, outside the signature, so the verifier prints
  them marked `NOT SIGNED`. Checks 2-5 are what make a refusal credible: a signed
  proposal against an intact chain, and nothing written from it. (Since 17 October
  2026 the separate refusal *record* is sealed and signed; signing the receipt outcome
  is on the roadmap.)
- **A chain's newest record is protected only by an entry that relied on it.** Deleting
  the last affirmation of a subject leaves an intact-looking chain; the deletion is
  caught when a sealed entry's gate reads name it (T5). Onboardings committed before
  9 November 2026 have no gate reads (A3).
- **Package signatures are not in exports yet.** A signature on a whole policy package
  (recorded on Invari's own chain since 9 November 2026) can be checked inside Invari
  but not yet from this folder.
- **The platform's genesis declaration is not in an export yet.** Since 10 November
  2026 the platform's first entry seals the admission rules it rests on (a declaration
  and a code hash), the signing-key commitment and its first governor. Invari's own
  verifier checks it; this folder will once a platform-chain case is published.
- **Whoever holds Invari's private key could re-sign a rewritten chain.** The defence
  is a head hash published somewhere Invari can't rewrite, *before* the export -- see
  [CHECKPOINTS.md](CHECKPOINTS.md).

## Try to break it

Change any value inside a chain entry in a case's `asset-export.json` and run that
case again. It reports `RESULT: FAIL` and names the entry. Case T1 is exactly that,
committed so you can see what a failure looks like.

## Layout

```
public-keys.json   Invari's published signing keys (compare with invari.systems)
verify-glyph.js    checks glyph/ against the .Glyph rows in CHECKPOINTS.md
glyph/             every published version of the shared ISA, frame ABI and grammar
CHECKPOINTS.md     published chain heads, one per case, with dates
verify-all.js      runs every case against its expected result
kernel/            the verifier source -- canonicalize.js, seal.js, entryFormat.js,
                   affirmationChain.js, gateCheck.js, glyphAffirmationChain.js, tools/
cases/<ID>/        README.md, case.json, asset-export.json, receipt-<id>.json
                   (R cases: README.md, case.json, refusal-record.json)
```

## Published chain heads

Once a day Invari publishes one signed hash over the head of every chain it keeps -- the ledger's and the refusal records' -- in `heads/<date>.json`. It names no chain, so it reveals no business's activity; but if a chain's newest entry were removed, or a chain vanished, the root would no longer match the record. Each file also names the previous one, so a day cannot be dropped quietly.

    node verify-heads.js

Checks every file's hash and Invari's signature with `public-keys.json` alone, and that the files form an unbroken chain.
