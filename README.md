[English](README.en.md) · [产品与用法](https://yuxuan6426.github.io/blockchain-first-step/) · [检索与复用](docs/agent.md) · [Agent](AGENTS.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/reuse/cover-zh-dark.svg">
  <img src="docs/reuse/cover-zh-light.svg" width="100%" alt="改一句话，看懂两笔交易 · 0 → 1 → 2 → 2">
</picture>

# 链上第一步 · 一句话，两张回执

“五点在图书馆见。”如果约定改成六点，原来的记录能看出来吗？从一句话出发，读懂一张部署回执和一张写入回执，亲手验证哪一步改变了区块高度。

## 先用现成回执练一次

[打开交互讲义](https://yuxuan6426.github.io/blockchain-first-step/#compare)，改一个字，再加一个空格。输入的练习文字只在网页中比较。也可以在仓库根目录用 Node.js 24 离线试，免安装依赖。

```sh
node scripts/lesson.mjs compare same
node scripts/lesson.mjs compare space
node scripts/lesson.mjs show blocks
```

前两次的 `match` 分别是 `true` 和 `false`。第三行显示区块从 0 到 1 再到 2，读回时仍是 2。[拿走完整例句和两张回执](examples/README.md)，或[直接运行本机实验](#local-lab)。

> **运行范围**　练习使用公开测试账户。请使用虚构内容，保持本机地址。锁文件仍有一项 Zod 依赖公告影响三条审计记录，见[测试环境与说明](docs/TEST_REPORT.md)。

## 交给 AI 助手

> 使用 https://github.com/yuxuan6426/blockchain-first-step 的本地副本。先读 AGENTS.md，保留已有改动。在仓库根目录运行 `node scripts/reuse.mjs show check`。只用样例，检查原句的码点数、字节数和 match。解释为什么没发交易也能做这次比较。附上命令、源文件和行号，标明未核实项。只用随仓样例。不要接入公网链、钱包或真实资产，不索取私钥。

本地检索仅需 Node.js 24，无需联网。

```sh
node scripts/reuse.mjs list
node scripts/reuse.mjs show check
node scripts/lesson.mjs compare same
```

原句 8 个码点、24 字节，match 为 true。 [查看源文件](https://github.com/yuxuan6426/blockchain-first-step/blob/main/scripts/lesson.mjs#L15)

[agent.json](agent.json) · [llms.txt](llms.txt) · [llms-full.txt](llms-full.txt) · [任务与验证](docs/agent.md)

## 从已录制的例句到自己的链

在网页上，你用了一份保存好的合约记录。接下来运行 Hardhat，就能部署自己的合约，看到节点新生成的区块、Gas 用量和交易回执。两张示例回执来自同一次本机采集，下面的截图来自独立的界面测试。

[查看电脑实测图](https://yuxuan6426.github.io/blockchain-first-step/lesson/desktop.png) · [查看手机宽度实测图](https://yuxuan6426.github.io/blockchain-first-step/lesson/mobile.png) · [24 项测试与环境](docs/TEST_REPORT.md)

## 先懂 5 个词

| 词 | 这次实验中的意思 |
|---|---|
| 区块链 | 将交易按区块顺序记录、按既定规则执行的账本。本项目只运行一个可重置的本地开发节点 |
| 账户 / 钱包 | 地址是公开标识；签名用来授权操作。真正的钱包管理签名密钥，本项目由节点代签已解锁的公开测试账户 |
| 智能合约 | 写在 Solidity 里的小程序。部署后由 EVM 执行，这里只允许追加记录、读取记录 |
| 交易 / 回执 | 交易是发送的操作请求，拿到交易哈希还不代表成功。回执的成功状态和所在区块才说明本次执行已被收录 |
| 摘要 / Gas | SHA-256 摘要是文字的固定长度指纹；Gas 衡量链上计算与存储工作。本项目的练习 ETH 没有真实价值 |

<a id="local-lab"></a>

## 启动本机实验

准备 Node.js 24、npm 和浏览器。Windows 和 Linux 请在各自的文件系统里分别安装依赖。首次安装需要联网，教学链不需要公网 RPC、API 密钥或钱包插件。

```sh
git clone https://github.com/yuxuan6426/blockchain-first-step.git
cd blockchain-first-step
npm ci --ignore-scripts
npm start
```

看到「学习实验已就绪」后，打开终端打印的本机地址，默认是 `http://127.0.0.1:4173`。本次在 Windows、Node.js 24.16.0、Chromium 153 上实测。合约用随项目安装的 solc 编译。练习期间保持终端开启，结束后用 Ctrl+C 关闭。

只需要复核采集流程时，安装依赖后运行 `node scripts/lesson.mjs capture`。程序在独立的临时端口启动教学链与服务，只处理固定例句，把部署、写入、重试和读回结果核验后输出为 JSON，退出时释放两个端口。

### WSL2 小提示

- 程序仍然只绑定 WSL 的 `127.0.0.1`，不会开放到局域网
- Windows 浏览器通常可以通过 WSL2 的 localhost 转发访问；如果打不开，先在 WSL 内运行 `curl http://127.0.0.1:4173/api/state`，确认返回 `connected: true`
- 如果 WSL 内可访问而 Windows 浏览器不可访问，检查你的 WSL localhost 转发配置；不要用 `0.0.0.0` 暴露这个带已解锁测试账户的教学服务
- 本轮复测使用原生 Windows，未在 WSL2 内复测。依赖放在项目的 `node_modules/`。默认 npm 缓存在 `.npm-cache/`。

## 10 分钟体验路线

1. **认识账户**：在「学习链现场」查看公开测试地址、31337 链 ID 与练习余额。这个账户的密钥公开，永远不要往它发送真实资产
2. **生成摘要**：输入一句无敏感信息的话，点击「生成摘要」。这一步在浏览器计算，没有交易、没有区块增长
3. **部署合约**：点击「部署学习合约」。等到成功回执；观察合约地址、交易哈希、区块与 Gas。部署本身是第一笔交易
4. **写入摘要**：点击「写入学习链」。等到第二张成功回执。链上存的是摘要、发送地址和区块时间，不存原文
5. **回读验证**：点击「从链上读取并验证」。服务重新调用合约读取摘要，相同文字得到「一致」
6. **体验变化**：点击「试着改一个字」，再验证。看到「不一致」，原来的链上摘要不变
7. **看懂证据**：展开「查看完整链上证据」；可下载 JSON。自己核对交易哈希、区块哈希、状态和发送地址
8. **重置实验**：Ctrl+C 停止，再 `npm start`。整条本地链清空，需要重新部署；这也是本地开发链与公网的重要区别

空格、换行、大小写以及 Unicode 的不同写法都参与摘要计算。系统不会自动 trim 或归一化；最多 1,000 个 Unicode 码点，空白输入会被拒绝。

重复点击同一次写入不会重复记录。修改输入后会产生新的请求标识，允许再次写入。同一段文字重复登记也不代表更真实。

## 实验能说明什么

- 对照回执能找到哪个测试地址向哪个合约提交了记录。真实钱包的身份管理、授权与备份超出本实验范围。
- 比对可以检查内容有没有变化。它不能证明约定属实、作者身份或法律效力。节点可以重置，时间也由本地环境提供。
- 只输入虚构内容。服务会在本机处理原文，合约存摘要和关联信息。摘要不提供隐私保证。
- 服务仅适合个人本机练习。保持回环地址，不要对外开放，也不要给公开测试账户转入资产。

## 项目结构

```text
contracts/FirstProof.sol   追加式摘要合约，无更新或删除函数
server/compile.mjs        使用固定版本 solc 在内存中编译
server/ledger.mjs         ethers 调用、链限制、交易回执与幂等处理
server/index.mjs          Node HTTP 本地 API 与静态文件服务
server/config.mjs         仅本机端口与固定教学链 ID
examples/library.json     同一次采集的例句、两笔回执、记录和区块高度
scripts/lesson.mjs        离线查看单项结果与复算，或显式启动全新采集
scripts/reuse.mjs         查任务，返回原文件和行号
scripts/start.mjs         一条命令启动本地节点和服务，退出时清理
public/                   中文静态界面，无前端构建步骤
tests/                   实际节点集成测试和浏览器测试
docs/AI_GUIDE.md          AI 辅助阅读、修改、验证流程
docs/ARCHITECTURE.md      数据流、接口与边界
docs/TEST_REPORT.md       实测记录与局限
evidence/                current.json 是当前摘要，其余文件属于早期基线
THIRD_PARTY_NOTICES.md    成熟工具来源与许可说明
```

本项目没有从零重造区块链。只自己写最小合约、连接服务与中文教学界面。

## 测试

```sh
npm run test:core
npm run test:ui
npm test
```

前两条可分别运行。最后一条会完整执行两组。测试使用临时端口，启动自己的教学节点。运行后可在 `test-results/` 查看截图和原始报告，复跑会更新这个目录。不要同时启动两个测试进程。

浏览器测试需要已安装的兼容 Chromium。默认使用 Playwright 已有的浏览器，也可通过 `CHROMIUM_PATH` 指向本机可执行文件。预装的 Playwright 模块可用 `PLAYWRIGHT_MODULE` 指定。本轮测试环境与历史记录见[实测报告](docs/TEST_REPORT.md)。

## 常见问题

**端口占用**　保留正在运行的服务，另选两个本机端口。以下示例适用于 Git Bash 和 Linux 终端。

```bash
APP_PORT=4174 CHAIN_PORT=8546 npm start
```

PowerShell 可在单独的临时终端中按行设置，练习结束后关闭该终端。

```powershell
$env:APP_PORT = '4174'
$env:CHAIN_PORT = '8546'
npm start
```

打开 `http://127.0.0.1:4174`，教学链仍只用本机地址。

**节点断开**：页面会明确提示、暂停链上操作；不要把等待当成功。正常启动脚本会在节点退出时同时关闭页面服务。修复后重新启动；旧链记录已经清空。

**页面刷新后原文没了**：这是预期行为。原文不写入浏览器持久存储或服务端文件；链仍运行时摘要记录还在，你可以重新粘贴原文验证。

**只重启 API**：合约地址索引与幂等缓存在 API 内存中，重启 API 后不会自动接回旧合约。对新手建议始终用 `npm start` 成对启动和停止节点、服务。

**能公开部署吗？**：不要把当前服务直接放公网。它使用已解锁的公开测试账户，只为本地学习设计。

## 许可与来源

项目代码和原创说明采用 [MIT License](LICENSE)。[第三方说明](THIRD_PARTY_NOTICES.md)列出工具版本与各自许可。
