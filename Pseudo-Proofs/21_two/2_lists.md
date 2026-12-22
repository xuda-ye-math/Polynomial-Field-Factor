---
namespace: 21_two/2_lists
imports:
  - ../4_relations/6_entry.md
  - ../6_four_points/2_rows.md
  - ../15_mixed/2_other_rows.md
  - 1_changes.md
---

# The remaining cofactors

In [two_values](1_changes.md#21_two/1_changes::def::two_values) we can work with fixed tracked rows by [two_changes](1_changes.md#21_two/1_changes::lem::two_changes). A simple count permits cutting rows with a common divisor even when the intermediate refinements lose that divisor.

<a id="21_two/2_lists::lem::fixed_divisor"></a>`lem::fixed_divisor` << [6_four_points/2_rows::def::cells](../6_four_points/2_rows.md#6_four_points/2_rows::def::cells)

**Lemma (Counting cuts by a divisor).**
In a cell of target size $M$ the number of strict cuts of colors having degree divisible by a fixed integer $g>0$ is at most $2M/g$.

**Proof.**

Use containment of the cut colors to form a forest, with the largest colors as roots. Give each node weight equal to its degree divided by $g$. These are positive integers. The child weights sum to at most the parent's weight, strictly less for a single child. By induction a subtree of root weight $v$ has at most $2v-1$ nodes. The roots are disjoint and their weights sum to at most $M/g$. $\blacksquare$

---

<a id="21_two/2_lists::lem::two_lists"></a>`lem::two_lists` << [21_two/1_changes::def::two_values](1_changes.md#21_two/1_changes::def::two_values), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (A prime quotient and its divisors).**
For both $F=C,D$ we may require $d_F$ prime and $0.221<P<0.32$. In both cells from $F$ to $F'$ and $E$, every degree $qw$ can be required to have $1<w\mid t_F$.

**Proof.**

1. **The quotient.** If $d_F$ is composite, its least prime has logarithm at most $P/2<0.16<R$ by [two_sizes](1_changes.md#21_two/1_changes::lem::two_sizes). Its full power divides $d_F$. Cut $t_F$ by part 1 of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors), at costs bounded by

   $$
   T+2H+6.25P<4,\qquad T+2H+5P<4 .
   $$

   If $d_F$ is prime and $P\le0.221$, it is prime to $N$, and $T+2H+9.5P<4.1$ suffices with the same second bound. All repetitions are covered by [two_changes](1_changes.md#21_two/1_changes::lem::two_changes).

2. **The cofactor.** Write $g=\gcd(w,t_F)$. We have $w\le c$ by [other_rows](../15_mixed/2_other_rows.md#15_mixed/2_other_rows::lem::other_rows). If $g$ contains at least two factors, $\log_n(w/g)<0.541-2(0.221)=0.099$. Otherwise use

   $$
   (t_F/g) q(w/g)\le n
   $$

   by [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows) to get the same bound. Also $g>1$ by $qt_F>n$. If $w/g>1$, it is prime to $qt_F$ and we cut $qw$ on any prime of $w/g$.

   With $t_F$ fixed, $g$ has boundedly many choices. Apply [fixed_divisor](#21_two/2_lists::lem::fixed_divisor) to $qg$, with target size at most $qc$ since the targets are $F'$ and $E$. The charge for repetitions is at most $z-\log_n g<0.32$. Thus the ordinary and second totals are at most

   $$
   3+0.32+7.5(0.099)<4.1,\qquad 3+0.32+3(0.099)<4 .
   $$

   This leaves the claimed divisibility. $\blacksquare$
