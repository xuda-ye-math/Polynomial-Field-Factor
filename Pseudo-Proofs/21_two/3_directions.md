---
namespace: 21_two/3_directions
imports:
  - ../3_computation/10_splitting.md
  - ../4_relations/6_entry.md
  - ../6_four_points/2_rows.md
  - ../6_four_points/3_directions.md
  - ../8_prime_indices/3_counts.md
  - ../10_signs/4_obstruction.md
  - ../19_transfer/1_comparisons.md
  - ../19_transfer/2_thresholds.md
  - ../19_transfer/3_total.md
  - ../20_single/3_missing.md
  - 1_changes.md
  - 2_lists.md
---

# Passing divisibility to the other rows

Continue from [two_lists](2_lists.md#21_two/2_lists::lem::two_lists). Each $t_F$ is a product of three primes whose logarithms all exceed $0.221$. In particular $t_F$ exceeds every cofactor $w\le c$ under consideration.

<a id="21_two/3_directions::lem::two_positive"></a>`lem::two_positive` << [21_two/1_changes::def::two_values](1_changes.md#21_two/1_changes::def::two_values), [19_transfer/1_comparisons::def::targets](../19_transfer/1_comparisons.md#19_transfer/1_comparisons::def::targets), [6_four_points/3_directions::def::direction](../6_four_points/3_directions.md#6_four_points/3_directions::def::direction), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (The signs in the three-value case).**
We may require $d_a=1$, $d_b,d_c<0$, with the test at $a$ passing.

**Proof.**

1. **At the three sources.** As in [single_missing](../20_single/3_missing.md#20_single/3_missing::lem::single_missing) each examined nonmultiple $t=n^B$ shares a prime with each entry of the list at that source, and cannot be a prime power. At $C,D$ this gives $N\mid t$ since $r,s$ occur. At $E$ write $K=G_b$. We have $K\mid t_C$ by [two_lists](2_lists.md#21_two/2_lists::lem::two_lists). If $K$ has only two factors, they must be distinct primes each occurring alone, so $K\mid t$.

2. **The third factor at $E$.** Take returns with $K=t_C$. If $w\nmid t$ for some entry, the missing part has logarithm at least $0.221$, so [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows) and [two_sizes](1_changes.md#21_two/1_changes::lem::two_sizes) give

   $$
   B\le1-x+y-2(0.221)<0.606 .
   $$

   Use [many_chains](../19_transfer/2_thresholds.md#19_transfer/2_thresholds::lem::many_chains) to cut all examined $t$ at $E$ up to this threshold. They are smaller than $t_C$. Two factors would give $t\mid t_C$ since both must occur among the $w$. We have $t>rs$ by [short_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::short_rows). Thus $t=rd_C$ or $sd_C$. But comparison of $t_C$ with $cr$ gives $sd_C\le n/c<n^{0.532}$, contrary to $B>\kappa$.

   Thus the degrees have at least three factors. Including repetitions, [local_bounds](../3_computation/10_splitting.md#3_computation/10_splitting::lem::local_bounds) gives ordinary and second costs at most

   $$
   1.048+4.5(0.606)<4.1,\qquad 1.048+3(0.606)<4 .
   $$

3. **The tests.** At a positive source each internal nonmultiple is now divisible by the least common multiple of its list. A proper divisor occurs as an entry by the gcd condition. By [positive_test](../6_four_points/3_directions.md#6_four_points/3_directions::lem::positive_test) and $2x+0.221>1$ there is no such nonmultiple, so all required tests pass. Use [positives](../10_signs/4_obstruction.md#10_signs/4_obstruction::lem::positives) with $x+4u\ge9x>4.068$ and apply [negative_choice](../8_prime_indices/3_counts.md#8_prime_indices/3_counts::lem::negative_choice). $\blacksquare$

---

<a id="21_two/3_directions::lem::two_extra"></a>`lem::two_extra` << [21_two/1_changes::def::two_values](1_changes.md#21_two/1_changes::def::two_values), [19_transfer/1_comparisons::def::targets](../19_transfer/1_comparisons.md#19_transfer/1_comparisons::def::targets), [6_four_points/3_directions::def::direction](../6_four_points/3_directions.md#6_four_points/3_directions::def::direction), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (No extra cofactor).**
For both $F=C,D$ each cofactor $w$ of [two_lists](2_lists.md#21_two/2_lists::lem::two_lists) divides $N$ after further affordable tests.

**Proof.**

Suppose $w\nmid N$ at $F$ of index $q$. Then $\operatorname{lcm}(w,N)=t_F$. For an examined degree $t=n^B$ at $F$, we already have $N\mid t$. If $w\nmid t$, the missing part equals the prime $d_F$ and the common divisor equals $r$ or $s$ since $qw$ and $t$ share a factor. By [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows) and [two_sizes](1_changes.md#21_two/1_changes::lem::two_sizes),

$$
B\le1-Z+S-P<1-R-P<0.558,\qquad
0<B-H<0.116 .
$$

The strict lower bound uses $t>\sqrt n>N$. Cut on a prime of $t/N$ with its full multiplicity by [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors). By [short_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::short_rows) the source, targets and number of colors cost at most $1.5$ in exponents, so both totals are at most

$$
1.5+2(0.558)+7.5(0.116)<4 .
$$

This gives divisibility by $t_F$ at every target of the source index. By [two_positive](#21_two/3_directions::lem::two_positive) we may apply [large_quotient](../19_transfer/3_total.md#19_transfer/3_total::lem::large_quotient) with this common divisor and main parameter $r$. But $3x+2(S+P)>3(0.452)+4(0.221)>2.2$. This excludes the extra cofactor. $\blacksquare$
