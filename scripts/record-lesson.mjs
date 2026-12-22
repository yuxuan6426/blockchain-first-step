// Practice fixture generator. Only a fresh pair of local services is used.
import assert from 'node:assert/strict';
import { fork } from 'node:child_process';
import { once } from 'node:events';
import { setTimeout as delay } from 'node:timers/promises';
import { lessonPorts } from './lesson-ports.mjs';

export async function recordLesson(sentence) {
  const ports = await lessonPorts();
  const base = 'http://127.0.0.1:' + ports.APP_PORT;
  const launcher = fork(new URL('./start.mjs', import.meta.url), [], {
    cwd: new URL('../', import.meta.url),
    silent: true,
    windowsHide: true,
    env: { ...process.env, ...ports, HARDHAT_DISABLE_TELEMETRY: 'true' },
    execArgv: [],
  });
  // Discard node logs. Only return the public exercise receipts.
  let started = false;
  let output = '';
  launcher.stdout.setEncoding('utf8');
  launcher.stdout.on('data', (chunk) => {
    output = (output + chunk).slice(-512);
    if (output.includes('学习实验已就绪：' + base)) started = true;
  });
  launcher.stderr.resume();
  const done = once(launcher, 'exit');
  async function call(path, body) {
    const response = await fetch(base + '/api/' + path, {
      ...(body === undefined
        ? {}
        : {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
          }),
      redirect: 'error',
      signal: AbortSignal.timeout(18000),
    });
    assert.equal(response.status, 200, 'Check local endpoint ' + path);
    return response.json();
  }
  try {
    for (let n = 0; n < 200 && !started && launcher.connected; n++) await delay(125);
    assert.ok(started && launcher.connected, 'Local lesson failed to start. Check Node 24 and npm ci.');
    const initial = await call('state');
    assert.ok(initial.connected && initial.chainId === 31337 && initial.blockNumber === 0);
    const { deployment, contractAddress } = await call('deploy', {});
    const input = { text: sentence, idempotencyKey: 'first-library-note' };
    const { receipt, record } = await call('records', input);
    const retry = await call('records', input);
    const stored = await call('records/' + record.id);
    assert.deepEqual(retry.receipt, receipt);
    assert.deepEqual(stored.record, record);
    assert.deepEqual((await call('transaction/' + receipt.transactionHash)).receipt, receipt);
    const same = await call('verify', { id: record.id, text: sentence });
    const changed = await call('verify', { id: record.id, text: sentence.replace('五', '六') });
    assert.equal(same.match, true);
    assert.equal(changed.match, false);
    const end = await call('state');
    assert.equal(end.blockNumber, receipt.blockNumber);
    assert.equal(end.recordCount, 1);
    return {
      version: 1,
      network: 'hardhat-local',
      chainId: initial.chainId,
      sentence,
      contractAddress,
      deployment,
      append: receipt,
      record,
      blocks: {
        start: initial.blockNumber,
        deploy: deployment.blockNumber,
        append: receipt.blockNumber,
        read: end.blockNumber,
      },
    };
  } finally {
    if (launcher.connected) launcher.send('shutdown');
    const timer = setTimeout(() => launcher.kill('SIGKILL'), 5000);
    try {
      const [code] = await done;
      assert.equal(code, 0, 'Check lesson process cleanup');
    } finally {
      clearTimeout(timer);
    }
  }
}
