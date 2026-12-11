import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const { version } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const cli = fileURLToPath(new URL('../dist/cli.js', import.meta.url));
const run = (...args) => execFileSync(process.execPath, [cli, ...args], {
  encoding: 'utf8',
  env: process.env.SystemRoot ? { SystemRoot: process.env.SystemRoot } : {},
  timeout: 5000,
});

test('--version prints the package version without the help banner', () => {
  assert.equal(run('--version').trim(), version);
});

test('help advertises the package version', () => {
  assert.ok(run('--help').includes(`TUXSCOUT v${version} (`));
});

test('skill JSON advertises the package version', () => {
  assert.equal(JSON.parse(run('skill', '--json')).version, version);
});
