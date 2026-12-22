# Deterministic Polynomial Factorization over Finite Fields

**Xuda Ye** · **Zhihan Zhang**<br>
December 2026 · Research draft

[Project page](https://xuda-ye-math.github.io/Polynomial-Field-Factor/) · [中文主页](https://xuda-ye-math.github.io/Polynomial-Field-Factor/index-zh.html) · [Paper (PDF)](Paper/main.pdf) · [LaTeX source](Paper/main.tex) · [Interactive proofs](https://xuda-ye-math.github.io/Polynomial-Field-Factor/Pseudo-Proofs/dependencies.html) · [Theorem 1](https://xuda-ye-math.github.io/Polynomial-Field-Factor/Pseudo-Proofs/dependencies.html#28_factorization/3_main::thm::factorization) · [Proof guide](Pseudo-Proofs/README.md) · [BibTeX](citation.bib)

[English](#english) · [中文](#中文)

## English

This work was completed by **GPT-6.3 Astra**, entirely independently of [Anthropic’s work on polynomial factorization](https://github.com/anthropics/crypto-notes/tree/main/notes/000182-polynomial-factoring-under-grh).

**Formalization is on hold** due to limited time and computing resources. We welcome readers interested in checking the proof or contributing to a formalization. Please contact [ye481@purdue.edu](mailto:ye481@purdue.edu).

### Main result

Under the Riemann hypothesis for the [specified Dedekind zeta functions](Paper/sections/01-introduction.tex), the paper gives a deterministic polynomial-time algorithm for factoring a nonzero dense univariate polynomial over any finite field. It returns the leading coefficient and all distinct monic irreducible factors with their multiplicities.

Write $q=p^e$, $M=\lceil\log_2 p\rceil$ and $d=\max(2,\deg f)$. The field is given in a power basis over $\mathbb F_p$. For every fixed $\varepsilon>0$, the worst-case bit cost is

$$
\widetilde O_{\omega,\varepsilon}\left(
d^{\alpha(\omega)+\varepsilon}eM+
d^{6+\varepsilon}e^{1+\varepsilon}M^2
\right),
\qquad
\alpha(\omega)=\frac{61}{10}+\frac{102}{115}\left(\omega-\frac94\right).
$$

Ordinary matrix multiplication gives $\omega=3$ and $\alpha(3)=778/115$. If uniform bilinear matrix multiplication is available at exponents arbitrarily close to $9/4$ from above, the first degree exponent becomes $6.1+\varepsilon$.

The [reduction](Paper/sections/02-reduction.tex) shows why the number of distinct factors matters. For an input with $s$ distinct irreducible factors, the algorithm asks for roots of split squarefree polynomials of total degree at most $2(s-1)$ when $s\ge 1$. Large multiplicities therefore need not make the root-finding problems larger. [Section 19](Paper/sections/19-cost.tex) gives the resulting bound in terms of both $d$ and $s$.

## 中文

**有限域上多项式的确定性分解**

本工作由 **GPT-6.3 Astra** 完成，与 [Anthropic 关于有限域多项式分解的工作](https://github.com/anthropics/crypto-notes/tree/main/notes/000182-polynomial-factoring-under-grh)完全独立。

**受时间和计算资源所限，形式化工作暂缓。** 欢迎有兴趣核查证明或参与形式化的读者联系 [ye481@purdue.edu](mailto:ye481@purdue.edu)。

### 主要结果

在[文中指定的数域](Paper/sections/01-introduction.tex)的 Dedekind ζ 函数满足黎曼假设的条件下，本文给出任意有限域上非零稠密一元多项式的确定性多项式时间分解算法。算法返回首项系数、全部不同的首一不可约因子及其重数。

上式中，$d$ 为输入次数与 2 的较大值，$e$ 为有限域在素域上的扩张次数，$M$ 为 $\lceil\log_2 p\rceil$。使用普通矩阵乘法即可得到 $\alpha(3)=778/115$。若一致双线性矩阵乘法的可用指数能从上方任意逼近 $9/4$，第一项的次数指数可降至 $6.1+\varepsilon$。

[第 2 节](Paper/sections/02-reduction.tex)将分解归约为完全分裂的无平方多项式求根。若输入有 $s\ge 1$ 个不同的不可约因子，所有求根问题的次数之和至多为 $2(s-1)$。因此，即使输入中有高重数因子，求根规模仍可由不同因子的个数控制。[第 19 节](Paper/sections/19-cost.tex)给出同时依赖次数和因子个数的精细上界。
