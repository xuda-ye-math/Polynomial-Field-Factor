---
namespace: 17_cubes/1_exact
imports:
  - ../4_relations/6_entry.md
  - ../14_divisibility/4_exit.md
  - ../15_mixed/1_tracking.md
  - ../15_mixed/2_other_rows.md
  - ../15_mixed/3_factors.md
  - ../15_mixed/4_semiprimes.md
  - ../16_coprime/3_mixed.md
---

# A cube among the main parameters

Use [no_pair](../16_coprime/3_mixed.md#16_coprime/3_mixed::prop::no_pair), keeping the tests of [factor_test](../15_mixed/3_factors.md#15_mixed/3_factors::lem::factor_test) and [semiprime_test](../15_mixed/4_semiprimes.md#15_mixed/4_semiprimes::prop::semiprime_test). A cube always has a coprime partner. We first make both tracked rows equal to the product.

<a id="17_cubes/1_exact::lem::fourth_factor"></a>`lem::fourth_factor` << [15_mixed/1_tracking::def::three_lists](../15_mixed/1_tracking.md#15_mixed/1_tracking::def::three_lists), [15_mixed/3_factors::def::thresholds](../15_mixed/3_factors.md#15_mixed/3_factors::def::thresholds)

**Lemma (A cube times a prime forces pairwise intersection).**
If a parameter $p^3r$ with $p\ne r$ is still present, then every two main parameters share a prime, and no main parameter is a prime power. Every parameter containing $p$ has the form $p^3s$ for a prime $s$ distinct from $p$.

**Proof.**

Here $P<(0.5-\beta)/3<\pi_3<\alpha<\beta$, where $P=\log_n p$. By [main_shapes](../15_mixed/3_factors.md#15_mixed/3_factors::lem::main_shapes) and [no_pair](../16_coprime/3_mixed.md#16_coprime/3_mixed::prop::no_pair) every parameter containing $p$ has the form $p^3s$, and each such parameter meets every other one. Those missing $p$ all contain $r$. A prime power meeting every parameter is impossible by their gcd. $\blacksquare$

---

<a id="17_cubes/1_exact::def::cube"></a>`def::cube` << [15_mixed/1_tracking::def::three_lists](../15_mixed/1_tracking.md#15_mixed/1_tracking::def::three_lists), [15_mixed/3_factors::def::thresholds](../15_mixed/3_factors.md#15_mixed/3_factors::def::thresholds)

**Definition (A cube and a coprime partner).**
Take a main parameter $p^3$ and a main parameter $h'$ coprime to it. By [no_pair](../16_coprime/3_mixed.md#16_coprime/3_mixed::prop::no_pair) and [fourth_factor](#17_cubes/1_exact::lem::fourth_factor), $h'$ is prime, a semiprime or another cube. Write $P=\log_n p$, $H'=\log_n h'$.

---

<a id="17_cubes/1_exact::lem::cube_exact"></a>`lem::cube_exact` << [def::cube](#17_cubes/1_exact::def::cube), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (The two tracked rows).**
Within the local budget we may assume

$$
\begin{gathered}
t_C=t_D=G=p^3h',\qquad
2\Lambda+9.5P>3.1,\quad 3\Lambda+4P>3.1,\\
0.128<P\le1/6,\qquad y+3P>0.865,\qquad y+4P>1,\\
\Lambda>0.811,\qquad x>0.4325,\qquad x+2P>0.720 .
\end{gathered}
$$

If $h'$ is another cube, the tests hold for both bases.

**Proof.**

1. **The quotient.** By [factor_test](../15_mixed/3_factors.md#15_mixed/3_factors::lem::factor_test) and [main_shapes](../15_mixed/3_factors.md#15_mixed/3_factors::lem::main_shapes), $P>0.128$ and

   $$
   y\ge3P,\qquad 3y+12.5P>3.1 .
   $$

   The two lower bounds for $y$ meet at $P=31/215$, giving the asserted bounds for $y+3P$ and $y+4P$.

   At either source $F=C,D$ use [divides](../14_divisibility/4_exit.md#14_divisibility/4_exit::prop::divides) and compare with $qh'$ to get

   $$
   p^3h'\mid t_F,\qquad t_F/(p^3h')\le n/(qp^3)<\min(n^{0.135},p) .
   $$

   If $h'$ is prime or semiprime, every prime divisor has logarithm above $0.135$ by [main_shapes](../15_mixed/3_factors.md#15_mixed/3_factors::lem::main_shapes) and $H_0\ge2.1/9.5$. Thus the quotient is prime to $h'$. For another cube interchange the bases to get the same conclusion. A new prime in $G$ with exponent below $0.135$ must occur at least twice in a main parameter, which would require exponent above $2(0.128)$ in the quotient. Thus $G=p^3h'$. We have $qG>n$ by $H'>H_0$. Use [tracking](../15_mixed/1_tracking.md#15_mixed/1_tracking::lem::tracking) on a nontrivial quotient since $7.5(0.135)<1.1$ and $3(0.135)<1$.

2. **Testing $G$.** Apply both parts of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors) on $p$ in the tracked row at $C$. Its repetitions and source have combined exponent at most one and the second cost is at most $3+5/6$. An uncut row gives

   $$
   2\Lambda+9.5P>3.1,\qquad
   \max(2\Lambda+8.5P,3\Lambda+4P)>3.1 .
   $$

   If the first term of the maximum exceeds $3.1$, then $\Lambda>4.5P$ since $P\le1/6$, so the second also exceeds it.

   Consequently $\Lambda>(3.1-4/6)/3>0.811$. We have $x\ge3P$ since $p^3<a$. Use $\Lambda\le2x$ to get $4x+9.5P>3.1$. Their intersection at $P=31/215$ gives the last two bounds. $\blacksquare$

---

<a id="17_cubes/1_exact::lem::small_square"></a>`lem::small_square` << [def::cube](#17_cubes/1_exact::def::cube), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (Removing a square in the list of sum $b$).**
For each parameter $w=n^W$ between $C$ and $E$ we can require

$$
w\mid G,\qquad 1/6<\Lambda+z-1\le W\le y,\qquad w\ne p^2 .
$$

If $h'$ is a cube we can exclude the square of its base as well.

**Proof.**

By [cube_exact](#17_cubes/1_exact::lem::cube_exact) use [other_rows](../15_mixed/2_other_rows.md#15_mixed/2_other_rows::lem::other_rows) with $J=y$ and $V_0\le(1-\Lambda)/2<0.095$, below all factor exponents. This gives divisibility and $W\ge\Lambda+z-1$. It also bounds the number of colors by $n^{0.095}$. This number strictly increases at every cut in this cell.

For $w=p^2$ use part 2 of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors) on $cp^2$. Since $z+3P\le1$,

$$
2z+11.5P\le2+5.5P<3,\qquad 3z+9P\le3 .
$$

So the ordinary exponent including repetitions is at most $1+0.095+3<4.1$ and the second is at most $1+0.095+2z+7P<4$. The same count covers either cube. $\blacksquare$
