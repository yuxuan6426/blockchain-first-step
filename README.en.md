[简体中文](README.md) · [Product tour](https://yuxuan6426.github.io/blockchain-first-step/?lang=en) · [Source lookup](docs/agent.en.md) · [Agent](AGENTS.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/reuse/cover-en-dark.svg">
  <img src="docs/reuse/cover-en-light.svg" width="100%" alt="Read a local EVM receipt · 0 → 1 → 2 → 2">
</picture>

# First Step · One sentence, two receipts

Change a library meeting from five to six. Can the old record tell? Follow a sentence through two receipts from a local Hardhat session and see which steps changed the block height.

## Check the recording first

[Try the browser lesson](https://yuxuan6426.github.io/blockchain-first-step/?lang=en#compare). Keep the original Chinese sentence for the first comparison. One final space is enough to change this result. To reproduce the exercise from the repository root, Node.js 24 alone is sufficient.

```sh
node scripts/lesson.mjs compare same
node scripts/lesson.mjs compare space
node scripts/lesson.mjs show blocks
```

Expect `true`, then `false`. Deployment reached block 1. The first write reached block 2. Reading kept it at 2. [Reuse the exercise and inspect each result](examples/README.md).

## Run the local lab

1. With Node.js 24 and npm, run `npm ci --ignore-scripts` in this folder. It fetches the locked packages. This edition was tested on Windows with Node.js 24.16.0.
2. Run `npm start`. Open the printed loopback address. The local application is in Chinese. Generate a digest with **生成摘要**, deploy with **部署学习合约**, then submit the sample with **写入学习链**. Look for two confirmed receipts.
3. Click **从链上读取并验证** to read, **试着改一个字** to change the comparison, then verify again. Stop the temporary node with Ctrl+C when done. Start fresh to reset the chain.
4. For a new machine-readable run, stop the lab and use `node scripts/lesson.mjs capture`. It uses temporary ports, closes its services and writes only JSON to stdout.

The [contract](contracts/FirstProof.sol) records a digest, the test sender and a time. The local API processes your text. Use fictional data. A match alone cannot establish truth or identity. Hardhat test accounts are public. Never send funds to them or expose this local service.

Run `npm run test:core` for backend, DOM and offline checks. `npm test` adds Chromium, which needs an installed compatible browser. One Zod advisory still accounts for three npm audit entries. Check [test results and scope](docs/TEST_REPORT.md), [dependency notices](THIRD_PARTY_NOTICES.md) and the [MIT license](LICENSE).

## Ask an agent

> Use a checkout of https://github.com/yuxuan6426/blockchain-first-step. Read AGENTS.md, preserve local changes and run `node scripts/reuse.mjs show check` at the root. Check the sample code points, byte count and match. Explain why this comparison sends no transaction. Cite the command and source lines. Identify anything unverified. Use only the included example. Keep public chains, wallets, real funds and private keys out of this exercise.

Local lookup requires Node.js 24 and works offline.

```sh
node scripts/reuse.mjs list
node scripts/reuse.mjs show check
node scripts/lesson.mjs compare same
```

The original has 8 code points and 24 bytes. match is true. [Inspect source](https://github.com/yuxuan6426/blockchain-first-step/blob/main/scripts/lesson.mjs#L15)

[agent.json](agent.json) · [llms.txt](llms.txt) · [llms-full.txt](llms-full.txt) · [Tasks and checks](docs/agent.en.md)

## Where to start

### Does the original sentence match?

Recompute the supplied example and compare it to the first record. [`scripts/lesson.mjs`](https://github.com/yuxuan6426/blockchain-first-step/blob/main/scripts/lesson.mjs#L15)

### What changed at the end of the text?

One final space is part of the input. All-whitespace text is rejected. [`server/ledger.mjs`](https://github.com/yuxuan6426/blockchain-first-step/blob/main/server/ledger.mjs#L13)

### Where does the contract address come from?

Inspect contractAddress, block number and deployment status. [`server/ledger.mjs`](https://github.com/yuxuan6426/blockchain-first-step/blob/main/server/ledger.mjs#L192)

### Which receipt records the write?

The write receipt names the new contract as its destination. [`server/ledger.mjs`](https://github.com/yuxuan6426/blockchain-first-step/blob/main/server/ledger.mjs#L210)

### What is actually stored?

Compare the contract fields with the extra receipt information in the API result. [`contracts/FirstProof.sol`](https://github.com/yuxuan6426/blockchain-first-step/blob/main/contracts/FirstProof.sol#L8)

### Does a read add a block?

The recording shows the same height before and after the read. [`contracts/FirstProof.sol`](https://github.com/yuxuan6426/blockchain-first-step/blob/main/contracts/FirstProof.sol#L26)

### What happens if I click twice?

The same API session associates a request key with a digest and its result. [`server/ledger.mjs`](https://github.com/yuxuan6426/blockchain-first-step/blob/main/server/ledger.mjs#L222)

### Which record remains after a reset?

Receipts are hidden while disconnected. A fresh chain needs a fresh deployment. [`public/app.js`](https://github.com/yuxuan6426/blockchain-first-step/blob/main/public/app.js#L122)

### How do I record a new session?

The recorder creates fresh local services, repeats a request, reads and shuts down. [`scripts/record-lesson.mjs`](https://github.com/yuxuan6426/blockchain-first-step/blob/main/scripts/record-lesson.mjs#L8)

The sample sentence and receipts come from a local Hardhat run on chain ID 31337. Your browser computes the comparison. Screenshots show a separate UI test.

Matching digests do not establish truth, identity or legal proof. The lab resets and uses public test accounts. Stick to fictional inputs.

Blockchain First Step · MIT · Local practice
