---
namespace: 15_mixed/1_tracking
imports:
  - ../4_relations/6_entry.md
  - ../6_four_points/1_restarts.md
  - ../6_four_points/2_rows.md
  - ../8_prime_indices/1_parameters.md
  - ../9_prime_parameters/5_exit.md
  - ../13_forms/6_quartic.md
  - ../14_divisibility/4_exit.md
---

# Tracking a partner row on each side

Take $m=2$ and use [divides](../14_divisibility/4_exit.md#14_divisibility/4_exit::prop::divides) from now on, restoring its conditions after each split. In particular a main parameter is still taken from the single cell between $C$ and $D$. At least one main parameter is composite by [prime_exit](../9_prime_parameters/5_exit.md#9_prime_parameters/5_exit::prop::prime_exit).

<a id="15_mixed/1_tracking::def::three_lists"></a>`def::three_lists` << [8_prime_indices/1_parameters::def::main](../8_prime_indices/1_parameters.md#8_prime_indices/1_parameters::def::main), [6_four_points/1_restarts::def::stage](../6_four_points/1_restarts.md#6_four_points/1_restarts::def::stage)

**Definition (The three lists).**
For each of the following pairs take the list of parameters with multiplicities.

| Pair | Degrees | Sum |
| --- | --- | --- |
| $C,D$ | $ch,bh$ | $a$ |
| $C,E$ | $cw,aw$ | $b$ |
| $D,E$ | $bw,aw$ | $c$ |

Let $G,G_b$ denote the least common multiples of the first two lists. Write

$$
\Lambda=\log_n G,\qquad H=\log_n h,\qquad H_0=(4.1-L)/9.5 .
$$

Thus $H_0$ denotes the lower bound previously called $H$ in [main_lower](../8_prime_indices/1_parameters.md#8_prime_indices/1_parameters::lem::main_lower), and $H>H_0\ge2.1/9.5$. Each list has gcd one by [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows). A prime factor of any main parameter is less than $a$, so $\gcd(G,abc)=1$.

For $F=C,D$ of index $q=c,b$ respectively, keep one nonmultiple of degree $t_F$ from $F$ to its partner, following the rule of [chain_count](../6_four_points/2_rows.md#6_four_points/2_rows::lem::chain_count). Call this the tracked row. Such a row exists since $q\nmid |F|$. We have $G\mid t_F$, $t_F>n^{2/3}$ by [divides](../14_divisibility/4_exit.md#14_divisibility/4_exit::prop::divides) and [small_exit](../13_forms/6_quartic.md#13_forms/6_quartic::prop::small_exit). Use $Z=\log_n q$, $T=\log_n |F|$ and $U_F=\log_n t_F$.

---

<a id="15_mixed/1_tracking::lem::tracking"></a>`lem::tracking` << [def::three_lists](#15_mixed/1_tracking::def::three_lists), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (Changing a tracked row).**
Use any of the following bounds on repetitions, with logarithmic factors and arbitrarily small exponent increases allowed.

1. Changes of $t_F$ cost the exponent $\max(0,1/2-Z)$ in repetitions. For $t_C$ write $\delta=\max(0,1/2-z)$. The exponent of any of the six source widths plus $\delta$ is at most one.
2. With $t_C$ fixed, sizes dividing $t_C$ have $n^{o(1)}$ possible values. Thus to cut a main parameter $h$ we may add $x-H+\delta$ for repetitions. The same holds for an entry $w\mid t_C$ between $C,E$, with $y-\log_n w+\delta$.
3. On returns with $qG>n$, a cut of the tracked row itself can use $1-U_F$ for repetitions. In particular we can split it on any complete prime power $\ell^j\parallel t_F$ satisfying

   $$
   (6.5+j)l\le1.1,\qquad (2+j)l\le1,\qquad l=\log_n\ell .
   $$

**Proof.**

1. **Changing rows.** In a dyadic interval the first tracked row is kept as parent. At any return still in this interval there is just one nonmultiple descendant inside the parent. The proof of [chain_count](../6_four_points/2_rows.md#6_four_points/2_rows::lem::chain_count) therefore counts changes from other refinements as well. The width claim uses $y+z\le1$ and $y\le z$.

2. **Fixed size.** For the divisor bound, for any fixed $\epsilon_0>0$ each prime $p>2^{1/\epsilon_0}$ with exponent $j$ contributes $j+1\le p^{\epsilon_0 j}$, and the smaller primes contribute only logarithmic powers. At fixed size, the selected colors are disjoint, since they split strictly. Use the sums $a,b$.

3. **Fixed main list.** With main colors unchanged, a nonmultiple has only nonmultiple descendants between such returns. The sum of its multiple descendants is divisible by $qG$ and hence zero. Thus a split of the tracked row at least halves the minimum. Group by dyadic intervals for the smallest main parameter $h_*$, which never increases. In each such interval the number of changes of main colors is $O(a/h_*)$ by their total. By [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows),

   $$
   q t_F/h_*\le n,\qquad a/h_*\le n/t_F .
   $$

   This gives the stated allowance per call, using the largest cost in each interval. With part 1 of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors) the ordinary and second exponents are at most

   $$
   T+1+U_F+1.1,\qquad T+1+U_F+1 ,
   $$

   respectively. $\blacksquare$
