import { readFileSync, appendFileSync, existsSync } from 'node:fs';

const file = 'test-results/results.json';
const summaryFile = process.env.GITHUB_STEP_SUMMARY;
if (!existsSync(file) || !summaryFile) process.exit(0);

const report = JSON.parse(readFileSync(file, 'utf-8'));
const { expected, unexpected, flaky, skipped, duration } = report.stats;

const clean = (text) => text.replace(/\u001b\[[0-9;]*m/g, '').replace(/\|/g, '\\|');
const failures = [];

function walk(suite, path) {
  for (const spec of suite.specs ?? []) {
    for (const test of spec.tests) {
      if (test.status === 'unexpected') {
        const last = test.results.at(-1);
        const message = clean((last?.error?.message ?? '').split('\n')[0]);
        failures.push(`| ${test.projectName} | ${clean([...path, spec.title].join(' › '))} | ${message} |`);
      }
    }
  }
  for (const child of suite.suites ?? []) walk(child, [...path, child.title]);
}
for (const suite of report.suites) walk(suite, [suite.title]);

const lines = [
  '## 🎭 Playwright results',
  '',
  '| ✅ Passed | ❌ Failed | ⚠️ Flaky | ⏭️ Skipped | ⏱️ Duration |',
  '|---|---|---|---|---|',
  `| ${expected} | ${unexpected} | ${flaky} | ${skipped} | ${Math.round(duration / 1000)} s |`,
  '',
];
if (failures.length > 0) {
  lines.push('### Failed tests', '', '| Project | Test | Error |', '|---|---|---|', ...failures, '');
}
appendFileSync(summaryFile, lines.join('\n'));