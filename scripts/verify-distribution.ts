import { questions } from '../src/data/questions.ts';
import { types } from '../src/data/types.ts';
import { scoreAnswers } from '../src/lib/scoring.ts';

const RUNS = 10_000;
const MAX_SHARE = 0.4;

const primaryCounts = new Map<string, number>();
const scoreTotals = new Map<string, number>();
const scoreMins = new Map<string, number>();
const scoreMaxs = new Map<string, number>();

for (const type of types) {
  primaryCounts.set(type.id, 0);
  scoreTotals.set(type.id, 0);
  scoreMins.set(type.id, Number.POSITIVE_INFINITY);
  scoreMaxs.set(type.id, 0);
}

for (let run = 0; run < RUNS; run += 1) {
  const answers = questions.map(() => Math.floor(Math.random() * 4));
  const result = scoreAnswers(questions, answers);

  const percentSum = result.rows.reduce((sum, row) => sum + row.percent, 0);
  if (percentSum !== 100) {
    console.error(`Percentages summed to ${percentSum} on run ${run}; expected 100.`);
    process.exit(1);
  }

  primaryCounts.set(result.primary.id, (primaryCounts.get(result.primary.id) ?? 0) + 1);

  for (const row of result.rows) {
    scoreTotals.set(row.id, (scoreTotals.get(row.id) ?? 0) + row.score);
    scoreMins.set(row.id, Math.min(scoreMins.get(row.id) ?? 99, row.score));
    scoreMaxs.set(row.id, Math.max(scoreMaxs.get(row.id) ?? 0, row.score));
  }
}

let failed = false;

console.log(`Random answer simulation: ${RUNS.toLocaleString('en-US')} complete tests`);
console.log('');
console.log(
  'Type'.padEnd(10),
  'Primary'.padStart(9),
  'Share'.padStart(8),
  'Avg'.padStart(7),
  'Min'.padStart(5),
  'Max'.padStart(5),
);

for (const type of types) {
  const count = primaryCounts.get(type.id) ?? 0;
  const share = count / RUNS;
  const avg = (scoreTotals.get(type.id) ?? 0) / RUNS;
  console.log(
    type.id.padEnd(10),
    String(count).padStart(9),
    `${(share * 100).toFixed(2)}%`.padStart(8),
    avg.toFixed(2).padStart(7),
    String(scoreMins.get(type.id)).padStart(5),
    String(scoreMaxs.get(type.id)).padStart(5),
  );

  if (count === 0) {
    console.error(`FAIL: ${type.name} never became the primary type.`);
    failed = true;
  }
  if (share > MAX_SHARE) {
    console.error(
      `FAIL: ${type.name} became the primary type ${(share * 100).toFixed(2)}% of the time (max 40%).`,
    );
    failed = true;
  }
}

console.log('');
if (failed) {
  console.error('Distribution check FAILED. Adjust question weights before shipping.');
  process.exit(1);
}

console.log('Distribution check passed: all 10 types are reachable, none exceeds 40%.');
