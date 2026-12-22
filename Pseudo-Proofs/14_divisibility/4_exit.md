---
namespace: 14_divisibility/4_exit
imports:
  - ../4_relations/6_entry.md
  - ../6_four_points/1_restarts.md
  - ../6_four_points/2_rows.md
  - ../6_four_points/6_decisions.md
  - ../8_prime_indices/1_parameters.md
  - 1_counts.md
  - 2_tests.md
  - 3_costs.md
---

# Cutting the nonmultiple

Let $\ell=n^l$ be the least prime factor of $t$, of multiplicity $j$, and put $i=\lceil j/2\rceil$. After [preliminary](2_tests.md#14_divisibility/2_tests::lem::preliminary) we use part 2 of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors) on $t$. With the count $B$ of [last_rows](1_counts.md#14_divisibility/1_counts::lem::last_rows), the two ordinary bounds to check are

$$
B+2U+(6.5+i)l,\qquad B+3U+(2+i)l .
$$

The second cost is at most $B+3U<3.484$ by [missed_prime](2_tests.md#14_divisibility/2_tests::lem::missed_prime), since $(2+i)l\le U$ for at least three factors with at least two distinct primes.

<a id="14_divisibility/4_exit::lem::triple_power"></a>`lem::triple_power` << [14_divisibility/1_counts::def::mismatch](1_counts.md#14_divisibility/1_counts::def::mismatch), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (Multiplicity at least three).**
For $j\ge3$, all such cuts of $t$ fit the local budget.

**Proof.**

1. **At least five factors.** Then $(6.5+i)l\le(11/6)U$ and $(2+i)l\le(5/6)U$. For $j=3,4$ use $5l\le U$, and for $j\ge5$ use $(j+1)l\le U$. Thus both ordinary bounds are at most

   $$
   B+23U/6<10/3-4.1+1+23/6-V/6<4.1
   $$

   by [missed_prime](2_tests.md#14_divisibility/2_tests::lem::missed_prime).

2. **Four factors.** Write $t=\ell^3p$ with $p>\ell$ prime. If $l\le0.15$, use $B+3U<3.484$. The two bounds are below $3.484-2/3+8.5(0.15)$ and $3.484+4(0.15)$, respectively, both below $4.1$.

   If $l>0.15$, take a main parameter missing $\ell$. It must meet $t$, so it is $pw$. By [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows),

   $$
   q\ell^3 w\le n,\qquad \log_n w<0.1292,\qquad
   \log_n p=U-3l<0.2912 .
   $$

   If $w>1$, the mismatch with $pw$ violates [preliminary](2_tests.md#14_divisibility/2_tests::lem::preliminary) since

   $$
   2+2(0.421)+7.5(0.1292)+1/6<4.1 .
   $$

   Thus $p$ itself is a main parameter.

3. **Counting with $p$.** Group these last calls by dyadic intervals $[p_0,2p_0)$ for $p$. At the last one in such a group the smallest parameter is at most $2p_0$, so step 2 of [last_rows](1_counts.md#14_divisibility/1_counts::lem::last_rows) gives $M\le 2p_0n^{1/3-x}$. We may use $11/6-2x+U-3l$ in place of $B$ for the ordinary costs. With $4l\le U$ both bounds are at most

   $$
   11/6-2x+4.375U<4.076
   $$

   by [mismatch_table](3_costs.md#14_divisibility/3_costs::lem::mismatch_table). $\blacksquare$

---

<a id="14_divisibility/4_exit::lem::changed_list"></a>`lem::changed_list` << [14_divisibility/1_counts::def::mismatch](1_counts.md#14_divisibility/1_counts::def::mismatch), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (Multiplicity at most two).**
For $j\le2$, all such cuts of $t$ also fit the local budget.

**Proof.**

1. **Tests.** Now $i=1$. Both $g$ and $t/g$ exceed one, and one has at least two prime factors. We have $P\le x-V$ and $U-P\le1-y-V$ by [mismatch_bounds](1_counts.md#14_divisibility/1_counts::lem::mismatch_bounds). Thus $2l\le1-y-V$. With the first bound for $B$ in [missed_prime](2_tests.md#14_divisibility/2_tests::lem::missed_prime),

   $$
   B+3U+3l<17/6-4.1+4.5+1.5y\le239/60 .
   $$

   If $2l\le P$, the other ordinary bound fits by the first row of [mismatch_table](3_costs.md#14_divisibility/3_costs::lem::mismatch_table). It remains to handle $2l\le U-P$ and $B+2U+7.5l>4.1$.

2. **The shape of $t$.** By [mismatch_table](3_costs.md#14_divisibility/3_costs::lem::mismatch_table) we have

   $$
   P>0.254,\qquad l>0.188,\qquad U-P-l<0.210 .
   $$

   Since $P\le x-V<0.3756<2l$ by [missed_prime](2_tests.md#14_divisibility/2_tests::lem::missed_prime), $g=p$ is prime. Thus $t=pD_0$ where $D_0=\ell\ell'$ has exactly two prime factors, possibly equal. Both have exponents between $0.188$ and $0.210$. In particular $p,D_0<q$.

3. **The list.** Every main parameter is either divisible by $p$ or equal to $D_0$. Indeed, take $h'$ missing $p$. Then $g'=\gcd(t,h')$ is a nontrivial divisor of $D_0$ and $h'=g'v'$. If $g'$ has one prime factor, then $v'>1$ since $h'>n^H$ and $H\ge2.1/9.5>0.210$. The comparison of $t$ with $qh'$ gives

   $$
   \log_n v'\le1-y-P-l<0.138 .
   $$

   This violates [preliminary](2_tests.md#14_divisibility/2_tests::lem::preliminary) since $2+2(0.210)+9.5(0.138)+1/6<4.1$. If $g'=D_0$, then $\log_n v'\le x-2l<0.124$. By [missed_prime](2_tests.md#14_divisibility/2_tests::lem::missed_prime) only $v'=1$ is possible.

4. **Repetitions.** Use step 1 of [last_rows](1_counts.md#14_divisibility/1_counts::lem::last_rows) for this last class of cuts, keeping the same subset of final nonmultiples. Two successive cuts for that subset have degrees $pD_0>p'D'_0$ congruent modulo $q$, since the removed parts consist of multiples of $q$. As all four factors are below $q$, we have $p\ne p'$ and $D_0\ne D'_0$.

   Now $pp'>n^{0.508}>a$, and the prime factors of either $D_0,D'_0$ are smaller than both $p,p'$. Thus the two main lists share no value. Every old main color must have split, doubling the number of main colors. This gives $O(\log n)$ repetitions per subset. In place of $B$ we may therefore use $4/3-\rho$, and the last row of [mismatch_table](3_costs.md#14_divisibility/3_costs::lem::mismatch_table) proves the ordinary bound. $\blacksquare$

---

<a id="14_divisibility/4_exit::prop::divides"></a>`prop::divides` << [8_prime_indices/1_parameters::def::main](../8_prime_indices/1_parameters.md#8_prime_indices/1_parameters::def::main), [6_four_points/1_restarts::def::stage](../6_four_points/1_restarts.md#6_four_points/1_restarts::def::stage)

**Proposition (Divisibility in the two partner cells).**
For $m=2$ fix the original $C,D$ of [main](../8_prime_indices/1_parameters.md#8_prime_indices/1_parameters::def::main). Within the local budget, at every return we may require every parameter between them to divide every nonmultiple from $C$ to $C'$ and from $D$ to $D'$.

**Proof.**

Scan the cells by [decisions](../6_four_points/6_decisions.md#6_four_points/6_decisions::lem::decisions) and use [preliminary](2_tests.md#14_divisibility/2_tests::lem::preliminary) first. Any remaining mismatch gives a cut by [triple_power](#14_divisibility/4_exit::lem::triple_power) or [changed_list](#14_divisibility/4_exit::lem::changed_list). The bounds of [last_rows](1_counts.md#14_divisibility/1_counts::lem::last_rows) hold over all calls of each class, including those separated by refinements elsewhere. Since each cut is strict, the process terminates or gives an exit. $\blacksquare$
