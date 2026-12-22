---
namespace: 19_transfer/2_thresholds
imports:
  - ../3_computation/10_splitting.md
  - ../4_relations/6_entry.md
  - ../6_four_points/1_restarts.md
  - ../6_four_points/2_rows.md
  - ../14_divisibility/4_exit.md
  - 1_comparisons.md
---

# Three thresholds for divisibility

Use the sources and targets of [targets](1_comparisons.md#19_transfer/1_comparisons::def::targets). We seek $K\mid t$ for all the examined degrees, including those between the source and another set of the same index which may already carry a matching.

<a id="19_transfer/2_thresholds::lem::many_chains"></a>`lem::many_chains` << [6_four_points/2_rows::def::cells](../6_four_points/2_rows.md#6_four_points/2_rows::def::cells), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (A test across target sets).**
At a fixed designated source $F$ of prime index $q=n^Z$ one can use [chain_count](../6_four_points/2_rows.md#6_four_points/2_rows::lem::chain_count) in every cell to sets of the same index, with one fixed degree threshold per test. The combined charge in exponents for repetitions, source and all targets is at most

$$
1+\max(0,1/2-Z).
$$

This applies to a test on any subsequence of returns. After a threshold test is started, a qualifying descendant below or at that threshold must be affordable whenever that test is resumed.

**Proof.**

The first matching can interrupt the chain. Ignore it thereafter and start a fresh chain on the remaining colors if needed. Any new matching would give an exit by [stage_cost](../6_four_points/1_restarts.md#6_four_points/1_restarts::lem::stage_cost). The proof of [chain_count](../6_four_points/2_rows.md#6_four_points/2_rows::lem::chain_count) is unchanged away from the matching since no tracked parent there contains it. Multiply the count by the source size and number of target sets, whose product is at most $n$. $\blacksquare$

---

<a id="19_transfer/2_thresholds::lem::five_factors"></a>`lem::five_factors` << [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (Five or more factors).**
For a degree $t=n^B$ with at least five factors and at least two different primes, part 2 of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors) on the least prime gives exponents at most $23B/6,3B$ before the source and repetitions.

**Proof.**

For multiplicity at most two use $l\le B/5$ and $i=1$. Otherwise $(6.5+i)l\le11B/6$ and $(2+i)l\le5B/6$ as in [triple_power](../14_divisibility/4_exit.md#14_divisibility/4_exit::lem::triple_power). $\blacksquare$

---

<a id="19_transfer/2_thresholds::prop::target_divisibility"></a>`prop::target_divisibility` << [19_transfer/1_comparisons::def::targets](1_comparisons.md#19_transfer/1_comparisons::def::targets), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Proposition (A common divisor at each source).**
Within the local budget we may require $K\mid t$ for all the cells of [targets](1_comparisons.md#19_transfer/1_comparisons::def::targets).

**Proof.**

1. **A missing factor.** Use [target_list](1_comparisons.md#19_transfer/1_comparisons::lem::target_list) and [target_size](1_comparisons.md#19_transfer/1_comparisons::lem::target_size). If $w\nmid t$, write $g=\gcd(t,w)$ and $V=\log_n(w/g)$. Then

   $$
   V>0.1157,\qquad B\le1.5-x-2V<0.797 .
   $$

   If also $B>0.740$, then $V<(1.5-0.472-0.740)/2=0.144<\beta$. Thus $w/g$ is a single prime. It must occur at least twice in $w$ by [target_list](1_comparisons.md#19_transfer/1_comparisons::lem::target_list), so it divides $t$ too.

2. **Selecting tests.** Keep three separate histories per cell for the following classes of returns, in the given order. At the first failure of divisibility in a class, start the test to cut nonmultiples up to its indicated threshold for $B$. On later returns to that class continue the same test, even if the selected row has become divisible by the current $K$.

   * If $K$ has three factors and $\log_n K>0.68$, use $0.68$. In this case every entry has two factors. Indeed if an entry were $K$ then $\log_n K\le1/2$. The gcd condition forces three distinct primes with all three pairwise products present. Each prime exponent exceeds $0.68-0.5=0.18$, so failure implies $B<1.5-0.472-2(0.18)<0.68$.
   * Otherwise if every prime of $K$ has exponent at least $\beta$, use $0.740$. Step 1 excludes a larger failure.
   * Otherwise use $0.797$. For $B>0.740$, even a divisible row in this class contains a prime of logarithm below $\beta$.

3. **Charges.** By [many_chains](#19_transfer/2_thresholds::lem::many_chains) add at most $1.028$ to each estimate below. Use the least factor of $t$, of logarithm $l$. The second cost is always at most $1.028+3(0.797)<4$ including that charge.

   For $B\le0.68$ use [local_bounds](../3_computation/10_splitting.md#3_computation/10_splitting::lem::local_bounds) with ordinary total at most $1.028+4.5(0.68)<4.1$. For $0.68<B\le0.740$ a row with exactly three factors must miss some $w$. Indeed divisibility would give $t=K$ in the first class, above its threshold. At least one of $g,t/g$ has two factors. Their logarithms are at most $0.5-V$ and $1-x-V$ by [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows), so $l<0.207$. Use [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors) or [power_cost](../6_four_points/2_rows.md#6_four_points/2_rows::lem::power_cost) to get a total at most

   $$
   1.028+\max\{2(0.740)+7.5(0.207),3(0.740)+3(0.207),4.125(0.740)\}<4.1 .
   $$

   In the top range $0.740<B\le0.797$, $l<\beta$ by steps 1 and 2. With at most four factors its multiplicity is at most three. Otherwise use [five_factors](#19_transfer/2_thresholds::lem::five_factors). The total is at most

   $$
   1.028+\max\{2(0.797)+8.5\beta,3(0.797)+4\beta,(23/6)(0.797)\}<4.1 .
   $$

   All tests therefore fit even when their input lists change. $\blacksquare$
