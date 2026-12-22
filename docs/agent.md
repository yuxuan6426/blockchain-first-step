# blockchain-first-step · 检索与复用

[English](agent.en.md) · [README](../README.md) · [Pages](https://yuxuan6426.github.io/blockchain-first-step/) · [JSON](../agent.json)

例句和回执来自一次独立的本地 Hardhat 实验，链 ID 为 31337。网页在浏览器里复算摘要，本机截图来自另一轮界面测试。

在仓库根目录运行以下命令。检索只读取任务元数据和选中的文件，不执行示例中的命令。 Node.js 24

```sh
node scripts/reuse.mjs list
node scripts/reuse.mjs search check
node scripts/reuse.mjs show check
```

成功时返回一行 JSON，退出码 0。空搜索结果有效。未知任务或空查询返回 2，文件缺失或来源变化返回 1。错误写入标准错误流。用 `source.path` 和 `source.line` 标注本地出处。

## check · 原句真的和记录一致吗？

只用样例，检查原句的码点数、字节数和 match。解释为什么没发交易也能做这次比较。

```sh
node scripts/reuse.mjs show check
```

用随仓例句复算，和第 1 条记录的摘要比较。 [`scripts/lesson.mjs`](https://github.com/yuxuan6426/blockchain-first-step/blob/main/scripts/lesson.mjs#L15)

原句 8 个码点、24 字节，match 为 true。

在根目录复核

```sh
node scripts/lesson.mjs compare same
```


## space · 看起来一样，为什么没对上？

对照原句和末尾多一个空格的结果。说明为什么不该先 trim 后再比较。

```sh
node scripts/reuse.mjs show space
```

尾随空格也属于输入。服务会拒绝全空白的文字。 [`server/ledger.mjs`](https://github.com/yuxuan6426/blockchain-first-step/blob/main/server/ledger.mjs#L13)

9 个码点、25 字节。末尾多了一个字节，match 为 false。

在根目录复核

```sh
node scripts/lesson.mjs compare space
```


## deploy · 合约地址从哪来？

只读部署回执。区分发送者、创建的合约和交易哈希。

```sh
node scripts/reuse.mjs show deploy
```

检查部署回执里的 contractAddress、区块号和状态。 [`server/ledger.mjs`](https://github.com/yuxuan6426/blockchain-first-step/blob/main/server/ledger.mjs#L192)

部署状态 confirmed，在第 1 块收录。

在根目录复核

```sh
node scripts/lesson.mjs show deployment
```


## receipt · 哪张回执对应这次写入？

指出收录区块、执行状态和 Gas 用量。说明为何交易哈希本身不能说明执行通过。

```sh
node scripts/reuse.mjs show receipt
```

写入回执的接收地址是刚创建的合约。 [`server/ledger.mjs`](https://github.com/yuxuan6426/blockchain-first-step/blob/main/server/ledger.mjs#L210)

样例第 2 块收录写入，状态 confirmed，Gas 用量 112728。

在根目录复核

```sh
node scripts/lesson.mjs show append
```


## stored · 合约到底存了什么？

列出 Record 的三个字段，说明交易哈希和 Gas 信息是从哪里补进来的。

```sh
node scripts/reuse.mjs show stored
```

按合约结构与服务响应逐字段核对。 [`contracts/FirstProof.sol`](https://github.com/yuxuan6426/blockchain-first-step/blob/main/contracts/FirstProof.sol#L8)

合约存摘要、发送者、时间。服务合并了回执数据。

在根目录复核

```sh
node scripts/lesson.mjs show record
```


## read · 回读会增加区块吗？

对照部署、追加与读取三个步骤，用函数声明和高度变化解释差异。

```sh
node scripts/reuse.mjs show read
```

在本次记录中，回读前后高度相同。 [`contracts/FirstProof.sol`](https://github.com/yuxuan6426/blockchain-first-step/blob/main/contracts/FirstProof.sol#L26)

初始 0，部署 1，写入 2，回读仍为 2。

在根目录复核

```sh
node scripts/lesson.mjs show blocks
```


## retry · 连点两次会重复写入吗？

解释同一个标识在原文相同、原文改变、节点重置三种情况下的区别。

```sh
node scripts/reuse.mjs show retry
```

同一服务会话中按请求标识和摘要复用结果。 [`server/ledger.mjs`](https://github.com/yuxuan6426/blockchain-first-step/blob/main/server/ledger.mjs#L222)

相同输入复用结果。相同标识改内容会冲突。重置后不能依赖之前的缓存。


## reset · 节点重启后该看哪条记录？

根据断开与新链恢复的流程，解释为什么不能继续显示旧的一致结论。

```sh
node scripts/reuse.mjs show reset
```

断线时撤下回执，重置后要重新部署。 [`public/app.js`](https://github.com/yuxuan6426/blockchain-first-step/blob/main/public/app.js#L122)

核对当前合约与记录，再重新回读。


## replay · 如何在自己的电脑重录？

只阅读代码，列出所需环境、停止条件和重录后可比较的字段。不要启动服务。

```sh
node scripts/reuse.mjs show replay
```

采集程序新建临时本地节点，执行两次相同请求，最后回读并关闭服务。 [`scripts/record-lesson.mjs`](https://github.com/yuxuan6426/blockchain-first-step/blob/main/scripts/record-lesson.mjs#L8)

相同输入可核对内容摘要及区块高度，区块哈希和时间可能变化。

## 使用范围与维护

只用随仓样例。不要接入公网链、钱包或真实资产，不索取私钥。 摘要吻合只能说明这次比较一致。它无法证明内容属实、身份或法律效力。教学链会重置，示例账户公开，练习只用虚构材料。

安装依赖后运行 npm test。记录新的本机样例时对照两份回执和一次只读结果，保留旧测试记录的日期。

链上第一步 · MIT · 仅限本机教学
