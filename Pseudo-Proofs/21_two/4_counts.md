---
namespace: 21_two/4_counts
imports:
  - ../4_relations/6_entry.md
  - ../6_four_points/2_rows.md
  - ../9_prime_parameters/5_exit.md
  - ../14_divisibility/4_exit.md
  - ../15_mixed/1_tracking.md
  - ../19_transfer/4_four.md
  - ../20_single/4_signs.md
  - 1_changes.md
  - 2_lists.md
  - 3_directions.md
---

# Three terms in each sum

Use [two_extra](3_directions.md#21_two/3_directions::lem::two_extra). All cofactors in the relevant cells are $r,s$ or $N$. We compare the coefficients on $r,s$ by congruences and those on $N$ by the size of the other terms.

<a id="21_two/4_counts::lem::three_terms"></a>`lem::three_terms` << [21_two/1_changes::def::two_values](1_changes.md#21_two/1_changes::def::two_values)

**Lemma (The five sums).**
For an integer vector $A$ put $[A]=A_1r+A_2s+A_3N$. There are nonnegative integer vectors $A,B,C_0,X,Y$, with all entries of $A,B,C_0$ positive, such that

$$
a=[A],\qquad b=[B],\qquad c=[C_0],\qquad
ac=b[X]+iN,\qquad ab=c[Y]+jN ,
$$

where $1\le i,j<n^{0.32}$. The first two entries of each vector are at most $n^{0.099}$.

**Proof.**

Use the counts in [three_lists](../15_mixed/1_tracking.md#15_mixed/1_tracking::def::three_lists) and the two partner cells at $D,C$. The nonmultiples are divisible by $N$ by [divides](../14_divisibility/4_exit.md#14_divisibility/4_exit::prop::divides), giving $i,j>0$. Compare these nonmultiples with the incident main degree $qr$ by [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows) to get bounds $n/(qs)<n^{0.32}$ by [two_sizes](1_changes.md#21_two/1_changes::lem::two_sizes).

At $F=C,D$ compare $t_F$ with all listed rows of degree $qr$ or $qs$. Each contributes at least $qrd_F$ in [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows). This bounds each count by $n^{1-Z-R-P}<n^{0.099}$ using [two_lists](2_lists.md#21_two/2_lists::lem::two_lists). The first two entries of each mixed vector are positive by reduction modulo $s,r$. Also $2n^{0.099+0.279}=o(a)$, so each third entry is positive. $\blacksquare$

---

<a id="21_two/4_counts::prop::only_semiprimes"></a>`prop::only_semiprimes` << [15_mixed/1_tracking::def::three_lists](../15_mixed/1_tracking.md#15_mixed/1_tracking::def::three_lists), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Proposition (Elimination of all prime parameters).**
Within the local budget we may assume every main parameter is a semiprime, allowing squares.

**Proof.**

By [no_triples](../19_transfer/4_four.md#19_transfer/4_four::prop::no_triples), [prime_exit](../9_prime_parameters/5_exit.md#9_prime_parameters/5_exit::prop::prime_exit) and [no_single](../20_single/4_signs.md#20_single/4_signs::prop::no_single) it remains to exclude [two_values](1_changes.md#21_two/1_changes::def::two_values). Apply [two_lists](2_lists.md#21_two/2_lists::lem::two_lists), [two_positive](3_directions.md#21_two/3_directions::lem::two_positive) and [two_extra](3_directions.md#21_two/3_directions::lem::two_extra), and use [three_terms](#21_two/4_counts::lem::three_terms). Write $C_k$ for the entries of $C_0$.

Reducing the two partner equations modulo $s$ for $k=1$ and $r$ for $k=2$ gives

$$
A_k C_k=B_k X_k,\qquad A_k B_k=C_k Y_k
$$

since products of counts are at most $n^{0.198}<r$. For $k=3$ expand $ac$ and $b[X]$. Removing the terms $A_3 C_3 N^2$ and $B_3 X_3 N^2$ leaves errors $O(c n^{0.099+S})$ since $[X]\le ac/b<c$. The same bound works for $ab,c[Y]$. Subtract and divide by $N$ to get

$$
N\max\{|A_3 C_3-B_3 X_3|,|A_3 B_3-C_3 Y_3|\}
=O(n^{z+0.099-R}+n^{0.32})=o(N)
$$

by [two_sizes](1_changes.md#21_two/1_changes::lem::two_sizes). Thus both equalities hold also for $k=3$. Consequently $X_k Y_k=A_k^2$ for every $k$. Cauchy–Schwarz gives the contradiction

$$
a^2>[X][Y]\ge[A]^2=a^2 .
$$

$\blacksquare$
