import{_ as n,o as s,c as p,am as e}from"./chunks/framework._FJXuPhs.js";const d=JSON.parse('{"title":"框架","description":"","frontmatter":{"title":"框架","excerpt":"摘要","date":"2026-03-26 21:05:45","updated":"2026-03-26 21:05:45"},"headers":[],"relativePath":"框架/index.md","filePath":"框架/index.md","lastUpdated":null}'),l={name:"框架/index.md"};function t(i,a,o,r,c,u){return s(),p("div",null,[...a[0]||(a[0]=[e(`<div class="language-dataviewjs vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">dataviewjs</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>// 文件顶部状态面板：▶ 停留 · ❓ 未搞懂 · ⭐ 重点（Tab 切换，数量为 0 自动隐藏）</span></span>
<span class="line"><span>//</span></span>
<span class="line"><span>// ── 标记定义：加新符号只改 MARK_DEFS 一处，字符类 / 排序 / Tab 都由它生成 ──</span></span>
<span class="line"><span>//   sym   符号（必须**单码位**；💭 / 📝 这类代理对 emoji 放不进正则字符类）</span></span>
<span class="line"><span>//   order 排序权重（升序，靠前先列）</span></span>
<span class="line"><span>//   tab   是否单独占一个 Tab（label 为 Tab 文案）</span></span>
<span class="line"><span>//   skip  true = 备注级标记：该章节整条不进面板（含「全部」）。</span></span>
<span class="line"><span>//         章节若同时带其它标记（如 \`⭐✍\`）仍正常显示，只是不会被 ✍ 单独拎出来。</span></span>
<span class="line"><span>const MARK_DEFS = [</span></span>
<span class="line"><span>  { sym: &quot;▶&quot;, order: 0, label: &quot;▶ 停留&quot;, tab: true, skip: false },</span></span>
<span class="line"><span>  { sym: &quot;❓&quot;, order: 1, label: &quot;❓ 未搞懂&quot;, tab: true, skip: false },</span></span>
<span class="line"><span>  { sym: &quot;⭐&quot;, order: 2, label: &quot;⭐ 重点&quot;, tab: true, skip: false },</span></span>
<span class="line"><span>  { sym: &quot;✍&quot;, order: 3, label: &quot;✍ 自补&quot;, tab: false, skip: true },</span></span>
<span class="line"><span>];</span></span>
<span class="line"><span></span></span>
<span class="line"><span>const SYMS = MARK_DEFS.map((d) =&gt; d.sym).join(&quot;&quot;);</span></span>
<span class="line"><span>const ORDER = {};</span></span>
<span class="line"><span>for (const d of MARK_DEFS) ORDER[d.sym] = d.order;</span></span>
<span class="line"><span>const SKIP = new Set(MARK_DEFS.filter((d) =&gt; d.skip).map((d) =&gt; d.sym));</span></span>
<span class="line"><span></span></span>
<span class="line"><span>// 行尾标记：允许标记间有空格（\`⭐ ✍\`），也吃掉 emoji 键盘插的变体选择符（\`✍️\`）</span></span>
<span class="line"><span>const TAIL = new RegExp(&quot;\\\\s*([&quot; + SYMS + &quot;\\\\uFE0F\\\\uFE0E](?:\\\\s*[&quot; + SYMS + &quot;\\\\uFE0F\\\\uFE0E])*)\\\\s*$&quot;);</span></span>
<span class="line"><span></span></span>
<span class="line"><span>const p = dv.current();</span></span>
<span class="line"><span>if (!p) { dv.paragraph(&quot;⚠ 需要先打开一篇笔记&quot;); return; }</span></span>
<span class="line"><span></span></span>
<span class="line"><span>const path = p.file.path;</span></span>
<span class="line"><span>const lines = (await dv.io.load(path)).split(&quot;\\n&quot;);</span></span>
<span class="line"><span></span></span>
<span class="line"><span>/* ---------- 1. 跳过 frontmatter 与代码块，收集真标题 ---------- */</span></span>
<span class="line"><span>let frontEnd = -1;</span></span>
<span class="line"><span>if (lines[0]?.trim() === &quot;---&quot;) {</span></span>
<span class="line"><span>  for (let i = 1; i &lt; lines.length; i++) {</span></span>
<span class="line"><span>    if (lines[i].trim() === &quot;---&quot;) { frontEnd = i; break; }</span></span>
<span class="line"><span>  }</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>let fence = null;</span></span>
<span class="line"><span>const rows = [];</span></span>
<span class="line"><span></span></span>
<span class="line"><span>for (let i = 0; i &lt; lines.length; i++) {</span></span>
<span class="line"><span>  if (i &lt;= frontEnd) continue;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>  const t = lines[i].trimStart();</span></span>
<span class="line"><span>  const fm = t.match(/^(\`{3,}|~{3,})(.*)$/);</span></span>
<span class="line"><span>  if (fm) {</span></span>
<span class="line"><span>    const mk = fm[1];</span></span>
<span class="line"><span>    if (!fence) fence = { c: mk[0], n: mk.length };</span></span>
<span class="line"><span>    else if (mk[0] === fence.c &amp;&amp; mk.length &gt;= fence.n &amp;&amp; fm[2].trim() === &quot;&quot;) fence = null;</span></span>
<span class="line"><span>    continue;</span></span>
<span class="line"><span>  }</span></span>
<span class="line"><span>  if (fence) continue;</span></span>
<span class="line"><span>  if (!/^#{1,6}\\s+\\S/.test(lines[i])) continue;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>  const m = lines[i].match(TAIL);</span></span>
<span class="line"><span>  if (!m) continue;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>  const heading = lines[i].replace(/^#{1,6}\\s+/, &quot;&quot;);   // 跳转锚点（含标记）</span></span>
<span class="line"><span>  const name = heading.replace(TAIL, &quot;&quot;).trim();         // 显示名（去标记）</span></span>
<span class="line"><span>  const marks = [...new Set([...m[1]].filter((c) =&gt; c in ORDER))];</span></span>
<span class="line"><span></span></span>
<span class="line"><span>  // 只有备注级标记（✍ 之类）→ 整条不进面板，连「全部」也不列出</span></span>
<span class="line"><span>  if (!marks.length || marks.every((s) =&gt; SKIP.has(s))) continue;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>  rows.push({ name, marks, heading });</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>const by = (s) =&gt; rows.filter((r) =&gt; r.marks.includes(s));</span></span>
<span class="line"><span>const resume = by(&quot;▶&quot;);</span></span>
<span class="line"><span>const openAt = (h) =&gt; app.workspace.openLinkText(\`\${path}#\${h}\`, &quot;&quot;, false);</span></span>
<span class="line"><span></span></span>
<span class="line"><span>/* ---------- 2. 容器 ---------- */</span></span>
<span class="line"><span>const wrap = document.createElement(&quot;div&quot;);</span></span>
<span class="line"><span>dv.container.appendChild(wrap);</span></span>
<span class="line"><span></span></span>
<span class="line"><span>/* ---------- 3. 继续（可点击） ---------- */</span></span>
<span class="line"><span>const head = document.createElement(&quot;div&quot;);</span></span>
<span class="line"><span>head.style.cssText = &quot;margin:2px 0 4px;font-size:14px;color:var(--text-normal)&quot;;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>if (resume.length &gt; 1) {</span></span>
<span class="line"><span>  head.textContent = \`⚠ 发现 \${resume.length} 个 ▶，只允许一个，请删掉旧的\`;</span></span>
<span class="line"><span>  head.style.color = &quot;var(--text-error)&quot;;</span></span>
<span class="line"><span>} else if (resume.length === 1) {</span></span>
<span class="line"><span>  head.append(&quot;继续 → &quot;);</span></span>
<span class="line"><span>  const a = document.createElement(&quot;a&quot;);</span></span>
<span class="line"><span>  a.textContent = resume[0].name;</span></span>
<span class="line"><span>  a.className = &quot;internal-link&quot;;</span></span>
<span class="line"><span>  a.style.cursor = &quot;pointer&quot;;</span></span>
<span class="line"><span>  a.onclick = (e) =&gt; { e.preventDefault(); openAt(resume[0].heading); };</span></span>
<span class="line"><span>  head.appendChild(a);</span></span>
<span class="line"><span>} else {</span></span>
<span class="line"><span>  head.textContent = &quot;继续 → 还没有 ▶ 标记&quot;;</span></span>
<span class="line"><span>  head.style.color = &quot;var(--text-faint)&quot;;</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span>wrap.appendChild(head);</span></span>
<span class="line"><span></span></span>
<span class="line"><span>/* ---------- 4. Tab（数量为 0 的不渲染；skip 标记不生成 Tab） ---------- */</span></span>
<span class="line"><span>const ALL = [</span></span>
<span class="line"><span>  { key: &quot;all&quot;, label: &quot;全部&quot;, n: rows.length, always: true, test: () =&gt; true },</span></span>
<span class="line"><span>  ...MARK_DEFS.filter((d) =&gt; d.tab).map((d) =&gt; ({</span></span>
<span class="line"><span>    key: d.sym,</span></span>
<span class="line"><span>    label: d.label,</span></span>
<span class="line"><span>    n: by(d.sym).length,</span></span>
<span class="line"><span>    test: (r) =&gt; r.marks.includes(d.sym),</span></span>
<span class="line"><span>  })),</span></span>
<span class="line"><span>];</span></span>
<span class="line"><span>const TABS = ALL.filter((t) =&gt; t.always || t.n &gt; 0);</span></span>
<span class="line"><span></span></span>
<span class="line"><span>const bar = document.createElement(&quot;div&quot;);</span></span>
<span class="line"><span>bar.style.cssText = &quot;display:flex;gap:6px;margin:8px 0 6px&quot;;</span></span>
<span class="line"><span>wrap.appendChild(bar);</span></span>
<span class="line"><span></span></span>
<span class="line"><span>const tableBox = document.createElement(&quot;div&quot;);</span></span>
<span class="line"><span>wrap.appendChild(tableBox);</span></span>
<span class="line"><span></span></span>
<span class="line"><span>const STORE = &quot;panel-tab:&quot; + path;</span></span>
<span class="line"><span>const saved = localStorage.getItem(STORE);</span></span>
<span class="line"><span>let active = TABS.some((t) =&gt; t.key === saved) ? saved : &quot;all&quot;;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>const btns = {};</span></span>
<span class="line"><span>for (const t of TABS) {</span></span>
<span class="line"><span>  const b = document.createElement(&quot;button&quot;);</span></span>
<span class="line"><span>  b.textContent = \`\${t.label} \${t.n}\`;</span></span>
<span class="line"><span>  b.style.cssText =</span></span>
<span class="line"><span>    &quot;font-size:12px;padding:2px 10px;border-radius:999px;cursor:pointer;border:1px solid var(--background-modifier-border);background:transparent;color:var(--text-muted)&quot;;</span></span>
<span class="line"><span>  b.onclick = () =&gt; { active = t.key; localStorage.setItem(STORE, active); paint(); };</span></span>
<span class="line"><span>  btns[t.key] = b;</span></span>
<span class="line"><span>  bar.appendChild(b);</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>function paint() {</span></span>
<span class="line"><span>  for (const [k, b] of Object.entries(btns)) {</span></span>
<span class="line"><span>    const on = k === active;</span></span>
<span class="line"><span>    b.style.background = on ? &quot;var(--interactive-accent)&quot; : &quot;transparent&quot;;</span></span>
<span class="line"><span>    b.style.color = on ? &quot;var(--text-on-accent)&quot; : &quot;var(--text-muted)&quot;;</span></span>
<span class="line"><span>  }</span></span>
<span class="line"><span></span></span>
<span class="line"><span>  const list = rows.filter(TABS.find((t) =&gt; t.key === active).test);</span></span>
<span class="line"><span>  list.sort((a, b) =&gt; Math.min(...a.marks.map((s) =&gt; ORDER[s])) - Math.min(...b.marks.map((s) =&gt; ORDER[s])));</span></span>
<span class="line"><span></span></span>
<span class="line"><span>  tableBox.innerHTML = &quot;&quot;;</span></span>
<span class="line"><span>  if (!list.length) {</span></span>
<span class="line"><span>    const em = document.createElement(&quot;div&quot;);</span></span>
<span class="line"><span>    em.textContent = active === &quot;all&quot; ? &quot;本文件还没有任何状态标记&quot; : &quot;这个分类下暂无章节&quot;;</span></span>
<span class="line"><span>    em.style.cssText = &quot;color:var(--text-faint);font-size:13px;padding:4px 0&quot;;</span></span>
<span class="line"><span>    tableBox.appendChild(em);</span></span>
<span class="line"><span>    return;</span></span>
<span class="line"><span>  }</span></span>
<span class="line"><span></span></span>
<span class="line"><span>  const table = document.createElement(&quot;table&quot;);</span></span>
<span class="line"><span>  table.style.cssText = &quot;width:100%;border-collapse:collapse;font-size:14px&quot;;</span></span>
<span class="line"><span>  const thead = table.createTHead().insertRow();</span></span>
<span class="line"><span>  for (const h of [&quot;章节&quot;, &quot;状态&quot;]) {</span></span>
<span class="line"><span>    const th = document.createElement(&quot;th&quot;);</span></span>
<span class="line"><span>    th.textContent = h;</span></span>
<span class="line"><span>    th.style.cssText = &quot;text-align:left;font-weight:600;padding:4px 6px;border-bottom:1px solid var(--background-modifier-border);color:var(--text-muted)&quot;;</span></span>
<span class="line"><span>    thead.appendChild(th);</span></span>
<span class="line"><span>  }</span></span>
<span class="line"><span></span></span>
<span class="line"><span>  const tb = table.createTBody();</span></span>
<span class="line"><span>  for (const r of list) {</span></span>
<span class="line"><span>    const tr = tb.insertRow();</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    const td1 = tr.insertCell();</span></span>
<span class="line"><span>    td1.style.cssText = &quot;padding:3px 6px;border-bottom:1px solid var(--background-modifier-border)&quot;;</span></span>
<span class="line"><span>    const a = document.createElement(&quot;a&quot;);</span></span>
<span class="line"><span>    a.textContent = r.name;</span></span>
<span class="line"><span>    a.className = &quot;internal-link&quot;;</span></span>
<span class="line"><span>    a.style.cursor = &quot;pointer&quot;;</span></span>
<span class="line"><span>    a.onclick = (e) =&gt; { e.preventDefault(); openAt(r.heading); };</span></span>
<span class="line"><span>    td1.appendChild(a);</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    const td2 = tr.insertCell();</span></span>
<span class="line"><span>    td2.textContent = r.marks.join(&quot; &quot;);</span></span>
<span class="line"><span>    td2.style.cssText = &quot;padding:3px 6px;border-bottom:1px solid var(--background-modifier-border);white-space:nowrap&quot;;</span></span>
<span class="line"><span>  }</span></span>
<span class="line"><span></span></span>
<span class="line"><span>  tableBox.appendChild(table);</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>paint();</span></span></code></pre></div><h3 id="常用框架" tabindex="-1">常用框架 <a class="header-anchor" href="#常用框架" aria-label="Permalink to &quot;常用框架&quot;">​</a></h3><ul><li>SpringBoot</li><li></li></ul><h3 id="面试篇" tabindex="-1">面试篇 <a class="header-anchor" href="#面试篇" aria-label="Permalink to &quot;面试篇&quot;">​</a></h3><ul><li><a href="./.html">面试煎熬成蛋_Java框架内容</a></li></ul><h3 id="spring-家族" tabindex="-1">Spring 家族 <a class="header-anchor" href="#spring-家族" aria-label="Permalink to &quot;Spring 家族&quot;">​</a></h3><h4 id="spring" tabindex="-1">Spring <a class="header-anchor" href="#spring" aria-label="Permalink to &quot;Spring&quot;">​</a></h4><ul><li><a href="./.html">框架 Spring</a></li></ul><h4 id="springmvc" tabindex="-1">SpringMVC <a class="header-anchor" href="#springmvc" aria-label="Permalink to &quot;SpringMVC&quot;">​</a></h4><ul><li><a href="./.html">框架 SpringMVC</a></li></ul><h4 id="springboot" tabindex="-1">SpringBoot <a class="header-anchor" href="#springboot" aria-label="Permalink to &quot;SpringBoot&quot;">​</a></h4><ul><li><a href="./.html">框架 SpringBoot</a></li></ul><h3 id="常用框架-1" tabindex="-1">常用框架 <a class="header-anchor" href="#常用框架-1" aria-label="Permalink to &quot;常用框架&quot;">​</a></h3><h4 id="mybatis" tabindex="-1">MyBatis <a class="header-anchor" href="#mybatis" aria-label="Permalink to &quot;MyBatis&quot;">​</a></h4><ul><li><a href="./.html">框架 Mybatis</a></li></ul><h4 id="mybatis-plus" tabindex="-1">Mybatis Plus <a class="header-anchor" href="#mybatis-plus" aria-label="Permalink to &quot;Mybatis Plus&quot;">​</a></h4><ul><li><a href="./.html">框架 MyBatis-Plus</a></li></ul><h4 id="springdata-jpa" tabindex="-1">SpringData JPA <a class="header-anchor" href="#springdata-jpa" aria-label="Permalink to &quot;SpringData JPA&quot;">​</a></h4><ul><li><a href="./.html">框架 SpringData JPA</a></li></ul><h4 id="netty" tabindex="-1">Netty <a class="header-anchor" href="#netty" aria-label="Permalink to &quot;Netty&quot;">​</a></h4><p>很陌生的框架</p><ul><li><a href="./.html">框架 Netty</a></li></ul><h4 id="spring-data-redis" tabindex="-1">Spring Data Redis <a class="header-anchor" href="#spring-data-redis" aria-label="Permalink to &quot;Spring Data Redis&quot;">​</a></h4><ul><li><a href="./.html">框架 Spring Data Redis</a></li></ul><h4 id="mongodb" tabindex="-1">MongoDB <a class="header-anchor" href="#mongodb" aria-label="Permalink to &quot;MongoDB&quot;">​</a></h4><ul><li><a href="./.html">框架 Spring Data MongoDB</a></li></ul><h3 id="微服务" tabindex="-1">微服务 <a class="header-anchor" href="#微服务" aria-label="Permalink to &quot;微服务&quot;">​</a></h3><p>单独抽离微服务为一个章节的内容，微服务架构下，需要考虑更多的是高并发的解耦，服务之间的分布式问题，跨应用之间的处理。</p><h4 id="springcloud-⭐" tabindex="-1">SpringCloud ⭐ <a class="header-anchor" href="#springcloud-⭐" aria-label="Permalink to &quot;SpringCloud ⭐&quot;">​</a></h4><ul><li><a href="./.html">框架 SpringCloud</a></li></ul><h4 id="dubbo" tabindex="-1">Dubbo <a class="header-anchor" href="#dubbo" aria-label="Permalink to &quot;Dubbo&quot;">​</a></h4><ul><li><a href="./.html">框架 Dubbo</a></li></ul><h4 id="apollo" tabindex="-1">Apollo <a class="header-anchor" href="#apollo" aria-label="Permalink to &quot;Apollo&quot;">​</a></h4><ul><li><a href="./.html">框架 Apollo</a></li><li></li></ul><h3 id="ai编程-java语言" tabindex="-1">AI编程（Java语言) <a class="header-anchor" href="#ai编程-java语言" aria-label="Permalink to &quot;AI编程（Java语言)&quot;">​</a></h3><h4 id="spring-ai" tabindex="-1">Spring AI <a class="header-anchor" href="#spring-ai" aria-label="Permalink to &quot;Spring AI&quot;">​</a></h4><ul><li><a href="./.html">框架 Spring AI</a></li></ul><h4 id="spring-ai-alibaba" tabindex="-1">Spring AI Alibaba <a class="header-anchor" href="#spring-ai-alibaba" aria-label="Permalink to &quot;Spring AI Alibaba&quot;">​</a></h4><ul><li><a href="./.html">框架 Spring AI Alibaba</a></li></ul><h4 id="geogle-adk" tabindex="-1">Geogle ADK <a class="header-anchor" href="#geogle-adk" aria-label="Permalink to &quot;Geogle ADK&quot;">​</a></h4><ul><li><a href="./.html">框架 Google ADK</a></li></ul><h4 id="langchain4j" tabindex="-1">LangChain4j <a class="header-anchor" href="#langchain4j" aria-label="Permalink to &quot;LangChain4j&quot;">​</a></h4><ul><li><a href="./.html">框架 LangChain4j</a></li></ul><h4 id="agentscope-java" tabindex="-1">AgentScope Java <a class="header-anchor" href="#agentscope-java" aria-label="Permalink to &quot;AgentScope Java&quot;">​</a></h4><ul><li><a href="./.html">框架 Agentscope-java</a></li></ul><h3 id="企业开发框架" tabindex="-1">企业开发框架 <a class="header-anchor" href="#企业开发框架" aria-label="Permalink to &quot;企业开发框架&quot;">​</a></h3><h4 id="springsecurity" tabindex="-1">SpringSecurity <a class="header-anchor" href="#springsecurity" aria-label="Permalink to &quot;SpringSecurity&quot;">​</a></h4><ul><li><a href="./.html">框架 SpringSecurity</a></li></ul><h4 id="minio" tabindex="-1">MinIO <a class="header-anchor" href="#minio" aria-label="Permalink to &quot;MinIO&quot;">​</a></h4><ul><li><a href="./.html">框架 MinIO</a></li></ul><h4 id="hutool" tabindex="-1">Hutool <a class="header-anchor" href="#hutool" aria-label="Permalink to &quot;Hutool&quot;">​</a></h4><ul><li><a href="./.html">框架 Hutool</a></li></ul><h4 id="lombok" tabindex="-1">Lombok <a class="header-anchor" href="#lombok" aria-label="Permalink to &quot;Lombok&quot;">​</a></h4><ul><li><a href="./.html">框架 Lombok</a></li></ul><h4 id="mapstruct" tabindex="-1">MapStruct <a class="header-anchor" href="#mapstruct" aria-label="Permalink to &quot;MapStruct&quot;">​</a></h4><ul><li><a href="./.html">框架 代码生成库 MapStruct</a></li></ul><h3 id="工具类框架" tabindex="-1">工具类框架 <a class="header-anchor" href="#工具类框架" aria-label="Permalink to &quot;工具类框架&quot;">​</a></h3><h4 id="swagger" tabindex="-1">Swagger <a class="header-anchor" href="#swagger" aria-label="Permalink to &quot;Swagger&quot;">​</a></h4><ul><li><a href="./.html">框架 Swagger</a></li></ul><h4 id="mock" tabindex="-1">Mock <a class="header-anchor" href="#mock" aria-label="Permalink to &quot;Mock&quot;">​</a></h4><ul><li><a href="./.html">框架 Mock</a></li></ul>`,61)])])}const m=n(l,[["render",t]]);export{d as __pageData,m as default};
