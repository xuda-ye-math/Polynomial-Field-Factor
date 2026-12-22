---
namespace: 23_rows/2_tests
imports:
  - ../4_relations/6_entry.md
  - ../15_mixed/1_tracking.md
  - ../18_intersection/4_complements.md
  - 1_shapes.md
---

# Tests for the least prime and the extra powers

Throughout [pair_cases](1_shapes.md#23_rows/1_shapes::lem::pair_cases) use the name extra factors for the factors of $t_F/G$. When $G$ has three factors the two tracked rows change only logarithmically many times up to powers, by [complement_count](../18_intersection/4_complements.md#18_intersection/4_complements::lem::complement_count). Otherwise [tracking](../15_mixed/1_tracking.md#15_mixed/1_tracking::lem::tracking) is available on both sides.

<a id="23_rows/2_tests::lem::small_powers"></a>`lem::small_powers` << [23_rows/1_shapes::def::all_pairs](1_shapes.md#23_rows/1_shapes::def::all_pairs), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (Small primes in tracked rows).**
If $G$ has at least four factors we can require all prime factors of $t_F$ to exceed $n^\beta$ on each side. If $G$ has three factors we can require this with the following possible exceptions, writing $l=\log_n\ell$.

$$
t_F=G\ell^2,\quad \alpha<l\le\beta,\qquad\text{or}\qquad
t_F=G\ell^3,\quad 1.1/9.5<l<0.4/3 .
$$

**Proof.**

For $\ell^j\parallel t_F$ with $l\le\beta$ we have $\ell\nmid G$. Use part 3 of [tracking](../15_mixed/1_tracking.md#15_mixed/1_tracking::lem::tracking), possible since $qG>n$. This removes $j=1$. When $\Lambda\ge2H$ we have $jl\le1-Z-H<0.2$, so for $j\ge2$,

$$
(6.5+j)l<4.25(0.2),\qquad (2+j)l<2(0.2).
$$

In the other case

$$
jl\le U_F-\Lambda\le1-Z-P_3<0.4
$$

since $y+H>0.8$, $y\ge H$, $P_3\ge H/2$. For $j\ge4$ use $2.625(0.4)<1.1$. For $j=2,3$ this removes all but the stated ranges, with second increment below $0.8$. In either remaining range all other extra factors would have total logarithm less than $0.4-2\alpha<\beta$. Any prime among them would be removable by the same test, using $(6.5+j')/j'\le4.25$ for multiplicity $j'\ge2$. $\blacksquare$

---

<a id="23_rows/2_tests::lem::row_tests"></a>`lem::row_tests` << [23_rows/1_shapes::def::all_pairs](1_shapes.md#23_rows/1_shapes::def::all_pairs), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (The remaining degrees).**
After further tests the following hold.

1. If $t_F$ has three factors, then $t_F=G$ and

   $$
   2\Lambda+7.5P_1>3.1,\quad \Lambda>31/45,\quad
   x>0.459,\quad 0.221<P_1<P_3<0.279,\quad z<0.541 .
   $$

2. If $t_F$ has four factors, impose the alternatives of [four_cost](1_shapes.md#23_rows/1_shapes::lem::four_cost) with $B=U_F$ and $T_0=T$ when $G$ has three factors. When $G$ has at least four, impose them only on side $C$, taking $T_0=u+\delta$.
3. The cube exception in [small_powers](#23_rows/2_tests::lem::small_powers) is absent. For a square exception we have $T+2U_F+8.5l>4.1$. On side $C$ this gives $H>0.426$ and $H+4l>1$.

**Proof.**

1. **Three factors.** Since $G\mid t_F$ we must have $t_F=G$. Use [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors) on $p_1$ with source $T$, counting changes by [complement_count](../18_intersection/4_complements.md#18_intersection/4_complements::lem::complement_count). We have $3P_1\le\Lambda<x+P_1<1/2+P_1$, so $P_1<1/4$, $\Lambda<3/4$, and the second cost is at most $1+2(0.75)+3(0.25)$. The ordinary test leaves $2\Lambda+7.5P_1>3.1$.

   Hence $4.5\Lambda>3.1$, $9.5P_1>2.1$ and $x>P_2+P_3\ge2\Lambda/3$. Use $P_3<x-P_2$ and $z\le1-y$ to conclude.

2. **Four factors.** The least prime has multiplicity at most two by [pair_cases](1_shapes.md#23_rows/1_shapes::lem::pair_cases). Apply [four_cost](1_shapes.md#23_rows/1_shapes::lem::four_cost). For $G$ with three factors use [complement_count](../18_intersection/4_complements.md#18_intersection/4_complements::lem::complement_count) at both sources. Otherwise [tracking](../15_mixed/1_tracking.md#15_mixed/1_tracking::lem::tracking) gives the charge $u+\delta\le1$ at $C$.

3. **Small powers.** For an extra small square use part 1 of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors) on $\ell$, at second cost at most $3+4\beta$. At $C$, $4.1<u+2U+8.5l\le2+2H+8.5l$ gives $H>1.05-4.25l>0.426$ and $H+4l>1.05-0.25l>1$.

   For a cube at $C$ we have

   $$
   z\le1-P_3-3l<1-\sigma/2-3(1.1/9.5)<0.471 .
   $$

   A cut on $\ell$ has ordinary total at most $6(0.471)+9.5(0.4)/3<4.1$, since $U\le u\le2z$. The second total is below $3+5(0.4)/3$.

   For a cube at $D$ use the same cut. By $P_3\ge H/2$ and $H\le y$, its ordinary cost is at most

   $$
   x+z+2(1-y+H)+(19/6)(1-y-H/2)
   \le x+z+2+(19/6)(1-1.5y).
   $$

   For $t_C=G$ with three factors use $x+z\le1$ and $y>0.459$. Otherwise

   $$
   2y+3.875U>4.1,\qquad y>4.1/9.75 .
   $$

   For four factors this follows from [four_cost](1_shapes.md#23_rows/1_shapes::lem::four_cost), since $G$ has three factors here. With at least five, $U>1.5\sigma+2\beta>4.1/4.875$ or $U>1.5(0.426)+2\alpha$ by the square test, and $U\le2y$.

   Substitute $z\le0.5+y-U/2$ by [pair_cases](1_shapes.md#23_rows/1_shapes::lem::pair_cases), and $U>(4.1-2y)/3.875$. The resulting affine upper bound decreases with $y$ and at $4.1/9.75$ is $319/78<4.1$. Again the second total is below $3+5(0.4)/3$. $\blacksquare$
