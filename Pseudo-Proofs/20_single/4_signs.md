---
namespace: 20_single/4_signs
imports:
  - ../4_relations/6_entry.md
  - ../6_four_points/2_rows.md
  - ../6_four_points/3_directions.md
  - ../8_prime_indices/1_parameters.md
  - ../8_prime_indices/3_counts.md
  - ../10_signs/4_obstruction.md
  - ../14_divisibility/4_exit.md
  - ../19_transfer/1_comparisons.md
  - ../19_transfer/3_total.md
  - 1_exact.md
  - 2_narrow.md
  - 3_missing.md
---

# Eliminating the coprime pair

All examined rows satisfy [single_missing](3_missing.md#20_single/3_missing::lem::single_missing). The last step uses the direction tests at the positive indices, followed by a sum over all targets of one negative index.

<a id="20_single/4_signs::lem::single_positive"></a>`lem::single_positive` << [20_single/1_exact::def::single](1_exact.md#20_single/1_exact::def::single), [19_transfer/1_comparisons::def::targets](../19_transfer/1_comparisons.md#19_transfer/1_comparisons::def::targets), [6_four_points/3_directions::def::direction](../6_four_points/3_directions.md#6_four_points/3_directions::def::direction)

**Lemma (Internal rows at a positive index).**
All tests at positive indices pass, and $d_a=1$, $d_b,d_c<0$.

**Proof.**

At a designated positive source, suppose there is an internal nonmultiple. If all such degrees are divisible by $K$, choose a proper divisor $w$ of $K$ from the list. This is possible by its gcd. By [positive_test](../6_four_points/3_directions.md#6_four_points/3_directions::lem::positive_test) we have $q^2 K\le nw$, impossible since $2x+\lambda>1$.

Otherwise $K=N$. All failures must have the same degree. Indeed if both $pr$ and $ps$ occur with $r<s$, a list entry missing from $pr$ must contain $s$ and have two factors. It cannot be $ps>\sqrt n$ and therefore is $rs$. Comparing $ps$ with $qrs$ gives $qpr\le n$ by [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows), contradicting [single_missing](3_missing.md#20_single/3_missing::lem::single_missing).

The one exceptional degree now divides all internal nonmultiples. Its product with $q$ exceeds $n$, again impossible by [positive_test](../6_four_points/3_directions.md#6_four_points/3_directions::lem::positive_test). Thus the tests pass by [main](../8_prime_indices/1_parameters.md#8_prime_indices/1_parameters::def::main). Use [positives](../10_signs/4_obstruction.md#10_signs/4_obstruction::lem::positives) with [exact_single](1_exact.md#20_single/1_exact::prop::exact_single) and [single_gap](2_narrow.md#20_single/2_narrow::prop::single_gap) to exclude two positive indices. Apply [negative_choice](../8_prime_indices/3_counts.md#8_prime_indices/3_counts::lem::negative_choice). $\blacksquare$

---

<a id="20_single/4_signs::prop::no_single"></a>`prop::no_single` << [20_single/1_exact::def::single](1_exact.md#20_single/1_exact::def::single), [19_transfer/1_comparisons::def::targets](../19_transfer/1_comparisons.md#19_transfer/1_comparisons::def::targets), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Proposition (Exclusion of a coprime pair).**
Within the local budget we can exclude a main prime parameter coprime to a main semiprime parameter.

**Proof.**

Apply [exact_single](1_exact.md#20_single/1_exact::prop::exact_single), [single_gap](2_narrow.md#20_single/2_narrow::prop::single_gap), [single_list](3_missing.md#20_single/3_missing::lem::single_list), [single_missing](3_missing.md#20_single/3_missing::lem::single_missing) and [single_positive](#20_single/4_signs::lem::single_positive). By [negative_choice](../8_prime_indices/3_counts.md#8_prime_indices/3_counts::lem::negative_choice) take $F=C$ or $D$ with index $q$ and $d_q=-j\le-3$, where $j<q/a$.

1. **The exceptional degree.** If $pr$ is exceptional to some target, compare it with $qrs$ by [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows). We get $qps\le n$ and hence $qpr\le n$, impossible. Only $ps$ with $s>r$ can remain.

   In the notation of [coefficients](../8_prime_indices/3_counts.md#8_prime_indices/3_counts::def::coefficients) write the total of nonmatching nonmultiples to $J$ as $i_J N+v_J ps$, counting just the exceptions in the second term. There are none to the partner by [divides](../14_divisibility/4_exit.md#14_divisibility/4_exit::prop::divides). Write $i=i_{F'}$. From $T_q\equiv iN\equiv e_J+i_JN+v_J ps$ and $-jT_q\equiv1\bmod q$ we get

   $$
   v_J\equiv r\big((1+j e_J)i-i_J\big)\bmod q .
   $$

2. **Lifting.** Compare with $qp$ to bound $i_J\le n/(qrs)$ and $ji\le n/(ars)$. Compare each exception with $qrs$ to get $v_J\le n/(qrp)<r$ since $x+3\lambda>1$. Thus the left side is $o(q)$ since $R\le x/2$, and the right side has absolute value at most $3n/(as)=o(q)$ by $2x+\lambda>1$ with a fixed gap. This is an equality, so $r\mid v_J$ and $v_J=0$ for every $J$.

3. **The full sum.** Now $N$ divides all the required degrees. Apply [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows) to $qp$ and all these rows together. In [negative_total](../19_transfer/3_total.md#19_transfer/3_total::lem::negative_total) we have

   $$
   I\le n/(qrs),\qquad jI^2/q\le n^{2-3x-2H}=o(1)
   $$

   since $3x+2H\ge x+2(x+2\lambda)>32/75+2(1-\beta)>2$. This contradicts $j\ge3$. $\blacksquare$
