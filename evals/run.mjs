#!/usr/bin/env node
// Stage 4 eval + Stage 6 control band for workshops: measures real cases that carry an https source, what happened and the lesson, fails when a violation
// appears or the count drops below the baseline in .sdlc/bands/control-bands.json.
//   node evals/run.mjs                 # exit 1 on a violation or a breached band
//   node evals/run.mjs --write-intent  # also write the breach as a Stage 1 intent
//   node evals/run.mjs --root <dir>    # measure another tree (how the check is proven to fail)
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

export async function measure(root) {
  const violations = [];
  const { CASES } = await import(pathToFileURL(join(root, 'relay/cases.mjs')).href); let n = 0;
  for (const [id, c] of Object.entries(CASES)) {
    c.kind === 'example' || (/^https:\/\//.test(c.source ?? '') && c.happened && c.lesson) ? n++ : violations.push(`case ${id}: needs an https source, happened and lesson (or kind "example")`);
  }
  return { values: { 'cases-sourced': n }, violations };
}

const arg = (k) => { const i = process.argv.indexOf(k); return i < 0 ? null : process.argv[i + 1] ?? true; };
const root = resolve(arg('--root') ?? '.');
const { values, violations } = await measure(root);
const bands = JSON.parse(readFileSync(new URL('../.sdlc/bands/control-bands.json', import.meta.url), 'utf8')).bands;
const breached = bands.filter((b) => (b.worse === 'lower' ? values[b.id] < b.baseline : values[b.id] > b.baseline));
for (const b of bands) console.log(`${breached.includes(b) ? 'BREACH' : 'ok    '} ${b.id}: ${values[b.id]} (baseline ${b.baseline}, worse when ${b.worse})`);
for (const v of violations.slice(0, 20)) console.log(`FAIL   ${v}`);
if (violations.length > 20) console.log(`FAIL   …and ${violations.length - 20} more`);
if (breached.length && arg('--write-intent')) {
  const stamp = new Date().toISOString().slice(0, 10), b = breached[0];
  mkdirSync('.sdlc/intents', { recursive: true });
  writeFileSync(`.sdlc/intents/${stamp}-band-${b.id}.md`, `# Intent: restore the ${b.id} band\n\nStage 6 found ${b.id} = ${values[b.id]}, baseline ${b.baseline} (worse when ${b.worse}).\n\nDiagnose the regression; do not lower the baseline to make the breach go away.\n`);
}
process.exit(breached.length || violations.length ? 1 : 0);
