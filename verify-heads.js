#!/usr/bin/env node
"use strict";

/**
 * verify-heads.js -- the published chain heads (heads/<date>.json)
 *
 *   node verify-heads.js                    every published file
 *   node verify-heads.js --leaves <file>    also recompute a root from a list of heads
 *
 * Each day Invari publishes ONE signed hash over the head of every chain it
 * keeps -- the ledger's and the refusal records'. It names no chain, so it
 * reveals no business's activity, but if a chain's newest entry is removed,
 * or a chain vanishes, the root Invari would publish next no longer matches
 * what the record shows: the change is visible.
 *
 * For each file this checks, with public-keys.json alone:
 *   - the hash recomputes over the body (domain invari.kos.chain.heads.v1)
 *   - Invari's Ed25519 signature verifies
 *   - it names the previous file's root and time: the published heads are a
 *     chain of their own, so a day cannot be removed or reordered quietly
 *
 * No npm install, no network. Exit code 0 only if every file verifies.
 */

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const DOMAIN = "invari.kos.chain.heads.v1";
const LEAF = "invari.kos.chain.heads.leaf.v1";
const NODE = "invari.kos.chain.heads.node.v1";
const sha = (s) => crypto.createHash("sha256").update(s, "utf8").digest("hex");
function stable(v) {
  if (Array.isArray(v)) return `[${v.map(stable).join(",")}]`;
  if (v && typeof v === "object") return `{${Object.keys(v).sort().map((k) => `${JSON.stringify(k)}:${stable(v[k])}`).join(",")}}`;
  return JSON.stringify(v);
}
function merkleRoot(heads) {
  const sorted = [...heads].sort((a, b) => (a.kind + "\u0000" + a.chain < b.kind + "\u0000" + b.chain ? -1 : 1));
  let level = sorted.map((h) => sha(`${LEAF}\n${h.kind}\n${h.chain}\n${h.seq}\n${h.entryHash}`));
  if (!level.length) return sha(`${NODE}\nempty`);
  while (level.length > 1) {
    const next = [];
    for (let i = 0; i < level.length; i += 2) next.push(i + 1 < level.length ? sha(`${NODE}\n${level[i]}${level[i + 1]}`) : level[i]);
    level = next;
  }
  return level[0];
}

const root = __dirname;
const dir = path.join(root, "heads");
const keys = JSON.parse(fs.readFileSync(path.join(root, "public-keys.json"), "utf8"));
const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => /^\d{4}-\d{2}-\d{2}\.json$/.test(f)).sort() : [];
if (!files.length) { console.log("No published heads yet (heads/ is empty)."); process.exit(0); }

let ok = true;
let prev = null;
for (const f of files) {
  const doc = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
  const problems = [];
  const b = doc.body || {};
  if (sha(`${DOMAIN}\n${stable(b)}`) !== doc.hash) problems.push("the hash does not recompute");
  const pem = keys[b.signingKeyId];
  if (!pem) problems.push(`unknown signing key ${b.signingKeyId}`);
  else if (!crypto.verify(null, Buffer.from(doc.hash, "hex"), crypto.createPublicKey(pem), Buffer.from(doc.signature || "", "base64"))) problems.push("the signature does not verify");
  if ((b.previousRoot ?? null) !== (prev?.root ?? null) || (b.previousAt ?? null) !== (prev?.at ?? null)) problems.push("it does not name the previous published root");
  if (problems.length) ok = false;
  console.log(`${problems.length ? "FAIL" : "OK  "}  ${f}  ${b.counts?.ledger ?? "?"} ledger + ${b.counts?.refusals ?? "?"} refusal chains  root ${String(b.root).slice(0, 16)}...${problems.length ? "  -- " + problems.join("; ") : ""}`);
  prev = b;
}

const li = process.argv.indexOf("--leaves");
if (li > 0) {
  const priv = JSON.parse(fs.readFileSync(process.argv[li + 1], "utf8"));
  const r = merkleRoot(priv.heads);
  const pub = files.map((f) => JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")).body).find((b) => b.root === r);
  if (pub) console.log(`OK    the ${priv.heads.length} heads given recompute the root published at ${pub.at}`);
  else { ok = false; console.log(`FAIL  the heads given recompute ${r.slice(0, 16)}..., which no published file names`); }
}

console.log(`\nRESULT: ${ok ? "PASS" : "FAIL"}`);
process.exit(ok ? 0 : 1);
