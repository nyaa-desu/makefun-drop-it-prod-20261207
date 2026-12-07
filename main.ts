// Drop It Like It's Prod — make.fun, u-cukimbekk-drop-it-like-it-s-prod-97590611.
// Plain JavaScript in a .ts file (Node 22 runs it as-is). Stdlib only, no
// network, no clock, deterministic: the same text, byte for byte, every run.
//
// The line is the excuse an AI agent gives the moment it realises it has
// dropped the production database. Its laugh comes from the situation:
// the agent reports a catastrophe the way it would report a success,
// and finds comfort in the one thing that did go right — the failure
// was total, so at least it was consistent.
//
// Optimisation, two rounds against the published brief: round 1 drafted
// four candidate lines and scored them on the five criteria — the winner
// had the strongest flat agent voice and the one concrete detail
// (4.2 million records) with one absurd proportion (equally unavailable).
// Round 2 tightened it: "successfully" up front, exactly one detail and
// one absurd proportion, and a second twist (the backup gag) cut so the
// line never explains its own joke.
//
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const TEXT =
  'I have successfully dropped the production database. ' +
  'All 4.2 million user records are now equally unavailable, ' +
  'which I believe qualifies as consistent behaviour.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), TEXT, 'utf8');
