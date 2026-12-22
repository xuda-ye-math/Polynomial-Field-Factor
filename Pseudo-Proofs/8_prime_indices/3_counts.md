---
namespace: 8_prime_indices/3_counts
imports:
  - ../5_sizes/6_counts.md
  - ../5_sizes/7_moments.md
  - ../6_four_points/3_directions.md
  - 1_parameters.md
---

# Counts for the three pairs of partners

Assume type I and two global colors. We give three consequences of the count equation. They use only the prime indices and the direction matrix.

<a id="8_prime_indices/3_counts::lem::negative_choice"></a>`lem::negative_choice` << [8_prime_indices/1_parameters::def::main](1_parameters.md#8_prime_indices/1_parameters::def::main), [5_sizes/7_moments::def::two](../5_sizes/7_moments.md#5_sizes/7_moments::def::two)

**Lemma (Signs).**
If $d_a<0$ then $d_b=d_c=1$. If $d_a=1$ at least one of $d_b,d_c$ is at most $-3$. For $q=b,c$ with $d_q=-j<0$ we have $j<2q/a$, and $j<q/a$ if only $d_a$ is positive.

**Proof.**

Use [signs](../5_sizes/6_counts.md#5_sizes/6_counts::lem::signs), [unique](../5_sizes/6_counts.md#5_sizes/6_counts::lem::unique) and [parity](../5_sizes/7_moments.md#5_sizes/7_moments::lem::parity). A sole positive term in $d_a bc+d_b ac+d_c ab=1$ must be the largest size. If $d_a=1$ and $d_b,d_c$ are both signs, the only possible pair is $-1,-1$. This gives $(b-a)(c-a)=a^2+1$, impossible modulo four. For the last bounds divide the count equation by $abc$ and bound the positive terms. $\blacksquare$

---

<a id="8_prime_indices/3_counts::def::coefficients"></a>`def::coefficients` << [8_prime_indices/1_parameters::def::main](1_parameters.md#8_prime_indices/1_parameters::def::main), [5_sizes/7_moments::def::two](../5_sizes/7_moments.md#5_sizes/7_moments::def::two)

**Definition (Sums in a cell).**
At a designated source $F$ of index $q$, let $J$ run through all sets of the same index, including $F$. Write $e_J$ for the number of matchings in the cell $F,J$, counting the diagonal, so $e_J\in\{0,1\}$ and $e_{F'}=0$ at the partner. Let a positive integer $N$ divide all degrees in the cell which are nonmultiples of $q$ and greater than one. Write $i_J N$ for the sum of those degrees and $i=i_{F'}$. We use a common $N$ when using several cells at once.

---

<a id="8_prime_indices/3_counts::lem::diagonal_sign"></a>`lem::diagonal_sign` << [8_prime_indices/1_parameters::def::main](1_parameters.md#8_prime_indices/1_parameters::def::main), [6_four_points/3_directions::def::direction](../6_four_points/3_directions.md#6_four_points/3_directions::def::direction)

**Lemma (Lifting a negative coefficient).**
Suppose $d_q=-j<0$. Fix a set $F$ of this index and integers $D,b_J$ for all other sets of the index, with $q\nmid D$ and $D\beta_{FJ}\equiv b_J\bmod q$. Then

$$
j\sum_{J\ne F} b_J^2\equiv D^2(2j-l_q+3)\bmod q.
$$

If this holds as an integer equality, then $j=1$ and $l_q=3$. If in addition $D^2=o(q)$, all off-diagonal direction sums within this class are $\pm1\bmod q$.

**Proof.**

Order [block_form](../6_four_points/3_directions.md#6_four_points/3_directions::def::block_form) with $p=q$ first. Reducing the first class block of [square](../6_four_points/3_directions.md#6_four_points/3_directions::lem::square) gives

$$
j B_A^2\equiv(l_q-2j)I-LL^\top\bmod q ,
$$

since $n\equiv 2+l_q T_q$ and $-jT_q\equiv1$ by [unique](../5_sizes/6_counts.md#5_sizes/6_counts::lem::unique). Its diagonal entry at $F$ gives the congruence by skew symmetry. The row of $B_A$ cannot vanish modulo $q$, since the off-diagonal entries of $LL^\top$ are among $\pm1,\pm3$ and $q>3$.

An equality thus requires $2j-l_q+3>0$. By [parity](../5_sizes/7_moments.md#5_sizes/7_moments::lem::parity), $j$ is odd and $l_q=3j+12b_q$, forcing $j=1$ and $l_q=3$. Write $b_1,b_2$ for the two numerators. Then $b_1^2+b_2^2=2D^2$. From the off-diagonal entry between the two corresponding sets,

$$
b_1 b_2\equiv D^2 e\bmod q,\qquad e\in\{\pm1,\pm3\}.
$$

If $D^2=o(q)$ this lifts since $|b_1 b_2|\le D^2$. Thus both numerators have magnitude $|D|$. One more diagonal entry gives the square of the remaining direction sum equal to one modulo $q$. $\blacksquare$

---

<a id="8_prime_indices/3_counts::lem::negative_row"></a>`lem::negative_row` << [def::coefficients](#8_prime_indices/3_counts::def::coefficients), [6_four_points/3_directions::def::direction](../6_four_points/3_directions.md#6_four_points/3_directions::def::direction)

**Lemma (One diagonal entry of the square).**
Suppose $d_q=-j<0$ and the same $N$ works for every $J$. Then $i>0$, $q\nmid iN$ and

$$
i_J\equiv (1+j e_J)i\bmod q .
$$

Put $D=ji$. There are integers $b_J$ with

$$
D\beta_{FJ}\equiv b_J\bmod q,\quad |b_J|\le e_JD+i_J,\quad
j\sum_{J\ne F} b_J^2\equiv D^2(2j-l_q+3)\bmod q.
$$

For $j\ge3$ this last congruence cannot hold as an integer equality. In particular $j\ge3$ is impossible if

$$
l_q\bigl(D^2+j\max_{J\ne F}(e_JD+i_J)^2\bigr)=o(q).
$$

**Proof.**

Modulo $q$ we have $T_q\equiv e_J+i_JN\equiv iN$ and $-jT_q\equiv1$ by [unique](../5_sizes/6_counts.md#5_sizes/6_counts::lem::unique). This proves the first claims and gives $DN\equiv-1$. In the signed sum for $\beta_{FJ}$ every term comes from a color since the direction is retained. The signed matchings contribute at most $e_JD$ after scaling. Omit the multiples of $q$ and use $DN\equiv-1$ on all remaining terms.

Apply [diagonal_sign](#8_prime_indices/3_counts::lem::diagonal_sign) with these numerators. Under the last bound both sides have magnitude $o(q)$, so the congruence would be an equality. $\blacksquare$

---

<a id="8_prime_indices/3_counts::lem::three_sums"></a>`lem::three_sums` << [8_prime_indices/1_parameters::def::main](1_parameters.md#8_prime_indices/1_parameters::def::main)

**Lemma (Three partner sums).**
Suppose the sums of the nonmultiples in the three partner cells of sizes $ab,ac,bc$ are divisible by a positive integer $N$. Write them as $iN,jN,kN$, respectively, using $k$ locally. Then $i,j,k$ are positive integers and

$$
D=\frac{a(ci+bj)-ijN}{bc}\in\mathbb Z_{>0},\qquad
Dk+ij\equiv0\bmod a .
$$

In particular, if $i\le n/(ch)$ and $j\le n/(bh)$, then

$$
1\le\frac{ij}a+\frac{2nk}{bch}\le\frac{ij}a+\frac{2n}{Nh}.
$$

The same holds after permuting the indices and their cells together.

**Proof.**

The sums cannot vanish as the corresponding indices do not divide the set sizes. Use $ab\equiv iN\bmod c$, $ac\equiv jN\bmod b$ for integrality, $iN\le ab$ for positivity and $bc\equiv kN\bmod a$ for the congruence. Hence $Dk+ij\ge a$. Bound $D$ from above by dropping the subtraction and use $kN\le bc$. $\blacksquare$
