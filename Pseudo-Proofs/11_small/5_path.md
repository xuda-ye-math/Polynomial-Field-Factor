---
namespace: 11_small/5_path
imports:
  - ../1_arithmetic/4_products.md
  - ../1_arithmetic/8_tournaments.md
  - ../4_relations/6_entry.md
  - ../5_sizes/2_paths.md
  - ../6_four_points/2_rows.md
  - ../6_four_points/6_decisions.md
  - ../8_prime_indices/3_counts.md
  - ../8_prime_indices/4_products.md
  - 1_entry.md
  - 2_bounds.md
  - 3_transfer.md
  - 4_costs.md
---

# A triangle involving a simple parameter

Assume $J$ fixed and a simple parameter available. Restore [extra_only](1_entry.md#11_small/1_entry::lem::extra_only) and [transferred](3_transfer.md#11_small/3_transfer::prop::transferred) first. All lists and counts in this module are kept on returns with that same $J$.

<a id="11_small/5_path::def::bridge"></a>`def::bridge` << [11_small/3_transfer::def::simple_parameter](3_transfer.md#11_small/3_transfer::def::simple_parameter), [5_sizes/2_paths::def::path](../5_sizes/2_paths.md#5_sizes/2_paths::def::path)

**Definition (A path from a simple parameter).**
Choose an opposite set with a simple parameter to $F$ or $F'$ and take any point in that set. Mark the points in $F,F'$ according as their relation with this point has a simple parameter or an extra prime. Both marks occur by [extra_only](1_entry.md#11_small/1_entry::lem::extra_only) and constant column sums. As $J$ is connected by [transferred](3_transfer.md#11_small/3_transfer::prop::transferred), an edge of $J$ joins different marks. Thus there is a triangle with parameters $p_0\in\{r,s\}$ and $pv$ and with the third side $J$. Use the relation with parameter $pv$ as target, in the terminology of [path](../5_sizes/2_paths.md#5_sizes/2_paths::def::path). Find such a triangle on the intersection table by [decisions](../6_four_points/6_decisions.md#6_four_points/6_decisions::lem::decisions).

---

<a id="11_small/5_path::lem::bridge_cost"></a>`lem::bridge_cost` << [def::bridge](#11_small/5_path::def::bridge), [11_small/2_bounds::def::remaining](2_bounds.md#11_small/2_bounds::def::remaining), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (Dividing on the target).**
On a uniform portion with all three projections, the positive completion degree over the target is $p_*g$ with $1\le g\le s/v$. The two cases $g=1$ and $g>1$ have the following exponent pairs, including $n^{x-P}$ repetitions.

$$
\begin{array}{c|cc}
 &\text{ordinary}&\text{Frobenius}\\ \hline
g=1&W+6.1Q&W+6Q\\
g>1&W+2Q+9.5(S-t)&W+2Q+5(S-t)
\end{array}
$$

If $V_1=W+6Q\le4$ and $V_2=W+2Q+9.5(S-t)\le4.1$ these fit the budget. If no exit occurs and $J$ remains, the target relation must split.

**Proof.**

The sizes of the colors for $J$, the simple relation and the target are $|F|N,|F|q_F p_0,|F|q_F pv$. If the completion degree is $d$, counting through $J$ gives $N\mid q_Fpvd$. Thus $p_*\mid d$ since $q_F,v$ are prime to $N$. By [projections](../5_sizes/2_paths.md#5_sizes/2_paths::lem::projections) the degree is at most $N p_0/(pv)\le p_*s/v$.

The target width and repetitions have combined exponent $x+y+z+P+t+x-P=W$. At $g=1$ take a smaller call. Otherwise $g<p_*$ by [gaps](2_bounds.md#11_small/2_bounds::lem::gaps) and the full chain on a prime of $g$ gives the stated bounds by [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors). Even degrees and characteristic divisibility use [orientation](../1_arithmetic/8_tournaments.md#1_arithmetic/8_tournaments::lem::orientation) and [characteristic](../1_arithmetic/4_products.md#1_arithmetic/4_products::lem::characteristic). If $V_1\le4$, the first ordinary exponent is at most $4+0.1Q<4.1$. For $V_2\le4.1$ the second cost in its row saves at least $0.18$ if $S-t\ge0.04$, and otherwise is at most $2.231+1+0.2$.

Use [projections](../5_sizes/2_paths.md#5_sizes/2_paths::lem::projections), continuing on the smaller uniform portion whenever available. The degree cannot decrease past $p_*$, so a refinement occurs within logarithmically many steps. The simple relation cannot split with $J$ fixed. Thus the target splits if the return conditions persist. The projection overhead of exponent $3$ per step fits since $x-P<0.5$. Indeed at fixed $J$ the number of actual target cuts per kind in a cell is at most $n^{x-P}$ by [tail](../8_prime_indices/4_products.md#8_prime_indices/4_products::lem::tail). $\blacksquare$

---

<a id="11_small/5_path::lem::lists"></a>`lem::lists` << [def::bridge](#11_small/5_path::def::bridge), [11_small/2_bounds::def::remaining](2_bounds.md#11_small/2_bounds::def::remaining), [8_prime_indices/3_counts::def::coefficients](../8_prime_indices/3_counts.md#8_prime_indices/3_counts::def::coefficients)

**Lemma (Lists in the two partner cells).**
For the two partner cells of sizes $ab,ac$, write $Nd$ for each nonmultiple degree. With $Z=z,y$ respectively, the corresponding list satisfies

$$
\sum d\le n^{\rho_Z},\qquad
\sum_{v\nmid d}d\le n^{\xi_Z} .
$$

The lists can only change by additively partitioning individual entries, and a strict split of a nonmultiple gives a strict partition. In particular entries equal to one persist.

**Proof.**

Use the simple relation for the first bound and the relation with parameter $pv$ for the second. Each can be compared at either partner by transposition of the partner cell. In [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows) the gcd with the simple degree is $p_0$ and the gcd with the other degree is $p$ when $v\nmid d$. This gives the bounds since $N/p_0\ge r$.

The sum of a list is at most $n^\rho<q$ by [gaps](2_bounds.md#11_small/2_bounds::lem::gaps), where $q=n^Z$. For an old nonmultiple of size $Nd$, the sum of its new nonmultiple coefficients is $d$ modulo $q$, hence exactly $d$. For a multiple it is zero by the same reasoning. All degrees are positive, so splitting the former leaves a genuine partition of $d$ and no multiples. This comparison only needs the bounds at the two returns. $\blacksquare$

---

<a id="11_small/5_path::lem::list_cuts"></a>`lem::list_cuts` << [def::bridge](#11_small/5_path::def::bridge), [11_small/2_bounds::def::remaining](2_bounds.md#11_small/2_bounds::def::remaining), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (Reducing a list).**
Suppose $V_1>4$ or $V_2>4.1$ as in [bridge_cost](#11_small/5_path::lem::bridge_cost). We may require all entries in the two lists which are prime to $v$ to equal one. If any entry is a multiple of $v$, choose the $ab$ cell when possible and the $ac$ cell otherwise. We may require its list to consist of ones and copies of $v$.

**Proof.**

For $d>1$ prime to $v$, use $d\le n^\xi<r$ from [lists](#11_small/5_path::lem::lists) and [gaps](2_bounds.md#11_small/2_bounds::lem::gaps). Cut $Nd$ by a prime of $d$. Counting by the number of entries in the last list, even the larger exponent is at most

$$
1+2U+9.5\xi+\rho<1+4/3+9.5(0.138)+0.337<4 .
$$

For a specified cell we use the sharper $\rho_Z$ throughout, since $R$ stays fixed.

For a multiple $d>v$ take a prime of $d/v$. As $\rho<2t$ by [gaps](2_bounds.md#11_small/2_bounds::lem::gaps), $d/v\le n^{\rho_Z-t}<v<r$, and its full power lies there. Thus use [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors) with the costs in [coefficient_bounds](4_costs.md#11_small/4_costs::lem::coefficient_bounds), including $n^{\rho_Z}$ repetitions. In the $ac$ case the $ab$ list has no multiple of $v$ but is nonempty, so $1-z-Q-t\ge0$ by [lists](#11_small/5_path::lem::lists), as required there. $\blacksquare$
