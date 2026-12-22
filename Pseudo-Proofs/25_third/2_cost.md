---
namespace: 25_third/2_cost
imports:
  - ../4_relations/6_entry.md
  - ../6_four_points/2_rows.md
  - ../15_mixed/1_tracking.md
  - ../15_mixed/2_other_rows.md
  - ../23_rows/1_shapes.md
  - ../23_rows/2_tests.md
  - 1_exception.md
---

# The cells needed for the exceptional degree

Under [exception](1_exception.md#25_third/1_exception::def::exception) we return to sources $C,D$ and all sets of their respective indices. A degree $fg$ may be too costly to cut directly. We separate this one value from the others.

<a id="25_third/2_cost::lem::exception_sizes"></a>`lem::exception_sizes` << [25_third/1_exception::def::exception](1_exception.md#25_third/1_exception::def::exception)

**Lemma (Sizes of the four primes).**
In the notation of [exception_source](1_exception.md#25_third/1_exception::lem::exception_source),

$$
\begin{gathered}
0.8907<U<0.922,\qquad x>0.445,\quad z<0.528,\quad p>0.1675,\\
0.245<A,J<0.294 .
\end{gathered}
$$

The two remaining factors of $G$ both have logarithm below $0.216$.

**Proof.**

Use [common_moduli](../15_mixed/2_other_rows.md#15_mixed/2_other_rows::lem::common_moduli) with $H_b=H_c=G$, $H_a=fg$ and a smallest main parameter. By [exception_source](1_exception.md#25_third/1_exception::lem::exception_source),

$$
U+B\le1+H+\log_n3,\qquad H\le U/2,\qquad
U\le2-2\kappa+o(1).
$$

Thus $U<0.922$, $x\ge U/2>0.445$, and $4z\le3-U$ by [pair_cases](../23_rows/1_shapes.md#23_rows/1_shapes::lem::pair_cases) and $u\le2-2z$.

If [row_tests](../23_rows/2_tests.md#23_rows/2_tests::lem::row_tests) gives the first alternative of [four_cost](../23_rows/1_shapes.md#23_rows/1_shapes::lem::four_cost),

$$
p>(3.1-2U)/7.5\ge(3.1-4+4\kappa)/7.5-o(1)>0.1675 .
$$

Otherwise $2p>\sigma_0$. The two remaining logarithms sum to $U-B$ and each is below $2-3\kappa-0.1675+o(1)<0.216$. The two coprime main parameters giving $G$ must contain one each of $f,g$ since $fg>a$. Each has logarithm at most $U-H\le1-B+o(1)$. Thus $A,J<1-\kappa-0.1675+o(1)<0.294$ and $A+J>\kappa$ gives both lower bounds. $\blacksquare$

---

<a id="25_third/2_cost::lem::exception_cuts"></a>`lem::exception_cuts` << [25_third/1_exception::def::exception](1_exception.md#25_third/1_exception::def::exception), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (Keeping just one possible exception).**
For each $F=C,D$ and every target of its index $q$ we can require all nonmatching nonmultiples to equal $fg$ or to be divisible by $G$.

**Proof.**

1. **Sizes.** A degree $t'=n^{B'}$ to be cut has $B'>0.5$ by [short_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::short_rows). It meets all main parameters and thus contains at least two different primes of $G$. For any main value $rs\nmid t'$ with $r=\gcd(t',rs)$, [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows) gives

   $$
   B'<1-0.445+0.294-0.1675<0.682,\qquad B'-R<0.388 .
   $$

2. **Counting the cuts.** Fix $t_C=G$, the set of distinct main values, the cell, a dyadic interval for $t'$ and two different primes $r_1,r_2$ in $G$ dividing $t'$. After fixing $t_C$ the choices other than the cell cost logarithmic factors. Consider just the cuts in this group, and the state before its last cut.

   In that state all nonmatching nonmultiples smaller than $G$ miss some main value. For a fixed missed $rs$ and choice of $r$ as above, their total degree is at most $nr/(qs)<n^{0.682}$ by summation in [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows). Thus there are $O(n^{0.182})$ such rows, and at most one matching.

   The maximal cut colors in the group are disjoint. Inside any one of them the cut colors form a chain by containment, since two disjoint descendants cannot both remain in the same dyadic interval. Each successive difference in the chain has positive degree divisible by $r_1r_2$ and smaller than $q r_1r_2$ because

   $$
   n^{0.682}<n^{0.445+2(0.1675)}<q r_1 r_2 .
   $$

   So each difference must contain a nonmultiple at the last state. The smallest color of each chain also contains a nonmultiple there. These parts are all disjoint and smaller than $G$, so the number of cuts in the group is $O(n^{0.182})$.

3. **Costs.** Add $\delta<0.055$ for changes of $t_C$ by [tracking](../15_mixed/1_tracking.md#15_mixed/1_tracking::lem::tracking) and one for the source times number of targets. The total charge before cutting is below $1.237$. For two factors, both divide $G$ and the pair differs from $fg$. Thus $B'<0.510$ and the lesser logarithm is below $0.216$. For three factors the least logarithm is below $0.388/2=0.194$. Apply [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors) in these two cases and [power_cost](../6_four_points/2_rows.md#6_four_points/2_rows::lem::power_cost) for four or more. The ordinary total is bounded by

   $$
   1.237+\max\{2(0.510)+7.5(0.216),2(0.682)+7.5(0.194),
   3(0.682)+3(0.194),4.125(0.682)\}<4.1 .
   $$

   The second cost is at most $1.237+\max\{2(0.510)+3(0.216),3(0.682)\}<4$. $\blacksquare$
