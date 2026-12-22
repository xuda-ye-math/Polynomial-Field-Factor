---
namespace: 17_cubes/3_exit
imports:
  - ../3_computation/10_splitting.md
  - ../4_relations/6_entry.md
  - ../6_four_points/2_rows.md
  - ../15_mixed/1_tracking.md
  - ../15_mixed/2_other_rows.md
  - 1_exact.md
  - 2_partners.md
---

# Eliminating cube parameters

Keep $h'=rs$ and $H_a$ of [cube_pair](2_partners.md#17_cubes/2_partners::def::cube_pair). The preceding threshold will be used for the whole partner cell at $E$, so that the choice of parameters may change.

<a id="17_cubes/3_exit::lem::cube_cuts"></a>`lem::cube_cuts` << [17_cubes/2_partners::def::cube_pair](2_partners.md#17_cubes/2_partners::def::cube_pair), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (All rows below the threshold).**
At the partner cell from $E$ we can remove all nonmultiples $t=n^B$ with $B\le0.780$.

**Proof.**

Use [chain_count](../6_four_points/2_rows.md#6_four_points/2_rows::lem::chain_count) with that fixed threshold. The source width and repetitions have exponent at most $1.5-x<1.068$ by [cube_exact](1_exact.md#17_cubes/1_exact::lem::cube_exact). Let $j=v_p(t)$.

1. **Positive multiplicity.** For $1\le j\le2$, use part 2 of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors) with $p$, since $2P<\kappa$. The ordinary bound before the source and repetition charge is at most

   $$
   \max\{2(0.780)+7.5/6,3(0.780)+3/6\}.
   $$

   For $j\ge3$ we must have $rs\nmid t$, since $\Lambda>0.811$. Then $B<0.707$ by [cube_third](2_partners.md#17_cubes/2_partners::lem::cube_third), and $t$ has a prime factor from $rs$. Since $5P+\beta>0.707$ we get $j\le4$. Now the ordinary bound is

   $$
   \max\{2(0.707)+8.5/6,3(0.707)+4/6\}.
   $$

   Both fit with $1.068$ added. The second exponent is at most $1.068+2(0.780)+4/6<4$.

2. **Zero multiplicity.** There is no $p^3$ in the list of sum $b$. By [cube_third](2_partners.md#17_cubes/2_partners::lem::cube_third) and the gcd of the list, $r\ne s$ and there are entries $p^i r$ and $p^{i'}s$ with $i,i'\ge1$. Thus $rs\mid t$. If a square of $p$ occurs in an entry, comparison with that entry gives $B\le1-R-2P<0.598$. Here we used $x\ge R+S$ and $R\le S$. Otherwise $B<0.656$ by [cube_third](2_partners.md#17_cubes/2_partners::lem::cube_third). Thus $B<0.656$ in either case.

   Since $t>n^\kappa>rs$, it has at least three factors with at least two distinct ones. Use [local_bounds](../3_computation/10_splitting.md#3_computation/10_splitting::lem::local_bounds) with ordinary exponent at most $1.068+4.5(0.656)<4.1$ and second at most $1.068+3(0.656)<4$. $\blacksquare$

---

<a id="17_cubes/3_exit::prop::no_cube"></a>`prop::no_cube` << [15_mixed/1_tracking::def::three_lists](../15_mixed/1_tracking.md#15_mixed/1_tracking::def::three_lists), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Proposition (No cubes).**
Within the local budget we can require that no main parameter is a cube of a prime.

**Proof.**

Starting with [cube_exact](1_exact.md#17_cubes/1_exact::lem::cube_exact) and [small_square](1_exact.md#17_cubes/1_exact::lem::small_square), use [other_cube](2_partners.md#17_cubes/2_partners::lem::other_cube) to obtain a semiprime partner. By [cube_third](2_partners.md#17_cubes/2_partners::lem::cube_third) and [cube_cuts](#17_cubes/3_exit::lem::cube_cuts) every nonmultiple at the partner cell from $E$ is divisible by $H_a$. Thus $GH_a\le3nw$ for every parameter in the list of sum $b$ by [common_moduli](../15_mixed/2_other_rows.md#15_mixed/2_other_rows::lem::common_moduli).

If $j_0=2$, take $w=rs$ to contradict $\Lambda+2P>0.811+2(0.128)>1$. Otherwise the list consists of $rs,pr,ps$, with all three values present and $r\ne s$.

Cut $cpr$ on $p$ from $C$ if $2.5+8.5P+R\le4.1$. By [tracking](../15_mixed/1_tracking.md#15_mixed/1_tracking::lem::tracking), including $y-P-R+\delta$ repetitions in the exponent gives the ordinary bound

$$
x+2y+2z+\delta+8.5P+R\le2.5+8.5P+R .
$$

The second exponent is at most $2.5+P+R+3P\le3.5$. If the bound for this cut fails then

$$
1.6<8.5P+R\le4.25(2P+R+S)-3.75(R+S) .
$$

Hence $2P+R+S>0.690$ since $R+S>16/45$. Take the least of the three entries for $w$. Then

$$
\log_n(GH_a/w)=\Lambda+\max(P,R,S)
\ge1.5(2P+R+S)>1.035 .
$$

This contradicts $GH_a\le3nw$ for large $n$. All cuts use histories retained through this branch by [tracking](../15_mixed/1_tracking.md#15_mixed/1_tracking::lem::tracking) and [chain_count](../6_four_points/2_rows.md#6_four_points/2_rows::lem::chain_count). $\blacksquare$
