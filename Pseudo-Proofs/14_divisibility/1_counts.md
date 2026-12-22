---
namespace: 14_divisibility/1_counts
imports:
  - ../6_four_points/2_rows.md
  - ../8_prime_indices/1_parameters.md
  - ../9_prime_parameters/5_exit.md
  - ../13_forms/6_quartic.md
---

# Comparing a parameter with a partner row

From now on assume [main](../8_prime_indices/1_parameters.md#8_prime_indices/1_parameters::def::main) with $m=2$. At every return restore [main_lower](../8_prime_indices/1_parameters.md#8_prime_indices/1_parameters::lem::main_lower) and use [prime_exit](../9_prime_parameters/5_exit.md#9_prime_parameters/5_exit::prop::prime_exit) and [small_exit](../13_forms/6_quartic.md#13_forms/6_quartic::prop::small_exit) if applicable. For brevity, use **main parameter** for a parameter just in the cell between $C$ and $D$, counted with its multiplicity in the list of colors. Each exceeds $n^H$ as in [main_lower](../8_prime_indices/1_parameters.md#8_prime_indices/1_parameters::lem::main_lower).

<a id="14_divisibility/1_counts::def::mismatch"></a>`def::mismatch` << [8_prime_indices/1_parameters::def::main](../8_prime_indices/1_parameters.md#8_prime_indices/1_parameters::def::main), [6_four_points/2_rows::def::cells](../6_four_points/2_rows.md#6_four_points/2_rows::def::cells)

**Definition (A missing factor).**
Take $F=C$ or $D$ of index $q=c$ or $b$, respectively. Let $t=n^U$ be a nonmultiple from $F$ to $F'$ and let the number of main parameters be $n^\rho$. A mismatch is a pair $(t,h)$ with $h$ a main parameter not dividing $t$. Write

$$
h=n^A,\qquad g=\gcd(t,h)=n^P,\qquad v=h/g=n^V .
$$

Here $U>2/3$ and $P=A-V$. At a return we first check all mismatches.

---

<a id="14_divisibility/1_counts::lem::mismatch_bounds"></a>`lem::mismatch_bounds` << [def::mismatch](#14_divisibility/1_counts::def::mismatch)

**Lemma (Sizes and multiplicities).**
For any such pair we have

$$
1<g<t,\quad U+y-A+2V\le1,\qquad V,\rho\le(1+x-y-U)/2<1/6.
$$

When cutting main colors we can charge $\rho$ for all repetitions, in addition to the source width.

**Proof.**

The mixed row has degree $qh$. Use [short_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::short_rows) and $h<a<t$ for the first bounds. By [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows),

$$
(t/g)q v\le n,\qquad
n^{2\rho}\le a\sum_{h'}1/h'\le a\sum_{h'} h'/\gcd(t,h')^2\le an/(tq),
$$

where $h'$ runs through the main list. Use $A\le x$ for the bound on $V$. The number of main colors strictly increases at every cut of such a color. Group the calls by dyadic intervals for this number, or sum its reciprocals. $\blacksquare$

---

<a id="14_divisibility/1_counts::lem::last_rows"></a>`lem::last_rows` << [def::mismatch](#14_divisibility/1_counts::def::mismatch)

**Lemma (Counting all nonmultiple cuts).**
Take any class of calls cutting a nonmultiple between the same two partners. Suppose $M$ nonmultiples occur there just before the last call of this class. Then the number of calls is

$$
\widetilde O\bigl(M(1+\sqrt n/q)\bigr).
$$

For any earlier call of the class, including the last one, the $M$ here satisfies

$$
M\le n^{1/3-\rho}.
$$

Thus in the exponents for a split of $t$ we may charge

$$
B=11/6-x-\rho
$$

for the source width and all repetitions combined, taking $\rho$ from a call with the most expensive single split. We can do this separately for the two costs.

**Proof.**

1. **Sets of descendants.** Map each cut row to the subset of the final $M$ nonmultiples that it contains. This subset is nonempty since degrees add. The subsets are disjoint or nested. There are at most $2M-1$ different ones. Indeed after adding all the singletons and the full set, the inclusion tree has at least two children per internal node.

   For a fixed subset the chosen rows form a decreasing chain. Group their degrees by dyadic intervals. At the last call in one interval the chosen row of degree $t_*$ has only siblings of degree $q w_i$ within the first row of the group. Any nonmultiple sibling would leave a final nonmultiple outside the fixed subset. Each earlier cut in the group accounts for at least one such sibling. As in [chain_count](../6_four_points/2_rows.md#6_four_points/2_rows::lem::chain_count),

   $$
   \sum_i w_i\le 2t_*/q,\qquad
   \sum_i1/w_i\le n/(q t_*)
   $$

   by [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows). Cauchy–Schwarz gives the first bound.

2. **The smallest parameter.** At the final call take the smallest main parameter $h_0$. The main list only grows in length, so $h_0\le a n^{-\rho}$ using any of the indicated calls. Compare $qh_0$ with all final nonmultiples by [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows). Since each gcd is at most $h_0$,

   $$
   M n^{2/3}\le\sum_{t'} t'\le nh_0/q\le n^{1-\rho}.
   $$

   Now $1+\sqrt n/q\le2 n^{1/2-x}$ and the source width is at most $n$, giving $B$. $\blacksquare$
