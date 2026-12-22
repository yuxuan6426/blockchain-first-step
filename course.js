window.COURSE = {
  "title": [
    "链上第一步 · 一句话，两张回执",
    "First Step · One sentence, two receipts"
  ],
  "kicker": [
    "在本机学区块链",
    "Local blockchain lab"
  ],
  "lead": [
    "“五点在图书馆见。”如果约定改成六点，原来的记录能看出来吗？从一句话出发，读懂一张部署回执和一张写入回执，亲手验证哪一步改变了区块高度。",
    "Change a library meeting from five to six. Can the old record tell? Follow a sentence through two receipts from a local Hardhat session and see which steps changed the block height."
  ],
  "heading": [
    "沿着一条记录读代码",
    "Follow one record through the code"
  ],
  "search": [
    "按“交易”“空格”“重启”查到对应函数。复制一条命令，离线取出一个字段组合，或让 AI 解释源码里的判断。",
    "Search for receipt, space or restart. Inspect the source and use one offline command to retrieve a single result."
  ],
  "placeholder": [
    "查空格、Gas、重复写入……",
    "Search Gas, whitespace, retry…"
  ],
  "sourceTitle": [
    "证据来自哪里",
    "Where the data comes from"
  ],
  "source": [
    "例句和回执来自一次独立的本地 Hardhat 实验，链 ID 为 31337。网页在浏览器里复算摘要，本机截图来自另一轮界面测试。",
    "The sample sentence and receipts come from a local Hardhat run on chain ID 31337. Your browser computes the comparison. Screenshots show a separate UI test."
  ],
  "rights": [
    "链上第一步 · MIT · 仅限本机教学",
    "Blockchain First Step · MIT · Local practice"
  ],
  "limits": [
    "摘要吻合只能说明这次比较一致。它无法证明内容属实、身份或法律效力。教学链会重置，示例账户公开，练习只用虚构材料。",
    "Matching digests do not establish truth, identity or legal proof. The lab resets and uses public test accounts. Stick to fictional inputs."
  ],
  "guard": [
    "只用随仓样例。不要接入公网链、钱包或真实资产，不索取私钥。",
    "Use only the included example. Keep public chains, wallets, real funds and private keys out of this exercise."
  ],
  "name": "链上第一步",
  "repo": "https://github.com/yuxuan6426/blockchain-first-step",
  "drill": false,
  "first": "check",
  "runtime": "Node.js 24",
  "docs": [
    "https://github.com/yuxuan6426/blockchain-first-step/blob/main/README.md",
    "https://github.com/yuxuan6426/blockchain-first-step/blob/main/README.en.md"
  ],
  "maintain": "https://github.com/yuxuan6426/blockchain-first-step/blob/main/examples/README.md",
  "assets": [
    [
      "agent.json",
      "./agent.json"
    ],
    [
      "llms.txt",
      "./llms.txt"
    ],
    [
      "llms-full.txt",
      "./llms-full.txt"
    ]
  ]
};
window.PRODUCT_DATA = {
  "version": 1,
  "network": "hardhat-local",
  "chainId": 31337,
  "sentence": "五点在图书馆见。",
  "contractAddress": "0x5FbDB2315678afecb367f032d93F642f64180aa3",
  "deployment": {
    "transactionHash": "0xcaab5a9a66110fba2d758f5f91ea29a73184ea53405f2d9678dcef0c9e32f9d2",
    "blockNumber": 1,
    "blockHash": "0x56a54a1748807e39b6d6b27f7736b635b0575607e2309bba9078d7c1080b6397",
    "gasUsed": "207704",
    "status": "confirmed",
    "from": "0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266",
    "to": null,
    "contractAddress": "0x5FbDB2315678afecb367f032d93F642f64180aa3"
  },
  "append": {
    "transactionHash": "0x31dccce3b24b961261695a95f389dc5b254f98266de3c4cee0ed11bc7e000e77",
    "blockNumber": 2,
    "blockHash": "0x89094e7851b8fcf1ea87b9ec9d77f844bf3eba338c63516e1818a582c920a6de",
    "gasUsed": "112728",
    "status": "confirmed",
    "from": "0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266",
    "to": "0x5FbDB2315678afecb367f032d93F642f64180aa3",
    "contractAddress": null
  },
  "record": {
    "id": 1,
    "digest": "0x6f2d1c5346eff09921723029f5b946f01105130234c55d8b3375e3f001e19b68",
    "author": "0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266",
    "timestamp": 1797974455,
    "transactionHash": "0x31dccce3b24b961261695a95f389dc5b254f98266de3c4cee0ed11bc7e000e77",
    "blockNumber": 2,
    "blockHash": "0x89094e7851b8fcf1ea87b9ec9d77f844bf3eba338c63516e1818a582c920a6de",
    "gasUsed": "112728",
    "status": "confirmed"
  },
  "blocks": {
    "start": 0,
    "deploy": 1,
    "append": 2,
    "read": 2
  }
};
