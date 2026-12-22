# 五点在图书馆见。 / Meet at the library at five.

[动手试](https://yuxuan6426.github.io/blockchain-first-step/#compare) · [English demo](https://yuxuan6426.github.io/blockchain-first-step/?lang=en#compare) · [输入和实测结果](library.json)

用一句约定带一组学生看懂两张回执。先请他们猜一猜，改成六点和在末尾多打一个空格，哪一种能通过原记录的核对。接着区分合约创建、追加记录和读取三件事。

Use the original Chinese sentence for every comparison. Translating the text changes the bytes. Guess which edits matter, then check both receipts and trace the read back to record 1. The sample contains a public exercise sentence and test-account addresses.

## 先比对，再看回执 / Compare and inspect

从仓库根目录运行。Node.js 24 即可，无需安装依赖。无需部署。

Run from the repository root with Node.js 24. These commands work without installed dependencies or a node running.

```sh
node scripts/lesson.mjs compare same
node scripts/lesson.mjs compare word
node scripts/lesson.mjs compare space
node scripts/lesson.mjs compare newline
node scripts/lesson.mjs show deployment
node scripts/lesson.mjs show append
node scripts/lesson.mjs show record
node scripts/lesson.mjs show blocks
```

The presets use the original sentence, one different character, one trailing space and one final line feed. To supply your own UTF-8 text, pipe exact bytes into `node scripts/lesson.mjs compare -`. A terminal may add a newline. The program preserves it. Keep private text out of this exercise.

对照 `deployment.contractAddress` 与 `append.to`。再看 `append.transactionHash` 和 `record.transactionHash`。前一组回答“写到哪一个合约”，后一组回答“哪一次交易写下了这条记录”。记录只有内容摘要、账户、时间及相关交易信息。样例原句在合约外单独保存，供离线复算。

The first pair identifies the contract. The transaction hash links the record to a write. An archived comparison cannot tell you whether the underlying statement is true. This teaching node resets when stopped.

## 获取新样例 / Record another local run

After `npm ci --ignore-scripts`, `node scripts/lesson.mjs capture` starts a fresh local Hardhat instance and HTTP service on temporary loopback ports. The script deploys, writes, repeats the same request, reads, checks two variants and closes both services. It prints a separate JSON document. Start with this unmodified fixture before adapting the exercise. Block hashes and timestamps may change.

[测试报告 / Test notes](../docs/TEST_REPORT.md) · [逐项检索 / Agent lookup](../docs/agent.en.md)
