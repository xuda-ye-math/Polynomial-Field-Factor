---
namespace: 26_moduli/4_equal
imports:
  - ../4_relations/6_entry.md
  - ../14_divisibility/4_exit.md
  - ../18_intersection/4_complements.md
  - ../22_signed_counts/1_lift.md
  - ../23_rows/1_shapes.md
  - ../24_lists/3_weights.md
  - ../25_third/5_thresholds.md
  - 1_bound.md
  - 2_pairs.md
  - 3_triples.md
---

# The same products in all three lists

The choices of partner divisors can now use all three lists, retaining the weights only for the actual parameters between $D,E$.

<a id="26_moduli/4_equal::prop::equal_lists"></a>`prop::equal_lists` << [26_moduli/1_bound::def::moduli](1_bound.md#26_moduli/1_bound::def::moduli), [22_signed_counts/1_lift::def::common_lists](../22_signed_counts/1_lift.md#22_signed_counts/1_lift::def::common_lists), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Proposition (Three equal lists of distinct values).**
We may impose [common_lists](../22_signed_counts/1_lift.md#22_signed_counts/1_lift::def::common_lists), with the weights in [weights](../24_lists/3_weights.md#24_lists/3_weights::lem::weights). All three internal cells at $C,D,E$ and their partner cells have every nonmultiple divisible by $G$.

**Proof.**

Use [no_extra_entry](3_triples.md#26_moduli/3_triples::prop::no_extra_entry) and [third_pairs](2_pairs.md#26_moduli/2_pairs::lem::third_pairs) to obtain the three partner divisors

$$
H_a=\operatorname{lcm}(G_b,K_c),\quad
H_b=\operatorname{lcm}(G,K_c),\quad
H_c=\operatorname{lcm}(G,G_b).
$$

Thus $B_*=H_b\gcd(H_a,H_c)$, since $H_b\mid\operatorname{lcm}(H_a,H_c)$. The same holds with cyclically permuted indices.

If $K_c\ne G$, some entry between $D,E$ does not divide $G$. Indeed, otherwise the entries, all of two factors, would be precisely the three $h_i$ since their gcd is one. By [list_shapes](../24_lists/3_weights.md#24_lists/3_weights::lem::list_shapes) we must have $t_D=Gp_5$ and $H_b=t_D$. Thus $B_*\ge t_DG_b$, impossible by [third_size](1_bound.md#26_moduli/1_bound::lem::third_size).

Similarly if $G_b\ne G$ then $H_c=t_C$ and $B_*\ge t_CG$. Therefore $G_b=K_c=G$. The gcd condition gives all three products in each list. Apply [third_divides](../25_third/5_thresholds.md#25_third/5_thresholds::prop::third_divides) and [divides](../14_divisibility/4_exit.md#14_divisibility/4_exit::prop::divides) for the asserted divisibilities. $\blacksquare$

---

<a id="26_moduli/4_equal::def::minima"></a>`def::minima` << [26_moduli/1_bound::def::moduli](1_bound.md#26_moduli/1_bound::def::moduli)

**Definition (Minimum degrees).**
For $F=C,D$ write $m_F$ for the smallest degree of a partner nonmultiple and $M_F=\log_n m_F$. These minima may differ from the tracked degrees. We have $G\mid m_F$.

---

<a id="26_moduli/4_equal::lem::minimum_cost"></a>`lem::minimum_cost` << [def::minima](#26_moduli/4_equal::def::minima), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (Tests at the current minimum).**
Cuts of either $m_F$ can use just the source charge $T$. We may require $m_D$ coprime to every weight $d$ of [weights](../24_lists/3_weights.md#24_lists/3_weights::lem::weights).

**Proof.**

While the main values are fixed, every old partner nonmultiple has only nonmultiple descendants on the returns in question since $qG>n$ by [pair_cases](../23_rows/1_shapes.md#23_rows/1_shapes::lem::pair_cases). Thus the minimum cannot increase and each active cut at least halves it. Use [complement_count](../18_intersection/4_complements.md#18_intersection/4_complements::lem::complement_count). Follow descendants of the tracked rows as before, without restarting them on choosing a new minimum.

If some $d>1$, then $M_D\le V\le0.84$ by [weights](../24_lists/3_weights.md#24_lists/3_weights::lem::weights). A common prime $\ell$ of $m_D,d$ has logarithm $l<\beta$ and thus does not divide $G$. Write $j$ for its multiplicity in $m_D$. Then $jl\le0.84-1.5\sigma$. Part 1 of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors) gives ordinary total at most

$$
1+2(0.84)+\max\{7.5\beta,4.25(0.84-1.5\sigma)\}<4.1
$$

by separating $j=1$ from $j\ge2$. The second total is at most $1+2(0.84)+3(0.84-1.5\sigma)<4$. $\blacksquare$
