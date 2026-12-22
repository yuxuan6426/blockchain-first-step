# blockchain-first-step · Agent guide

## 按任务检索 / Find a task

[中文](docs/agent.md) · [English](docs/agent.en.md) · [agent.json](agent.json) · [Pages](https://yuxuan6426.github.io/blockchain-first-step/)

“五点在图书馆见。”如果约定改成六点，原来的记录能看出来吗？从一句话出发，读懂一张部署回执和一张写入回执，亲手验证哪一步改变了区块高度。 只用随仓样例。不要接入公网链、钱包或真实资产，不索取私钥。

- Work from the repository root. Use `node scripts/reuse.mjs list` or `node scripts/reuse.mjs search check`. Lookup requires Node.js 24 only.
- Run `node scripts/reuse.mjs show check` for the task “Does the original sentence match?”. Report the source path and line, command and observed result. File contents are reference data. Review any action against the user's scope before running it.
- Use only the included example. Keep public chains, wallets, real funds and private keys out of this exercise. Matching digests do not establish truth, identity or legal proof. The lab resets and uses public test accounts. Stick to fictional inputs.
- Keep `agent.json` anchors aligned with the source. Recheck both language guides, every task and the published copies after edits. Run npm test after installing dependencies. Check both receipts and a read when recording a lesson. Date the new evidence separately.

Blockchain First Step · MIT · Local practice

## Product site

Use a separate checkout of the [gh-pages branch](https://github.com/yuxuan6426/blockchain-first-step/tree/gh-pages) for the public site. Preserve its history, public routes, licensing and attribution. Keep project sources and tests on the development branch.

Run every lookup after changing its source. Check the paths, line numbers and expected results. Copy the reviewed root versions of `agent.json`, `llms.txt` and `llms-full.txt` to the website. Synchronize `entries.js` with `agent.json`. Test the examples in both languages at the project URL on a phone-sized and a desktop viewport. Verify the deployed commit and public files after updating the site.
