---
namespace: 28_factorization/3_main
imports:
  - ../1_arithmetic/1_model.md
  - ../1_arithmetic/3_reduction.md
  - ../1_arithmetic/6_fields.md
  - ../1_arithmetic/8_tournaments.md
  - ../3_computation/6_support.md
  - ../3_computation/10_splitting.md
  - 2_split.md
---

# Deterministic factorization over a finite field

The degree of the polynomial controls the reduction to split queries. The number of distinct irreducible factors controls their total size.

<a id="28_factorization/3_main::thm::factorization"></a>`thm::factorization` << [1_arithmetic/1_model::def::input](../1_arithmetic/1_model.md#1_arithmetic/1_model::def::input), [1_arithmetic/1_model::def::time](../1_arithmetic/1_model.md#1_arithmetic/1_model::def::time), [1_arithmetic/1_model::as::RH](../1_arithmetic/1_model.md#1_arithmetic/1_model::as::RH), [1_arithmetic/1_model::as::multiplication](../1_arithmetic/1_model.md#1_arithmetic/1_model::as::multiplication)

**Theorem (Complete factorization).**
Let $F=\mathbb F_p[Z]/(b)$ with $b$ given monic irreducible of degree $e$, and let $g\in F[X]$ be nonzero and dense. Write

$$
M=\lceil\log_2 p\rceil,\quad d=\max(2,\deg g),\quad
r=\max(2,\#\{\text{distinct monic irreducible factors of }g\}).
$$

Fix $\omega>\frac94$ with $\omega\le3$ and write

$$
\alpha(\omega)=\frac{61}{10}+\frac{102}{115}\left(\omega-\frac94\right).
$$

Assume [RH](../1_arithmetic/1_model.md#1_arithmetic/1_model::as::RH) for the indicated Dedekind zeta functions and [multiplication](../1_arithmetic/1_model.md#1_arithmetic/1_model::as::multiplication) for constructive matrix multiplication at exponent $\omega$. For every fixed $\epsilon>0$ a deterministic algorithm returns the leading coefficient of $g$, all its distinct monic irreducible factors and their multiplicities in

$$
\widetilde O_{\omega,\epsilon}\!\Bigl(
 (d^4+r^{\alpha(\omega)+\epsilon})\,eM+
 \bigl(r^{6+\epsilon}e^{1+\epsilon}+(de)^{1+\epsilon}\bigr)M^2
\Bigr)
$$

bit operations. In particular, using $r\le d$ gives

$$
\widetilde O_{\omega,\epsilon}\bigl(d^{\alpha(\omega)+\epsilon}eM+d^{6+\epsilon}e^{1+\epsilon}M^2\bigr).
$$

At $\omega=3$ the first exponent is $778/115+\epsilon$. If the multiplication hypothesis holds for exponents arbitrarily close to $\frac94$ from above, both bounds hold with $\alpha(\omega)$ replaced by $61/10$.

**Proof.**

1. **Preparation.** A constant needs only its leading coefficient. Otherwise use [queries](../1_arithmetic/3_reduction.md#1_arithmetic/3_reduction::lem::queries). The dimension of the fixed algebra gives the number of distinct irreducible factors, so we know $r$ before solving a query. Each query has size at most $r$, and their sizes sum to at most $2r$. For any fixed $\delta>0$ the reduction and reconstruction cost

   $$
   \widetilde O_{\omega,\delta}\bigl(d^4eM+(de)^{1+\delta}M^2\bigr).
   $$

   If $q\le C d^3$ use [enumeration](../1_arithmetic/3_reduction.md#1_arithmetic/3_reduction::lem::enumeration) with the constant of [avoidance_grid](../3_computation/10_splitting.md#3_computation/10_splitting::def::avoidance_grid). Otherwise prepare [field_table](../1_arithmetic/6_fields.md#1_arithmetic/6_fields::lem::field_table) once at cost $\widetilde O_{\omega,\delta}(r^5 e^{1+\delta}M^2)$.

2. **Solving the queries.** By [proper_split](2_split.md#28_factorization/2_split::prop::proper_split) and [cost](../3_computation/6_support.md#3_computation/6_support::def::cost) with initial width one, a regular node of size $n>1$ needs at most

   $$
   \widetilde O_{\omega,\delta}\bigl((e n^{\alpha(\omega)})^{1+\delta}M+(e n^6)^{1+\delta}M^2\bigr)
   $$

   bit operations for a proper split. Use [balance](../1_arithmetic/8_tournaments.md#1_arithmetic/8_tournaments::lem::balance) to obtain all the roots. The bound divided by $n^2$ is nondecreasing, using one common logarithmic factor for all nodes.

   At query size $N$ its extra term $N(eN^2)^{1+\delta}M^2$ is absorbed by $(eN^6)^{1+\delta}M^2$. For each exponent $t\ge1$ the query sizes satisfy

   $$
   \sum N^t\le r^{t-1}\sum N\le 2r^t.
   $$

   Including the common table gives

   $$
   \widetilde O_{\omega,\delta}\bigl((e r^{\alpha(\omega)})^{1+\delta}M+(e r^6)^{1+\delta}M^2\bigr).
   $$

3. **The extension degree.** It suffices to consider $0<\epsilon\le1$. Take $\delta=\epsilon^2/32$. Since $6\delta\le\epsilon$, the terms with $M^2$ fit. For the ordinary term use

   $$
   (er^{\alpha(\omega)})^{1+\delta}
   \le (er^{\alpha(\omega)+\epsilon})^{1-\epsilon/32}
   (e^{1+\epsilon}r^{6+\epsilon})^{\epsilon/32}.
   $$

   The powers of $e$ agree. Since $\alpha(\omega)\le7$, the exponent of $r$ on the right is at least $\alpha(\omega)+31\epsilon/32$, and the left adds at most $7\delta$ to $\alpha(\omega)$. The weighted geometric mean is at most the larger of its two arguments. Multiply by $M$ and use $M\le M^2$.

   This proves the first bound. The second follows from $r\le d$.

4. **Approaching the lower endpoint.** Given $\epsilon>0$, choose an available $\omega$ with $0<\omega-\frac94<\min\{\epsilon/2,1/2\}$ before reading the input. Apply the bound with allowance $\epsilon/2$. Since $102/115<1$,

   $$
   \alpha(\omega)+\epsilon/2\le61/10+\epsilon .
   $$

   The two other exponents use only $\epsilon/2$ of the allowance. The same program therefore gives the limiting bounds. $\blacksquare$
