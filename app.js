"use strict";
const navText={zh:{switch:"EN",theme:"深色",light:"浅色"},en:{switch:"中文",theme:"Dark",light:"Light"}};
const c=window.COURSE, all=window.ENTRIES;
const $=id=>document.getElementById(id);
const loc=new URL(location.href);
let en=loc.searchParams.get("lang")==="en", dark=loc.searchParams.has("theme")?loc.searchParams.get("theme")==="dark":matchMedia("(prefers-color-scheme:dark)").matches;
const t=(zh,eng)=>en?eng:zh, pair=a=>a[Number(en)];
const msg=(id,text)=>$(id).textContent=text;
const add=(parent,tag,text,cls)=>{
 const el=document.createElement(tag);
 el.textContent=text;
 if(cls)el.className=cls;
 parent.appendChild(el);
 return el;
};
const toggle=(button,yes)=>button.setAttribute("aria-pressed",String(yes));
const norm=s=>s.normalize("NFKC").toLowerCase().replace(/[\s·–—-]/gu,"");
let selected=all.find(x=>x.id===loc.searchParams.get("id"))||all.find(x=>x.id===c.first)||all[0],mode="question";
function sync(){
 loc.searchParams.set("lang",en?"en":"zh");
 loc.searchParams.set("theme",dark?"dark":"light");
 if(selected)loc.searchParams.set("id",selected.id);
 else loc.searchParams.delete("id");
 loc.hash=location.hash;
 if(location.protocol!=="file:")history.replaceState(null,"",loc);
}
function link(el,url,label){
 el.href=url;el.textContent=label;
}
function prompt(item,cmd){
 const intent=c.drill?(mode==="question"?
 t("只返回题面、题图路径、题号和题源。保留原条件，等我作答后再给提示或解答。","Return only the problem, figure paths, ID and source. Preserve the given conditions. Wait for my attempt before giving hints or solutions."):
 t("只解释选定的"+pair(c.views[mode])+"，标明题源及 answer.origin。","Explain only the requested view ("+pair(c.views[mode])+"). Cite the source and answer.origin.")):
 pair(item.request);
 return t("使用 "+c.repo+" 的本地副本。先读 AGENTS.md，保留已有改动。在仓库根目录运行 "+cmd+"。"+intent+"附上实测命令和出处。"+c.guard[0]+" 执行失败就报告原因。",
 "Use a local checkout of "+c.repo+". Read AGENTS.md and preserve existing changes. From the root run "+cmd+". "+intent+" Cite the command and sources. "+c.guard[1]+" Report any failure.");
}
function pick(){
 msg("confirmation","");
 const panel=$("selection"), methods=$("methods");
 panel.replaceChildren();methods.replaceChildren();
 const none=!selected;
 for(const id of ["copy","prompt-copy"])$(id).disabled=none;
 $("visit").hidden=none;
 if(none){
  add(panel,"b",t("没有找到匹配内容","No matching results"));
  msg("note",t("试试更短的关键词，或清除搜索框。","Shorten or clear the search term."));
  msg("example","—");msg("prompt","—");return;
 }
 const x=selected;
 add(panel,"span",x.id,"tag");
 add(panel,"b",t(x.title,x.en));
 add(panel,"p",c.drill?x.source.section+" · "+x.source.page:pair(x.evidence));
 if(c.drill){
  for(const view of ["question",...x.methods]){
   const b=add(methods,"button",pair(c.views[view]));
   toggle(b,view===mode);
   b.onclick=()=>{mode=view;pick();methods.querySelector('[aria-pressed="true"]').focus({preventScroll:true})};
  }
 }
 const cmd=c.drill?"node cli.mjs show "+x.id+(mode==="question"?"":" "+mode):x.command;
 const note=c.drill?(mode==="question"?t("先独立作答。此命令只取题面和出处。","Try it first. This command retrieves the prompt and source only."):t("这条命令包含所选解答。","This command includes the selected answer.")):pair(x.expected);
 msg("note",note);
 link($("visit"),c.drill?"../?q="+encodeURIComponent(x.id):x.url,c.drill?t("打开练习题 ↗","Open exercise ↗"):t("查看源文件 ↗","Inspect source ↗"));
 msg("example",cmd);msg("prompt",prompt(x,cmd));
}
function find(reset){
 const terms=$("lookup").value.trim().split(/\s+/u).map(norm).filter(Boolean);
 const matches=all.filter(x=>{
  const text=norm([x.id,x.title,x.en,...(x.tags||[]),x.chapter,x.source?.section,x.path].join("|"));
  return terms.every(k=>text.includes(k));
 });
 const exact=matches.find(x=>x.id.toLowerCase()===$("lookup").value.trim().toLowerCase());
 if(exact)selected=exact;
 else if(reset||!matches.includes(selected))selected=matches[0];
 if(reset)mode="question";
 msg("hits",matches.length+" / "+all.length);
 const block=$("items");
 block.replaceChildren();
 for(const x of matches){
  const b=add(block,"button","");
  add(b,"span",x.id,"tag");add(b,"span",t(x.title,x.en));
  toggle(b,x===selected);
  b.onclick=()=>{
   selected=x;mode="question";
   for(const other of block.children)toggle(other,other===b);
   pick();sync();
  };
 }
 const chosen=block.querySelector('[aria-pressed="true"]');
 if(chosen)block.scrollTop=Math.max(0,chosen.offsetTop-block.firstElementChild.offsetTop-50);
 pick();
}
const bfDemo=window.PRODUCT_DATA;
const demoSentences=new Map([
 ["same",bfDemo.sentence],["word","六点在图书馆见。"],
 ["space",bfDemo.sentence+" "],["newline",bfDemo.sentence+"\n"],
]);
const parts=["deployment","append","record"];
let bfCase=demoSentences.has(loc.searchParams.get("case"))?loc.searchParams.get("case"):"same";
let bfPart=parts.includes(loc.searchParams.get("step"))?loc.searchParams.get("step"):"deployment";
let bfWay=["show","start","capture"].includes(loc.searchParams.get("way"))?loc.searchParams.get("way"):"show";
let bfSmall=false,bfAnswer=null,bfRevision=0;
$("bf-text").value=demoSentences.get(bfCase);

function bfJSON(filename,value){
 const blob=new Blob([JSON.stringify(value,null,2)+"\n"],{type:"application/json;charset=utf-8"});
 const a=add(document.body,"a","");
 a.href=URL.createObjectURL(blob);a.download=filename+".json";a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(a.href),3000);
}
function bfNotice(state,title,note){
 $("bf-verdict").parentElement.dataset.state=state;
 msg("bf-verdict",title);msg("bf-reason",note);
}
async function bfCompare(){
 const revision=++bfRevision;
 const text=$("bf-text").value;
 for(const button of document.querySelectorAll("[data-case]"))toggle(button,button.dataset.case===bfCase);
 const command="node scripts/lesson.mjs compare "+(bfCase||"-");
 const chars=Array.from(text);
 const bytes=new TextEncoder().encode(text);
 msg("bf-cmd",command);
 msg("bf-visible",bfCase==="space"?t("末尾 · 空格 ␠","Final space ␠"):bfCase==="newline"?t("末尾 · 换行 ↵","Final line break ↵"):bfCase==="word"?t("五 → 六","五 → 六  ·  5 → 6"):!bfCase?t("自填内容","Custom text"):t("原句","Original"));
 msg("bf-count",chars.length+t(" 码点 · "," code points · ")+bytes.length+t(" 字节"," bytes"));
 msg("bf-new","…");msg("bf-old",bfDemo.record.digest);
 $("bf-result").disabled=true;$("bf-result").onclick=null;
 $("bf-cli").onclick=()=>take(command);
 const bad=!text.trim()||chars.length>1000||text.isWellFormed?.()===false;
 $("bf-text").setAttribute("aria-invalid",String(bad));
 if(bad){
   msg("bf-new","—");
   bfNotice("invalid",t("请调整这段文字","Check the input"),!text.trim()?t("先写一句话，全是空格和换行无法比较。","Enter more than spaces or line breaks."):t("请检查字符编码，长度最多 1,000 个码点。","Use valid text up to 1,000 code points."));return;
 }
 bfNotice("pending",t("正在本页计算…","Checking locally…"),"");
 try{
  const raw=await crypto.subtle.digest("SHA-256",bytes);
  if(revision!==bfRevision)return;
  const digest="0x"+Array.from(new Uint8Array(raw),v=>v.toString(16).padStart(2,"0")).join("");
  const record=bfDemo.record;
  const match=digest===record.digest;
  const result={source:"hardhat-local-snapshot",id:record.id,transactionHash:record.transactionHash,
   codePoints:chars.length,bytes:bytes.length,digest,storedDigest:record.digest,match};
  msg("bf-new",digest);
  const reason=match?t("两段摘要相同。试着把五点改成六点。","The digests agree. Try changing five to six."):
   bfCase==="space"?t("末尾的空格也算一个字节。记录里保存的是原句的摘要。","The trailing space adds one byte. The recorded digest still represents the original."):
   bfCase==="newline"?t("末尾新增了换行符 LF。原记录没有变化。","The last byte is now a line feed. The recorded digest stayed the same."):
   bfCase==="word"?t("字数没有变，时间从五点变成了六点。原记录仍然保留。","The length stayed the same but the hour changed. The original record is intact."):
   t("原记录没有变化。离线复算时，请把完全相同的 UTF-8 文字通过标准输入传给命令。","The record is unchanged. For an offline check, supply the exact UTF-8 text on standard input.");
  bfNotice(match?"same":"different",match?t("✓ 与记录 01 一致","✓ Matches record 01"):t("≠ 与记录 01 不一致","≠ Differs from record 01"),reason);
  $("bf-result").disabled=false;
  $("bf-result").onclick=()=>bfJSON("comparison",result);
 }catch{
  if(revision!==bfRevision)return;
  msg("bf-new","—");
  bfNotice("invalid",t("无法在本页计算","Browser comparison unavailable"),t("请使用 HTTPS 打开，或复制命令在本地复核。","Open over HTTPS or use the offline command."));
 }
}
function bfReceipt(){
 const i=parts.indexOf(bfPart);
 for(const b of document.querySelectorAll("[data-part]"))toggle(b,b.dataset.part===bfPart);
 const value=bfDemo[bfPart],receipt=i!==2;
 msg("bf-stub",receipt?t("交易回执 0","Receipt 0")+(i+1):t("合约记录 01","Record 01"));
 msg("bf-flag",receipt?t("✓ 已收录","✓ Confirmed"):t("只读","Read only"));
 const table=$("bf-lines");table.replaceChildren();
 function field(title,content,important=false){
  const el=add(table,"div","",important?"bf-key":"");
  add(el,"dt",title);add(el,"dd",String(content));
 }
 field(receipt?t("所在区块","Block"):t("写入区块","Write block"),"#"+value.blockNumber);
 if(receipt){
  field(t("发送者","Sender"),value.from);
  field(i===0?t("新合约","Created"):t("写入目标","Destination"),value.contractAddress||value.to,true);
  field(t("Gas 用量","Gas used"),value.gasUsed);
  field(t("交易哈希","Transaction"),value.transactionHash);
 }else{
  field(t("记录编号","Record ID"),"#"+value.id);
  field(t("内容摘要","Digest"),value.digest,true);
  field(t("写入交易","Write tx"),value.transactionHash);
  field(t("读后高度","After read"),"#"+bfDemo.blocks.read);
 }
 msg("bf-save",t("下载 ","Download ")+bfPart+".json");
 $("bf-save").onclick=()=>bfJSON(bfPart,value);
 $("bf-link").onclick=()=>{
  const u=new URL(location.href);u.searchParams.set("step",bfPart);u.hash="receipts";take(u.href);
 };
 const texts=[
 [t("先给记录找一个地址","Create a place to write"),t("部署交易在第 1 块创建了学习合约。此时还没有一句话写进去。请留意新合约地址的末尾 "+bfDemo.contractAddress.slice(-4)+"。","Block 1 created the contract. No sentence has been recorded yet. Notice the new address ending in "+bfDemo.contractAddress.slice(-4)+"."),t("下一张回执中，同一个地址会出现在写入目标一栏。","The next receipt uses the same address as its destination.")],
 [t("再把摘要写进去","Write the digest"),t("收件地址与刚才的新合约地址一致。交易在第 2 块收录，生成编号 1。Gas 是这次操作消耗的计算量。","The destination matches the new contract. This write in block 2 created record 1. Gas measures the work used by the transaction."),t("记下交易哈希开头 "+bfDemo.append.transactionHash.slice(0,6)+"，再去读回记录。","Keep the transaction prefix "+bfDemo.append.transactionHash.slice(0,6)+" in mind and read the record.")],
 [t("读回原来的记录","Read the existing record"),t("合约保存摘要、发送者和时间。本地服务把原写入交易的信息附在后面，所以仍能找到 "+bfDemo.append.transactionHash.slice(0,6)+" 开头的同一笔交易。","The contract holds the digest, sender and time. The service attaches the original write receipt, which is why you see the same "+bfDemo.append.transactionHash.slice(0,6)+" transaction."),t("当前实验里读取没有提交交易。区块仍停在第 2 块。","Reading submitted no transaction in this lab. The chain stayed at block 2.")]
 ][i];
 msg("bf-no","0"+(i+1)+" / 03");
 for (const [j,id] of ["bf-name","bf-description","bf-instruction"].entries())msg(id,texts[j]);
 const cmd="node scripts/lesson.mjs show "+bfPart;
 msg("bf-step-command",cmd);$("bf-step-copy").onclick=()=>take(cmd);
 msg("bf-continue",[t("看写入回执 →","Next · Write →"),t("读回记录 →","Next · Read →"),t("重看部署 ↺","Start over ↺")][i]);
 $("bf-continue").onclick=()=>{bfSelectPart(parts[(i+1)%3]);document.querySelector(".bf-route").scrollIntoView()};
}
function bfSelectPart(key){
 bfPart=key;loc.searchParams.set("step",bfPart);sync();bfReceipt();
}
function bfAnswerQuestion(){
 for(const b of document.querySelectorAll("[data-guess]")){
  toggle(b,b.dataset.guess===bfAnswer);
  b.onclick=()=>{bfAnswer=b.dataset.guess;bfAnswerQuestion()};
 }
 msg("bf-answer",bfAnswer===null?"":bfAnswer==="2"?t("答对了。这里只有一次读取，没有其他交易。可以用 show blocks 查看高度序列。","Correct. This local session had no other transactions. Use show blocks to inspect the sequence."):t("再看第三步。读取没有提交新交易，这次实验仍停在第 2 块。","Check step three. The read did not submit a transaction. This recording stayed at block 2."));
}
function bfLocal(){
 for(const b of document.querySelectorAll("[data-way]")){
  toggle(b,b.dataset.way===bfWay);
  b.onclick=()=>{bfWay=b.dataset.way;loc.searchParams.set("way",bfWay);sync();bfLocal()};
 }
 const routes={
  show:[t("把一个空格变成课堂提问","Turn one space into a class exercise"),t("先让学生猜结果，再对照两份 JSON。只需 Node.js 24，无需安装依赖。","Ask for predictions before showing either result. This route needs only Node.js 24."),"node scripts/lesson.mjs compare same\nnode scripts/lesson.mjs compare space",t("原句 24 字节，加空格后为 25 字节。和记录比对的结果从 true 变成 false。","The original takes 24 bytes, the variant 25. The match changes from true to false.")],
  start:[t("在本机写一条自己的记录","Write a note locally"),t("首次安装需要联网。打开终端打印的本机地址，先部署合约，再输入一句虚构的约定，写入后点回读验证。","Install online once. Open the printed local URL. Choose 部署学习合约, enter a fictional note, then use 写入学习链 and 从链上读取并验证."),"npm ci --ignore-scripts\nnpm start",t("记下区块号。改动用于比较的文字并再次验证，最后按 Ctrl+C 结束。","Note the block number. Change the comparison text, verify again, then stop with Ctrl+C.")],
  capture:[t("重新录制两张回执","Capture another pair of receipts"),t("首次安装需要联网。命令会启动一个独立的本机教学链，自动部署、写入、重试和读回，再关闭服务。","The first install needs a connection. A temporary local chain deploys the contract, writes, retries and reads. Both services then close."),"npm ci --ignore-scripts\nnode scripts/lesson.mjs capture",t("输出一份新的 JSON，不会覆盖随仓样例。应看到一条记录，区块哈希和时间可能变化。","This prints a new JSON file to standard output without replacing the recording. Expect a single record. Times and block hashes can change.")]
 };
 const [title,how,cmd,expect]=routes[bfWay];
 msg("bf-way",title);msg("bf-how",how);msg("bf-local-cmd",cmd);msg("bf-expected",expect);
 $("bf-copy").onclick=()=>take(cmd);
 const img=$("bf-screen"),src="lesson/"+(bfSmall?"mobile":"desktop")+".png";
 if(img.getAttribute("src")!==src)img.setAttribute("src",src);
 img.width=bfSmall?390:1440;img.height=bfSmall?3524:2056;
 img.alt=bfSmall?t("手机宽度的本机教学链页面","Chinese learning lab at phone width"):t("电脑宽度的本机教学链页面","Chinese learning lab at desktop width");
 img.closest(".bf-screen").classList.toggle("small",bfSmall);
 $("bf-screen-zoom").href=src;$("bf-whole").href=src;
 msg("bf-size",bfSmall?t("看电脑版","Show desktop"):t("看手机宽度","Show mobile"));
 $("bf-size").onclick=()=>{bfSmall=!bfSmall;bfLocal()};
}
function product(){
 for(const b of document.querySelectorAll("[data-case]"))b.onclick=()=>{
   bfCase=b.dataset.case;loc.searchParams.set("case",bfCase);sync();$("bf-text").value=demoSentences.get(bfCase);bfCompare();
 };
 $("bf-text").oninput=()=>{
   bfCase=null;loc.searchParams.delete("case");sync();bfCompare();
 };
 for(const b of document.querySelectorAll("[data-part]"))b.onclick=()=>bfSelectPart(b.dataset.part);
 document.querySelector(".brand>span").textContent=t("链上第一步","First Step");
 bfCompare();bfReceipt();bfAnswerQuestion();bfLocal();
}

function render(){
 document.documentElement.lang=en?"en":"zh-CN";
 document.documentElement.dataset.theme=dark?"dark":"light";
 document.title=c.name+" · "+pair(c.title);
 const nav=navText[en?"en":"zh"];
 msg("language",nav.switch);msg("theme",dark?nav.light:nav.theme);
 toggle($("theme"),dark);
 msg("runtime",c.runtime);
 msg("heading",pair(c.heading)); msg("introSearch",pair(c.search));
 $("lookup").placeholder=pair(c.placeholder);
 msg("source-title",pair(c.sourceTitle));msg("source",pair(c.source));
 msg("limits",pair(c.limits));msg("rights",pair(c.rights));
 link($("docs"),c.docs[Number(en)],t("使用手册 ↗","User guide ↗"));
 link($("maintain"),c.maintain,t("维护说明 ↗","Maintenance ↗"));
 $("assets").replaceChildren();
 for(const [name,url] of c.assets)link(add($("assets"),"a",name),url,name);
 for(const el of document.querySelectorAll("[data-label]")){
   el.setAttribute("aria-label",pair(el.dataset.label.split("|")));
 }
 if(typeof product==="function")product();
 find(false);
 document.body.dataset.ready="true";
}
let notification;
async function take(text){
 try{
   await navigator.clipboard.writeText(text);
   msg("notice",t("已复制","Copied"));
   $("notice").hidden=false;
   clearTimeout(notification);
   notification=setTimeout(()=>$("notice").hidden=true,2400);
 }catch{
   const manual=add(document.body,"dialog","","manual");
   const field=add(manual,"textarea",text);
   field.value=text;
   const done=add(manual,"button",t("完成","Done"));
   done.onclick=()=>manual.close();
   manual.onclose=()=>manual.remove();
   manual.showModal();field.focus();field.select();
 }
}
function chooseTask(id,scroll=true){
 $("lookup").value=id;find(true);sync();
 if(scroll)$("find").scrollIntoView();
}
for(const button of document.querySelectorAll("[data-task]"))button.onclick=()=>chooseTask(button.dataset.task);
for(const button of document.querySelectorAll("[data-prompt]"))button.onclick=()=>{
 const x=all.find(a=>a.id===button.dataset.prompt);
 if(!x)return;
 const command=c.drill?"node cli.mjs show "+x.id:x.command;
 const prev=mode;mode="question";
 const text=prompt(x,command);mode=prev;
 take(text);
};
$("lookup").oninput=()=>{find(true);sync()};
$("copy").onclick=()=>take($("example").textContent);
$("prompt-copy").onclick=()=>take($("prompt").textContent);
$("language").onclick=()=>{en=!en;render();sync()};
$("theme").onclick=()=>{dark=!dark;render();sync()};
render();
