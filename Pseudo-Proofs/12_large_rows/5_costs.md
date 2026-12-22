---
namespace: 12_large_rows/5_costs
imports:
  - ../1_arithmetic/4_products.md
  - ../1_arithmetic/8_tournaments.md
  - ../3_computation/10_splitting.md
  - ../4_relations/6_entry.md
  - ../5_sizes/2_paths.md
  - ../6_four_points/2_rows.md
  - 1_bounds.md
  - 2_sizes.md
  - 3_choice.md
  - 4_support.md
---

# Paying for a path

Use [next_target](4_support.md#12_large_rows/4_support::lem::next_target) with the repetition rule [follow_target](4_support.md#12_large_rows/4_support::lem::follow_target). A split over $B$ costs the width $|X|t_B$ times the cost for $d_B$. A split over the first edge uses $|X|N$ and $d_1$. A direct cut of the row $B$ uses $|X|$ and $t_B$. Whenever a completion size is even or divisible by the characteristic, use [orientation](../1_arithmetic/8_tournaments.md#1_arithmetic/8_tournaments::lem::orientation) or [characteristic](../1_arithmetic/4_products.md#1_arithmetic/4_products::lem::characteristic) as in [path_cut](../5_sizes/2_paths.md#5_sizes/2_paths::lem::path_cut).

<a id="12_large_rows/5_costs::lem::early_path"></a>`lem::early_path` << [12_large_rows/3_choice::def::start](3_choice.md#12_large_rows/3_choice::def::start), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (Cost in the first range).**
For $x+U\le1.0001$, every call at the starting set of [first_range](3_choice.md#12_large_rows/3_choice::lem::first_range) fits the local budget.

**Proof.**

1. **Large target.** When $d_B=1$ use $d_1=t_B/N$, divisible by $V$ by [large_list](2_sizes.md#12_large_rows/2_sizes::lem::large_list). The composite bound of [local_bounds](../3_computation/10_splitting.md#3_computation/10_splitting::lem::local_bounds) gives both exponents at most

   $$
   T+U+5.75(T-U)<3.92
   $$

   by [large_bounds](1_bounds.md#12_large_rows/1_bounds::lem::large_bounds) for the chosen set. When $d_B>1$, use a smaller call over $B$. For $h=\log_n d_B$ we have $h\le U-2\beta$ since $t_B\ge NV$. Both costs are bounded by

   $$
   1+2U+5.1(U-2\beta)<3.47
   $$

   since $U<1.0001-0.4436$.

2. **Multiple.** By [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows) the degree $t_B$ shares a prime with $N$ at the source. It cannot be divisible by $qN$. Thus

   $$
   t_B=q p e,\qquad d_B=p_* h,\qquad d_1=q e h
   $$

   using [next_target](4_support.md#12_large_rows/4_support::lem::next_target). Here $p=r$ or $s$, $p_*=N/p$, and $h\le N/q$. In particular $t_B\le p N$. For $h>1$ split over $B$ on the cofactor $h$. We have $\log_n h\le U-x<0.113<R$. The bounds of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors) give both exponents at most

   $$
   2+2(0.281)+9.5(0.113)<4 .
   $$

   When $h=1$ use a smaller call over $B$. Both exponents are at most $1+2U+5.1S\le3+3.1S<4$. $\blacksquare$

---

<a id="12_large_rows/5_costs::def::windows"></a>`def::windows` << [12_large_rows/3_choice::def::start](3_choice.md#12_large_rows/3_choice::def::start), [12_large_rows/1_bounds::def::large_rows](1_bounds.md#12_large_rows/1_bounds::def::large_rows)

**Definition (Three possible obstructions).**
Now take $x+U>1.0001$. Use [second_range](3_choice.md#12_large_rows/3_choice::lem::second_range) and [large_list](2_sizes.md#12_large_rows/2_sizes::lem::large_list). There are two extra primes in the fixed cell. Put

$$
t=\log_n v_1,\qquad w=\log_n v_2,\qquad g=1-y-z,\qquad f=1-x-R-t .
$$

Consider the following three sets of inequalities, one per row.

| Case | Inequalities |
| --- | --- |
| I | $x+z+2U+5(U-t-w)\ge4$ |
| II | $2U+5S\ge3+y-x+g,\quad11.5U\ge3.1+7.5x+8.5(y-x)+g+2S$ |
| III | $x+z\ge U+t+w,\quad x+z+U+2(t+w)+7.5t\ge4.1$ |

---

<a id="12_large_rows/5_costs::lem::late_path"></a>`lem::late_path` << [def::windows](#12_large_rows/5_costs::def::windows), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (Cost outside three cases).**
For $x+U>1.0001$, if none of the three cases in [windows](#12_large_rows/5_costs::def::windows) holds, every call fits the local budget.

**Proof.**

1. **Large target with $d_B>1$.** Use a smaller call over $B$. Put $h=\log_n d_B\le U-t-w$. Then the second exponent is at most

   $$
   T+2U+5h\le x+z+2U+5(U-t-w).
   $$

   If this bound is at most four, the ordinary bound is at most $4+0.1h<4.1$. This accounts for case I.

2. **Multiple.** By [multiple](2_sizes.md#12_large_rows/2_sizes::lem::multiple) and [next_target](4_support.md#12_large_rows/4_support::lem::next_target),

   $$
   t_B=q p v_i e,\qquad d_B=p_* h,\qquad d_1=q v_i e h\le N .
   $$

   When $e>1$ cut $B$ directly on $e$ by [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors), since $e<v_1$. Both exponents are at most $3+7.5(0.133)<4$. Otherwise if $h>1$ split over $B$ on $h$. Since $\log_n h\le U-x-\beta<0.031$ by [large_bounds](1_bounds.md#12_large_rows/1_bounds::lem::large_bounds), the exponents are at most $2+2(0.354)+9.5(0.031)<4$.

   It remains that $e=h=1$. Put $h_0=\log_n v_i$, so $Z+h_0\le U$. The width over $B$ has exponent $W=T+Z+P+h_0\le T+2U-Q$, with $Q=\log_n p_*$. Try a smaller call on $p_*$. If $W+6Q\le4$ both costs fit. Otherwise

   $$
   4<W+6Q\le T+2U+5Q\le3+3Q
   $$

   by $U+S\le1$. Thus $Q>1/3$ and $Q=S$, since $R\le1/3$. The same display gives $2U+5S>3+y-x+g$ since $T\le x+z$.

   Now try cutting $B$ directly on $v_i$. The second exponent is at most $3+3(0.231)<4$. If the ordinary bound fails, use $T+Z=x+y+z$ to get

   $$
   4.1<T+2(Z+R)+9.5h_0
   \le1+x-g+11.5U-2S-8.5y .
   $$

   This is case II.

3. **Large target with $d_B=1$.** Use $d_1=t_B/N$, which is divisible by $V$ and at most $n^{T-U}$. With at least three prime factors use [local_bounds](../3_computation/10_splitting.md#3_computation/10_splitting::lem::local_bounds) at exponents at most $1+U+4.5(1-U)<4$. Otherwise $d_1=V$. Split on $v_1$ by [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors). The second exponent is at most $1+U+3.5(1-U)<4$, and the ordinary exponent is at most

   $$
   T+U+2(t+w)+7.5t .
   $$

   Since $U+t+w\le T\le x+z$, only case III remains. $\blacksquare$
