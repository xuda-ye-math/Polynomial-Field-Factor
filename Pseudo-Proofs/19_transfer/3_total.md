---
namespace: 19_transfer/3_total
imports:
  - ../4_relations/6_entry.md
  - ../5_sizes/7_moments.md
  - ../6_four_points/2_rows.md
  - ../6_four_points/3_directions.md
  - ../8_prime_indices/3_counts.md
  - ../10_signs/1_equations.md
  - ../10_signs/4_obstruction.md
  - ../18_intersection/1_data.md
  - ../18_intersection/4_complements.md
  - 1_comparisons.md
  - 2_thresholds.md
---

# Summing over all targets of one index

The use of every same-index target allows a single sum of degrees in the diagonal congruence. This removes a factor equal to the number of sets.

<a id="19_transfer/3_total::lem::negative_total"></a>`lem::negative_total` << [8_prime_indices/3_counts::def::coefficients](../8_prime_indices/3_counts.md#8_prime_indices/3_counts::def::coefficients), [6_four_points/3_directions::def::direction](../6_four_points/3_directions.md#6_four_points/3_directions::def::direction)

**Lemma (A bound for the whole row).**
Suppose $d_q=-j<0$ and a common divisor $N$ works in [coefficients](../8_prime_indices/3_counts.md#8_prime_indices/3_counts::def::coefficients) for every target of index $q$. Put $I=\sum_{J\ne F} i_J$. If $j I^2=o(q)$ then $j=1$, $l_q=3$, and the off-diagonal direction sums between sets of this index are all $\pm1\bmod q$.

**Proof.**

By [negative_row](../8_prime_indices/3_counts.md#8_prime_indices/3_counts::lem::negative_row) we have $I\ge i\ge1$. For $J\ne F$ we have $i_J\le I$ and $(1+j e_J)i\le2j I=o(q)$. Thus the congruence of that lemma gives equality. Consequently

$$
(l_q-1)i\le I,\qquad D=ji,\qquad
|b_J|\le e_JD+i_J\le2i_J .
$$

By [parity](../5_sizes/7_moments.md#5_sizes/7_moments::lem::parity), $l_q\ge3j$. In [diagonal_sign](../8_prime_indices/3_counts.md#8_prime_indices/3_counts::lem::diagonal_sign) the left side is at most $4jI^2$. The right side has magnitude $O(l_q j^2 i^2)=O(j I^2)$ as well. This lifts the congruence to an equality with $D^2=o(q)$. The result follows. $\blacksquare$

---

<a id="19_transfer/3_total::lem::positive_pass"></a>`lem::positive_pass` << [19_transfer/1_comparisons::def::targets](1_comparisons.md#19_transfer/1_comparisons::def::targets), [6_four_points/3_directions::def::direction](../6_four_points/3_directions.md#6_four_points/3_directions::def::direction)

**Lemma (Only the first index can be positive).**
After [target_divisibility](2_thresholds.md#19_transfer/2_thresholds::prop::target_divisibility) all tests at positive indices pass and

$$
d_a=1,\qquad d_b,d_c<0 .
$$

**Proof.**

Take a designated source $C,D,E$ at a positive index $q$, with list and $K$ as in [targets](1_comparisons.md#19_transfer/1_comparisons::def::targets). Some $w$ is a proper divisor of $K$ since the list has gcd one. By [target_list](1_comparisons.md#19_transfer/1_comparisons::lem::target_list) and [transfer_data](../18_intersection/1_data.md#18_intersection/1_data::def::transfer_data) every prime factor of $K/w$ has exponent above $0.1157$. If there were any internal nonmultiple, [positive_test](../6_four_points/3_directions.md#6_four_points/3_directions::lem::positive_test) would give

$$
q^2 K\le nw,\qquad 2x+0.1157\le1,
$$

impossible since $x>0.472$. Thus the direction tests pass. Two positive indices are impossible by [positives](../10_signs/4_obstruction.md#10_signs/4_obstruction::lem::positives), since $x+4u\ge9x$. Apply [negative_choice](../8_prime_indices/3_counts.md#8_prime_indices/3_counts::lem::negative_choice). $\blacksquare$

---

<a id="19_transfer/3_total::lem::large_quotient"></a>`lem::large_quotient` << [19_transfer/1_comparisons::def::targets](1_comparisons.md#19_transfer/1_comparisons::def::targets), [8_prime_indices/3_counts::def::coefficients](../8_prime_indices/3_counts.md#8_prime_indices/3_counts::def::coefficients), [6_four_points/3_directions::def::direction](../6_four_points/3_directions.md#6_four_points/3_directions::def::direction)

**Lemma (A large quotient at either negative index).**
Suppose $x>0.45$, $d_a=1$, $d_b,d_c<0$ and the test at $a$ passes, as in [positive_pass](#19_transfer/3_total::lem::positive_pass). Take $F=C$ or $D$ and its index $q=n^Z$. Suppose a number $N$ divides all nonmatching nonmultiples to every set of index $q$, and $h\mid N$ is the cofactor of any degree $qh$ at $F$. For any fixed $\epsilon_0>0$ it is impossible to have

$$
3x+2s\ge2+\epsilon_0,\qquad s=\log_n(N/h).
$$

**Proof.**

Write $d_q=-j$. Compare the row of degree $qh$ with the indicated nonmultiples at all targets other than $F$. By [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows) and [negative_choice](../8_prime_indices/3_counts.md#8_prime_indices/3_counts::lem::negative_choice), the sum $I$ in [negative_total](#19_transfer/3_total::lem::negative_total) satisfies

$$
I\le nh/(q N)=n^{1-Z-s},\qquad
j I^2/q\le n^{2-x-2Z-2s}=o(1).
$$

Thus $j=1$, $l_q=3$ and all direction sums at $q$ have the required signs. The same signs hold at $a$ by hypothesis. In [sign_data](../10_signs/1_equations.md#10_signs/1_equations::def::sign_data) take $p=a$, $v=q$, $\eta=-1$. All three gaps follow from $x>0.45$ since $3x+2u,x+3u\ge7x$ and $4x+3y+2z\ge9x$. This contradicts [sign_obstruction](../10_signs/4_obstruction.md#10_signs/4_obstruction::prop::sign_obstruction). $\blacksquare$

---

<a id="19_transfer/3_total::lem::last_triples"></a>`lem::last_triples` << [19_transfer/1_comparisons::def::targets](1_comparisons.md#19_transfer/1_comparisons::def::targets), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (Reduction to four complementary products).**
The only intersecting case that may remain after these tests is the case of [four_complements](../18_intersection/4_complements.md#18_intersection/4_complements::lem::four_complements).

**Proof.**

Use [transfer_ready](../18_intersection/4_complements.md#18_intersection/4_complements::prop::transfer_ready), [target_divisibility](2_thresholds.md#19_transfer/2_thresholds::prop::target_divisibility) and [positive_pass](#19_transfer/3_total::lem::positive_pass). With $N=G$, $F=C$, the last inequality of [transfer_data](../18_intersection/1_data.md#18_intersection/1_data::def::transfer_data) is impossible by [large_quotient](#19_transfer/3_total::lem::large_quotient). $\blacksquare$
