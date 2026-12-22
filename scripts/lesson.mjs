// The saved fixture is for teaching. Local comparison does not query a node.
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';

const sentence = '五点在图书馆见。';
const parts = ['deployment', 'append', 'record', 'blocks'];
const inputs = new Map([
  ['same', sentence],
  ['word', '六点在图书馆见。'],
  ['space', sentence + ' '],
  ['newline', sentence + '\n'],
]);

function compare(text, record) {
  if (!text.isWellFormed() || !text.trim() || Array.from(text).length > 1000) {
    throw new Error('Provide 1–1000 well-formed Unicode code points with non-whitespace text.');
  }
  const digest = '0x' + createHash('sha256').update(text, 'utf8').digest('hex');
  return {
    source: 'hardhat-local-snapshot',
    id: record.id,
    transactionHash: record.transactionHash,
    codePoints: Array.from(text).length,
    bytes: Buffer.byteLength(text, 'utf8'),
    digest,
    storedDigest: record.digest,
    match: digest === record.digest,
  };
}

function check(data) {
  assert.equal(data.version, 1);
  assert.equal(data.network, 'hardhat-local');
  assert.equal(data.chainId, 31337);
  assert.equal(data.sentence, sentence);
  const { deployment, append, record, contractAddress, blocks } = data;
  assert.equal(deployment.status, 'confirmed');
  assert.equal(append.status, 'confirmed');
  assert.equal(deployment.contractAddress, contractAddress);
  assert.equal(append.to, contractAddress);
  assert.equal(append.from, record.author);
  assert.equal(record.id, 1);
  for (const field of ['transactionHash', 'blockHash', 'blockNumber', 'gasUsed', 'status']) {
    assert.equal(append[field], record[field]);
  }
  assert.deepEqual(blocks, { start: 0, deploy: 1, append: 2, read: 2 });
  assert.equal(deployment.blockNumber, blocks.deploy);
  assert.equal(append.blockNumber, blocks.append);
  assert.equal(compare(sentence, record).match, true);
  return data;
}

async function run([action, key, ...rest]) {
  if (!rest.length) {
    if (action === 'capture' && key === undefined) {
      const { recordLesson } = await import('./record-lesson.mjs');
      return check(await recordLesson(sentence));
    }
    const sample = check(
      JSON.parse(await readFile(new URL('../examples/library.json', import.meta.url), 'utf8')),
    );
    if (action === 'show' && parts.includes(key)) return sample[key];
    if (action === 'compare' && inputs.has(key)) return compare(inputs.get(key), sample.record);
    if (action === 'compare' && key === '-') {
      const decoder = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true });
      let text = '';
      for await (const chunk of process.stdin) {
        text += decoder.decode(chunk, { stream: true });
        if (text.length > 2000) throw new Error('Input exceeds the limit.');
      }
      return compare(text + decoder.decode(), sample.record);
    }
  }
  throw new Error(
    'Usage: node scripts/lesson.mjs show deployment|append|record|blocks, compare same|word|space|newline|- or capture',
  );
}

try {
  const output = await run(process.argv.slice(2));
  process.stdout.write(JSON.stringify(output, null, 2) + '\n');
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
