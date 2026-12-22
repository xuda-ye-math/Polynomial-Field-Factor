---
namespace: 23_rows/3_three
imports:
  - ../4_relations/6_entry.md
  - ../6_four_points/2_rows.md
  - ../6_four_points/3_directions.md
  - ../8_prime_indices/3_counts.md
  - ../10_signs/4_obstruction.md
  - ../15_mixed/2_other_rows.md
  - ../19_transfer/1_comparisons.md
  - ../19_transfer/3_total.md
  - ../20_single/3_missing.md
  - ../22_signed_counts/1_lift.md
  - 1_shapes.md
  - 2_tests.md
---

# A tracked row with three factors

Here one of $t_C,t_D$ equals $G=p_1p_2p_3$. The lower bounds of [row_tests](2_tests.md#23_rows/2_tests::lem::row_tests) will allow us to work at both negative indices at once.

<a id="23_rows/3_three::lem::three_lists_exact"></a>`lem::three_lists_exact` << [23_rows/1_shapes::def::all_pairs](1_shapes.md#23_rows/1_shapes::def::all_pairs), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (Cofactors on both sides).**
If either tracked row has three factors, every row of degree $qw$ from $F=C,D$ to $F'$ or to $E$ can be required to have $1<w\mid t_F$.

**Proof.**

Use [other_rows](../15_mixed/2_other_rows.md#15_mixed/2_other_rows::lem::other_rows) with $J=z$. If $t_F=G$, then $V_0\le1-y-\Lambda/2<0.197$. Put $g=\gcd(w,t_F)$. We have $g>1$ since $qG>n$. If $g$ has at most one factor use $(t_F/g)q(w/g)\le n$. If it has two or more use $w\le c\le n^{1-y}$. In either case

$$
\log_n(w/g)\le1-y-2P_1<0.099 .
$$

The quotient is prime to $qt_F$. Thus the two costs to remove a nontrivial quotient are at most $3+0.197+7.5(0.099)<4.1$ and $3+0.197+3(0.099)<4$.

On a side with extra factors, $U_F>\Lambda+\beta$ by [small_powers](2_tests.md#23_rows/2_tests::lem::small_powers) and [row_tests](2_tests.md#23_rows/2_tests::lem::row_tests). Now $V_0\le1-y-(\Lambda+\beta)/2<0.124<\alpha$ and the least prime logarithm in $qt_F$ exceeds $\alpha$. Thus the first test of [other_rows](../15_mixed/2_other_rows.md#15_mixed/2_other_rows::lem::other_rows) works. $\blacksquare$

---

<a id="23_rows/3_three::lem::three_sources"></a>`lem::three_sources` << [23_rows/1_shapes::def::all_pairs](1_shapes.md#23_rows/1_shapes::def::all_pairs), [19_transfer/1_comparisons::def::targets](../19_transfer/1_comparisons.md#19_transfer/1_comparisons::def::targets), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (Tests at all three sources).**
In this case we may require that $G$ divides every nonmatching nonmultiple from $C,D$ to any set of the respective source index, that $d_a=1$, $d_b,d_c<0$ and that the test at $a$ passes.

**Proof.**

Examine the cells in [targets](../19_transfer/1_comparisons.md#19_transfer/1_comparisons::def::targets). At $C,D$ use the main parameters. At $E$ use the list between $E$ and the side with three factors. Every entry $w$ used in these lists divides $G$ and has at most two factors by [three_lists_exact](#23_rows/3_three::lem::three_lists_exact) and $z<0.541<\Lambda$.

Each examined $t=n^B$ shares a prime with each $w$ by [short_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::short_rows) and [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows). Thus $t$ contains at least two different primes of $G$ by the gcd of the list. If some $w\nmid t$, comparison with $qw$ gives

$$
B<1-0.459+0.279-0.221=0.599 .
$$

Write $t=h_i d$ for a pair of primes present. We have $t>\sqrt n>h_i$ and $0<\log_n d<0.157$ since $H>0.442$. Apply part 1 of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors) to a prime of $d$, with full multiplicity since $d<p_1$. As in [single_missing](../20_single/3_missing.md#20_single/3_missing::lem::single_missing), charge $1.5$ for source, targets and colors per cell. Both totals are at most $1.5+2(0.599)+7.5(0.157)<4$.

Now the least common multiple of each list divides every examined degree at its source. At each positive index use [positive_test](../6_four_points/3_directions.md#6_four_points/3_directions::lem::positive_test) with an entry strictly dividing this least common multiple, since $2x+P_1>1$. Thus the direction tests pass and [positives](../10_signs/4_obstruction.md#10_signs/4_obstruction::lem::positives) applies since $x>0.459$. Use [negative_choice](../8_prime_indices/3_counts.md#8_prime_indices/3_counts::lem::negative_choice). $\blacksquare$

---

<a id="23_rows/3_three::prop::no_three_rows"></a>`prop::no_three_rows` << [23_rows/1_shapes::def::all_pairs](1_shapes.md#23_rows/1_shapes::def::all_pairs), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Proposition (At least four factors at each end).**
Within the local budget neither tracked row can have just three factors.

**Proof.**

Apply [three_lists_exact](#23_rows/3_three::lem::three_lists_exact) and [three_sources](#23_rows/3_three::lem::three_sources). Fix either $F=C,D$ at its negative index $q$. For a cofactor $w$ on this side in [three_lists_exact](#23_rows/3_three::lem::three_lists_exact) suppose $w\nmid G$. Then $\gcd(w,G)$ has at most one factor because $W=\log_n w<0.541$ and $2P_1+\alpha>0.541$. Here every prime of $w$ has logarithm greater than $\alpha$.

If $t$ is an examined nonmultiple at $F$ and $w\nmid t$, the quotient $t/\gcd(t,w)$ contains at least two factors of $G$ by [three_sources](#23_rows/3_three::lem::three_sources). Thus [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows) gives $1\ge x+2P_1+\alpha$, impossible. Hence $\operatorname{lcm}(G,w)$ divides all these $t$. Apply [large_quotient](../19_transfer/3_total.md#19_transfer/3_total::lem::large_quotient) with $h=h_3$ since

$$
3x+2(P_3+\alpha)>3(0.459)+2(0.221+\alpha)>2.07 .
$$

This excludes $w\nmid G$.

If $w=p_i$ we can apply [large_quotient](../19_transfer/3_total.md#19_transfer/3_total::lem::large_quotient) with common divisor $G$ and $h=p_i$, using $3x+2H>2.2$. Thus every such $w$ is one of the $h_i$. The gcd condition now forces all three lists to contain all three products. Since $H+\Lambda>0.442+31/45>1.1$, apply [counts_lift](../22_signed_counts/1_lift.md#22_signed_counts/1_lift::lem::counts_lift) and [counts_negative](../22_signed_counts/1_lift.md#22_signed_counts/1_lift::lem::counts_negative). This contradicts the single positive index. $\blacksquare$
