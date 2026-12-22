# 链上第一步 · 测试记录

[入门](../README.md) · [English](../README.en.md) · [当前验收摘要](../evidence/current.json) · [课堂样例](../examples/library.json)

## 2026 年 12 月 22 日 · Windows

本次使用 Node.js 24.16.0、Hardhat 3.18.1、ethers 6.18.0 和 solc 0.8.37。浏览器检查采用预装的 Playwright 1.63.0-alpha-2026-08-31 与 Chromium 153.0.8010.12。仓库锁文件里的 Playwright 是 1.61.1，本次由测试进程通过 `PLAYWRIGHT_MODULE` 显式选用预装运行时。没有安装新的浏览器。

按 `npm ci --ignore-scripts` 安装，运行 `npm test`。24 项全部通过。各组数量按 Node 测试用例统计，交互步骤不重复计数。

| 测试 | 用例数 | 复核内容 |
|---|---:|---|
| [后端](../tests/backend.test.mjs) | 13 | 本地节点的部署、追加、回执、读回、重复操作、断线、重启、单独启动节点和父进程退出后的端口释放 |
| [DOM](../tests/dom.test.mjs) | 1 | 真实本地 EVM 上的 11 个页面逻辑检查点 |
| [界面边界](../tests/interaction.test.mjs) | 5 | 满长输入、列表换项、延迟返回、断连和记录编号 |
| [离线讲义](../tests/lesson.test.mjs) | 4 | 单项输出、标准输入、换行与编码、错误退出 |
| [Chromium](../tests/ui.test.mjs) | 1 | 17 个检查点，含 1440、390、320 像素宽度，键盘复制与手动复制，下载回执，停链、复连及重新部署 |

### 从失败到复测

- 旧启动器在 Windows 测试中被终止时没有返回正常退出码。测试改用明确的关闭消息。另一次测试强制结束启动器，然后实际绑定两个端口，确认两个子服务都已退出。
- 长度已满时再追加一个标点会使原本有效的文字无法验证。现在替换末尾的完整码点。没有取到新链状态时，旧回执与先前的一致结论一并撤下。
- 只需要节点时，可在单独的终端使用 `npm run chain`。它使用本机地址与 `CHAIN_PORT`，不会绑定应用端口。一般入门只需 `npm start`。

### 怎样复核一次真实写入

1. 运行 `node scripts/lesson.mjs show deployment`。查看创建的合约地址和区块 1。
2. 运行 `node scripts/lesson.mjs show append`。对照接收地址、状态和区块 2。
3. 运行 `node scripts/lesson.mjs show record`。用交易哈希将第 1 条记录与区块 2 的回执配对。
4. 运行 `node scripts/lesson.mjs compare space`。输入末尾多了一个空格，回读对照结果为 `false`，没有发出新交易。
5. 如需新的实验数据，在安装依赖后运行 `node scripts/lesson.mjs capture`。该命令只使用内置例句和新建的本机临时节点。它输出 JSON，退出后释放节点和网页服务，不覆盖随仓样例。

两次独立采集都只写入一条记录。两次部署和写入分别消耗 207704 与 112728 Gas，回读前后区块高度都为 2。相同例句的摘要一致，区块哈希有变化。这里的 Gas 是本次环境的用量记录，其他合约或环境的数值可能不同。网页上的本机实验截图来自独立的 UI 测试，与图书馆例句分开采集。

### 范围与剩余依赖提示

只测试了本机开发链 ID 31337，浏览器窄屏是调整视口后的 Chromium。没有测试实体手机、其他浏览器或公网链，也没有调用真实钱包。重跑 `npm test` 时，截图、DOM 与浏览器原始结果写到被忽略的 `test-results/`。提交验收摘要前请核查环境、断言与当前版本。

本次 `npm audit` 记录从 9 项降到 3 项。剩余三项分别标在 zod、Hardhat 和 Hardhat 的 Zod 工具包上，指向同一条 [GHSA-mrhx-c7xc-m3w5 公告](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5)。Hardhat 当前依赖范围要求 Zod 3，已安装 3.25.76。公告修复版为 4.6.6。保留兼容依赖，后续更新时复查版本范围、重新审计并跑通教学流程。仅运行可信的本地项目，不把带测试账户的服务开放到公网。

## Earlier runs

The original Linux run completed the backend and DOM exercises but could not start a rendered browser. The [original report](https://github.com/yuxuan6426/blockchain-first-step/blob/a317cd8a2cd7b11e58f423e74354480f087b2f28/docs/TEST_REPORT.md) and its original files in [evidence](../evidence/) document that run. Use [current.json](../evidence/current.json) for this edition. The Windows results cover the local node and Chromium at three viewport widths. Real devices and other browsers remain untested.
