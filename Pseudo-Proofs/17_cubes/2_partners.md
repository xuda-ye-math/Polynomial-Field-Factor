---
namespace: 17_cubes/2_partners
imports:
  - ../6_four_points/2_rows.md
  - ../15_mixed/2_other_rows.md
  - ../15_mixed/3_factors.md
  - ../15_mixed/4_semiprimes.md
  - 1_exact.md
---

# The third side in the presence of a cube

Use the bounds of [cube_exact](1_exact.md#17_cubes/1_exact::lem::cube_exact) and [small_square](1_exact.md#17_cubes/1_exact::lem::small_square). The letter $t=n^B$ denotes a nonmultiple in the partner cell from $E$. For every $w$ between $C$ and $E$, [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows) and [short_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::short_rows) give

$$
g=\gcd(t,w)>1,\qquad B\le1-x-W+2\log_n g .
$$

If $H_a\mid G$ divides every such $t$, then $G H_a\le3nw$ by [common_moduli](../15_mixed/2_other_rows.md#15_mixed/2_other_rows::lem::common_moduli).

<a id="17_cubes/2_partners::lem::other_cube"></a>`lem::other_cube` << [17_cubes/1_exact::def::cube](1_exact.md#17_cubes/1_exact::def::cube)

**Lemma (A prime or another cube).**
The coprime parameter $h'$ in [cube](1_exact.md#17_cubes/1_exact::def::cube) must be a semiprime.

**Proof.**

A $w$ missing $h'$ completely must be $p^3$, since $w=1,p,p^2$ are excluded. If $h'$ is a prime or a power of a prime, such a $w$ occurs by the gcd of the list. Comparing with $p^3$ shows that $p^2\mid t$ since otherwise $B\le1-x-P<\kappa$ by [cube_exact](1_exact.md#17_cubes/1_exact::lem::cube_exact).

1. **A prime.** A $w$ missing $p$ must then equal $h'$. Thus $h'\mid t$. Take $H_a=p^2h'$ and $w=h'$ to contradict $\Lambda+2P>0.811+2(0.128)>1$.
2. **Another cube $r^3$.** Use the same argument to get $r^2\mid t$. Adding the first tests of [cube_exact](1_exact.md#17_cubes/1_exact::lem::cube_exact) for the two bases gives

   $$
   (4+9.5/3)\Lambda>6.2,\qquad \Lambda>37.2/43 .
   $$

   Take $H_a=p^2r^2$ and $w=\min(p^3,r^3)$. Then $\log_n(G H_a/w)\ge7\Lambda/6>1$ by a fixed margin, again impossible. $\blacksquare$

---

<a id="17_cubes/2_partners::def::cube_pair"></a>`def::cube_pair` << [17_cubes/1_exact::def::cube](1_exact.md#17_cubes/1_exact::def::cube)

**Definition (A semiprime partner of a cube).**
Write $h'=rs$, $R=\log_n r\le S=\log_n s$, allowing $r=s$. Both exponents exceed $\beta$ by [main_shapes](../15_mixed/3_factors.md#15_mixed/3_factors::lem::main_shapes), and $R+S>\sigma_0$ by [semiprime_test](../15_mixed/4_semiprimes.md#15_mixed/4_semiprimes::prop::semiprime_test). Let

$$
j_0=\min(2,\max_w v_p(w)),\qquad H_a=p^{j_0}rs .
$$

---

<a id="17_cubes/2_partners::lem::cube_third"></a>`lem::cube_third` << [def::cube_pair](#17_cubes/2_partners::def::cube_pair)

**Lemma (A single threshold).**
The list of sum $b$ contains $rs$ and is contained in

$$
\{rs,p^3,pr,ps,p^2r,p^2s\}.
$$

We have $j_0\ge1$. Any nonmultiple $t$ not divisible by $H_a$ has $B<0.780$.

**Proof.**

1. **Possible parameters.** By [small_square](1_exact.md#17_cubes/1_exact::lem::small_square) and $z+3P+\min(R,S)>1$, $w$ cannot equal $r$ or $s$. The inequality $3P+\min(R,S)>1/2$ excludes any proper multiple of $p^3$. If $P+R+S\le1/2$, then $3\Lambda+4P\le1.5+10P$, so $P>0.16$ by [cube_exact](1_exact.md#17_cubes/1_exact::lem::cube_exact), contrary to $R+S>\sigma_0$. This proves the list. Its gcd is one, so $rs$ and an entry containing $p$ both occur.

2. **Missing factors.** If $rs\nmid t$, comparison with $rs$ gives

   $$
   B\le1-x+S-R\le1-2R<0.707 .
   $$

   If $p^{j_0}\nmid t$, the list cannot contain $p^3$ by the argument in [other_cube](#17_cubes/2_partners::lem::other_cube). For a parameter $p^2r$ or $p^2s$, write $A=R$ or $S$ accordingly. Then

   $$
   B\le1-x+A\le1.5-x-2P<0.780
   $$

   since $2P+A\le y$. If neither occurs, both $pr$ and $ps$ occur with $r\ne s$ by the gcd. Now $p\nmid t$, and comparison with $pr$ gives $B\le1-x+R-P\le1-x/2-P<0.656$. $\blacksquare$
