# blockchain-first-step · Lookup and reuse

[简体中文](agent.md) · [README](../README.en.md) · [Pages](https://yuxuan6426.github.io/blockchain-first-step/?lang=en) · [JSON](../agent.json)

The sample sentence and receipts come from a local Hardhat run on chain ID 31337. Your browser computes the comparison. Screenshots show a separate UI test.

Run these from the repository root. Lookup reads task metadata and the selected file. It does not run the example commands. Node.js 24

```sh
node scripts/reuse.mjs list
node scripts/reuse.mjs search check
node scripts/reuse.mjs show check
```

Read one JSON object on success (exit 0). Empty search results are valid. Invalid input or unknown IDs return 2. Missing or stale sources return 1. Errors go to stderr. Cite `source.path` and `source.line` from your checkout.

## check · Does the original sentence match?

Check the sample code points, byte count and match. Explain why this comparison sends no transaction.

```sh
node scripts/reuse.mjs show check
```

Recompute the supplied example and compare it to the first record. [`scripts/lesson.mjs`](https://github.com/yuxuan6426/blockchain-first-step/blob/main/scripts/lesson.mjs#L15)

The original has 8 code points and 24 bytes. match is true.

Verify at the root

```sh
node scripts/lesson.mjs compare same
```


## space · What changed at the end of the text?

Compare the original with one trailing space. Explain why trimming would change the question.

```sh
node scripts/reuse.mjs show space
```

One final space is part of the input. All-whitespace text is rejected. [`server/ledger.mjs`](https://github.com/yuxuan6426/blockchain-first-step/blob/main/server/ledger.mjs#L13)

9 code points and 25 bytes. The extra byte changes the result to false.

Verify at the root

```sh
node scripts/lesson.mjs compare space
```


## deploy · Where does the contract address come from?

Inspect only the deployment receipt. Distinguish the sender, created contract and transaction ID.

```sh
node scripts/reuse.mjs show deploy
```

Inspect contractAddress, block number and deployment status. [`server/ledger.mjs`](https://github.com/yuxuan6426/blockchain-first-step/blob/main/server/ledger.mjs#L192)

The deployment is confirmed in block 1.

Verify at the root

```sh
node scripts/lesson.mjs show deployment
```


## receipt · Which receipt records the write?

Give the block, status and gas used. Explain why a transaction hash alone cannot confirm success.

```sh
node scripts/reuse.mjs show receipt
```

The write receipt names the new contract as its destination. [`server/ledger.mjs`](https://github.com/yuxuan6426/blockchain-first-step/blob/main/server/ledger.mjs#L210)

The write is confirmed in block 2 and used 112728 gas in this recording.

Verify at the root

```sh
node scripts/lesson.mjs show append
```


## stored · What is actually stored?

List the three Record fields. Explain where the API obtains the additional gas and transaction information.

```sh
node scripts/reuse.mjs show stored
```

Compare the contract fields with the extra receipt information in the API result. [`contracts/FirstProof.sol`](https://github.com/yuxuan6426/blockchain-first-step/blob/main/contracts/FirstProof.sol#L8)

Record holds the digest, sender and time. The service adds receipt fields.

Verify at the root

```sh
node scripts/lesson.mjs show record
```


## read · Does a read add a block?

Contrast deployment, append and read using their block heights and the view declaration.

```sh
node scripts/reuse.mjs show read
```

The recording shows the same height before and after the read. [`contracts/FirstProof.sol`](https://github.com/yuxuan6426/blockchain-first-step/blob/main/contracts/FirstProof.sol#L26)

Start at 0, deploy at 1, append at 2 and read at 2.

Verify at the root

```sh
node scripts/lesson.mjs show blocks
```


## retry · What happens if I click twice?

Trace reuse with identical text, changed text and a reset chain.

```sh
node scripts/reuse.mjs show retry
```

The same API session associates a request key with a digest and its result. [`server/ledger.mjs`](https://github.com/yuxuan6426/blockchain-first-step/blob/main/server/ledger.mjs#L222)

Identical requests share the result. Conflicting text is refused. Resetting clears the earlier cache.


## reset · Which record remains after a reset?

Use the disconnect and recovery flow to explain why an old match must be withdrawn.

```sh
node scripts/reuse.mjs show reset
```

Receipts are hidden while disconnected. A fresh chain needs a fresh deployment. [`public/app.js`](https://github.com/yuxuan6426/blockchain-first-step/blob/main/public/app.js#L122)

Identify the current deployment and record before checking again.


## replay · How do I record a new session?

Read without starting services. Identify prerequisites, shutdown logic and comparable fields.

```sh
node scripts/reuse.mjs show replay
```

The recorder creates fresh local services, repeats a request, reads and shuts down. [`scripts/record-lesson.mjs`](https://github.com/yuxuan6426/blockchain-first-step/blob/main/scripts/record-lesson.mjs#L8)

Compare digest and heights. Block hashes and times can vary.

## Scope and maintenance

Use only the included example. Keep public chains, wallets, real funds and private keys out of this exercise. Matching digests do not establish truth, identity or legal proof. The lab resets and uses public test accounts. Stick to fictional inputs.

Run npm test after installing dependencies. Check both receipts and a read when recording a lesson. Date the new evidence separately.

Blockchain First Step · MIT · Local practice
