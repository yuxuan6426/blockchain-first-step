import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { webcrypto } from 'node:crypto';
import { setTimeout as delay } from 'node:timers/promises';
import { JSDOM } from 'jsdom';
import { digestText, parseId } from '../server/ledger.mjs';

const html = await readFile(new URL('../public/index.html', import.meta.url), 'utf8');
const src = await readFile(new URL('../public/app.js', import.meta.url), 'utf8');
const initial = '五点在图书馆见。';
const stored = digestText(initial);
const record = { id: 1, blockNumber: 2, digest: stored };
const receipt = { status: 'confirmed', blockHash: 'block-a', blockNumber: 1 };
const connected = {
  connected: true,
  chainId: 31337,
  blockNumber: 2,
  deployment: receipt,
  contractAddress: 'demo-contract',
  records: [record],
  recordCount: 1,
};

async function setup(t) {
  const dom = new JSDOM(html, { url: 'http://127.0.0.1:4173/', runScripts: 'outside-only' });
  const w = dom.window;
  t.after(() => w.close());
  let snapshot = connected,
    poll,
    nextRead;
  const $ = (id) => w.document.getElementById(id);
  Object.defineProperty(w, 'crypto', { value: webcrypto });
  Object.assign(w, { TextEncoder, AbortSignal });
  w.setInterval = (fn) => {
    poll = fn;
    return 1;
  };
  w.fetch = async (url, init) => {
    if (url === '/api/verify') {
      const digest = digestText(JSON.parse(init.body).text);
      return { ok: true, json: async () => ({ match: digest === stored, digest, storedDigest: stored }) };
    }
    assert.equal(url, '/api/state');
    const current = nextRead ?? snapshot;
    nextRead = undefined;
    return { ok: true, json: async () => current };
  };
  await w.eval('(async()=>{' + src + '})()');
  async function verify() {
    $('candidate').value = initial;
    $('verify').click();
    for (let i = 0; i < 150 && $('verify').disabled; i++) await delay(10);
    assert.ok($('comparison').classList.contains('match'));
  }
  return {
    $,
    w,
    verify,
    poll: () => poll(),
    set: (state) => {
      snapshot = state;
    },
    delayNext: (promise) => {
      nextRead = promise;
    },
  };
}

test('change-one-character keeps a full 1000-code-point sample valid', async (t) => {
  const { $ } = await setup(t);
  for (const end of ['🧱', '！']) {
    const input = '🧱'.repeat(999) + end;
    $('candidate').value = input;
    $('tamper').click();
    assert.equal(Array.from($('candidate').value).length, 1000);
    assert.notEqual($('candidate').value, input);
    assert.equal(Array.from($('candidate').value).slice(0, -1).join(''), '🧱'.repeat(999));
  }
});

test('a selection evicted from the recent list loses its verification', async (t) => {
  const { $, verify, set, poll } = await setup(t);
  await verify();
  set({ ...connected, records: [{ ...record, id: 101 }], recordCount: 101 });
  await poll();
  assert.equal($('record-select').value, '101');
  assert.ok(!$('comparison').classList.contains('match'));
});

test('a slower health check cannot replace the current chain with an old response', async (t) => {
  const { $, set, poll, delayNext } = await setup(t);
  const late = Promise.withResolvers();
  delayNext(late.promise);
  const first = poll();
  set({ ...connected, blockNumber: 0, records: [], contractAddress: null, deployment: null });
  await poll();
  late.resolve(connected);
  await first;
  assert.equal($('contract').textContent, '尚未部署');
  assert.equal($('receipt-fields').hidden, true);
  assert.equal($('write').disabled, true);
});

test('disconnect hides old receipt and clears the comparison until a fresh read', async (t) => {
  const { $, verify, set, poll } = await setup(t);
  await verify();
  set({ connected: false, records: [], contractAddress: null, deployment: null });
  await poll();
  assert.equal($('receipt-fields').hidden, true);
  assert.equal($('raw-details').hidden, true);
  assert.ok(!$('comparison').classList.contains('match'));
  set(connected);
  await poll();
  assert.equal($('receipt-fields').hidden, false);
  assert.ok(!$('comparison').classList.contains('match'));
});

test('record numbers require a single positive safe integer or a decimal string', () => {
  for (const id of [[1], ['1'], true, null, {}, 0, 1.5, '2.0', Number.MAX_SAFE_INTEGER + 1]) {
    assert.throws(
      () => parseId(id),
      (err) => err.code === 'INVALID_ID',
    );
  }
  assert.equal(parseId('12'), 12);
  assert.equal(parseId(1), 1);
});
