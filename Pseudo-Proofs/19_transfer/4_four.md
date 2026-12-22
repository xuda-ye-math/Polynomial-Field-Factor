---
namespace: 19_transfer/4_four
imports:
  - ../4_relations/6_entry.md
  - ../6_four_points/2_rows.md
  - ../15_mixed/1_tracking.md
  - ../15_mixed/2_other_rows.md
  - ../17_cubes/4_intersection.md
  - ../18_intersection/4_complements.md
  - 1_comparisons.md
  - 2_thresholds.md
  - 3_total.md
---

# The last four triples

By [last_triples](3_total.md#19_transfer/3_total::lem::last_triples) it remains to consider the four complementary products. We first give a count which applies to other lists of complementary products as well.

<a id="19_transfer/4_four::lem::product_counts"></a>`lem::product_counts` << [18_intersection/4_complements::def::complements](../18_intersection/4_complements.md#18_intersection/4_complements::def::complements)

**Lemma (Counting by the omitted prime).**
Let $G=p_1\cdots p_d$ for $d=3$ or $4$ distinct primes in increasing order, and put $h_i=G/p_i$. Let $t_1,t_2$ be partner nonmultiples at $C,D$ respectively. Suppose all partner nonmultiples at these two sets have degree divisible by $G$, with

$$
p_1\min(t_1,t_2)>n .
$$

The following three requirements cannot hold together.

- Each mixed list in [three_lists](../15_mixed/1_tracking.md#15_mixed/1_tracking::def::three_lists) consists of the $h_i$, all present.
- Every multiple of $c$ in the partner cell at $C$ has degree $ch_i$ for some $i$.
- Every multiple of $b$ in the partner cell at $D$ has degree $bh_i$ for some $i$.

The same result holds if entries $h_i$ in the list between $D,E$ can be replaced by $h_i d'$ with $d'$ coprime to $t_2$, counting the entry $d'$ times.

**Proof.**

Use the multiplicities $A_i,B_i,C_i$ of $h_i$ for the three lists in their displayed order, taking any indicated weights. Write

$$
\begin{gathered}
a=\sum A_i h_i,\qquad b=\sum B_i h_i,\qquad c=\sum C_i h_i ,\\
ac=jG+b\sum X_i h_i,\qquad ab=kG+c\sum Y_i h_i
\end{gathered}
$$

with $j,k>0$ from the partner nonmultiples. Reducing the last two identities modulo $p_i$ and cancelling $h_i^2$ gives

$$
A_i C_i\equiv B_i X_i,\qquad A_i B_i\equiv C_i Y_i\bmod p_i .
$$

By [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows) at $D$, both $C_i,X_i\le nh_i/(bt_2)$ since $h_i\mid t_2$. A weighted entry contributes $d'$ times as much by coprimality. With $A_i,B_i\le b/h_i$, each side of the first congruence is at most $n/t_2<p_i$. Likewise at $C$ use $B_i,Y_i\le nh_i/(ct_1)$ with $A_i,C_i\le c/h_i$ in the second congruence. Thus both lift. All $A_i,B_i,C_i$ are positive, so $X_iY_i=A_i^2$. But

$$
a^2>\Bigl(\sum X_i h_i\Bigr)\Bigl(\sum Y_i h_i\Bigr)
\ge\Bigl(\sum A_i h_i\Bigr)^2=a^2
$$

by Cauchy–Schwarz. $\blacksquare$

---

<a id="19_transfer/4_four::lem::extra_product"></a>`lem::extra_product` << [19_transfer/1_comparisons::def::targets](1_comparisons.md#19_transfer/1_comparisons::def::targets), [18_intersection/4_complements::def::complements](../18_intersection/4_complements.md#18_intersection/4_complements::def::complements), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (A parameter outside the four products).**
Assume [four_complements](../18_intersection/4_complements.md#18_intersection/4_complements::lem::four_complements), [target_divisibility](2_thresholds.md#19_transfer/2_thresholds::prop::target_divisibility) and [positive_pass](3_total.md#19_transfer/3_total::lem::positive_pass). At either $F=C,D$ every row of degree $qw$ from $F$ to $E$ or $F'$ can be required to have $w\mid G$.

**Proof.**

1. **Divisors of $t_F$.** By [other_rows](../15_mixed/2_other_rows.md#15_mixed/2_other_rows::lem::other_rows) with $J=z$,

   $$
   V_0<(1+0.528-0.472-0.8875)/2<0.085 .
   $$

   Thus we may assume $w\mid t_F$. For an extra prime $\ell\nmid G$ with $\ell^i\parallel w$ cut $qw$ on $\ell$ if $i=1$ and $l\le\beta$, or if $i=2$ and $l\le0.125$.

   By [complement_count](../18_intersection/4_complements.md#18_intersection/4_complements::lem::complement_count) the tracked row changes only a power of $\log n$ times. With it fixed, $w$ has $n^{o(1)}$ possibilities. If the target size is $n^{T'}$, use $T'-Z-W$ for repetitions at a fixed value $w=n^W$. The source plus twice the row exponent plus this count is

   $$
   T+T'+Z+W\le3
   $$

   since $qw\le n^{T'}$. Thus in [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors) the ordinary total is at most $3+\max(7.5\beta,8.5(0.125))\le4.1$ and the second total is below four. The prime $\ell$ is different from $q$ since it divides $t_F$.

2. **Transferring an extra factor.** Suppose now $w\nmid G$, and put $N=\operatorname{lcm}(G,w)$. By step 1,

   $$
   \log_n(N/G)>\beta .
   $$

   Indeed a repeated original prime contributes at least $P_1$, and an outside prime either occurs singly above the threshold or contributes at least $2(0.1157)$.

   For any examined nonmultiple $t=n^B$ at $F$ missing $w$, write $V=\log_n(w/\gcd(t,w))$. By [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows) and $W\le z$,

   $$
   B\le 2-2x-2V .
   $$

   We have $V\ge0.14$. Otherwise by [four_complements](../18_intersection/4_complements.md#18_intersection/4_complements::lem::four_complements) the missing part can only be one copy of an outside prime $\ell$ with multiplicity three in $t_F$. By step 1, $w$ contains all three copies. Thus $B\ge\Lambda+2l$ since $G\mid t$. This contradicts

   $$
   2x+\Lambda+4l>2(0.472)+0.6095+4(0.1157)>2 .
   $$

   Hence $B<0.776$. Cut all examined nonmultiples up to this bound by [many_chains](2_thresholds.md#19_transfer/2_thresholds::lem::many_chains). For exactly four factors $t=G$ and $B<2/3$. Otherwise use [five_factors](2_thresholds.md#19_transfer/2_thresholds::lem::five_factors). The ordinary total is at most

   $$
   1.028+\max\{4.125(2/3),(23/6)(0.776)\}<4.1 ,
   $$

   by [power_cost](../6_four_points/2_rows.md#6_four_points/2_rows::lem::power_cost), and the second total is at most $1.028+3(0.776)<4$.

3. **A contradiction.** Now $N$ divides every examined degree at this source. Take $h=h_4$ in [large_quotient](3_total.md#19_transfer/3_total::lem::large_quotient). We have

   $$
   3x+2\log_n(N/h_4)>3(0.472)+2\beta+0.6095/2>2.01
   $$

   since $P_4\ge\Lambda/4$. This proves the claim. $\blacksquare$

---

<a id="19_transfer/4_four::prop::no_triples"></a>`prop::no_triples` << [15_mixed/1_tracking::def::three_lists](../15_mixed/1_tracking.md#15_mixed/1_tracking::def::three_lists), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Proposition (At most two prime factors).**
We can require all main parameters to be primes or semiprimes.

**Proof.**

Apply [intersecting](../17_cubes/4_intersection.md#17_cubes/4_intersection::prop::intersecting) if any parameter has at least three prime factors. Use [last_triples](3_total.md#19_transfer/3_total::lem::last_triples) to reach the four products, then [extra_product](#19_transfer/4_four::lem::extra_product) at both sources. For each remaining $w$ there,

$$
x-\beta<U_F+Z-1\le W\le z<0.528<\Lambda
$$

by [four_complements](../18_intersection/4_complements.md#18_intersection/4_complements::lem::four_complements) and [other_rows](../15_mixed/2_other_rows.md#15_mixed/2_other_rows::lem::other_rows). Every product of two factors of $G$ lies in a main triple and has exponent below $x-\beta$. Thus $w\mid G$ forces $w=h_i$ for some $i$. The gcd of each mixed list requires all four entries. Use [product_counts](#19_transfer/4_four::lem::product_counts) with $t_1=t_C,t_2=t_D$, since $0.8875+\beta>1$. This excludes the final case. $\blacksquare$
