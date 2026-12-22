---
namespace: 23_rows/1_shapes
imports:
  - ../4_relations/6_entry.md
  - ../6_four_points/2_rows.md
  - ../15_mixed/1_tracking.md
  - ../15_mixed/3_factors.md
  - ../15_mixed/4_semiprimes.md
  - ../18_intersection/4_complements.md
  - ../21_two/4_counts.md
---

# Tracked rows when every main parameter is a semiprime

Use [only_semiprimes](../21_two/4_counts.md#21_two/4_counts::prop::only_semiprimes). We count prime factors with multiplicity. The next tests treat both sides of the main cell, starting at $C$.

<a id="23_rows/1_shapes::def::all_pairs"></a>`def::all_pairs` << [15_mixed/1_tracking::def::three_lists](../15_mixed/1_tracking.md#15_mixed/1_tracking::def::three_lists), [15_mixed/3_factors::def::thresholds](../15_mixed/3_factors.md#15_mixed/3_factors::def::thresholds), [15_mixed/4_semiprimes::def::semiprimes](../15_mixed/4_semiprimes.md#15_mixed/4_semiprimes::def::semiprimes)

**Definition (Minimum size and tracked degrees).**
Write

$$
H=\min_h\log_n h,\qquad U=\log_n t_C,\quad V=\log_n t_D .
$$

Thus $H$ is a minimum over the main list. For $F=C,D$ we continue to use $T=\log_n|F|$, $Z=\log_n q$ and $U_F=U,V$ respectively. By [main_shapes](../15_mixed/3_factors.md#15_mixed/3_factors::lem::main_shapes), [eligible](../15_mixed/4_semiprimes.md#15_mixed/4_semiprimes::lem::eligible) and [semiprime_test](../15_mixed/4_semiprimes.md#15_mixed/4_semiprimes::prop::semiprime_test), every prime in $G$ exceeds $n^\beta$ and

$$
x>21/55,\quad H>\sigma_0,\quad y+H>0.8 .
$$

---

<a id="23_rows/1_shapes::lem::pair_cases"></a>`lem::pair_cases` << [def::all_pairs](#23_rows/1_shapes::def::all_pairs), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (Two possible lists).**
One of the following holds.

1. There are two coprime main parameters. Then $G$ has at least four factors and $\Lambda\ge2H$.
2. We have [complements](../18_intersection/4_complements.md#18_intersection/4_complements::def::complements) with $d=3$. Thus $G=p_1p_2p_3$ for increasing distinct primes, with main values $h_i=G/p_i$. We have $H=P_1+P_2>\sigma$, $P_2+P_3<x$, and we may require

   $$
   L+2H+7.5P_1>4.1 .
   $$

In both cases

$$
y+\Lambda>1,\qquad U_F\le\min(T,1-Z+H),\qquad 2z\le1+u-U .
$$

**Proof.**

1. **Coprime values.** Their product divides $G$, so $\Lambda\ge2H$ and $G$ has at least four prime factors. In particular $y+\Lambda\ge y+2H>1$.

2. **Intersecting values.** If every two entries intersect in a prime, a square would give a common prime. Starting from an entry $rs$, the gcd condition gives entries $rp,st$ missing $s,r$, respectively. They must meet, so $p=t$, and only the three pairwise products can meet all three. The bounds on their sizes follow from [semiprime_test](../15_mixed/4_semiprimes.md#15_mixed/4_semiprimes::prop::semiprime_test).

   Here [eligible](../15_mixed/4_semiprimes.md#15_mixed/4_semiprimes::lem::eligible) gives $3y+4.75H>3.1$ and hence $y>0.4$. If $y+\Lambda\le1$, then $H\le2(1-y)/3$ and $3y+4.75H\le19/6-y/6<3.1$. Thus [complement_count](../18_intersection/4_complements.md#18_intersection/4_complements::lem::complement_count) applies. Cut $bh_3$ from $D$ using $p_1$ by [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors) if the required bound fails. The second exponent is at most $L+2H+3P_1<3.75$ and repetitions are logarithmic powers.

In both cases comparing $t_F$ with the smallest main degree gives $U_F\le1-Z+H$ by [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows). There must be a multiple $cw$ in the partner cell at $C$, since otherwise $G\mid ab$. Use $cw\le ab$ and $ct_C/w\le n$ to get the last bound. $\blacksquare$

---

<a id="23_rows/1_shapes::lem::four_cost"></a>`lem::four_cost` << [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (A test for a product of four primes).**
Suppose the source and repetition charge is $T_0\le1$. Let a row of exponent $B$ have four factors, with least prime of logarithm $l$ and multiplicity at most two. Write $\lambda=\log_n4$. A cut is available unless

$$
\begin{aligned}
T_0+2B+7.5l&>4.1+4\lambda \qquad\text{or}\\
T_0+3B+3l&>4.1+4\lambda\qquad\text{with the least prime repeated}.
\end{aligned}
$$

Either alternative implies

$$
T_0+3.875B>4.1+4\lambda,\quad B>0.8+\lambda,\quad B+l>1+\lambda .
$$

**Proof.**

Use part 1 of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors) for multiplicity one and part 2 otherwise. The extra $4\lambda$ only costs a constant factor, and the second cost is at most $3+3/4$. As $l\le B/4$, both expressions are at most $T_0+3.875B$. For the last bound in the first alternative use $7.5(B+l)>3.1+4\lambda+5.5B$. In the second use $3(B+l)>3.1+4\lambda$. $\blacksquare$
