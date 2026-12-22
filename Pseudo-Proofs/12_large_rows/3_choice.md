---
namespace: 12_large_rows/3_choice
imports:
  - ../6_four_points/3_directions.md
  - ../6_four_points/5_large_index.md
  - ../8_prime_indices/3_counts.md
  - ../10_signs/4_obstruction.md
  - ../11_small/2_bounds.md
  - ../11_small/3_transfer.md
  - 1_bounds.md
  - 2_sizes.md
---

# Choosing the starting set

Keep $J$, the six sets and the cell $C,D$ fixed as in [large_list](2_sizes.md#12_large_rows/2_sizes::lem::large_list). Use $X'$ for the partner of $X$ when $X=C,D$. The two ranges below need different reasons for the choice of $X$.

<a id="12_large_rows/3_choice::def::start"></a>`def::start` << [12_large_rows/1_bounds::def::large_rows](1_bounds.md#12_large_rows/1_bounds::def::large_rows)

**Definition (Starting conditions).**
Write $q=n^Z$ for the index of $X$ and $|X|=n^T$. We seek a color $K$ from $X$ to $X'$ of degree $N$ such that

$$
qN>n,\qquad N>\text{every proper divisor of }|X|.
$$

---

<a id="12_large_rows/3_choice::lem::first_range"></a>`lem::first_range` << [def::start](#12_large_rows/3_choice::def::start)

**Lemma (Choice by a small row).**
Suppose $x+U\le1.0001$. If a small row occurs from $C$ to $C'$, take $X=C$. Otherwise take $X=D$ and we have $u\ge z+R+\beta$. In either case [start](#12_large_rows/3_choice::def::start) holds.

**Proof.**

A small row has degree $N$ by [large_list](2_sizes.md#12_large_rows/2_sizes::lem::large_list). For $C$ use $cN>n$ by [transfer_bounds](../11_small/2_bounds.md#11_small/2_bounds::lem::transfer_bounds) and $b\le\sqrt n<N$. If no small row occurs there, a large row occurs since $c\nmid ab$. A multiple of $c$ also occurs, since $N\nmid ab$. Now [multiple](2_sizes.md#12_large_rows/2_sizes::lem::multiple) gives $ab\ge cr n^\beta$. The fixed $J$ must be between $D,D'$ and can be used in either direction. We have $y+U>1.025$ and $z<U$ by [large_bounds](1_bounds.md#12_large_rows/1_bounds::lem::large_bounds). $\blacksquare$

---

<a id="12_large_rows/3_choice::lem::second_range"></a>`lem::second_range` << [def::start](#12_large_rows/3_choice::def::start), [6_four_points/3_directions::def::direction](../6_four_points/3_directions.md#6_four_points/3_directions::def::direction), [8_prime_indices/3_counts::def::coefficients](../8_prime_indices/3_counts.md#8_prime_indices/3_counts::def::coefficients)

**Lemma (Choice by a negative index).**
Suppose $x+U>1.0001$. Then $d_a=1$ and $d_b,d_c<0$. We can take $X$ of index $q$ with $d_q=-j\le-3$. Then [start](#12_large_rows/3_choice::def::start) holds, and the partner cell from $X$ also contains a large row.

**Proof.**

1. **Signs.** At every positive index the direction test passes by [positive_test](../6_four_points/3_directions.md#6_four_points/3_directions::lem::positive_test) and [transferred](../11_small/3_transfer.md#11_small/3_transfer::prop::transferred), since $aN>n$. There cannot be two such indices by [positives](../10_signs/4_obstruction.md#10_signs/4_obstruction::lem::positives), since $x>0.4436$ and $x+4u>4.006$ by [large_bounds](1_bounds.md#12_large_rows/1_bounds::lem::large_bounds). Thus the only positive index is $a$. Use [negative_choice](../8_prime_indices/3_counts.md#8_prime_indices/3_counts::lem::negative_choice) to take $q=b$ or $c$ with $3\le j<q/a$. We have $qN>n$ and $N>n/a\ge c$.

2. **Sums.** Use [negative_row](../8_prime_indices/3_counts.md#8_prime_indices/3_counts::lem::negative_row) and [large_list](2_sizes.md#12_large_rows/2_sizes::lem::large_list), with $Y$ for the variable target set in [coefficients](../8_prime_indices/3_counts.md#8_prime_indices/3_counts::def::coefficients). Then $i>0$ and

   $$
   i_Y=(1+j e_Y)i .
   $$

   Indeed $i_Y\le n/N<q$, and $(1+j)i/q\le2i/a\le2n/(aN)=o(1)$.

   If all the nonmultiples in the partner cell are small then $q s n^\beta i\le n$ by the comparison with a parameter belonging to $r$ in [large_list](2_sizes.md#12_large_rows/2_sizes::lem::large_list). Thus

   $$
   ji\le n/(a s n^\beta)\le n^{D_0}.
   $$

   If they are all large, $V\mid i$ and hence $V\mid i_Y$. The sum of the small coefficients in each cell is less than $V$, so no small row occurs in any of these cells. Replace the common divisor $N$ by $NV$ in [negative_row](../8_prime_indices/3_counts.md#8_prime_indices/3_counts::lem::negative_row) and divide all the coefficients by $V$. The new value of $ji$ is at most

   $$
   q|X|/(aNV)=bc/(NV)\le n^{D_0}.
   $$

3. **Contradiction.** In either case all the resulting $i_Y$ are at most $2n^{D_0}$. After division by $q$ the last bound of [negative_row](../8_prime_indices/3_counts.md#8_prime_indices/3_counts::lem::negative_row) follows from

   $$
   l_q j n^{2D_0}/q\le n^{1-2x-y+2D_0}=o(1)
   $$

   by [few_sets](../6_four_points/5_large_index.md#6_four_points/5_large_index::lem::few_sets) and [large_bounds](1_bounds.md#12_large_rows/1_bounds::lem::large_bounds). This contradicts $j\ge3$. Hence both sizes occur, giving $K$ by [large_list](2_sizes.md#12_large_rows/2_sizes::lem::large_list). $\blacksquare$
