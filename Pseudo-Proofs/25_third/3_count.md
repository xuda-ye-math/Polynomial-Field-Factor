---
namespace: 25_third/3_count
imports:
  - ../4_relations/6_entry.md
  - ../5_sizes/6_counts.md
  - ../6_four_points/2_rows.md
  - ../6_four_points/3_directions.md
  - ../8_prime_indices/3_counts.md
  - ../10_signs/4_obstruction.md
  - ../14_divisibility/4_exit.md
  - ../19_transfer/3_total.md
  - 1_exception.md
  - 2_cost.md
---

# Counting the exceptional degree

The error from a matching can be handled in the same congruence as the diagonal. Use [exception_cuts](2_cost.md#25_third/2_cost::lem::exception_cuts) at both sources.

<a id="25_third/3_count::prop::no_exception"></a>`prop::no_exception` << [25_third/1_exception::def::exception](1_exception.md#25_third/1_exception::def::exception), [8_prime_indices/3_counts::def::coefficients](../8_prime_indices/3_counts.md#8_prime_indices/3_counts::def::coefficients), [6_four_points/3_directions::def::direction](../6_four_points/3_directions.md#6_four_points/3_directions::def::direction), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Proposition (Exclusion of two factors).**
Within the local budget, every degree examined in [last_cells](1_exception.md#25_third/1_exception::def::last_cells) has at least three factors.

**Proof.**

Suppose [exception](1_exception.md#25_third/1_exception::def::exception) holds. Apply [exception_source](1_exception.md#25_third/1_exception::lem::exception_source), [exception_sizes](2_cost.md#25_third/2_cost::lem::exception_sizes) and [exception_cuts](2_cost.md#25_third/2_cost::lem::exception_cuts).

1. **The count modulo the index.** Fix $F=C$ or $D$ of index $q$ and write $T_q=ad$ where $d$ is the other index in $\{b,c\}$. In a cell to a target of the same index let $e$ count matchings, including the diagonal. Let $m_0$ count degrees equal to $fg$ and let $iG$ be the sum of all other nonmatching nonmultiples. At the partner $e=m_0=0$ and the sum is $i_*G$, with $i_*>0$ by [divides](../14_divisibility/4_exit.md#14_divisibility/4_exit::prop::divides). Thus

   $$
   T_q\equiv i_*G\equiv e+m_0fg+iG,\qquad d_q i_*G\equiv1\bmod q
   $$

   by [unique](../5_sizes/6_counts.md#5_sizes/6_counts::lem::unique). With $g_0=G/(fg)$ we obtain

   $$
   g_0(i-i_*+e d_q i_*)+m_0\equiv0\bmod q .
   $$

   By [negative_choice](../8_prime_indices/3_counts.md#8_prime_indices/3_counts::lem::negative_choice) and [signs](../5_sizes/6_counts.md#5_sizes/6_counts::lem::signs), $|d_q|<2q/a$. The absolute value on the left is at most

   $$
   (3+2q/a)T_q/(fg)\le5qd/(fg)=o(q)
   $$

   since $z<0.528<\kappa$. Thus $g_0\mid m_0$. Take a main parameter $fr$. Comparing $qfr$ with all degrees $fg$ by [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows) gives

   $$
   m_0\le n/(qgr)<n^{1-0.445-0.245-0.1675}<n^{0.335}<g_0 .
   $$

   Hence $m_0=0$.

2. **The signs.** If $d_a=1$, choose $q$ with $d_q=-j\le-3$ by [negative_choice](../8_prime_indices/3_counts.md#8_prime_indices/3_counts::lem::negative_choice). Apply [negative_total](../19_transfer/3_total.md#19_transfer/3_total::lem::negative_total) with divisor $G$. Since the target sets are disjoint,

   $$
   I\le n/G,\qquad jI^2/q\le 2n^{2-x-2U}=o(1)
   $$

   by [exception_sizes](2_cost.md#25_third/2_cost::lem::exception_sizes). This contradicts $j\ge3$.

   If $d_a<0$, both other coefficients are one. Their direction tests pass by [positive_test](../6_four_points/3_directions.md#6_four_points/3_directions::lem::positive_test) since $qG>n$. But $x>0.445$ gives $x+4u\ge9x>4.005$, contradicting [positives](../10_signs/4_obstruction.md#10_signs/4_obstruction::lem::positives). $\blacksquare$
