export function reader({title,github,esc,tex,markdown:md,intro,modules,index,byName,theorem,sections}){
  const ui = (en,zh)=>`<span class="en" lang="en">${en}</span><span class="cn" lang="zh-CN">${zh}</span>`;
  const heading = s=>tex(esc(s));
  const num = m=>`<span class="num">${m.code}</span>`;
  const refs=modules[0].entries.length;
  const chapters=[
    ['References','参考文献'],['Arithmetic','算术'],['Geometry','几何'],['Computation','计算'],
    ['Relations','关系'],['Row sizes','行的大小'],['Four points','四个点'],['Composite index','合数指标'],
    ['Prime indices','素数指标'],['Prime parameters','素数参数'],['Signs','符号'],['Small degrees','小次数'],
    ['Large rows','大行'],['Quadratic forms','二次型'],['Divisibility','整除性'],['Mixed parameters','混合参数'],
    ['Coprime parameters','互素参数'],['Cubes','立方'],['Intersection','相交'],['Transfer','传递'],
    ['One prime','单素数'],['Two primes','两个素数'],['Signed counts','带符号计数'],['Row shapes','行的形状'],
    ['Lists','列表'],['Third list','第三个列表'],['Moduli','模数'],['Final cases','最后几种情形'],['Factorization','分解']
  ];
  const groups = chapters.map((c,i)=>modules.filter(m=>m.chapter===i));
  const menus = groups.map((group,i)=>`<details class="chapter" data-chapter="${i}">
    <summary>${i?String(i).padStart(2,'0')+' &ensp;':''}${ui(...chapters[i])}</summary>
    ${group.map(m=>`<details class="module" data-group="${m.name}">
      <summary>${num(m)} ${heading(m.heading)}</summary>
      <a href="#${m.name}">${ui('Introduction','模块导言')}</a>
      ${m.entries.map(e=>`<a href="#${e.id}" title="${e.id}">${heading(e.heading)}</a>`).join('')}
    </details>`).join('')}
  </details>`).join('');
  const cluster = (name,ids)=>ids.length?`<div class="uses"><b>${name}</b>${ids.map(id=>{
    const e=index.get(id);
    return `<a href="#${id}" title="${id}">${e.code} · ${heading(e.heading)}</a>`;
  }).join('')}</div>`:'';
  const uses=ui('Uses','引用'), usedBy=ui('Used by','被引');
  function entry(e){
    const {id,kind,info,deps,incoming}=e;
    const pdf=info?`<a class="pdf" href="../Paper/main.pdf#page=${info.page}">PDF ${info.num?'p. '+info.page:'&sect;'+info.sec} ↗</a>`:'';
    const proofLink = id===theorem?`<a class="pdf" href="../Paper/main.pdf#page=${sections.at(-1).page}">${ui('Proof','证明')} &sect;19 ↗</a>`:'';
    return `<section id="${id}" tabindex="-1">
      <div class="id"><b>${kind}${info?.num?' '+info.num:''}</b><a href="#${id}">${id}</a>${pdf}${proofLink}</div>
      <h3>${heading(e.heading)}</h3>
      ${deps.length+incoming.length?`<details class="dep"><summary>${uses} ${deps.length} &nbsp; · &nbsp; ${usedBy} ${incoming.length}</summary>
      ${cluster(uses,deps)}${cluster(usedBy,incoming)}</details>`:''}
      <div class="body">${md(e.raw)}</div>
    </section>`;
  }
  const moduleLinks = names=>names.map(name=>{
    const m=byName.get(name);
    return `<a href="#${name}" title="${esc(m.heading.replaceAll('$',''))}">${m.code}</a>`;
  }).join(' &thinsp; ')||'—';
  const articles=modules.map((m,i)=>`<article id="${m.name}" lang="en" hidden>
    <div class="eyebrow">${ui('Module','模块')} ${m.code} &ensp; · &ensp; <a href="${github}/blob/main/Pseudo-Proofs/${m.name}.md">${m.name}.md ↗</a></div>
    <h1>${heading(m.heading)}</h1>
    <div class="intro">${md(m.pre)}</div>
    <div class="module-links">${uses} &nbsp; ${moduleLinks(m.deps)} &ensp; · &ensp; ${usedBy} &nbsp; ${moduleLinks(m.incoming)}</div>
    ${m.entries.map(entry).join('\n')}
    <div class="next"><a href="#${modules[i-1]?.name||'overview'}">← ${i?ui('Previous','上一模块'):ui('Overview','概览')}</a>
    <a href="#${modules[i+1]?.name||'overview'}">${i===modules.length-1?ui('Overview','概览'):ui('Next module','下一模块')} →</a></div>
  </article>`).join('\n');
  const stats=ui(`${modules.length} modules · ${index.size-refs} statements · ${refs} references`,`${modules.length} 个模块 · ${index.size-refs} 条陈述 · ${refs} 项文献`);
  const moduleTable=groups.map((group,i)=>`<tbody><tr><th colspan="3">${i?i+' &nbsp; ':''}${ui(...chapters[i])}</th></tr>
    ${group.map(m=>`<tr><td><a href="#${m.name}">${num(m)} ${heading(m.heading)}</a></td><td>${moduleLinks(m.deps)}</td><td>${moduleLinks(m.incoming)}</td></tr>`).join('')}</tbody>`).join('');
  const summary=md(intro.slice(intro.indexOf('\n'),intro.indexOf('## Dependency Graph')));
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Pseudo-Proofs · ${title}</title>
<meta name="author" content="Xuda Ye"><meta name="author" content="Zhihan Zhang">
<meta name="description" content="Read and search the modular proofs of deterministic factorization over finite fields, with links to prerequisites, later uses and the paper.">
<meta name="theme-color" content="#113d3e">
<link rel="icon" href="../assets/icon.svg">
<link rel="stylesheet" href="../assets/math.css"><link rel="stylesheet" href="../assets/proofs.css">
<script defer src="../assets/katex.min.js"></script><script defer src="../assets/proofs.js"></script>
</head><body>
<header><button id="toggle" aria-controls="menu" aria-expanded="false">☰ ${ui('Index','目录')}</button>
<a href="#overview" class="logo">Pseudo-Proofs</a>
<a class="title" href="../index.html" data-home>${ui(title,'有限域上多项式的确定性分解')}</a>
<a class="back" data-home href="../index.html">${ui('Home','主页')}</a>
<button id="lang">${ui('中文','English')}</button></header>
<div class="grid"><aside id="menu">
<div class="searchbar"><input type="search" aria-label="Search proofs and references" id="search" autocomplete="off" placeholder="Search proofs and references">
<div id="hits" aria-live="polite"></div></div>
<nav><a href="#overview">${ui('Overview','概览')}</a><a href="#dependencies">${ui('Dependencies','依赖关系')}</a>${menus}</nav></aside>
<main>
<noscript><p>Enable JavaScript to explore the proofs, or read the <a href="../Paper/main.pdf">paper</a> and the <a href="${github}/tree/main/Pseudo-Proofs">Markdown sources</a>.</p></noscript>
<article id="overview" lang="en"><div class="eyebrow">Xuda Ye &nbsp; · &nbsp; Zhihan Zhang &nbsp; · &nbsp; ${stats}</div>
<h1>${ui('Deterministic factorization over finite fields','有限域上多项式的确定性分解')}</h1>
<div class="quick"><a href="#${theorem}">${ui('Theorem 1','定理 1')}</a><a href="#1_arithmetic/1_model::as::RH">${ui('Assumptions','假设')}</a><a href="#1_arithmetic/3_reduction::lem::queries">${ui('Reduction','归约')}</a><a href="#dependencies">${ui('Dependencies','依赖关系')}</a><a href="../Paper/main.pdf">${ui('Paper','论文')} PDF ↗</a></div>
${summary}
<div class="next"><a href="#dependencies">${ui('Dependencies','依赖关系')}</a><a href="#1_arithmetic/1_model">${ui('Begin reading','开始阅读')} →</a></div>
</article>
<article id="dependencies" hidden><div class="eyebrow">${stats}</div>
<h1>${ui('Module dependencies','模块依赖关系')}</h1>
<p>${ui('Each row links to the modules it cites and the modules that cite it. The numbers give the chapter and module in reading order. R denotes the bibliography.','每行列出该模块引用的模块和直接引用它的模块。编号表示章和章内的模块序号，R 表示参考文献。')}</p>
<div class="quick"><a href="#${theorem}">${ui('Theorem 1','定理 1')}</a><a href="#overview">${ui('Overview','概览')}</a><a href="${github}/blob/main/Pseudo-Proofs/README.md#dependency-graph">${ui('Graph on GitHub','在 GitHub 查看依赖图')} ↗</a></div>
<div class="table-wrap"><table class="dependencies"><thead><tr><th>${ui('Module','模块')}</th><th>${uses}</th><th>${usedBy}</th></tr></thead>${moduleTable}</table></div>
<div class="next"><a href="#overview">↑ ${ui('Overview','概览')}</a><a href="#references">${ui('References','参考文献')} →</a></div>
</article>${articles}
</main></div></body></html>`;
}
