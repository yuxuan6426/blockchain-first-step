import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { digestText } from '../server/ledger.mjs';

const cwd = new URL('../', import.meta.url);
const data = JSON.parse(readFileSync(new URL('examples/library.json', cwd), 'utf8'));
const invoke = (args, input = '') =>
  spawnSync(process.execPath, ['scripts/lesson.mjs', ...args], {
    cwd,
    input,
    encoding: 'utf8',
    timeout: 10000,
    windowsHide: true,
  });
const ok = (args, input) => {
  const { status, stdout, stderr } = invoke(args, input);
  assert.equal(status, 0, stderr);
  assert.equal(stderr, '');
  return JSON.parse(stdout);
};

test('each show command returns just the requested part of the recording', () => {
  for (const key of ['deployment', 'append', 'record', 'blocks']) {
    assert.deepEqual(ok(['show', key]), data[key]);
  }
  assert.equal(data.record.digest, digestText(data.sentence));
  assert.equal(data.append.to, data.deployment.contractAddress);
  assert.equal(data.blocks.read, data.blocks.append);
});

test('preset results match stdin and never echo the source text', () => {
  for (const [key, text] of [
    ['same', data.sentence],
    ['word', '六点在图书馆见。'],
    ['space', data.sentence + ' '],
    ['newline', data.sentence + '\n'],
  ]) {
    const result = ok(['compare', key]);
    assert.deepEqual(result, ok(['compare', '-'], text));
    assert.equal(result.match, key === 'same');
    assert.equal(result.digest, digestText(text));
    assert.equal(JSON.stringify(result).includes('图书馆'), false);
  }
});

test('UTF-8 input preserves empty lines and the byte order mark and counts code points', () => {
  for (const text of [
    '🧱'.repeat(1000),
    '\uFEFF' + data.sentence,
    '题目\n\n答案',
    data.sentence + '\r\n',
  ]) {
    const result = ok(['compare', '-'], text);
    assert.equal(result.codePoints, Array.from(text).length);
    assert.equal(result.bytes, Buffer.byteLength(text));
    assert.equal(result.digest, digestText(text));
    assert.equal(result.match, false);
  }
});

test('unknown actions, missing inputs and invalid bytes fail without a result', () => {
  for (const args of [[], ['compare'], ['show', 'other'], ['capture', 'extra']]) {
    const result = invoke(args);
    assert.equal(result.status, 1);
    assert.equal(result.stdout, '');
  }
  for (const input of [' \n', '🧱'.repeat(1001), Buffer.from([0xff])]) {
    const result = invoke(['compare', '-'], input);
    assert.equal(result.status, 1);
    assert.equal(result.stdout, '');
  }
});
