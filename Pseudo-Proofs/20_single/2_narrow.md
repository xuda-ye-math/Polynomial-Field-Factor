---
namespace: 20_single/2_narrow
imports:
  - ../4_relations/6_entry.md
  - ../6_four_points/2_rows.md
  - ../8_prime_indices/1_parameters.md
  - ../10_signs/4_obstruction.md
  - ../15_mixed/2_other_rows.md
  - 1_exact.md
---

# The range near the direction threshold

Take [exact_single](1_exact.md#20_single/1_exact::prop::exact_single). We first handle a range in which the bounds of [positives](../10_signs/4_obstruction.md#10_signs/4_obstruction::lem::positives) might be insufficient. Here the two coprime moduli $p,h$ force a small cofactor in one of the partner cells.

<a id="20_single/2_narrow::lem::narrow_bounds"></a>`lem::narrow_bounds` << [20_single/1_exact::def::single](1_exact.md#20_single/1_exact::def::single)

**Lemma (Small cofactors).**
If $x+4u\le4.001$ then

$$
x\le x_0=4.001/9,\qquad
\lambda=R>0.210,\quad S<0.235,\quad U>0.744,\quad P>0.299 .
$$

In addition

$$
u+2z+9.5S<4.03\quad\text{if }z\le1-U+S,\qquad
L+9.5S<4.03 .
$$

**Proof.**

Use $u\ge2x$ and [exact_single](1_exact.md#20_single/1_exact::prop::exact_single). Then

$$
\lambda>(1.6-x)/5.5,\quad S<x-\lambda,\quad
2U>3.6-x-7.5\lambda\ge3.6-4.75x_0,\quad P>U-x .
$$

These give all the bounds in the first line. For the last two,

$$
\begin{aligned}
u+2z+9.5S&\le u+2-2U+11.5S
<u-1.6+12.5x-4\lambda\quad(z\le1-U+S),\\
L+9.5S&<1+u-2\delta+9.5x-(19/11)(2.1-u-\delta).
\end{aligned}
$$

Indeed $y+z\le1-2\delta$. Replace $u$ by $(4.001-x)/4$, $\lambda$ by $0.210$ and $\delta$ by zero. At $x=x_0$ the increasing bounds are below $4.01$ and $4.03$, respectively. $\blacksquare$

---

<a id="20_single/2_narrow::prop::single_gap"></a>`prop::single_gap` << [20_single/1_exact::def::single](1_exact.md#20_single/1_exact::def::single), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Proposition (Reaching the sign test).**
We may require $x+4u>4.001$.

**Proof.**

On returns with $x+4u\le4.001$, examine all main and partner degrees $qw$ at $F=C,D$ for which neither $p$ nor $h$ divides $w$. Write $g=\gcd(w,N)$. By [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows) and $qN>n$ we have $g=r$ or $s$ and

$$
\log_n(w/g)\le1-Z-U+S\le1-U-\lambda<0.046 .
$$

Here $q=n^Z$ and $Z\ge x>R+S$. Main parameters already divide $N$. If $w/g>1$ in a partner cell, each of its prime factors is prime to $qN$ by [narrow_bounds](#20_single/2_narrow::lem::narrow_bounds). Apply [other_rows](../15_mixed/2_other_rows.md#15_mixed/2_other_rows::lem::other_rows) with at most $n^{1-\kappa}$ colors by [short_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::short_rows). Both exponents are at most $4-\kappa+7.5(0.046)<4$.

Thus an examined $w$ is $r$ or $s$. It cannot be a main parameter since $L+9.5S<4.1$ contradicts [main_lower](../8_prime_indices/1_parameters.md#8_prime_indices/1_parameters::lem::main_lower).

For partner rows at $C$, comparison with $N$ gives $z\le1-U+S$. Cut $qw$ on the prime $w$ by part 1 of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors). By [narrow_bounds](#20_single/2_narrow::lem::narrow_bounds) both ordinary costs are below $4.03$, using $u+2z$ at $C$ and $L$ at $D$ before the term $9.5S$. The second costs save at least $4.5\lambda$.

Always cut a smallest multiple of $q$ in this cell. It is among those examined whenever one remains since $s<\min(p,h)$. As in [other_rows](../15_mixed/2_other_rows.md#15_mixed/2_other_rows::lem::other_rows), the new $G$ satisfies $qG>n$ at the next such return. Thus an old multiple produces only multiples. The minimum at least halves after a cut, so each cell costs only logarithmically many cuts. Now [two_moduli](../15_mixed/2_other_rows.md#15_mixed/2_other_rows::lem::two_moduli) gives $a^2\ge N\min(p,h)>n$ since $H>\sigma_0$ and $P>0.299$. This excludes the range. $\blacksquare$
