---
namespace: 16_coprime/2_third
imports:
  - ../4_relations/6_entry.md
  - ../6_four_points/2_rows.md
  - ../15_mixed/1_tracking.md
  - ../15_mixed/2_other_rows.md
  - ../15_mixed/3_factors.md
  - 1_pair.md
---

# Requiring a missing divisor on the third side

With [coprime](1_pair.md#16_coprime/1_pair::def::coprime) use the lower bounds and equalities of [exact_pair](1_pair.md#16_coprime/1_pair::lem::exact_pair). We will use only one mixed list at $E$, namely the one with sum $b$.

<a id="16_coprime/2_third::def::third_side"></a>`def::third_side` << [16_coprime/1_pair::def::coprime](1_pair.md#16_coprime/1_pair::def::coprime)

**Definition (A missing divisor at $E$).**
Use $w=n^W$ for a parameter between $C$ and $E$, and $t=n^B$ for a nonmultiple between $E$ and $E'$. Say $t$ misses $w$ if $w\nmid t$. Write

$$
g=\gcd(t,w),\qquad v=w/g,\qquad V=\log_n v .
$$

---

<a id="16_coprime/2_third::lem::missing"></a>`lem::missing` << [def::third_side](#16_coprime/2_third::def::third_side), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (At least one missing divisor).**
We may require

$$
w\mid G,\qquad 0.333<\Lambda+z-1\le W\le y\le1/2 .
$$

Then some $t$ must miss some $w$. For every $t,w$,

$$
g>1,\qquad (t/g)av\le n,\qquad B\le1-x+W-2V .
$$

**Proof.**

Use [other_rows](../15_mixed/2_other_rows.md#15_mixed/2_other_rows::lem::other_rows) at $C$ with $J=y$ and $V_0\le(1-\Lambda)/2<0.065$. The factors of $G$ have exponents above $0.096$. The bounds on $W$ follow from [other_rows](../15_mixed/2_other_rows.md#15_mixed/2_other_rows::lem::other_rows) and [exact_pair](1_pair.md#16_coprime/1_pair::lem::exact_pair). The comparisons at $E$ follow from [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows) and [short_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::short_rows).

Let $w_0$ be the smallest $w$. If all nonmultiples were divisible by $G_b$, then [common_moduli](../15_mixed/2_other_rows.md#15_mixed/2_other_rows::lem::common_moduli) with $H_a=G_b\mid G$ and $H_b=H_c=G$ would give $G G_b\le3nw_0$. For any prime $s$ dividing $G_b$ there is a $w$ missing $s$ by the gcd of the list. Thus $G_b/w_0\ge G_b/w\ge s$. There are at least two different such primes since all $w>1$ and the list has gcd one.

1. **A pure power $h=p^j$.** Every factor of $G$ has exponent at least $P$. For other powers of the same degree use the choice of base. Earlier kinds cannot be $h'$, and all other possible factors have exponent above $1/(2j)$ by [main_shapes](../15_mixed/3_factors.md#15_mixed/3_factors::lem::main_shapes). Now $\Lambda+\pi_j>1$ by a fixed margin by [exact_pair](1_pair.md#16_coprime/1_pair::lem::exact_pair).
2. **A cube times a prime.** Use $\Lambda+0.096>1.08$.
3. **A triple.** Here at most one distinct prime factor of $G$ has exponent below $\alpha$, possible only when $h'$ is a cube by the order in [coprime](1_pair.md#16_coprime/1_pair::def::coprime). Hence $\log_n(G_b/w_0)\ge\alpha$ and $\Lambda+\alpha>1.001$.

In every case $G G_b>3nw_0$ for large $n$, a contradiction. $\blacksquare$

---

<a id="16_coprime/2_third::lem::pure_powers"></a>`lem::pure_powers` << [def::third_side](#16_coprime/2_third::def::third_side), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (Fourth and fifth powers).**
The choice $h=p^j$, $j=4,5$, cannot persist.

**Proof.**

1. **Powers in $w$.** If $j=4$, eliminate multiplicities one and two of $p$ in $w$. If $j=5$, eliminate multiplicities one through four. Cut $cw$ from $C$ by part 1 of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors). Since $w\mid t_C$, include $y-W+\delta$ for repetitions by [tracking](../15_mixed/1_tracking.md#15_mixed/1_tracking::lem::tracking). At multiplicity $i$ the ordinary bound is

   $$
   x+2y+2z+\delta+W+(6.5+i)P
   \le3+\max(8.5/8,10.5/10)<4.1 .
   $$

   The second bound replaces $6.5$ by two and is below four.

   Some $w$ misses $p$ and must equal $h'$, since a proper divisor of $h'$ has exponent at most $H'-P<\Lambda+z-1$ by $(j+1)P+x>1$. Another $w$ misses some prime of $h'$, hence contains $p^{j-1}$. Thus $G_b\ge G/p$.

2. **What a missed divisor implies.** If $w\nmid t$, then $V\ge P$ by [missing](#16_coprime/2_third::lem::missing), and $B\le1.5-x-2P$. If $p\nmid t$, comparison with the parameter containing $p^{j-1}$ gives

   $$
   B\le1.5-x-2(j-1)P<\kappa ,
   $$

   impossible. If $p^j\mid t$ then $h'\nmid t$. Comparing with $h'$ gives $x+jP+P\le1$, again impossible.

3. **A fixed threshold.** Group by $j$ and $p\in[p_0,2p_0)$ with $p_0$ dyadic. Follow a nonmultiple at $E$ below or at $n^{1.5-x}/p_0^2$ by [chain_count](../6_four_points/2_rows.md#6_four_points/2_rows::lem::chain_count) on these returns. There is one by [missing](#16_coprime/2_third::lem::missing) and step 2. This threshold is below $G_b$ because

   $$
   \Lambda+x+P-1.5>0.05+(j/2-2.25)P
   $$

   by $2\Lambda+(6.5+j)P>3.1$ and $x\ge jP$. The right side exceeds $0.018$, absorbing the dyadic factor. Thus every such selected row misses a divisor and has $p$ with multiplicity one to $j-1$. Its exponent is below $0.820$ by [exact_pair](1_pair.md#16_coprime/1_pair::lem::exact_pair) and $P>\pi_j$. Cut it on $p$ with part 1 of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors). Including width and repetitions, both costs are at most

   $$
   1.033+2(0.820)+\max(9.5/8,10.5/10)<4 .
   $$

   This gives a strict cut whenever the case returns. $\blacksquare$
