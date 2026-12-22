---
namespace: 11_small/6_simple
imports:
  - ../4_relations/6_entry.md
  - ../6_four_points/1_restarts.md
  - ../6_four_points/2_rows.md
  - ../8_prime_indices/3_counts.md
  - ../8_prime_indices/4_products.md
  - 1_entry.md
  - 2_bounds.md
  - 3_transfer.md
  - 4_costs.md
  - 5_path.md
---

# Counting changes of the extra prime

Continue with the path in [bridge](5_path.md#11_small/5_path::def::bridge). Use [bridge_cost](5_path.md#11_small/5_path::lem::bridge_cost) first whenever both tests there allow it. Otherwise use [list_cuts](5_path.md#11_small/5_path::lem::list_cuts). The prime $v$ is the extra prime of the currently selected target and need not stay fixed.

<a id="11_small/6_simple::lem::need_factor"></a>`lem::need_factor` << [11_small/5_path::def::bridge](5_path.md#11_small/5_path::def::bridge), [11_small/2_bounds::def::remaining](2_bounds.md#11_small/2_bounds::def::remaining)

**Lemma (A multiple in one list).**
On a return after these tests at least one of the two lists contains a multiple of $v$.

**Proof.**

Otherwise [list_cuts](5_path.md#11_small/5_path::lem::list_cuts) gives just ones in both lists. Let $i,j,k$ be the sums of coefficients in the three partner cells, using [transferred](3_transfer.md#11_small/3_transfer::prop::transferred) for the third cell also. By [lists](5_path.md#11_small/5_path::lem::lists),

$$
i\le n/(cp_*v),\qquad j\le n/(bp_*v),\qquad ij/a\le n^{2\xi-x}=o(1)
$$

by [gaps](2_bounds.md#11_small/2_bounds::lem::gaps). If $U+Q+t>1.001$, [three_sums](../8_prime_indices/3_counts.md#8_prime_indices/3_counts::lem::three_sums) with $h=p_*v$ is already impossible. Otherwise [third_bounds](4_costs.md#11_small/4_costs::lem::third_bounds) gives

$$
c<N,\qquad 2-x-y-z-2S<-0.03 .
$$

Take a parameter from $C$ to $E$. Comparing with an exact partner row at $C$ forces a common prime with $N$. The parameter is smaller than $N$, and their sum $b$ is prime. Thus some parameter has the form $rw$ with $s\nmid w$.

Compare $crw$ with all $i$ exact rows. In the reverse direction compare $arw$ with all partner nonmultiples of $E$, whose degrees are $Nd$. The gcds in [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows) are respectively $r$ and at most $rw$. This gives

$$
i\le n/(csw),\qquad k\le nw/(as),\qquad cik\le n^2/(a s^2) .
$$

For $D,E$ each mixed degree at $D$ shares a prime with the exact row at $D$ by [short_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::short_rows) and [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows). As $c<N$, use a parameter containing $r$ in this cell too. The same comparison gives $bjk\le n^2/(a s^2)$. Since the integer in [three_sums](../8_prime_indices/3_counts.md#8_prime_indices/3_counts::lem::three_sums) gives $a\le Dk+ij$, we get

$$
1\le\frac{ij}{a}+\frac{cik+bjk}{bc}
\le\frac{ij}{a}+\frac{2n^2}{abc s^2}=o(1) ,
$$

a contradiction. $\blacksquare$

---

<a id="11_small/6_simple::lem::extra_count"></a>`lem::extra_count` << [11_small/5_path::def::bridge](5_path.md#11_small/5_path::def::bridge), [11_small/2_bounds::def::remaining](2_bounds.md#11_small/2_bounds::def::remaining), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (Repetitions with a prime entry).**
Take the chosen partner cell from [list_cuts](5_path.md#11_small/5_path::lem::list_cuts). Its list consists only of ones and copies of $v$, with at least one copy of $v$. Group the following operations by chosen cell, main target cell, kind $p$ and a dyadic interval for $v$.

1. If $t\le0.2$, cut one row of degree $Nv$ in the chosen cell. The repetition exponent is at most $\xi$.
2. If $t>0.2$, cut on the target as in [bridge_cost](5_path.md#11_small/5_path::lem::bridge_cost). The repetition exponent is at most $x-P-t+\xi$.

Both operations fit the local budget.

**Proof.**

1. **A split of the entry.** By [lists](5_path.md#11_small/5_path::lem::lists) any cut of an entry $v$ strictly partitions it. By the next return under consideration at least one piece must be one. Otherwise the next prime $v'$ divides $v$ but cannot equal it after a strict partition. These ones persist. At any such return the number of ones is at most $n^{\xi_Z}\le n^\xi$, since none is divisible by the current prime. Each group thus has at most one more call than this bound at its last return, even with other intervening cuts. In a dyadic interval all the bounds in sizes vary by at most constant factors.

   Since $y\ge x\ge P+t$ we have $\xi\le1-U-2t$ and the latter is nonnegative by [tail](../8_prime_indices/4_products.md#8_prime_indices/4_products::lem::tail). The full chain at $v$ costs ordinary exponent at most

   $$
   1+2U+9.5t+1-U-2t=2+U+7.5t\le3+5.5t\le4.1 .
   $$

   The second exponent is at most $2+U+3t\le3+t<4$.

2. **A split on the target.** Every change of $v$ between returns to this group also produces a new one. Indeed an old $v$ cannot be partitioned entirely into copies of a different prime. Thus there are $O(n^\xi)$ runs of identical values with the sizes taken in the specified interval. Within a run the targets that actually split have equal parameter $pv$, so they are disjoint. There are at most $a/(pv)$ of them. A last call that ends the interval of fixed $J$ can be charged separately within the same bound.

   Subtract $t$ and add $\xi$ in the exponents of [bridge_cost](5_path.md#11_small/5_path::lem::bridge_cost). By $U+2t\le1$ and $x+z+2U+7.5R>4.1$ we have

   $$
   U<0.6,\qquad R>1.9/7.5,\qquad S<0.6-1.9/7.5 .
   $$

   Moreover $2x+\xi\le2(1-Q-t)$ since $x\le y\le1-Q-t$. The new width exponent is at most $3-2Q-2t$. For a prime completion the second exponent is at most

   $$
   3+4Q-2t<3+4(0.6-1.9/7.5)-0.4<4 ,
   $$

   and the ordinary exponent adds only $0.1Q$. In the other case both exponents are at most

   $$
   3-2t+9.5(S-t)<3-0.4+9.5(0.4-1.9/7.5)<4 .
   $$

   Projection tests use no larger count than in [bridge_cost](5_path.md#11_small/5_path::lem::bridge_cost). $\blacksquare$

---

<a id="11_small/6_simple::prop::simple_exit"></a>`prop::simple_exit` << [11_small/3_transfer::def::simple_parameter](3_transfer.md#11_small/3_transfer::def::simple_parameter), [6_four_points/1_restarts::def::stage](../6_four_points/1_restarts.md#6_four_points/1_restarts::def::stage)

**Proposition (Removing simple parameters).**
While $J$ is fixed we may assume all four main cells have only parameters $pv$ with extra primes, and

$$
L+2P+9.5t>4.1
$$

for every such parameter.

**Proof.**

If no simple parameter is present, apply [first_simple](3_transfer.md#11_small/3_transfer::lem::first_simple). Once a simple parameter occurs it persists. At any such return find a path by [bridge](5_path.md#11_small/5_path::def::bridge). Use [bridge_cost](5_path.md#11_small/5_path::lem::bridge_cost) when the two bounds hold and otherwise first restore [list_cuts](5_path.md#11_small/5_path::lem::list_cuts). Then [need_factor](#11_small/6_simple::lem::need_factor) and [extra_count](#11_small/6_simple::lem::extra_count) give a cut. Retain all histories until $J$ changes or the stage ends. Both rows of [bridge_cost](5_path.md#11_small/5_path::lem::bridge_cost) share the repetition bound of [tail](../8_prime_indices/4_products.md#8_prime_indices/4_products::lem::tail). List cuts use strict partitions as in [list_cuts](5_path.md#11_small/5_path::lem::list_cuts), and the final calls use [extra_count](#11_small/6_simple::lem::extra_count). Every cut refines a color or gives an exit, and [tracked](1_entry.md#11_small/1_entry::lem::tracked) accounts for all changes of $J$. $\blacksquare$
