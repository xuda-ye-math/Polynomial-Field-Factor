---
namespace: 20_single/3_missing
imports:
  - ../4_relations/6_entry.md
  - ../6_four_points/2_rows.md
  - ../15_mixed/2_other_rows.md
  - ../19_transfer/1_comparisons.md
  - ../19_transfer/2_thresholds.md
  - 1_exact.md
  - 2_narrow.md
---

# Nonmultiples missing a factor

Use [exact_single](1_exact.md#20_single/1_exact::prop::exact_single) and [single_gap](2_narrow.md#20_single/2_narrow::prop::single_gap), with the lists and cells of [targets](../19_transfer/1_comparisons.md#19_transfer/1_comparisons::def::targets). At $C,D$ the list consists of main parameters. At $E$ we first show that every entry of its list divides $N$.

<a id="20_single/3_missing::lem::single_list"></a>`lem::single_list` << [20_single/1_exact::def::single](1_exact.md#20_single/1_exact::def::single), [19_transfer/1_comparisons::def::targets](../19_transfer/1_comparisons.md#19_transfer/1_comparisons::def::targets), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (The list of sum $b$).**
We may require $w\mid N$ for every entry between $C,E$.

**Proof.**

Put $g=\gcd(N,w)$. If $g$ contains at most one factor, the comparison $(N/g)c(w/g)\le n$ by [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows) gives $\log_n(w/g)\le1-z-2\lambda$. Otherwise use $w\le b\le n^{1-z}$. Thus in both cases

$$
\log_n(w/g)\le1-z-2\lambda<\beta .
$$

This quotient is prime to $cN$. As in [other_rows](../15_mixed/2_other_rows.md#15_mixed/2_other_rows::lem::other_rows) we can charge at most $(1-U)/2<0.156$ for repetitions. Use part 1 of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors) on a prime of the quotient if it exceeds one. Keeping the actual width and $W=\log_n w\le y$ gives the ordinary bound

$$
0.156+u+2(z+W)+7.5(1-z-2\lambda)
\le0.156+7.5-1.5x-15\lambda<4 .
$$

The last step uses $5.5\lambda>1.6-x$ and $x\le1/2$. The second bound is at most $3+0.156+3\beta<4$. $\blacksquare$

---

<a id="20_single/3_missing::lem::single_missing"></a>`lem::single_missing` << [20_single/1_exact::def::single](1_exact.md#20_single/1_exact::def::single), [19_transfer/1_comparisons::def::targets](../19_transfer/1_comparisons.md#19_transfer/1_comparisons::def::targets), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (Degrees missing the least common multiple).**
At the indicated sources we can require the following of every examined $t=n^B$. If $K\nmid t$ then

$$
K=N,\qquad t=pr\ \text{or}\ ps,\qquad qt>n .
$$

**Proof.**

1. **A missing factor.** We have $K\mid N$. Every $w$ is greater than one by [short_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::short_rows) in the direction of the smaller index, $b$ between $C,D$ and $a$ between $C,E$, and has at most two factors since $W\le y\le1/2$. Each $t$ shares a prime with every $w$ by [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows) since both $t$ and $qw$ exceed $\sqrt n$. The entries have gcd one, so $t$ is not a prime power.

   For $w\nmid t$, $g=\gcd(t,w)$ and $w/g$ are both prime. Comparison with $qw$ gives

   $$
   \log_n(t/g)\le1-x-\lambda,\qquad B\le1-x+W-2\lambda .
   $$

2. **Three or more factors.** Cut all such failures on the smallest prime of $t$, of logarithm $l\le(1-x-\lambda)/2$. Count cuts by the number of colors at a return. The source times the number of targets is at most $n$. By [short_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::short_rows), adding the number of colors per cell gives a charge of $1.5$, or $2-\kappa$ at $E$.

   If $W\le x$, then $B<0.6$ and $l<0.18$ by [exact_single](1_exact.md#20_single/1_exact::prop::exact_single). If $W>x$, we are at $E$ and $p\mid w$ since $rs<a$. The other factor gives $P\le y-\lambda$ and $U\le u-\lambda$. Thus

   $$
   4.1<3u+\delta+5.5\lambda\le1.5+5.75x,\qquad x>2.6/5.75 .
   $$

   Here $5.5\lambda>1.6-x$ gives $1-x-\lambda<0.34$, $B\le1.5-x-2\lambda<0.632$.

   For exactly three factors the ordinary cost before the charge is at most $\max(2B+7.5l,3B+3l)$ by [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors). For at least four use [power_cost](../6_four_points/2_rows.md#6_four_points/2_rows::lem::power_cost). Thus in the two cases the totals are at most

   $$
   \begin{aligned}
   &1.5+\max\{2(0.6)+7.5(0.18),3(0.6)+3(0.18),4.125(0.6)\}<4.1,\\
   &2-\kappa+\max\{2(0.632)+7.5(0.17),3(0.632)+3(0.17),4.125(0.632)\}<4.1 .
   \end{aligned}
   $$

   Both second costs are at most $1.5+3(0.632)<4$.

3. **Two factors.** Again let $l$ be the logarithm of the least prime factor of $t$. Now a failure $t$ has two distinct prime factors, both in $K$ since the list has gcd one. Thus $t\mid K\mid N$, and $K\nmid t$ requires $K=N$. As $t>\sqrt n>rs$ we have $t=pr$ or $ps$.

   On returns with $K=N$ use [many_chains](../19_transfer/2_thresholds.md#19_transfer/2_thresholds::lem::many_chains) to cut all examined $t\le n/q$. Each must be a failure since $qN>n$. The missing factor of $N$ has logarithm at most $x-l$ and at least $\lambda$. Therefore

   $$
   U\le1-x+x-l=1-l,\qquad
   4.1<u+\delta+2U+7.5\lambda\le2.5+8.5x-9.5l .
   $$

   By part 1 of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors) the ordinary total is at most

   $$
   1.5-x+2(1-x)+7.5\min\{(1-x)/2,(8.5x-1.6)/9.5\}<4.02 .
   $$

   The maximum occurs at $x=12.7/26.5$. The second total is at most $5-4.5x<4$. $\blacksquare$
