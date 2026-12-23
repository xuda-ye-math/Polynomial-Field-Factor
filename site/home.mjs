const sectionNames = [
  '确定性分解','归约到完全分裂的多项式','辅助域与平衡分裂','循环覆盖上的除法',
  '多项式矩阵与除子类','在未知根上求和与求值','有序对与三元组的相干划分','行大小的可能取值',
  '有向边上的细化','行大小的指标','素数参数与方向和','配对集合之间的小次数',
  '二次型与整除性','参数的公共素因子','列表相交与整除性传递','互素参数与带符号计数',
  '三个列表中的双素数乘积','三个列表及其最小次数','完全分解的总费用'
];

export function home({title,github,web,tex,sections,pages,modules,index,theorem},zh){
  const t=(en,cn)=>zh?cn:en;
  const lang=t('en','zh-CN'), name=t(title,'有限域上多项式的确定性分解');
  const pp=(tag='')=>'Pseudo-Proofs/dependencies.html'+t('','?lang=zh')+(tag?'#'+tag:'');
  const pdf=n=>'Paper/main.pdf#page='+sections[n-1].page;
  const rh=pp('1_arithmetic/1_model::as::RH'), mm=pp('1_arithmetic/1_model::as::multiplication');
  const anth='https://github.com/anthropics/crypto-notes/tree/main/notes/000182-polynomial-factoring-under-grh';
  const tang='https://hexagonmath.org/2611.00135v3';
  const prior='https://github.com/openai/math/tree/main/preprints/Deterministic-Polynomial-Factorization-over-Prime-Fields-October-4-2026';
  const desc=t('A research draft on deterministic polynomial-time factorization over finite fields under a Dedekind zeta hypothesis, with searchable modular proofs.','在指定的 Dedekind ζ 函数满足黎曼假设的条件下，确定性地在多项式时间内分解有限域上的一元多项式。附分章证明与依赖索引。');
  const nav=(link,label,icon,cls="")=>`<a class="${cls}" href="${link}"><svg viewBox="0 0 24 24" aria-hidden="true">${icon}</svg>${label}</a>`;
  const primes=[23,11,7,5];
  const examples=primes.map(p=>{
    let count=0;
    function split(a){
      const root=Array.from({length:(p+1)/2},(_,i)=>i).find(i=>i*i%p===a);
      count+=root?2:1;
      return root?`$(X-${root})(X+${root})$`:t('irreducible','不可约');
    }
    const left=split(2),right=split(3);
    return `<div data-p="${p}" data-count="${count}" class="pair" ${p===primes[0]?'':'hidden'}><span class="a">${left}</span><span class="b">${right}</span></div>`;
  }).join('');
  const exampleLabel=t('Irreducible factors of the same polynomial over four prime fields','同一多项式在四个素域上的不可约因子');
  const entries=index.size-modules[0].entries.length;
  const output=String.raw`<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${name} · Xuda Ye &amp; Zhihan Zhang</title>
<meta name="author" content="Xuda Ye"><meta name="author" content="Zhihan Zhang">
<meta name="description" content="${desc}">
<meta name="theme-color" content="#12443e">
<meta name="citation_title" content="${title}">
<meta name="citation_author" content="Ye, Xuda">
<meta name="citation_author" content="Zhang, Zhihan">
<meta name="citation_pdf_url" content="${web}Paper/main.pdf">
<meta property="og:type" content="article"><meta property="og:title" content="${name}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${web}${t('','index-zh.html')}">
<link rel="canonical" href="${web}${t('','index-zh.html')}">
<link rel="alternate" hreflang="en" href="index.html"><link rel="alternate" hreflang="zh-CN" href="index-zh.html">
<link rel="icon" href="assets/icon.svg" type="image/svg+xml">
<link rel="stylesheet" href="assets/math.css"><link rel="stylesheet" href="assets/site.css">
<script defer src="assets/site.js"></script>
</head>
<body id="top"><a class="skip" href="#results">${t('Skip to the results','跳至主要结果')}</a>
<header>
 <div class="top">
   <a class="signature" href="https://xuda-ye.com/"><img src="assets/icon.svg" width="26" height="26" alt="">Xuda Ye</a>
   <div class="right"><a href="${github}">GitHub ↗</a>
   <a id="lang" lang="${t('zh-CN','en')}" hreflang="${t('zh-CN','en')}" href="${t('index-zh.html','index.html')}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20"/></svg>${t('中文','English')}</a></div>
 </div>
 <div class="hero">
   <div class="intro">
     <h1>${t('Deterministic Polynomial<br> Factorization over Finite Fields','有限域上多项式的<br>确定性分解')}</h1>
     <p class="author" lang="en"><a href="https://xuda-ye.com/">Xuda Ye</a><sup>1</sup>, Zhihan Zhang<sup>2</sup></p>
     <p class="affiliation"><sup>1</sup> ${t('Mathematics, Purdue University','普渡大学数学系')}<br><sup>2</sup> ${t('Computer Science and Operations Research, Université de Montréal','蒙特利尔大学计算机科学与运筹学系')}</p>
   </div>
   <figure class="example" aria-label="${exampleLabel}">
     <div class="poly">$X^4-5X^2+6$</div>
     <svg class="branches" preserveAspectRatio="none" viewBox="0 0 340 36" aria-hidden="true"><path d="M170 1 C170 24 85 6 85 34" class="a"/><path d="M170 1 C170 24 255 6 255 34" class="b"/></svg>
     <div class="pair"><span class="a">$X^2-2$</span><span class="b">$X^2-3$</span></div>
     <div class="pair stems"><span class="a"></span><span class="b"></span></div>
     <div id="factors" aria-live="polite">${examples}</div>
     <figcaption><label for="prime">${t('Modulo','模')}</label><select id="prime" aria-label="${t('Prime modulus','选择素数')}">${primes.map(p=>`<option>${p}</option>`).join('')}</select><span id="count" aria-live="polite"><b>4</b> ${t('distinct factors','个不同因子')}</span></figcaption>
   </figure>
 </div>
 <nav class="resources" aria-label="${t('Project resources','项目资料')}">
 ${nav('Paper/main.pdf',t('Paper','论文')+' <small>PDF · '+pages+' '+t('pages','页')+'</small>','<path d="M5 2h9l5 5v15H5zM14 2v6h5M9 12h6m-6 4h6"/>','primary')}
 ${nav(pp(),t('Proofs','分章证明'),'<path d="M2 4q5-2 10 1 5-3 10-1v16q-5-2-10 1-5-3-10-1zM12 5v16"/>')}
 ${nav(pp('dependencies'),t('Dependencies','依赖关系'),'<rect x="9" y="2" width="6" height="6" rx="1"/><path d="M12 8v4M5 15v-3h14v3"/><rect x="2" y="15" width="6" height="6" rx="1"/><rect x="16" y="15" width="6" height="6" rx="1"/>')}
 ${nav('#cite','BibTeX','<path d="M9 5H4v14h5M15 5h5v14h-5M12 8v8M8 12h8"/>')}
 </nav>
</header>
<main>
<section id="results">
  <div class="section-head"><h2>${t('Deterministic bit complexity','确定性位复杂度')}</h2><a href="${pp(theorem)}">${t('Theorem 1','定理 1')} →</a></div>
  <p>${t(String.raw`Under the <a href="${rh}">Riemann hypothesis for the specified Dedekind zeta functions</a>, the algorithm factors any nonzero dense polynomial over $\mathbb F_q$ in deterministic polynomial time. It returns the leading coefficient, the distinct monic irreducible factors and their multiplicities.`,String.raw`在<a href="${rh}">文中指定数域的 Dedekind ζ 函数满足黎曼假设</a>的条件下，算法在确定性多项式时间内分解 $\mathbb F_q$ 上任意非零稠密一元多项式，返回首项系数、全部不同的首一不可约因子及其重数。`)}</p>
  <p>${t(String.raw`Write $q=p^e$, $M=\lceil\log_2 p\rceil$ and $d=\max(2,\deg f)$. The bounds below hold for each fixed $\varepsilon>0$ and assume <a href="${mm}">uniform bilinear matrix multiplication</a> at exponents arbitrarily close to $9/4$ from above.`,String.raw`记 $q=p^e$，$M=\lceil\log_2 p\rceil$，$d=\max(2,\deg f)$。若<a href="${mm}">一致双线性矩阵乘法</a>的可用指数能从上方任意逼近 $9/4$，则对任意固定的 $\varepsilon>0$ 有以下最坏情形位复杂度上界。`)}</p>
  <div class="bounds">
    <article><div class="tag"><span>${t('Prime fields','素域')}</span><a href="${pdf(1)}">${t('Theorem 1','定理 1')} ↗</a></div>
      <h3>${t(String.raw`Factoring over $\mathbb F_p$`,String.raw`$\mathbb F_p$ 上的分解`)}</h3>
      <div class="formula">$$\widetilde O_\varepsilon\bigl(d^{6.1+\varepsilon}M+d^{6+\varepsilon}M^2\bigr)$$</div>
      <p>${t(String.raw`Here $e=1$. Each coefficient is a residue modulo $p$ represented by $M$ bits.`,String.raw`此时 $e=1$。每个系数都是模 $p$ 的剩余类，用 $M$ 位表示。`)}</p>
      <a class="jump" href="${pp('1_arithmetic/1_model')}">${t('Input and bit costs','输入与位费用')} →</a>
    </article>
    <article><div class="tag"><span>${t('General finite fields','一般有限域')}</span><a href="${pdf(19)}">${t('Section 19','第 19 节')} ↗</a></div>
      <h3>${t(String.raw`Factoring over $\mathbb F_{p^e}$`,String.raw`$\mathbb F_{p^e}$ 上的分解`)}</h3>
      <div class="formula general">$$\widetilde O_\varepsilon\bigl(d^{6.1+\varepsilon}eM+d^{6+\varepsilon}e^{1+\varepsilon}M^2\bigr)$$</div>
      <p>${t(String.raw`A monic irreducible polynomial of degree $e$ over $\mathbb F_p$ specifies the field. Its elements are given in the power basis.`,String.raw`由 $\mathbb F_p$ 上一个 $e$ 次首一不可约多项式指定扩域，域元素用幂基表示。`)}</p>
      <a class="jump" href="${pp(theorem)}">${t('Read the proof','阅读证明')} →</a>
    </article>
  </div>
  <p>${t(String.raw`Ordinary matrix multiplication already gives a polynomial bound. At $\omega=3$, replace $6.1$ by $778/115$. The second term keeps its degree exponent $6+\varepsilon$.`,String.raw`仅用普通矩阵乘法也能得到多项式时间上界。取 $\omega=3$ 时，将上式中的 $6.1$ 换成 $778/115$，第二项的次数指数仍为 $6+\varepsilon$。`)}</p>
  <details id="refined"><summary>${t('How the number of distinct factors enters the bound','不同因子的个数如何影响复杂度')}</summary>
  <p>${t(String.raw`If $f$ has $s\ge 1$ distinct irreducible factors, the <a href="${pp('1_arithmetic/3_reduction::lem::queries')}">reduction</a> asks for roots of split squarefree polynomials of total degree at most $2(s-1)$. Thus a high multiplicity need not increase the size of the root-finding problems. Write $r=\max(2,s)$.`,String.raw`若 $f$ 有 $s\ge 1$ 个不同的不可约因子，<a href="${pp('1_arithmetic/3_reduction::lem::queries')}">归约</a>产生的所有完全分裂无平方多项式求根问题的次数之和至多为 $2(s-1)$。高重数因此未必会增加求根规模。令 $r=\max(2,s)$。`)}</p>
  <p>${t(String.raw`For an available exponent $9/4<\omega\le 3$, set $\alpha(\omega)=61/10+(102/115)(\omega-9/4)$. The full bound is`,String.raw`给定可用指数 $9/4<\omega\le 3$，记 $\alpha(\omega)=61/10+(102/115)(\omega-9/4)$，完整的位复杂度上界为`)}</p>
  <div class="wide">$$\widetilde O_{\omega,\varepsilon}\!\left((d^4+r^{\alpha(\omega)+\varepsilon})eM+\bigl(r^{6+\varepsilon}e^{1+\varepsilon}+(de)^{1+\varepsilon}\bigr)M^2\right).$$</div>
  <div class="compact">$$\begin{aligned}\widetilde O_{\omega,\varepsilon}\Bigl(&(d^4+r^{\alpha(\omega)+\varepsilon})eM\\
     &{}+\bigl(r^{6+\varepsilon}e^{1+\varepsilon}+(de)^{1+\varepsilon}\bigr)M^2\Bigr).\end{aligned}$$</div>
  </details>
</section>
<section id="proofs">
  <div class="section-head"><h2>${t('Guide to the proof','证明导读')}</h2><a href="${pp()}">${t('Open Pseudo-Proofs','阅读分章证明')} →</a></div>
  <p>${t(`The paper has ${sections.length} sections. The proof reader groups the same argument into ${modules.length-1} modules and a bibliography. Select a section title for the PDF or follow a proof link to trace the dependencies of any of the ${entries} statements.`,`论文共 ${sections.length} 节。证明阅读页按 28 章组织 ${modules.length-1} 个正文模块，另附参考文献。点击节标题跳转到论文对应页，点击“证明”查看英文原文，并追踪 ${entries} 条陈述中任一条的引用和被引关系。`)}</p>
  <div class="chapters">${sections.map((s,i)=>`<div><a href="${pdf(i+1)}"><span>${s.num}</span>${t(s.heading,sectionNames[i])}</a><a href="${pp(i===0?theorem:s.first)}">${t('Proof','证明')} →</a></div>`).join('\n')}
    <div><a href="Paper/main.pdf#page=${pages}"><span>R</span>${t('References','参考文献')}</a><a href="${pp('references')}">${t('Sources','文献')} →</a></div>
  </div>
</section>
<section id="about">
  <div class="section-head"><h2>${t('About this draft','关于这份研究稿')}</h2><a href="mailto:ye481@purdue.edu">ye481@purdue.edu ↗</a></div>
  <p id="tang">${t(String.raw`<a href="${tang}">Qiyue Tang</a> obtained a deterministic polynomial-time bound for complete factorization over arbitrary finite fields. Tang reduces the problem to the prime field. Our <a href="${pp('1_arithmetic/3_reduction::lem::queries')}">reduction</a> keeps the root-finding queries over $\mathbb F_q$ and bounds their total degree in terms of the number of distinct factors. See <a href="${pp('references::ref::Tang')}">Tang’s Theorem 1.1 and Proposition 3.1</a>.`,String.raw`<a href="${tang}">Qiyue Tang</a> 已给出任意有限域上完全分解的确定性多项式时间上界。Tang 将问题归约到素域。本文的<a href="${pp('1_arithmetic/3_reduction::lem::queries')}">归约</a>在原域 $\mathbb F_q$ 上求根，并用不同不可约因子的个数控制所有求根问题的次数之和。参见 <a href="${pp('references::ref::Tang')}">Tang 的定理 1.1 和命题 3.1</a>。`)}</p>
  <p>${t(String.raw`This work was completed by <strong>GPT-6.3 Astra</strong>, entirely independently of <a href="${anth}">Anthropic’s work</a>. Their degree parameter $n$ is our $d$ for degrees at least three. Their bound under GRH is $d^{O(\log\log d)}(\log q)^{O(1)}$. Our polynomial bound uses the cyclic-cover approach of the <a href="${prior}">OpenAI prime-field preprint</a>.`,String.raw`本工作由 <strong>GPT-6.3 Astra</strong> 完成，与 <a href="${anth}">Anthropic 的工作</a>完全独立。对于次数至少为三的多项式，对方的次数参数 $n$ 对应本文的 $d$。他们在 GRH 下得到的界为 $d^{O(\log\log d)}(\log q)^{O(1)}$。本文采用 <a href="${prior}">OpenAI 素域分解预印本</a>中的循环覆盖方法，得到多项式时间上界。`)}</p>
  <p>${t(`We have paused formalization due to limited time and computing resources. The full complexity bound has yet to be formally verified. If you would like to check the argument or help with formalization, contact <a href="mailto:ye481@purdue.edu">ye481@purdue.edu</a>.`,`受时间和计算资源所限，形式化工作暂缓，完整的复杂度上界尚未完成形式化验证。有兴趣核查证明或参与形式化的读者请联系 <a href="mailto:ye481@purdue.edu">ye481@purdue.edu</a>。`)}</p>
</section>
<section id="cite">
  <div class="section-head"><h2>${t('Citation','引用')}</h2><a href="citation.bib" download>${t('Download BibTeX','下载 BibTeX')} ↓</a></div>
  <p lang="en">Xuda Ye and Zhihan Zhang. <cite>${title}</cite>. ${t('Research draft, December 2026.','研究稿，2026 年 12 月。')}</p>
  <div class="actions"><a href="${github}/tree/main/Paper">LaTeX ↗</a><a href="${github}/tree/main/Pseudo-Proofs">${t('Proof sources','证明源码')} ↗</a><a href="${pp('references')}">${t('References','参考文献')} →</a></div>
</section></main>
<footer><span lang="en">Xuda Ye · Zhihan Zhang</span><a href="${github}">GitHub ↗</a><a href="#top">${t("Back to top","返回顶部")} ↑</a></footer>
</body></html>`;
  return tex(output);
}
