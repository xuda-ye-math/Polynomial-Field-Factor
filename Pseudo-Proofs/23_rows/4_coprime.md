---
namespace: 23_rows/4_coprime
imports:
  - ../4_relations/6_entry.md
  - ../6_four_points/2_rows.md
  - ../15_mixed/1_tracking.md
  - ../15_mixed/2_other_rows.md
  - ../15_mixed/3_factors.md
  - ../15_mixed/4_semiprimes.md
  - 1_shapes.md
  - 2_tests.md
---

# Two coprime main parameters

Consider case 1 of [pair_cases](1_shapes.md#23_rows/1_shapes::lem::pair_cases). Here only the tracked row at $C$ is needed. Its size constrains the number of prime factors of $G$ and the list of sum $b$.

<a id="23_rows/4_coprime::lem::coprime_four"></a>`lem::coprime_four` << [23_rows/1_shapes::def::all_pairs](1_shapes.md#23_rows/1_shapes::def::all_pairs), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (Four factors at the first source).**
In this case we can require $t_C=G$ with exactly four factors. Thus $G$ is a product of two coprime main parameters, $\Lambda=U>0.8$, and $U+p>1+\log_n4$ for the least prime logarithm $p$ in $G$.

**Proof.**

By [small_powers](2_tests.md#23_rows/2_tests::lem::small_powers) all factors of $t_C$ have logarithm above $\beta$. Remove two coprime main parameters. At most one factor remains since $2\sigma_0+2\beta>1$. Suppose there is one, of logarithm $l$. We have $2H+l\le U\le\min(2z,1-z+H)$ and hence

$$
H+l/2\le z\le1-H-l,\qquad H\le0.5-0.75l<0.390.
$$

Using $x,y\le1-H-l$ in [semiprime_test](../15_mixed/4_semiprimes.md#15_mixed/4_semiprimes::prop::semiprime_test) gives

$$
H>\min\{(1.1+2l)/3.75,(0.1+3l)/1.5\}.
$$

Combining the bounds on $H$ gives $l<0.162$.

If the remaining prime divides any main parameter, it occurs there just once since $2l<\sigma_0$. Thus [factor_test](../15_mixed/3_factors.md#15_mixed/3_factors::lem::factor_test) gives

$$
4.1<1+4z+7.5l\le5-4H+3.5l .
$$

With either lower bound for $H$ the right side is below $4.1$ at $l=\beta,0.162$, hence throughout. Otherwise the remaining prime occurs just once in $t_C$. Cut it using [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors) and [tracking](../15_mixed/1_tracking.md#15_mixed/1_tracking::lem::tracking), with ordinary total

$$
u+\delta+2U+7.5l\le3+2H-2z+7.5l\le3+6.5l<4.1
$$

and second total at most $3+3l<4$. Thus $t_C=G$ and [row_tests](2_tests.md#23_rows/2_tests::lem::row_tests) with [four_cost](1_shapes.md#23_rows/1_shapes::lem::four_cost) gives the asserted bounds. $\blacksquare$

---

<a id="23_rows/4_coprime::lem::coprime_list"></a>`lem::coprime_list` << [23_rows/1_shapes::def::all_pairs](1_shapes.md#23_rows/1_shapes::def::all_pairs), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (The products at the third set).**
In case 1 every entry between $C,E$ can be required to divide $G$ and have two factors. The number $G_b$ has three or four factors. With three, the entries are all three pairwise products of distinct primes.

**Proof.**

Apply [other_rows](../15_mixed/2_other_rows.md#15_mixed/2_other_rows::lem::other_rows) at $C$ since $V_0\le(1-U)/2<0.1$. By [coprime_four](#23_rows/4_coprime::lem::coprime_four), the logarithm $A$ of any product of three factors of $G$ satisfies $A\ge\max(H+p,3p)$. In particular $A>\sigma_0+\beta>1/2$. We show $z+A>1$. It suffices to consider $0.4<z\le1/2$, since $2z\ge U>0.8$. By [semiprime_test](../15_mixed/4_semiprimes.md#15_mixed/4_semiprimes::prop::semiprime_test),

$$
H>b(z)=\min\{0.390,(3.1-2z)/5.75,(3.1-3z)/4.5\}.
$$

1. **The first alternative of [four_cost](1_shapes.md#23_rows/1_shapes::lem::four_cost).** Since $u+\delta\le z+0.5$, we have $7.5p>3.6-5z$. Now

   $$
   z+A>z+b(z)+(3.6-5z)/7.5>1 ,
   $$

   checking all three affine bounds at $0.4,0.5$.

2. **Only the second alternative.** The least prime is repeated and its square is a main parameter, so $2p\ge H$. If $z+3p\le1$ then $4.1<0.5+7z+3p\le1.5+6z$, giving $z>13/30$. Hence $z+A>z+1.5 b(z)>1$ by checking the endpoints $13/30,1/2$.

Every entry $w\mid G$ is at most $b$ and $cG/w\le n$ by [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows). Neither $w$ nor $G/w$ can have three factors. Thus $w$ has two. The conclusions on $G_b$ follow by the same gcd argument as in [pair_cases](1_shapes.md#23_rows/1_shapes::lem::pair_cases). $\blacksquare$
