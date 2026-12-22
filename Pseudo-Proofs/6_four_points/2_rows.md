---
namespace: 6_four_points/2_rows
imports:
  - ../3_computation/10_splitting.md
  - ../4_relations/5_estimates.md
  - ../4_relations/6_entry.md
  - 1_restarts.md
---

# Costs within a stage

Use [stage_cost](1_restarts.md#6_four_points/1_restarts::lem::stage_cost) and retain all previous refinements. At a fixed stage a successful row split either increases the number of colors in the cell or gives an exit. We give estimates for cumulative costs, including returns to a cell.

<a id="6_four_points/2_rows::def::cells"></a>`def::cells` << [6_four_points/1_restarts::def::stage](1_restarts.md#6_four_points/1_restarts::def::stage)

**Definition (Mixed cells and equal sizes).**
A set of index $q$ has size $T_q=P/q$. In a mixed cell, between indices $q,r$ with remaining index $s$, the forward and reverse degrees are $qh,rh$, respectively, for a positive integer $h$ called the parameter. In a cell between sets of the same index the two degrees are equal. We call rows from such a set whose degree is not divisible by $q$ **nonmultiples** when the index is clear.

---

<a id="6_four_points/2_rows::lem::mixed_rows"></a>`lem::mixed_rows` << [def::cells](#6_four_points/2_rows::def::cells)

**Lemma (Parameters).**
Each mixed cell has at least two colors, the parameters are odd and sum to $s$. Hence they have gcd one when $s$ is prime. A refinement partitions an old parameter additively. Fix a point of the source set and one row of size $t$ there. For any family of other distinct rows at this point, of sizes $t_i$, we have

$$
\sum_i\frac{t t_i}{\gcd(t,t_i)^2}\le 2n ,
$$

with the stronger bound $n$ for $m=2$.

**Proof.**

The size equations follow from equal color counts in the two directions and coprimality of $q,r$. Every global nonidentity color occurs on a mixed cell. Indeed the error in density from [bessel](../4_relations/5_estimates.md#4_relations/5_estimates::lem::bessel) is at most $\sqrt n/G=o(k/n)$ since $\gamma>1/2+13/115$. Oddness follows from [stage_cost](1_restarts.md#6_four_points/1_restarts::lem::stage_cost). The simultaneous bound is [rows](../4_relations/5_estimates.md#4_relations/5_estimates::lem::rows) and [bessel](../4_relations/5_estimates.md#4_relations/5_estimates::lem::bessel) at a point of the source set. $\blacksquare$

---

<a id="6_four_points/2_rows::lem::short_rows"></a>`lem::short_rows` << [def::cells](#6_four_points/2_rows::def::cells), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (Lower bounds for selected rows).**
Choose a pair of partners per index by [stage_cost](1_restarts.md#6_four_points/1_restarts::lem::stage_cost), six sets in all. Within the local budget the following conditions can be maintained.

1. In cells with both ends among the six sets all rows have size greater than $\sqrt{2n}$. From any fixed bounded number of sets to all sets of their respective indices one may require the same of all nonmatching rows. One may also impose this on nonmatching rows from every set to a bounded number of targets.
2. In cells with both ends among the six sets all rows have size greater than $n^\kappa$ with $\kappa=62/115$, and none is a prime power.

**Proof.**

1. **Following descendants.** Within a chosen ordered cell take the smallest nonmatching row below or at the specified threshold and use a smaller call. Unless a matching is created or the stage ends, a smallest child at most halves the size. A first matching leaves another nonempty part of the split row. Following a second chain would give another matching and hence an exit. Thus every cell tested in a given direction requires only $O(\log n)$ calls. If a smaller matching appears before a call, only the second chain may be needed. A cell with a matching can only have equal set sizes.

   A call on $t$ carries the extra source width $T_q$. A fixed source times the number of targets of its size is at most $n$. For boundedly many targets the source widths sum to $O(n)$. Thus the first tests have exponents $(1+6.1/2,1+6/2)$.

2. **Composite rows.** Within the six sets all distinct rows at a source share a prime factor by [mixed_rows](#6_four_points/2_rows::lem::mixed_rows). Their gcd is one, since the internal and partner totals differ by one and neither has a matching. Hence there is no prime power among them. Split any remaining small row there by [local_bounds](../3_computation/10_splitting.md#3_computation/10_splitting::lem::local_bounds), always following a smallest child, restoring the earlier tests first. The exponents are $1+5.75\kappa=4.1$ and $1+3.5\kappa<3$. $\blacksquare$

---

<a id="6_four_points/2_rows::lem::chain_count"></a>`lem::chain_count` << [def::cells](#6_four_points/2_rows::def::cells)

**Lemma (Following nonmultiples).**
Let $q$ be prime. Fix a cell between sets of index $q$, possibly internal. In states with no off-diagonal matching in the cell, consider cuts to eliminate all nonmultiples of size at most a fixed bound $B$. One can follow a smallest nonmultiple descendant for this test, even if it is only used on some returns. The number of such cuts per cell is

$$
\widetilde O(1+\sqrt n/q),
$$

up to an exit or appearance of a matching there. The same bound applies to following a single nonmultiple without the size restriction.

**Proof.**

Keep the first selected row. At any later qualifying return take a smallest nonmultiple among its descendants. There is always one since degrees add. After a split the minimum strictly decreases, even with intervening refinements. It remains within the bound. Upon entering a lower dyadic interval take the selected row there as the new parent. This is a test for all rows under the bound since one eligible parent always suffices to continue as long as such states recur.

In an interval $[A,2A)$ consider the first and last cuts. Just before the last, only one nonmultiple remains within the parent. Two would force the smaller below $A$. Write its degree as $t$ and those of all its siblings at this return as $q d_i$. Every earlier cut here contributed a further part, since all refinements persist. Now

$$
\sum_i d_i\le 2A/q,\qquad
\sum_i 1/d_i\le 2n/(qt)
$$

by [mixed_rows](#6_four_points/2_rows::lem::mixed_rows), since $\gcd(t,qd_i)\le d_i$. Cauchy–Schwarz bounds the sibling count by $2\sqrt n/q$. Sum over the intervals. $\blacksquare$

---

<a id="6_four_points/2_rows::lem::power_cost"></a>`lem::power_cost` << [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (Rows with at least four factors).**
When a degree $t=n^U$ has at least four prime factors and is not a prime power, one split costs exponents at most $(4.125U,3U)$ before the source width.

**Proof.**

Use the smallest prime factor in part 2 of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors). Write $l$ for its logarithm, $j$ for its multiplicity and $i=\lceil j/2\rceil$. Then $l\le U/4$ and $il\le U/2$ since $jl\le U-l$. Thus $2U+(6.5+i)l\le4.125U$ and $3U+(2+i)l\le4U$. $\blacksquare$
