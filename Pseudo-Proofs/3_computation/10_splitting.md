---
namespace: 3_computation/10_splitting
imports:
  - ../1_arithmetic/1_model.md
  - ../1_arithmetic/3_reduction.md
  - ../1_arithmetic/4_products.md
  - ../1_arithmetic/5_powers.md
  - ../1_arithmetic/6_fields.md
  - ../1_arithmetic/7_descent.md
  - ../1_arithmetic/8_tournaments.md
  - ../2_geometry/1_cover.md
  - ../2_geometry/2_labels.md
  - ../2_geometry/4_two_levels.md
  - ../2_geometry/5_sections.md
  - 2_ideals.md
  - 3_divisors.md
  - 4_division.md
  - 6_support.md
  - 7_sum.md
  - 8_avoidance.md
  - 9_evaluation.md
---

# Cost of a proper split

Assume the table of [field_table](../1_arithmetic/6_fields.md#1_arithmetic/6_fields::lem::field_table) is available and $q>C d^3$ with the grid constant of the divisor operations. In the final bounds $w$ is $e$ times the outer width of copies of $F$ and the working extension degree is charged explicitly.

<a id="3_computation/10_splitting::def::avoidance_grid"></a>`def::avoidance_grid` << [1_arithmetic/1_model::def::input](../1_arithmetic/1_model.md#1_arithmetic/1_model::def::input)

**Definition (Grid size).**
Use any fixed $C$ large enough for all scalar grids in [ideal_operations](2_ideals.md#3_computation/2_ideals::lem::ideal_operations), [generators](2_ideals.md#3_computation/2_ideals::lem::generators), [branch_section](3_divisors.md#3_computation/3_divisors::lem::branch_section) and [complement](8_avoidance.md#3_computation/8_avoidance::lem::complement). The estimates there show that one absolute choice suffices. The small-field enumeration in [enumeration](../1_arithmetic/3_reduction.md#1_arithmetic/3_reduction::lem::enumeration) uses this same constant.

---

<a id="3_computation/10_splitting::lem::sum_tests"></a>`lem::sum_tests` << [2_geometry/1_cover::def::cover](../2_geometry/1_cover.md#2_geometry/1_cover::def::cover), [2_geometry/1_cover::def::chain](../2_geometry/1_cover.md#2_geometry/1_cover::def::chain), [2_geometry/2_labels::def::lattice](../2_geometry/2_labels.md#2_geometry/2_labels::def::lattice), [2_geometry/5_sections::def::short](../2_geometry/5_sections.md#2_geometry/5_sections::def::short), [3_computation/6_support::def::cost](6_support.md#3_computation/6_support::def::cost), [1_arithmetic/5_powers::def::primary](../1_arithmetic/5_powers.md#1_arithmetic/5_powers::def::primary), [1_arithmetic/1_model::as::multiplication](../1_arithmetic/1_model.md#1_arithmetic/1_model::as::multiplication)

**Lemma (Implementing the label tests).**
Let chains of short divisors be supplied to level $j\le1+a(\ell-1)$, where $a=v_\ell(s)$. Assume primary data at $\ell$ in the working field. Counting this field in the coefficient dimension, all tests of [total](../2_geometry/2_labels.md#2_geometry/2_labels::lem::total), up to and including a possible split of an index or earlier variable, cost

$$
(\ell^{2\omega+1}s^2,\ell s^2).
$$

**Proof.**

1. **Sum classes.** At level $j$ compute a single normalized sum by [ideal_sum](7_sum.md#3_computation/7_sum::prop::ideal_sum). If its calculation splits the index or an earlier variable, return that split immediately. Descend by $\lambda$ and normalize by [short_operations](3_divisors.md#3_computation/3_divisors::lem::short_operations). This gives representatives $D_t$ of all $d_t$, since the chain equations hold on classes. They have zero coefficients at every $P_i$.

2. **Infinity terms.** Put $b=a(\ell-1)$. Represent $W_t$ as $V_t+\operatorname{div}r_t$ with $V_t$ short, storing only the values of the unit $r_t$ at the branch points. Start with $\eta$ and use [lattice](../2_geometry/2_labels.md#2_geometry/2_labels::def::lattice) to compute $W_b$, then descend by $\lambda$. For the factor $1+\cdots+\sigma^{h-1}$ use the identity

   $$
   \sum_{i<2h}\sigma^i=(1+\sigma^h)\sum_{i<h}\sigma^i
   $$

   and append a last term for odd lengths. Binary operations on short representatives give the correcting functions by [short_operations](3_divisors.md#3_computation/3_divisors::lem::short_operations). Specifically, if an addition replaces $V+V'$ by $V+V'+\operatorname{div}u$, the new correction is $rr'/u$. Conjugation leaves the values of units unchanged at each fixed branch point. The initial normalization of $\eta$ has the same unit property. Thus $\widetilde O(\ell)$ short operations suffice without expanding large infinity coefficients.

3. **Labels.** At a reached test find $f$ with divisor $\lambda D_t-V_{t-1}$ by [Riemann_Roch](3_divisors.md#3_computation/3_divisors::lem::Riemann_Roch) applied to $V_{t-1}-\lambda D_t$. Use $h=f/r_{t-1}$ at the branch points. Its $\ell$th power there is a common scalar. Read that scalar as the constant coordinate, find a root by [choices](../1_arithmetic/5_powers.md#1_arithmetic/5_powers::lem::choices) in the working field, and try its $\ell$ multiples by roots of unity by [masks](../1_arithmetic/4_products.md#1_arithmetic/4_products::lem::masks). Since $D_t$ has no branch support these tests give the labels. There are $\widetilde O(\ell)$ scalar root calls, costing at most $(0,\ell^3)$, within the bound. The remaining costs follow from $\omega+3\le2\omega+1$ and $\ell\le s$. $\blacksquare$

---

<a id="3_computation/10_splitting::prop::split_cost"></a>`prop::split_cost` << [1_arithmetic/3_reduction::def::query](../1_arithmetic/3_reduction.md#1_arithmetic/3_reduction::def::query), [1_arithmetic/4_products::def::family](../1_arithmetic/4_products.md#1_arithmetic/4_products::def::family), [2_geometry/1_cover::def::cover](../2_geometry/1_cover.md#2_geometry/1_cover::def::cover), [3_computation/6_support::def::cost](6_support.md#3_computation/6_support::def::cost), [def::avoidance_grid](#3_computation/10_splitting::def::avoidance_grid), [1_arithmetic/5_powers::def::primary](../1_arithmetic/5_powers.md#1_arithmetic/5_powers::def::primary), [1_arithmetic/1_model::as::multiplication](../1_arithmetic/1_model.md#1_arithmetic/1_model::as::multiplication), [1_arithmetic/1_model::as::RH](../1_arithmetic/1_model.md#1_arithmetic/1_model::as::RH)

**Proposition (Proper split by a divisor of the size).**
Let $1<s\le r$ be odd and $p\nmid s$. For an odd prime $\ell\mid s$ put $a=v_\ell(s)$ and $f=[F(\zeta_\ell):F]$. Assume the table is prepared and the large-grid condition holds. One proper split, possibly interrupted by a proper split of a preceding variable, has either of the following costs.

1. For $L=f\ell^a$ the cost is $(Ls^2\ell^{2\omega+1},Ls^2\ell)$.
2. If $\ell^2\le s$, for $L=f\ell^{\lceil a/2\rceil}$ the cost is $(L(s^2\ell^{2\omega+1}+s^3\ell),Ls^2\ell)$.

**Proof.**

1. **Full chain.** Use [rationality](../2_geometry/1_cover.md#2_geometry/1_cover::lem::rationality) to length $1+a(\ell-1)$. For each of $\widetilde O(\ell)$ steps use [class_cost](4_division.md#3_computation/4_division::prop::class_cost) over all $s$ indices. To form the root of $G\bmod P$ in [sections](../2_geometry/5_sections.md#2_geometry/5_sections::def::sections) the second variable is an independent root and the argument is a unit. The last field step has degree $\ell$ by [field_table](../1_arithmetic/6_fields.md#1_arithmetic/6_fields::lem::field_table), grouping the powers of the binomial generator by residue modulo $\ell$. The lower generator is its $\ell$th power. Use [descent](../1_arithmetic/7_descent.md#1_arithmetic/7_descent::lem::descent) on width $s^2$. All these roots together cost $(L\ell^3s^2,L\ell s^2)$.

   The division costs, starting representatives and [sum_tests](#3_computation/10_splitting::lem::sum_tests) give the stated pair. All branch tests involving a single index use [tests](../1_arithmetic/4_products.md#1_arithmetic/4_products::lem::tests) or [masks](../1_arithmetic/4_products.md#1_arithmetic/4_products::lem::masks). The simultaneous operation with two indices uses coordinate formulas. By [total](../2_geometry/2_labels.md#2_geometry/2_labels::lem::total) one test splits, and [extension](../1_arithmetic/4_products.md#1_arithmetic/4_products::lem::extension) returns a factor over the original base.

2. **Complementary levels.** Use the shorter length in [two_levels](../2_geometry/4_two_levels.md#2_geometry/4_two_levels::prop::two_levels). The same binomial descent and division bounds hold with the smaller $L$. If the sum tests do not split, apply [evaluation_cost](9_evaluation.md#3_computation/9_evaluation::prop::evaluation_cost). The additional size $L\ell^4s^2$ is absorbed since $4<2\omega+1$. No further extension is needed. $\blacksquare$

---

<a id="3_computation/10_splitting::lem::local_bounds"></a>`lem::local_bounds` << [3_computation/6_support::def::cost](6_support.md#3_computation/6_support::def::cost), [1_arithmetic/3_reduction::def::query](../1_arithmetic/3_reduction.md#1_arithmetic/3_reduction::def::query), [1_arithmetic/4_products::def::family](../1_arithmetic/4_products.md#1_arithmetic/4_products::def::family), [def::avoidance_grid](#3_computation/10_splitting::def::avoidance_grid), [1_arithmetic/1_model::as::multiplication](../1_arithmetic/1_model.md#1_arithmetic/1_model::as::multiplication), [1_arithmetic/1_model::as::RH](../1_arithmetic/1_model.md#1_arithmetic/1_model::as::RH)

**Lemma (Numerical bounds).**
Use the following reference charges for a single split with $2\le s\le r$ and the field table and large grid available. The columns give exponents of $s$, with the ordinary charge evaluated at the reference value $9/4$. Keep the chosen prime and the first term of [split_cost](#3_computation/10_splitting::prop::split_cost) in the calculation. At exponent $\omega$ that term acquires the factor $\ell^{2(\omega-9/4)}$. The second ordinary term and the Frobenius charge stay fixed. Count prime factors with multiplicity.

| Factorization of $s$ | Ordinary | Frobenius |
| --- | --- | --- |
| Any $s\ge2$ | $19/2$ | $5$ |
| Composite | $23/4$ | $7/2$ |
| At least three prime factors, at least two distinct | $9/2$ | $3$ |
| Prime power of exponent at least three | $29/6$ | $10/3$ |

**Proof.**

Even sizes use [orientation](../1_arithmetic/8_tournaments.md#1_arithmetic/8_tournaments::lem::orientation) and multiples of $p$ use [characteristic](../1_arithmetic/4_products.md#1_arithmetic/4_products::lem::characteristic). Otherwise take the smallest prime factor $\ell$. Insert $9/4$ in the ordinary exponent for the reference charges. For a prime use part 1 of [split_cost](#3_computation/10_splitting::prop::split_cost) with $L\le s^2$. For composites use part 2. Then $\ell\le\sqrt s$ and $L\le s$, also when $a=1$. These give $2+1+11/4=23/4$ and $2+1+1/2=7/2$.

In the third row, if $a\le2$ then $L\le\ell^2$ and $\ell\le s^{1/3}$. If $a\ge3$ then $\ell\le s^{1/(a+1)}$. With $i=\lceil a/2\rceil$ the ordinary exponents to check in this latter case are

$$
2+\frac{13/2+i}{a+1},\qquad 3+\frac{2+i}{a+1}.
$$

The Frobenius exponent is $2+(2+i)/(a+1)$. They fit the table by $i\le(a+1)/2$ and $a\ge3$. For the last row replace $a+1$ in the denominators by $a$. The maxima occur at $a=3$, giving $29/6,13/3,10/3$ respectively. $\blacksquare$
