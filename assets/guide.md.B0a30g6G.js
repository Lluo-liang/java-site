import{_ as a,o as s,c as p,am as e}from"./chunks/framework._FJXuPhs.js";const h=JSON.parse('{"title":"Java知识体系总览","description":"","frontmatter":{"title":"Java知识体系总览","excerpt":"和学习库的目录尽量保持一致。","date":"2025-06-19 23:30:49","updated":"2025-06-19 23:30:49"},"headers":[],"relativePath":"guide.md","filePath":"guide.md","lastUpdated":null}'),l={name:"guide.md"};function t(i,n,o,c,r,u){return s(),p("div",null,[...n[0]||(n[0]=[e(`<div class="language-dataviewjs vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">dataviewjs</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>// === 配置区 ===</span></span>
<span class="line"><span>const coverField = &quot;banner_img&quot;; // 封面图属性名</span></span>
<span class="line"><span>const cardWidth = &quot;220px&quot;;       // 卡片宽度</span></span>
<span class="line"><span></span></span>
<span class="line"><span>// 1. 获取当前页面的出链</span></span>
<span class="line"><span>const outlinks = dv.current().file.outlinks;</span></span>
<span class="line"><span>const selfPath = dv.current().file.path;</span></span>
<span class="line"><span>const currentFile = app.vault.getAbstractFileByPath(selfPath);</span></span>
<span class="line"><span></span></span>
<span class="line"><span>if (currentFile &amp;&amp; outlinks.length &gt; 0) {</span></span>
<span class="line"><span>  // 2. 排序：按链接在正文中的出现位置</span></span>
<span class="line"><span>  // 【别再自己拿正则去正文里搜】。踩过的两个坑：</span></span>
<span class="line"><span>  // ① Dataview 的 outlink.path 已经被规范化成「解析后的完整库内路径」</span></span>
<span class="line"><span>  //    （如 modules/mindMap/softexam/软件工程_20261014.smm.md），正文里写的却是</span></span>
<span class="line"><span>  //    [软件工程_20261014.smm.md]() 这种短名。按 path 拼正则只能匹配到「basename 去掉</span></span>
<span class="line"><span>  //    一个 .md」的形式，于是带显式 .md 的链接全部定位失败、被兜底扔到末尾——</span></span>
<span class="line"><span>  //    表现就是「.smm.md 导图永远排在普通笔记后面」。</span></span>
<span class="line"><span>  // ② 在正文里搜还会命中 dataviewjs 代码块注释中的 [示例]() 文本，把位置算错。</span></span>
<span class="line"><span>  // 改成读 Obsidian 自己的链接索引：每条链接都带真实行列位置，且自动忽略代码块。</span></span>
<span class="line"><span>  const cache = app.metadataCache.getFileCache(currentFile) || {};</span></span>
<span class="line"><span>  const posOf = new Map(); // 解析后的文件路径 -&gt; 最早出现的位置（行*100000+列）</span></span>
<span class="line"><span>  const linkEntries = [...(cache.links ?? []), ...(cache.embeds ?? []), ...(cache.frontmatterLinks ?? [])];</span></span>
<span class="line"><span>  for (const entry of linkEntries) {</span></span>
<span class="line"><span>    const start = entry.position?.start;</span></span>
<span class="line"><span>    if (!start || !entry.link) continue;</span></span>
<span class="line"><span>    // 先去掉 #标题 / ^块引用，才能解析到真实文件</span></span>
<span class="line"><span>    const dest = app.metadataCache.getFirstLinkpathDest(entry.link.split(&quot;#&quot;)[0], selfPath);</span></span>
<span class="line"><span>    const key = dest ? dest.path : entry.link;</span></span>
<span class="line"><span>    const order = start.line * 100000 + (start.col ?? 0);</span></span>
<span class="line"><span>    const known = posOf.get(key);</span></span>
<span class="line"><span>    if (known === undefined || order &lt; known) posOf.set(key, order);</span></span>
<span class="line"><span>  }</span></span>
<span class="line"><span></span></span>
<span class="line"><span>  const seenPaths = new Set();</span></span>
<span class="line"><span>  const sortedLinks = [];</span></span>
<span class="line"><span>  for (const link of outlinks) {</span></span>
<span class="line"><span>    // 先解析成真实文件路径：[名称]()、[路径/名称]()、[别名]()、[名称#标题]() 都会落到同一篇</span></span>
<span class="line"><span>    const dest = app.metadataCache.getFirstLinkpathDest(link.path, selfPath);</span></span>
<span class="line"><span>    const path = dest ? dest.path : link.path;</span></span>
<span class="line"><span>    if (!path || path === selfPath) continue; // 跳过 [#本页小标题]() 这类自链接</span></span>
<span class="line"><span>    if (seenPaths.has(path)) continue;        // 同一篇被链接多次，只出一张卡</span></span>
<span class="line"><span>    seenPaths.add(path);</span></span>
<span class="line"><span>    // 索引里查不到（例如只在 frontmatter 里被链接）就兜底 -1，排到最后</span></span>
<span class="line"><span>    sortedLinks.push({ link, path, index: posOf.get(path) ?? -1 });</span></span>
<span class="line"><span>  }</span></span>
<span class="line"><span>  // 找不到出现位置的排到最后：宁可多显示一张，也别让它莫名消失</span></span>
<span class="line"><span>  sortedLinks.sort((a, b) =&gt; {</span></span>
<span class="line"><span>    const x = a.index === -1 ? Number.MAX_SAFE_INTEGER : a.index;</span></span>
<span class="line"><span>    const y = b.index === -1 ? Number.MAX_SAFE_INTEGER : b.index;</span></span>
<span class="line"><span>    return x - y;</span></span>
<span class="line"><span>  });</span></span>
<span class="line"><span></span></span>
<span class="line"><span>  // 3. 创建网格容器</span></span>
<span class="line"><span>  // 【关键】不能写 dv.el(&quot;div&quot;, &quot;&quot;)：空字符串会走 Dataview 的 renderValue，</span></span>
<span class="line"><span>  // 在容器里塞一个没有内容的 &lt;span&gt;。它也是网格项，会独占第一行第一列，</span></span>
<span class="line"><span>  // 于是整排卡片右移一格、最后一张掉到第二行，左上角留出一块空白。</span></span>
<span class="line"><span>  const container = dv.el(&quot;div&quot;);</span></span>
<span class="line"><span>  container.empty(); // 双保险：清掉任何非卡片子节点</span></span>
<span class="line"><span>  container.style.display = &quot;grid&quot;;</span></span>
<span class="line"><span>  container.style.gridTemplateColumns = \`repeat(auto-fill, minmax(\${cardWidth}, 1fr))\`;</span></span>
<span class="line"><span>  container.style.gap = &quot;16px&quot;;</span></span>
<span class="line"><span>  container.style.marginLeft = &quot;0&quot;;</span></span>
<span class="line"><span>  container.style.paddingLeft = &quot;0&quot;;</span></span>
<span class="line"><span>  container.style.width = &quot;100%&quot;;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>  // 4. 遍历生成卡片</span></span>
<span class="line"><span>  for (const { link, path } of sortedLinks) {</span></span>
<span class="line"><span>    const page = dv.page(path);</span></span>
<span class="line"><span>    if (!page) continue;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    // 处理封面图</span></span>
<span class="line"><span>    const cover = page[coverField];</span></span>
<span class="line"><span>    let imgSrc = &quot;&quot;;</span></span>
<span class="line"><span>    if (cover) {</span></span>
<span class="line"><span>      if (cover.startsWith(&quot;[[&quot;)) {</span></span>
<span class="line"><span>        const imgName = cover.replace(/\\[\\[|\\]\\]/g, &#39;&#39;);</span></span>
<span class="line"><span>        const imgFile = app.metadataCache.getFirstLinkpathDest(imgName, page.file.path);</span></span>
<span class="line"><span>        if (imgFile) imgSrc = app.vault.getResourcePath(imgFile);</span></span>
<span class="line"><span>      } else {</span></span>
<span class="line"><span>        imgSrc = cover;</span></span>
<span class="line"><span>      }</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    // 创建卡片外壳</span></span>
<span class="line"><span>    // 点击一律在「新标签页」打开：光靠 href + internal-link，Obsidian 会接管点击并在当前页打开。</span></span>
<span class="line"><span>    // 所以自己接管 click，用 openLinkText 的第三个参数 newLeaf=true 强制新开标签页。</span></span>
<span class="line"><span>    // 必须 stopPropagation：Obsidian 在 document 上也挂了 internal-link 的点击处理，</span></span>
<span class="line"><span>    // 不拦下事件它会在当前页再开一次（两个标签页）。</span></span>
<span class="line"><span>    const card = container.createEl(&quot;a&quot;, { href: page.file.path, cls: &quot;internal-link&quot; });</span></span>
<span class="line"><span>    card.addEventListener(&quot;click&quot;, (evt) =&gt; {</span></span>
<span class="line"><span>      evt.preventDefault();</span></span>
<span class="line"><span>      evt.stopPropagation();</span></span>
<span class="line"><span>      app.workspace.openLinkText(path, selfPath, true); // true = 新标签页</span></span>
<span class="line"><span>    });</span></span>
<span class="line"><span>    card.style.textDecoration = &quot;none&quot;;</span></span>
<span class="line"><span>    card.style.color = &quot;inherit&quot;;</span></span>
<span class="line"><span>    </span></span>
<span class="line"><span>    const cardInner = card.createEl(&quot;div&quot;);</span></span>
<span class="line"><span>    cardInner.style.background = &quot;var(--background-secondary)&quot;;</span></span>
<span class="line"><span>    cardInner.style.borderRadius = &quot;8px&quot;;</span></span>
<span class="line"><span>    cardInner.style.overflow = &quot;hidden&quot;;</span></span>
<span class="line"><span>    cardInner.style.boxShadow = &quot;0 2px 4px rgba(0,0,0,0.1)&quot;;</span></span>
<span class="line"><span>    cardInner.style.transition = &quot;transform 0.2s&quot;;</span></span>
<span class="line"><span>    </span></span>
<span class="line"><span>    // 封面图区域</span></span>
<span class="line"><span>    if (imgSrc) {</span></span>
<span class="line"><span>      const img = cardInner.createEl(&quot;img&quot;);</span></span>
<span class="line"><span>      img.src = imgSrc;</span></span>
<span class="line"><span>      img.style.width = &quot;100%&quot;;</span></span>
<span class="line"><span>      img.style.height = &quot;140px&quot;;</span></span>
<span class="line"><span>      img.style.objectFit = &quot;cover&quot;;</span></span>
<span class="line"><span>      img.style.display = &quot;block&quot;;</span></span>
<span class="line"><span>    } else {</span></span>
<span class="line"><span>      const noCover = cardInner.createEl(&quot;div&quot;);</span></span>
<span class="line"><span>      noCover.style.height = &quot;140px&quot;;</span></span>
<span class="line"><span>      noCover.style.display = &quot;flex&quot;;</span></span>
<span class="line"><span>      noCover.style.alignItems = &quot;center&quot;;</span></span>
<span class="line"><span>      noCover.style.justifyContent = &quot;center&quot;;</span></span>
<span class="line"><span>      noCover.style.background = &quot;var(--background-modifier-border)&quot;;</span></span>
<span class="line"><span>      noCover.style.color = &quot;var(--text-muted)&quot;;</span></span>
<span class="line"><span>      noCover.textContent = &quot;无封面&quot;;</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>    </span></span>
<span class="line"><span>    // 文字信息区域</span></span>
<span class="line"><span>    const textDiv = cardInner.createEl(&quot;div&quot;);</span></span>
<span class="line"><span>    textDiv.style.padding = &quot;12px&quot;;</span></span>
<span class="line"><span>    </span></span>
<span class="line"><span>    // 标题：优先用链接里写的别名（[别名]()），没写别名就用文件名。</span></span>
<span class="line"><span>    // link.display 只有 [别名]() 这种写法才有值，[文件]() 时是 undefined。</span></span>
<span class="line"><span>    const linkAlias = (link.display || &quot;&quot;).trim();</span></span>
<span class="line"><span>    const titleDiv = textDiv.createEl(&quot;div&quot;);</span></span>
<span class="line"><span>    titleDiv.textContent = linkAlias || page.file.name;</span></span>
<span class="line"><span>    titleDiv.title = page.file.name; // 悬停显示真实文件名，别名太抽象也能对回去</span></span>
<span class="line"><span>    titleDiv.style.fontWeight = &quot;bold&quot;;</span></span>
<span class="line"><span>    titleDiv.style.marginBottom = &quot;4px&quot;;</span></span>
<span class="line"><span>    titleDiv.style.whiteSpace = &quot;nowrap&quot;;</span></span>
<span class="line"><span>    titleDiv.style.overflow = &quot;hidden&quot;;</span></span>
<span class="line"><span>    titleDiv.style.textOverflow = &quot;ellipsis&quot;;</span></span>
<span class="line"><span>    </span></span>
<span class="line"><span>    const folderDiv = textDiv.createEl(&quot;div&quot;);</span></span>
<span class="line"><span>    // 优化显示：只显示最后一级文件夹，避免太长</span></span>
<span class="line"><span>    const folderName = page.file.folder;</span></span>
<span class="line"><span>    folderDiv.textContent = folderName ? folderName.split(&#39;/&#39;).pop() : &quot;根目录&quot;;</span></span>
<span class="line"><span>    folderDiv.style.fontSize = &quot;12px&quot;;</span></span>
<span class="line"><span>    folderDiv.style.color = &quot;var(--text-muted)&quot;;</span></span>
<span class="line"><span>  }</span></span>
<span class="line"><span>} else if (outlinks.length === 0) {</span></span>
<span class="line"><span>  dv.paragraph(&quot;当前笔记没有出链&quot;);</span></span>
<span class="line"><span>}</span></span></code></pre></div><h3 id="java基础" tabindex="-1">Java基础 <a class="header-anchor" href="#java基础" aria-label="Permalink to &quot;Java基础&quot;">​</a></h3><p>Java 基础知识主要包括面向对象、反射、集合、JUC、多线程、JVM、IO 与网络编程。其中，集合、JUC、多线程和 JVM 为核心重点，其他内容则属于日常开发中需要掌握并持续拓展的部分。</p><ul><li><a href="/java-site/基础/">Java体系 - 基础</a></li></ul><h3 id="框架" tabindex="-1">框架 <a class="header-anchor" href="#框架" aria-label="Permalink to &quot;框架&quot;">​</a></h3><p>重点关注一下框架的内容，其中微服务、AI编程相关的维护都在这里面。</p><ul><li><a href="/java-site/框架/">Java体系 - 框架</a></li></ul><h3 id="数据库" tabindex="-1">数据库 <a class="header-anchor" href="#数据库" aria-label="Permalink to &quot;数据库&quot;">​</a></h3><p>常见的数据库使用：MySQL、ES、StarRocks 等。</p><ul><li><a href="/java-site/数据库/">Java体系 - 数据库</a></li></ul><h3 id="中间件" tabindex="-1">中间件 <a class="header-anchor" href="#中间件" aria-label="Permalink to &quot;中间件&quot;">​</a></h3><p>主要目前使用的有：缓存、MQ。</p><ul><li><a href="/java-site/中间件/">Java体系 - 中间件</a></li></ul><h3 id="架构" tabindex="-1">架构 <a class="header-anchor" href="#架构" aria-label="Permalink to &quot;架构&quot;">​</a></h3><p>这部分的内容，需要重点完善和补充。【预计后续2027年重点是 Agent 的内容，但是同时也需要投入一段时间到架构上面使用，如何衡量一个应用采用什么技术，一个好的架构设计应用和推广都是很重要的内容，随着后续 Agent 的推广，先掌握目前的一些架构方式，学会如何取舍】</p><ul><li><a href="/java-site/架构篇/">架构</a></li></ul><h3 id="运维" tabindex="-1">运维 <a class="header-anchor" href="#运维" aria-label="Permalink to &quot;运维&quot;">​</a></h3><p>这一部分主要是指项目的上线，和实际项目的运维，主要有 Linux 的使用、Docker 容器的使用、CI&amp;CD流程。</p><ul><li><a href="/java-site/部署%26工具/">运维部署&amp;工具</a></li></ul><h3 id="项目" tabindex="-1">项目 <a class="header-anchor" href="#项目" aria-label="Permalink to &quot;项目&quot;">​</a></h3><ul><li><a href="/java-site/项目落地/">Java体系 - 项目篇</a></li></ul><h3 id="面试" tabindex="-1">面试 <a class="header-anchor" href="#面试" aria-label="Permalink to &quot;面试&quot;">​</a></h3><ul><li><a href="/java-site/面试准备/">Java面试准备</a></li></ul><h3 id="计算机基础" tabindex="-1">计算机基础 <a class="header-anchor" href="#计算机基础" aria-label="Permalink to &quot;计算机基础&quot;">​</a></h3><ul><li><a href="./.html">计算机基础</a></li></ul>`,25)])])}const q=a(l,[["render",t]]);export{h as __pageData,q as default};
