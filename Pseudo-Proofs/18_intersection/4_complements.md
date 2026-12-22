---
namespace: 18_intersection/4_complements
imports:
  - ../15_mixed/1_tracking.md
  - ../15_mixed/3_factors.md
  - ../15_mixed/4_semiprimes.md
  - 1_data.md
  - 2_repeated.md
  - 3_cases.md
---

# Products omitting one prime

The last case of [three_cases](3_cases.md#18_intersection/3_cases::lem::three_cases) has four distinct primes. We give the count of changes for either three or four primes since we will use both.

<a id="18_intersection/4_complements::def::complements"></a>`def::complements` << [15_mixed/1_tracking::def::three_lists](../15_mixed/1_tracking.md#15_mixed/1_tracking::def::three_lists), [15_mixed/3_factors::def::thresholds](../15_mixed/3_factors.md#15_mixed/3_factors::def::thresholds), [15_mixed/4_semiprimes::def::semiprimes](../15_mixed/4_semiprimes.md#15_mixed/4_semiprimes::def::semiprimes)

**Definition (A list of complementary products).**
Suppose $G=p_1\cdots p_d$ for increasing primes, $d=3$ or $4$, and the distinct main entries are precisely

$$
h_i=G/p_i,\qquad 1\le i\le d.
$$

Write $P_i=\log_n p_i$. Assume $P_i>\beta$, $\log_n h_i>\sigma$ and $y+\Lambda>1$.

---

<a id="18_intersection/4_complements::lem::complement_count"></a>`lem::complement_count` << [def::complements](#18_intersection/4_complements::def::complements)

**Lemma (Changes in a list and in its tracked rows).**
Over returns of this kind with fixed $d$, main colors change only $O(\log^2 n)$ times. Each tracked row changes only $O(\log^3 n)$ times.

**Proof.**

On two such returns, each old parameter is a sum of new ones, with all coefficients below $n^{0.5-\sigma}<n^\beta$. Also $P_i<x-\beta<\sigma$ since $d\ge3$.

1. **Two common values.** Their least common multiple is $G$ on both returns. Hence the lists of distinct values coincide. Reducing the expression of each old parameter modulo each prime forces all coefficients except the one on that value to vanish. Thus nothing has split.
2. **No common value.** The minimum decreases at least by half, using the descendants of an old minimum.
3. **One common value.** Write it as $h_0=r_1\cdots r_{d-1}$, with $v,v'$ the old and new omitted primes. In the new expression for $v h_0/r_i$ reduce modulo $r_j$ for $j\ne i$. Only $h_0$ and $v'h_0/r_i$ can occur. Hence

   $$
   v=A_i r_i+B_i v',\qquad B_i\ge1 .
   $$

   Positivity uses primality of $v$. If every $B_i=1$, then $h_0\mid v-v'$ although $v,v'<h_0$. Otherwise $v'\le v/2$, halving $G$.

The minimum never increases. Between its halvings, step 3 can apply only $O(\log n)$ times since $G\le n$. With main colors unchanged and $qG>n$, each tracked row changes by halvings as in [tracking](../15_mixed/1_tracking.md#15_mixed/1_tracking::lem::tracking). $\blacksquare$

---

<a id="18_intersection/4_complements::lem::four_complements"></a>`lem::four_complements` << [18_intersection/1_data::def::intersection](1_data.md#18_intersection/1_data::def::intersection), [def::complements](#18_intersection/4_complements::def::complements), [18_intersection/1_data::def::transfer_data](1_data.md#18_intersection/1_data::def::transfer_data)

**Lemma (Four triple divisors).**
Case 3 of [three_cases](3_cases.md#18_intersection/3_cases::lem::three_cases) satisfies [complements](#18_intersection/4_complements::def::complements) with $d=4$. We may impose [transfer_data](1_data.md#18_intersection/1_data::def::transfer_data) and, on both tracked rows,

$$
\begin{gathered}
0.6095<\Lambda<4x/3,\qquad
\beta<P_i<x-2\beta,\qquad U_F>0.8875,\qquad U_F-\Lambda<0.370 .
\end{gathered}
$$

Each prime of $t_F$ outside $G$ has multiplicity $j\le3$. If $j=1$, its logarithm $l$ exceeds $\beta$. If $j=2$ then $l>0.1413$, and if $j=3$ then $0.1157<l<0.124$.

**Proof.**

1. **Four parameters.** Apply [factor_test](../15_mixed/3_factors.md#15_mixed/3_factors::lem::factor_test) to the least factor of each $h_i$ to obtain $\log_n h_i>(2.6-2x)/3.5$. Thus

   $$
   4x/3>\Lambda=\tfrac13\sum_i\log_n h_i>(8/21)(2.6-2x)\ge12.8/21>0.6095 .
   $$

   All factors occur singly, giving the bounds on $P_i$. We have $y+\Lambda>1$ by [three_cases](3_cases.md#18_intersection/3_cases::lem::three_cases), so [complement_count](#18_intersection/4_complements::lem::complement_count) applies.

2. **The remaining quotient.** Compare with $qh_4$ at either end. Then

   $$
   R=U_F-\Lambda\le1-Z-P_4\le1-x-\Lambda/4<0.370
   $$

   using the preceding linear lower bound on $\Lambda$ and $x>26/55$. Since $R<3\beta$, at least two of the original primes still occur singly. The smaller of these has exponent at most $P_3<(0.5-\beta)/2$, since $p_2p_3p_4<a$. Hence [full_test](1_data.md#18_intersection/1_data::lem::full_test) gives $2U_F>3.1-7.5(0.5-\beta)/2=1.775$.

3. **Extra primes.** By [full_test](1_data.md#18_intersection/1_data::lem::full_test) an extra prime has $(6.5+j)l>1.1$ and $jl\le R$, excluding $j\ge4$ since $2.625(0.370)<1.1$. For $j=1,2,3$ we have respectively $l>\beta,\alpha,1.1/9.5$. For $j=2,3$ the quotient $t_F/G$ equals $\ell^j$, as $R-2\alpha<0.112$ leaves no room for another factor. With $j=2$ the test gives $12.5l>3.1-2\Lambda>3.1-4/3$. For $j=3$ use $l\le R/3$.

   Every $t_F$ has at least five factors since $U_F>\Lambda$. For five, all multiplicities are at most two. We have $x+U_F-l>1$ since external primes leave at least $\Lambda$ and the original ones have $P_i<0.207$. This proves the three conditions. $\blacksquare$

---

<a id="18_intersection/4_complements::prop::transfer_ready"></a>`prop::transfer_ready` << [18_intersection/1_data::def::intersection](1_data.md#18_intersection/1_data::def::intersection), [18_intersection/1_data::def::transfer_data](1_data.md#18_intersection/1_data::def::transfer_data)

**Proposition (Summary of the alternatives).**
Within the local budget the three conditions of [transfer_data](1_data.md#18_intersection/1_data::def::transfer_data) hold. Either the final inequality there holds for some $\bar h$, or we have the full conclusion of [four_complements](#18_intersection/4_complements::lem::four_complements).

**Proof.**

Run [full_test](1_data.md#18_intersection/1_data::lem::full_test) at $C$. Apply [fourth_list](2_repeated.md#18_intersection/2_repeated::lem::fourth_list) and [three_entries](2_repeated.md#18_intersection/2_repeated::lem::three_entries) when possible. Otherwise use [three_cases](3_cases.md#18_intersection/3_cases::lem::three_cases), followed by [first_two](3_cases.md#18_intersection/3_cases::lem::first_two) or [four_complements](#18_intersection/4_complements::lem::four_complements). The latter case uses [full_test](1_data.md#18_intersection/1_data::lem::full_test) also at $D$, justified separately by [complement_count](#18_intersection/4_complements::lem::complement_count). Each repetition estimate holds on its own subsequence of returns. $\blacksquare$
