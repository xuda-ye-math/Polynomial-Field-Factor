---
namespace: 24_lists/3_weights
imports:
  - ../4_relations/6_entry.md
  - ../6_four_points/2_rows.md
  - ../15_mixed/2_other_rows.md
  - ../18_intersection/4_complements.md
  - ../23_rows/2_tests.md
  - 1_extra.md
  - 2_estimates.md
---

# Entries at the third set

We need the two mixed lists meeting $E$. The list at $C$ will consist of divisors of $t_C$. At $D$ one small factor may remain, and we keep it as a weight in sums.

<a id="24_lists/3_weights::def::weighted"></a>`def::weighted` << [24_lists/1_extra::def::extras](1_extra.md#24_lists/1_extra::def::extras)

**Definition (Counting an actual parameter).**
For $F=C,D$ write an actual parameter $w_0$ between $F,E$ as

$$
w_0=wd,\qquad w=\gcd(w_0,t_F).
$$

Use the name entry for $w$ and weight for $d$. In sums of parameters and signed sums we may count $w$ with multiplicity $d$ in the direction of the actual color. Write $K_c$ for the least common multiple of the entries between $D,E$. The gcd of the entries in each list is one since the actual parameters have gcd one.

---

<a id="24_lists/3_weights::lem::weights"></a>`lem::weights` << [def::weighted](#24_lists/3_weights::def::weighted), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (Size of the weight).**
We may require $d=1$ throughout the list between $C,E$, and between $D,E$ except possibly when $t_D$ has four factors and $V\le0.84$. In that case $d<n^{0.1445}$ and $\gcd(d,t_D)=1$. In all cases

$$
w\le n^{1-y},\qquad t_F/w\le n^{1-y}.
$$

**Proof.**

At $C$ apply [other_rows](../15_mixed/2_other_rows.md#15_mixed/2_other_rows::lem::other_rows) with $V_0\le(1-U)/2<0.1$. At $D$ use

$$
V_0=(1+z-y-V)/2<(1.089-V)/2
$$

by [extra_bounds](1_extra.md#24_lists/1_extra::lem::extra_bounds). For $V>0.84$ this is below $0.1245<\alpha$. All primes of both tracked degrees exceed $n^\alpha$. Thus the indicated cuts are available. For $V\le0.84$ we have four factors and $V_0<0.1445<\beta$, so $\gcd(d,t_D)=1$. The last bounds use $w\le w_0\le c$ and $(t_F/w)qd\le n$ by [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows).

When comparing $t_F$ with this row in [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows) the summand is exactly $d$ times the one for cofactor $w$. For another degree $t$, use the actual $wd$ in the gcd. In particular $d$ cannot cancel any prime above $n^\beta$ in $t$. $\blacksquare$

---

<a id="24_lists/3_weights::lem::list_shapes"></a>`lem::list_shapes` << [def::weighted](#24_lists/3_weights::def::weighted), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (Two possible shapes).**
If $t_F=Gp_j$, all entries at this side have two prime factors. If $t_F=Grs$, we can require

$$
w=h_i\quad\text{or}\quad w=rsp_i
$$

for some $i$. On side $C$ in the latter case we can exclude $rsp_i$ altogether.

**Proof.**

1. **Four factors.** Any three factors have product greater than $n^{1-y}$. Indeed $y+\Lambda>1$, and $x+H+P_j>1$ by [extra_bounds](1_extra.md#24_lists/1_extra::lem::extra_bounds). Apply [weights](#24_lists/3_weights::lem::weights) to $w$ and $t_F/w$.

2. **Five factors.** Use [five_c](2_estimates.md#24_lists/2_estimates::lem::five_c) and [five_d](2_estimates.md#24_lists/2_estimates::lem::five_d). We have $s<p_1$. The two complementary divisors $w,t_F/w$ must each contain at least one of $p_1,p_2,p_3$ since $z<\Lambda$ and $y+\Lambda>1$. If $y+H+l>1$, the divisor with two main primes cannot also contain an extra factor.

   Otherwise $r=s$ and $l\le1/6$. Cut all entries containing exactly one copy of $r$. In a period with fixed $t_F$ there are boundedly many values of $w$, and the actual weight is one. Cuts at the same value are disjoint. The row exponent is $B=Z+\log_n w$ and the target has size $bc$. By [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors) and [complement_count](../18_intersection/4_complements.md#18_intersection/4_complements::lem::complement_count) the two totals are at most

   $$
   T+y+z+B+7.5l,\qquad T+y+z+B+3l .
   $$

   The second is at most $3+3/6$, and the first fits when $l\le\beta$. For $l>\beta$ only $D$ occurs by [five_c](2_estimates.md#24_lists/2_estimates::lem::five_c). Then $z<l+H$ by [five_d](2_estimates.md#24_lists/2_estimates::lem::five_d), so $B\le y+l+P_3$. The last bound of [five_d](2_estimates.md#24_lists/2_estimates::lem::five_d) gives the ordinary cost. This leaves the two copies together. They cannot lie with two main primes since $y+H+2\alpha>1$.

3. **The first source.** If $rsp_i$ occurs at $C$, then $l+l'+P_i\le y$ and $z+P_3+l+l'\le1$. Thus $H+2(l+l')\le1$, excluding a small square by [row_tests](../23_rows/2_tests.md#23_rows/2_tests::lem::row_tests). Otherwise $l\le(1-H)/4<0.159$. Cut $t_C$ on $r$ by part 1 of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors), using $s<p_1$. The ordinary bound is

   $$
   u+2U+8.5l\le2+2H+8.5l\le4+0.5l<4.1
   $$

   and the second bound is at most $3+4(0.159)<4$. $\blacksquare$
