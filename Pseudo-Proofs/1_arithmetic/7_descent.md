---
namespace: 1_arithmetic/7_descent
imports:
  - 1_model.md
  - 2_substitution.md
  - 4_products.md
  - 5_powers.md
---

# Descent through the last field extension

We treat an odd prime $\ell\ne p$. All field degrees in the towers<sup>[tower](1_model.md#1_arithmetic/1_model::def::tower)</sup> are polynomially bounded in the input parameters.

<a id="1_arithmetic/7_descent::lem::one_denominator"></a>`lem::one_denominator` << [1_arithmetic/1_model::def::tower](1_model.md#1_arithmetic/1_model::def::tower), [1_arithmetic/1_model::def::time](1_model.md#1_arithmetic/1_model::def::time)

**Lemma (A single division in the exponent).**
For a polynomially bounded integer $h\ge1$ with $\ell\mid p^h-1$, on a tower of absolute dimension $w$ one can compute $x^{(p^h-1)/\ell}$ in

$$
\widetilde O_\delta\bigl(w^{1+\delta}M^2+\ell wM\bigr)\quad\text{bits}.
$$

**Proof.**

Let $f$ be the order of $p$ modulo $\ell$, write $p=c\ell+u$ with $1\le u<\ell$, and put $D_j=\sum_{i<j}p^i u^{j-1-i}$. Then

$$
D_{j+k}=u^kD_j+p^jD_k,\qquad
\frac{p^h-1}{\ell}=\Bigl(cD_f+\frac{u^f-1}{\ell}\Bigr)S_{h/f}(p^f).
$$

Compute the power for $D_f$ by doubling from $D_1=1$ using [Frobenius](2_substitution.md#1_arithmetic/2_substitution::lem::Frobenius). The exponents $u^k$ for $k\le f$ and $(u^f-1)/\ell$ have $O(\ell\log(2\ell))$ bits. Use binary powering for these and for $c$, then [sums](2_substitution.md#1_arithmetic/2_substitution::lem::sums) for the last factor. $\blacksquare$

---

<a id="1_arithmetic/7_descent::lem::descent"></a>`lem::descent` << [1_arithmetic/4_products::def::family](4_products.md#1_arithmetic/4_products::def::family), [1_arithmetic/5_powers::def::primary](5_powers.md#1_arithmetic/5_powers::def::primary), [1_arithmetic/1_model::def::time](1_model.md#1_arithmetic/1_model::def::time)

**Lemma (Roots in a binomial extension).**
Let $K_0$ have order $Q=p^h\equiv1\bmod\ell$ and have primary data at $\ell$. Let $K=K_0[t]$ with $t^\ell=b$ irreducible. Take a family of copies of $K$ defined by split variables over $K_0$ of total width at least $\ell$. For a unit $y$ which is everywhere an $\ell$th power in $K$, a root can be found in

$$
\widetilde O_\delta\bigl(w^{1+\delta}M^2+\ell^2wM\bigr)\quad\text{bits}
$$

with $w$ the absolute dimension including $K$ and all variables. Equal inputs in two components give equal outputs.

**Proof.**

1. **Trace.** Put $\tau x=x^Q$. On the power basis this scales $t$ by $b^{(Q-1)/\ell}$ and fixes the split variables. Use [one_denominator](#1_arithmetic/7_descent::lem::one_denominator) to compute this scalar and $a=y^{(Q-1)/\ell}$. For any root $z$ in one component one has $a=\tau(z)/z$. Compute for $0\le j<\ell$

   $$
   v_j=\sum_{i<\ell}\Bigl(\prod_{\nu<i}\tau^\nu(a^{-1})\Bigr)\tau^i(t^j)
       =z\operatorname{Tr}_{K/K_0}(t^j/z).
   $$

   The trace pairing is nondegenerate. At every coordinate at least one $v_j$ is nonzero. For the norm $B_j=\prod_{i<\ell}\tau^i(v_j)$ compute the indicator $E_j=B_j^{Q-1}$ in the smaller algebra. Put

   $$
   v=\sum_{j<\ell}v_jE_j\prod_{i<j}(1-E_i).
   $$

   This chooses the first nonzero value. Thus $y/v^\ell=(z/v)^\ell$ is a promised power in $K_0$. Apply [choices](5_powers.md#1_arithmetic/5_powers::lem::choices) there and multiply the answer by $v$.

2. **Cost.** Use at most $O(\ell^2)$ products and diagonal scalings in the full algebra. Unit inverses in copies of a field of order $p^m$ use the exponent $p^m-2=(p-2)+(p-1)p S_{m-1}(p)$ and [sums](2_substitution.md#1_arithmetic/2_substitution::lem::sums). Each of the $\ell$ indicators uses $(p-1)S_h(p)$ in absolute dimension $w/\ell$. The width condition gives $\ell h\le w/\ell$, so the root calculation in the smaller field also fits the first term. All choices use common data and fixed coordinatewise formulas. $\blacksquare$
