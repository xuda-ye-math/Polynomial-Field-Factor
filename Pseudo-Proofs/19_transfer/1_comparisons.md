---
namespace: 19_transfer/1_comparisons
imports:
  - ../4_relations/6_entry.md
  - ../6_four_points/2_rows.md
  - ../14_divisibility/4_exit.md
  - ../15_mixed/1_tracking.md
  - ../15_mixed/2_other_rows.md
  - ../15_mixed/3_factors.md
  - ../18_intersection/1_data.md
  - ../18_intersection/4_complements.md
---

# From a tracked degree to all target sets

Restore [transfer_ready](../18_intersection/4_complements.md#18_intersection/4_complements::prop::transfer_ready). In particular $U=\log_n t_C>0.805$, $x>0.472$, and $t_C$ has at least five prime factors. We first control the list from $C$ to $E$, then use it at $E$.

<a id="19_transfer/1_comparisons::def::targets"></a>`def::targets` << [15_mixed/1_tracking::def::three_lists](../15_mixed/1_tracking.md#15_mixed/1_tracking::def::three_lists)

**Definition (Cells used for transfer).**
In this and later cases use the following cells. At each source $F=C,D,E$ of index $q$ use a list of parameters $w=n^W$ in a mixed cell at $F$, with degree $qw$ there. Write $K$ for its least common multiple. Examine nonmultiples $t=n^B$ of degree greater than one in the indicated cells.

| Source | Mixed pair giving $w$ | $K$ | Target sets for $t$ |
| --- | --- | --- | --- |
| $C,D$ | $C,D$ | $G$ | All of the source index, including the source |
| $E$ | $C,E$ | $G_b$ | $E$ |

The diagonal and matchings are excluded. The bounds $t>\sqrt n$ throughout and $B>\kappa$ at $E$ are from [short_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::short_rows).

---

<a id="19_transfer/1_comparisons::lem::target_list"></a>`lem::target_list` << [def::targets](#19_transfer/1_comparisons::def::targets), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (A list of divisors).**
At each of the three sources we can require

$$
w\mid t_C,\qquad U+z-1\le W\le 1/2,\qquad
\ell\parallel w\ \Longrightarrow\ \log_n\ell>\beta .
$$

Every entry has at least two prime factors. Thus $K$ has at least three prime factors.

**Proof.**

For the main list use [divides](../14_divisibility/4_exit.md#14_divisibility/4_exit::prop::divides), [factor_test](../15_mixed/3_factors.md#15_mixed/3_factors::lem::factor_test) and comparison with the tracked row at $C$. For the list between $C,E$, use [other_rows](../15_mixed/2_other_rows.md#15_mixed/2_other_rows::lem::other_rows) at $C$ with $J=y$. Here $cG>n$ since $G$ contains a triple with logarithm above $0.4309$ by [intersection](../18_intersection/1_data.md#18_intersection/1_data::def::intersection) and at least one other factor with logarithm above $0.1157$. We have $V_0\le(1-U)/2<0.098$.

In this second list cut $cw$ on a single factor $\ell$ of logarithm $l\le\beta$. With the count $y-W+\delta$ in [tracking](../15_mixed/1_tracking.md#15_mixed/1_tracking::lem::tracking) the ordinary bound is

$$
x+2y+2z+\delta+W+7.5l\le3+7.5\beta=4.1 .
$$

The second cost replaces $7.5$ by three. Each entry is greater than one by the lower bound on $W$, and cannot be a prime by $x+U-l>1$ in [transfer_data](../18_intersection/1_data.md#18_intersection/1_data::def::transfer_data). If $K$ had only two factors every entry would equal $K$, contrary to the gcd of the list. $\blacksquare$

---

<a id="19_transfer/1_comparisons::lem::target_size"></a>`lem::target_size` << [def::targets](#19_transfer/1_comparisons::def::targets)

**Lemma (Three factors in each nonmultiple).**
The examined degrees have at least three prime factors and are not prime powers.

**Proof.**

Each $t$ shares a prime with each $w$ since the gcd with $qw$ is the gcd with $w$, and $t\cdot qw>n$ by [short_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::short_rows). Use [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows) and the gcd of the list to exclude a prime power. For any comparison write $g=\gcd(t,w)$, $V=\log_n(w/g)$. Then

$$
B\le1-\log_n q+W-2V .
$$

1. **At $C,D$.** Take the triple $h_*$ in [transfer_data](../18_intersection/1_data.md#18_intersection/1_data::def::transfer_data). All its factors have logarithms above $\alpha$. If $g$ for this entry contained at most one factor, then $B\le1-4\alpha<1/2$ since $W\le x$. Thus $t$ contains at least two factors from the triple. If it had only two, $B\le x-\alpha$, also impossible.

2. **At $E$.** Suppose $t$ has just two factors. Both occur among the $w$ by the gcd condition, so $t\mid t_C$ by [target_list](#19_transfer/1_comparisons::lem::target_list). If $t_C$ has at least six factors,

   $$
   B<1-4(0.1157)<\kappa .
   $$

   If $t_C$ has five, the first option in part 3 of [transfer_data](../18_intersection/1_data.md#18_intersection/1_data::def::transfer_data) is also impossible since $t>a$.

   In the remaining case $t$ shares a factor with $h_*$. Otherwise $t\mid t_C/h_*$, giving $ct\le n$ by comparison with $ch_*$ at $C$, contrary to $z+\kappa>1$. Let the shared factor have logarithm $A$. Take a $w$ in the list of sum $b$ missing the other factor of $t$. Thus $\log_n g=A$, and by [target_list](#19_transfer/1_comparisons::lem::target_list),

   $$
   B\le1-x-W+2A\le2-2x-U+2A .
   $$

   Of the two remaining factors in $h_*$ take the smaller logarithm $P\le1/4$, so $2P\le x-A$. Its multiplicity in $t_C$ is at most two. Hence $2U+8.5P>3.1$ by [transfer_data](../18_intersection/1_data.md#18_intersection/1_data::def::transfer_data). Thus

   $$
   U+4P>1.55-0.25P\ge1.4875,\qquad
   B\le2-U-4P<\kappa ,
   $$

   impossible. $\blacksquare$
