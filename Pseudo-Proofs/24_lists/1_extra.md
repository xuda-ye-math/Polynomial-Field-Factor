---
namespace: 24_lists/1_extra
imports:
  - ../18_intersection/4_complements.md
  - ../23_rows/1_shapes.md
  - ../23_rows/2_tests.md
  - ../23_rows/3_three.md
---

# One or two extra factors

Take the second case of [pair_cases](../23_rows/1_shapes.md#23_rows/1_shapes::lem::pair_cases), using [no_three_rows](../23_rows/3_three.md#23_rows/3_three::prop::no_three_rows). The two tracked rows have at least four factors. In this case [complement_count](../18_intersection/4_complements.md#18_intersection/4_complements::lem::complement_count) controls changes of all three main values and both tracked rows.

<a id="24_lists/1_extra::def::extras"></a>`def::extras` << [23_rows/1_shapes::def::all_pairs](../23_rows/1_shapes.md#23_rows/1_shapes::def::all_pairs), [18_intersection/4_complements::def::complements](../18_intersection/4_complements.md#18_intersection/4_complements::def::complements)

**Definition (The extra primes).**
When $t_C$ has four factors write it as $G p_4$, and when $t_D$ has four write it as $G p_5$. As usual $P_j=\log_n p_j$. The extra prime can repeat one of the first three.

A side with $t_F=G r s$ for primes $r\le s$ uses $l=\log_n r$, $l'=\log_n s$. Call the square case $r=s$ with $\alpha<l\le\beta$ a small square. Otherwise both logarithms exceed $\beta$ by [row_tests](../23_rows/2_tests.md#23_rows/2_tests::lem::row_tests).

---

<a id="24_lists/1_extra::lem::extra_bounds"></a>`lem::extra_bounds` << [def::extras](#24_lists/1_extra::def::extras)

**Lemma (Sizes on the two sides).**
The number of extra factors on each side is one or two. We have

$$
\begin{gathered}
U,V>0.8,\quad 2y+3.875U>4.1,\quad u>164/195,\quad
z-y<0.089,\quad z<\Lambda,\\
U_F-\Lambda<x .
\end{gathered}
$$

On a side with five factors $U_F>0.84$. With four factors $G p_j$ we have

$$
P_j>16/95,\qquad x+H+P_j>1+\log_n4 .
$$

When $t_C=G p_4$ put $J=x+P_1+P_4$. Then $J>3.6/4.375$.

**Proof.**

1. **All rows.** Use $U_F-\Lambda\le1-y-P_3<0.4$ by [small_powers](../23_rows/2_tests.md#23_rows/2_tests::lem::small_powers). Thus [row_tests](../23_rows/2_tests.md#23_rows/2_tests::lem::row_tests) leaves at most two extra factors. With five factors outside the small square case $U_F>1.5\sigma+2\beta>164/195$. For a small square $U_F>(3.1-8.5\beta)/2>0.84$, and on side $C$ we have $U>1.5(0.426)+2\alpha$.

   With four factors use [four_cost](../23_rows/1_shapes.md#23_rows/1_shapes::lem::four_cost). Thus $2y+3.875U>4.1$ and $u>164/195=4.1/4.875$ since $U\le u$. For $y>0.4555$ use $z\le1-y$. Otherwise

   $$
   z-y\le(1-U)/2<0.5-(4.1-2y)/7.75<0.089
   $$

   by [pair_cases](../23_rows/1_shapes.md#23_rows/1_shapes::lem::pair_cases). Hence $z<0.5445<1.5\sigma<\Lambda$. Finally $u+P_3>164/195+\sigma/2>1$, giving the last bound on the extra product.

2. **Four factors.** Write $p$ for the least prime logarithm in $t_F$. Since $\Lambda<0.75$, the first expression of [four_cost](../23_rows/1_shapes.md#23_rows/1_shapes::lem::four_cost) is at most $2.5+9.5P_j$. When the least prime repeats we have $P_j=P_1=p$ and $\Lambda<x+P_j$, so the second expression is at most $2.5+9P_j$. This gives $P_j>16/95$. Also $x+H\ge\Lambda+P_2$ and $U_F+p>1+\log_n4$.

   On side $C$ we have $U\le J$, $x\le J-2p$ and $4p\le J$. Thus the two expressions are at most $0.5+3J+5.5p$ and $0.5+4J+p$, giving $4.1<0.5+4.375J$. $\blacksquare$
