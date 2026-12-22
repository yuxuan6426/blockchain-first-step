window.ENTRIES = [
  {
    "id": "check",
    "title": "原句真的和记录一致吗？",
    "en": "Does the original sentence match?",
    "path": "scripts/lesson.mjs",
    "anchor": "function compare(text, record)",
    "tags": [
      "原句",
      "摘要",
      "入门",
      "verify",
      "compare",
      "match"
    ],
    "evidence": [
      "用随仓例句复算，和第 1 条记录的摘要比较。",
      "Recompute the supplied example and compare it to the first record."
    ],
    "request": [
      "只用样例，检查原句的码点数、字节数和 match。解释为什么没发交易也能做这次比较。",
      "Check the sample code points, byte count and match. Explain why this comparison sends no transaction."
    ],
    "expected": [
      "原句 8 个码点、24 字节，match 为 true。",
      "The original has 8 code points and 24 bytes. match is true."
    ],
    "command": "node scripts/lesson.mjs compare same",
    "url": "https://github.com/yuxuan6426/blockchain-first-step/blob/main/scripts/lesson.mjs#L15",
    "lookup": "node scripts/reuse.mjs show check"
  },
  {
    "id": "space",
    "title": "看起来一样，为什么没对上？",
    "en": "What changed at the end of the text?",
    "path": "server/ledger.mjs",
    "anchor": "export function digestText(",
    "tags": [
      "空格",
      "尾随",
      "换行",
      "unicode",
      "space",
      "whitespace"
    ],
    "evidence": [
      "尾随空格也属于输入。服务会拒绝全空白的文字。",
      "One final space is part of the input. All-whitespace text is rejected."
    ],
    "request": [
      "对照原句和末尾多一个空格的结果。说明为什么不该先 trim 后再比较。",
      "Compare the original with one trailing space. Explain why trimming would change the question."
    ],
    "expected": [
      "9 个码点、25 字节。末尾多了一个字节，match 为 false。",
      "9 code points and 25 bytes. The extra byte changes the result to false."
    ],
    "command": "node scripts/lesson.mjs compare space",
    "url": "https://github.com/yuxuan6426/blockchain-first-step/blob/main/server/ledger.mjs#L13",
    "lookup": "node scripts/reuse.mjs show space"
  },
  {
    "id": "deploy",
    "title": "合约地址从哪来？",
    "en": "Where does the contract address come from?",
    "path": "server/ledger.mjs",
    "anchor": "async function deploy()",
    "tags": [
      "部署",
      "地址",
      "合约",
      "deploy",
      "contract",
      "transaction"
    ],
    "evidence": [
      "检查部署回执里的 contractAddress、区块号和状态。",
      "Inspect contractAddress, block number and deployment status."
    ],
    "request": [
      "只读部署回执。区分发送者、创建的合约和交易哈希。",
      "Inspect only the deployment receipt. Distinguish the sender, created contract and transaction ID."
    ],
    "expected": [
      "部署状态 confirmed，在第 1 块收录。",
      "The deployment is confirmed in block 1."
    ],
    "command": "node scripts/lesson.mjs show deployment",
    "url": "https://github.com/yuxuan6426/blockchain-first-step/blob/main/server/ledger.mjs#L192",
    "lookup": "node scripts/reuse.mjs show deploy"
  },
  {
    "id": "receipt",
    "title": "哪张回执对应这次写入？",
    "en": "Which receipt records the write?",
    "path": "server/ledger.mjs",
    "anchor": "async function append(",
    "tags": [
      "回执",
      "交易",
      "Gas",
      "区块",
      "写入",
      "receipt",
      "append"
    ],
    "evidence": [
      "写入回执的接收地址是刚创建的合约。",
      "The write receipt names the new contract as its destination."
    ],
    "request": [
      "指出收录区块、执行状态和 Gas 用量。说明为何交易哈希本身不能说明执行通过。",
      "Give the block, status and gas used. Explain why a transaction hash alone cannot confirm success."
    ],
    "expected": [
      "样例第 2 块收录写入，状态 confirmed，Gas 用量 112728。",
      "The write is confirmed in block 2 and used 112728 gas in this recording."
    ],
    "command": "node scripts/lesson.mjs show append",
    "url": "https://github.com/yuxuan6426/blockchain-first-step/blob/main/server/ledger.mjs#L210",
    "lookup": "node scripts/reuse.mjs show receipt"
  },
  {
    "id": "stored",
    "title": "合约到底存了什么？",
    "en": "What is actually stored?",
    "path": "contracts/FirstProof.sol",
    "anchor": "struct Record",
    "tags": [
      "合约",
      "记录",
      "原文",
      "solidity",
      "storage",
      "author"
    ],
    "evidence": [
      "按合约结构与服务响应逐字段核对。",
      "Compare the contract fields with the extra receipt information in the API result."
    ],
    "request": [
      "列出 Record 的三个字段，说明交易哈希和 Gas 信息是从哪里补进来的。",
      "List the three Record fields. Explain where the API obtains the additional gas and transaction information."
    ],
    "expected": [
      "合约存摘要、发送者、时间。服务合并了回执数据。",
      "Record holds the digest, sender and time. The service adds receipt fields."
    ],
    "command": "node scripts/lesson.mjs show record",
    "url": "https://github.com/yuxuan6426/blockchain-first-step/blob/main/contracts/FirstProof.sol#L8",
    "lookup": "node scripts/reuse.mjs show stored"
  },
  {
    "id": "read",
    "title": "回读会增加区块吗？",
    "en": "Does a read add a block?",
    "path": "contracts/FirstProof.sol",
    "anchor": "function getRecord(",
    "tags": [
      "区块高度",
      "读取",
      "回读",
      "只读",
      "view",
      "block",
      "read"
    ],
    "evidence": [
      "在本次记录中，回读前后高度相同。",
      "The recording shows the same height before and after the read."
    ],
    "request": [
      "对照部署、追加与读取三个步骤，用函数声明和高度变化解释差异。",
      "Contrast deployment, append and read using their block heights and the view declaration."
    ],
    "expected": [
      "初始 0，部署 1，写入 2，回读仍为 2。",
      "Start at 0, deploy at 1, append at 2 and read at 2."
    ],
    "command": "node scripts/lesson.mjs show blocks",
    "url": "https://github.com/yuxuan6426/blockchain-first-step/blob/main/contracts/FirstProof.sol#L26",
    "lookup": "node scripts/reuse.mjs show read"
  },
  {
    "id": "retry",
    "title": "连点两次会重复写入吗？",
    "en": "What happens if I click twice?",
    "path": "server/ledger.mjs",
    "anchor": "return previous.promise;",
    "tags": [
      "重复写入",
      "重试",
      "请求",
      "幂等",
      "retry",
      "idempotency"
    ],
    "evidence": [
      "同一服务会话中按请求标识和摘要复用结果。",
      "The same API session associates a request key with a digest and its result."
    ],
    "request": [
      "解释同一个标识在原文相同、原文改变、节点重置三种情况下的区别。",
      "Trace reuse with identical text, changed text and a reset chain."
    ],
    "expected": [
      "相同输入复用结果。相同标识改内容会冲突。重置后不能依赖之前的缓存。",
      "Identical requests share the result. Conflicting text is refused. Resetting clears the earlier cache."
    ],
    "url": "https://github.com/yuxuan6426/blockchain-first-step/blob/main/server/ledger.mjs#L222",
    "lookup": "node scripts/reuse.mjs show retry",
    "command": "node scripts/reuse.mjs show retry"
  },
  {
    "id": "reset",
    "title": "节点重启后该看哪条记录？",
    "en": "Which record remains after a reset?",
    "path": "public/app.js",
    "anchor": "function hideReceipt()",
    "tags": [
      "重启",
      "清空",
      "断连",
      "旧结果",
      "reset",
      "offline",
      "disconnect"
    ],
    "evidence": [
      "断线时撤下回执，重置后要重新部署。",
      "Receipts are hidden while disconnected. A fresh chain needs a fresh deployment."
    ],
    "request": [
      "根据断开与新链恢复的流程，解释为什么不能继续显示旧的一致结论。",
      "Use the disconnect and recovery flow to explain why an old match must be withdrawn."
    ],
    "expected": [
      "核对当前合约与记录，再重新回读。",
      "Identify the current deployment and record before checking again."
    ],
    "url": "https://github.com/yuxuan6426/blockchain-first-step/blob/main/public/app.js#L122",
    "lookup": "node scripts/reuse.mjs show reset",
    "command": "node scripts/reuse.mjs show reset"
  },
  {
    "id": "replay",
    "title": "如何在自己的电脑重录？",
    "en": "How do I record a new session?",
    "path": "scripts/record-lesson.mjs",
    "anchor": "export async function recordLesson(",
    "tags": [
      "复用",
      "取样",
      "示例",
      "本机",
      "hardhat",
      "capture",
      "replay"
    ],
    "evidence": [
      "采集程序新建临时本地节点，执行两次相同请求，最后回读并关闭服务。",
      "The recorder creates fresh local services, repeats a request, reads and shuts down."
    ],
    "request": [
      "只阅读代码，列出所需环境、停止条件和重录后可比较的字段。不要启动服务。",
      "Read without starting services. Identify prerequisites, shutdown logic and comparable fields."
    ],
    "expected": [
      "相同输入可核对内容摘要及区块高度，区块哈希和时间可能变化。",
      "Compare digest and heights. Block hashes and times can vary."
    ],
    "url": "https://github.com/yuxuan6426/blockchain-first-step/blob/main/scripts/record-lesson.mjs#L8",
    "lookup": "node scripts/reuse.mjs show replay",
    "command": "node scripts/reuse.mjs show replay"
  }
];
