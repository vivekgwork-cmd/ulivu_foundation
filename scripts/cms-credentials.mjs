#!/usr/bin/env node
// Creates public/admin/credentials.json: a GitHub token encrypted with the shared team
// passphrase, used by the /admin login gate.
//
// Usage:
//   npm run cms:credentials
//   (or non-interactively)  CMS_TOKEN=github_pat_xxx CMS_PASSPHRASE="..." npm run cms:credentials
//
// The token should be a *fine-grained* personal access token limited to this one
// repository with "Contents: Read and write" (Metadata: read is added automatically).
// Leave the passphrase blank to have a strong random one generated for you.
//
// The passphrase is NOT written anywhere. Share it with the team privately.

import { webcrypto as crypto, randomInt } from "node:crypto";
import { writeFileSync } from "node:fs";
import { createInterface } from "node:readline/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const ITERATIONS = 600_000;
const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public", "admin", "credentials.json");

const WORDS =
  "acacia amla banyan bamboo bhadra canopy cardamom cobra delta dew egret fern ficus gaur gecko ghats hornbill jamun jungle kadamba kingfisher kudremukh laterite lichen lotus malabar mango mist monsoon moss neem nilgiri orchid otter peacock pepper pond rain river sal sandal shola sparrow teak tiger tunga turtle valley vetiver weaver wetland" .split(" ");

function makePassphrase() {
  return Array.from({ length: 5 }, () => WORDS[randomInt(WORDS.length)]).join("-") + "-" + randomInt(10, 100);
}

const b64 = (buf) => Buffer.from(buf).toString("base64");

async function main() {
  let token = process.env.CMS_TOKEN;
  let pass = process.env.CMS_PASSPHRASE;
  if (!token || pass === undefined) {
    const rl = createInterface({ input: process.stdin, output: process.stdout });
    if (!token) token = (await rl.question("GitHub fine-grained token: ")).trim();
    if (pass === undefined) pass = (await rl.question("Team passphrase (blank = generate one): ")).trim();
    rl.close();
  }
  if (!/^(github_pat_|ghp_)/.test(token || "")) throw new Error("That doesn't look like a GitHub token.");

  const generated = !pass;
  if (generated) pass = makePassphrase();
  if (pass.length < 16) throw new Error("Use a passphrase of at least 16 characters: credentials.json is public.");

  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(pass), "PBKDF2", false, ["deriveKey"]);
  const key = await crypto.subtle.deriveKey(
    { name: "PBKDF2", salt, iterations: ITERATIONS, hash: "SHA-256" },
    base,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt"],
  );
  const data = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode(token));

  writeFileSync(OUT, JSON.stringify({ v: 1, iterations: ITERATIONS, salt: b64(salt), iv: b64(iv), data: b64(data) }, null, 2) + "\n");
  console.log(`\nWrote ${path.relative(process.cwd(), OUT)}`);
  if (generated) console.log(`\nTeam passphrase (share privately, it is not saved anywhere):\n\n    ${pass}\n`);
  console.log("Commit and push credentials.json, then log in at <site>/admin/.");
}

main().catch((e) => {
  console.error("\n" + e.message);
  process.exit(1);
});
