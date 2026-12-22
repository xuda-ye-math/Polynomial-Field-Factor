---
namespace: 24_lists/4_local
imports:
  - ../4_relations/6_entry.md
  - ../6_four_points/2_rows.md
  - ../14_divisibility/4_exit.md
  - ../18_intersection/4_complements.md
  - ../23_rows/1_shapes.md
  - ../23_rows/2_tests.md
  - ../23_rows/3_three.md
  - ../23_rows/4_coprime.md
  - 1_extra.md
  - 2_estimates.md
  - 3_weights.md
---

# Divisibility on the source side

Assume [weighted](3_weights.md#24_lists/3_weights::def::weighted) and [list_shapes](3_weights.md#24_lists/3_weights::lem::list_shapes). At $C$ use $G_b$ and keep $K_c$ from [weighted](3_weights.md#24_lists/3_weights::def::weighted) at $D$. Here the subscript refers to the sum of the actual parameters.

<a id="24_lists/4_local::lem::five_margin"></a>`lem::five_margin` << [24_lists/1_extra::def::extras](1_extra.md#24_lists/1_extra::def::extras)

**Lemma (A margin for the fifth factor).**
Whenever $t_F=Grs$ we have

$$
U_F+P_2>1.0003 .
$$

**Proof.**

If $l>0.135$, use $\Lambda+P_2\ge2H$ and $2\sigma+0.27>1.0003$. Otherwise the small square test of [row_tests](../23_rows/2_tests.md#23_rows/2_tests::lem::row_tests) gives $U_F>(3.1-8.5l)/2>0.976$, and $P_2>\sigma/2$. $\blacksquare$

---

<a id="24_lists/4_local::lem::local_list"></a>`lem::local_list` << [24_lists/3_weights::def::weighted](3_weights.md#24_lists/3_weights::def::weighted), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (A divisor in the partner cell).**
We may require every partner nonmultiple at $C$ to be divisible by $\operatorname{lcm}(G,G_b)$ and every partner nonmultiple at $D$ to be divisible by $\operatorname{lcm}(G,K_c)$.

**Proof.**

Each such degree $t=n^B$ is divisible by $G$ by [divides](../14_divisibility/4_exit.md#14_divisibility/4_exit::prop::divides). Suppose an entry $w$ at this side does not divide it.

1. **Four factors.** For $t_F=Gp_j$, the entry must contain the extra copy of $p_j$ by [list_shapes](3_weights.md#24_lists/3_weights::lem::list_shapes). After cancelling the gcd of $t$ and $wd$, a copy of $p_j$ remains in the latter and at least two factors of $G$ in the former. Indeed $w$ has just two factors, and the weight is prime to all these primes by [weights](3_weights.md#24_lists/3_weights::lem::weights). This includes a repeated prime $p_j$. Thus [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows) gives $Z+H+P_j\le1$, contrary to [extra_bounds](1_extra.md#24_lists/1_extra::lem::extra_bounds).

2. **Five factors.** The entry must be $rsp_i$ and has weight one. After cancellation at least the two primes of $h_i$ remain on the side of $t$. Hence $Z+H+l\le1$. By [five_d](2_estimates.md#24_lists/2_estimates::lem::five_d) we are at $D$ with $r=s$, $l\le1/6$. Since $y+H+2\alpha>1$, $t$ contains exactly one copy of $r$, giving

   $$
   B\le1-Z+P_i\le1-P_2<0.818 .
   $$

   Thus $t<t_F$ by [five_margin](#24_lists/4_local::lem::five_margin).

   When a failure exists a smallest partner nonmultiple is also a failure, since all successes have degree divisible by $t_F$. Cut that minimum on $r$ with ordinary and second totals at most

   $$
   1+2(0.818)+7.5/6<4.1,\qquad 1+2(0.818)+3/6<4 .
   $$

   Indeed while the main values are fixed, a partner nonmultiple leaves only nonmultiples on these returns since $qG>n$. After a cut the minimum at least halves. Apply [complement_count](../18_intersection/4_complements.md#18_intersection/4_complements::lem::complement_count) for changes of the main list. We retain the previous tracked row separately and never restart it simply because the minimum changes. $\blacksquare$

---

<a id="24_lists/4_local::prop::third_list"></a>`prop::third_list` << [23_rows/1_shapes::def::all_pairs](../23_rows/1_shapes.md#23_rows/1_shapes::def::all_pairs), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Proposition (What remains at the third source).**
We may require every entry between $C,E$ to have exactly two prime factors, each above $n^\beta$, and to divide $t_C$ with weight one. Moreover $G_b$ has three or four factors. In the case of three, all three pairwise products of distinct primes occur. We have the following additional conclusions.

1. If $G$ has at least four factors, $G=t_C$ has four and is a product of two coprime main parameters.
2. If $G$ has three factors, [extras](1_extra.md#24_lists/1_extra::def::extras), [extra_bounds](1_extra.md#24_lists/1_extra::lem::extra_bounds), [weights](3_weights.md#24_lists/3_weights::lem::weights), [list_shapes](3_weights.md#24_lists/3_weights::lem::list_shapes) and [local_list](#24_lists/4_local::lem::local_list) apply. When $t_C$ has five factors, $G_b=G$.

**Proof.**

1. **At least four factors.** Apply [coprime_four](../23_rows/4_coprime.md#23_rows/4_coprime::lem::coprime_four) and [coprime_list](../23_rows/4_coprime.md#23_rows/4_coprime::lem::coprime_list).

2. **Three factors.** Apply [no_three_rows](../23_rows/3_three.md#23_rows/3_three::prop::no_three_rows), [extra_bounds](1_extra.md#24_lists/1_extra::lem::extra_bounds), [weights](3_weights.md#24_lists/3_weights::lem::weights), [list_shapes](3_weights.md#24_lists/3_weights::lem::list_shapes) and [local_list](#24_lists/4_local::lem::local_list). For $t_C=Grs$ only the $h_i$ remain in the list of sum $b$, and all occur by its gcd. In the other cases three or four factors and the pairwise product description follow from the gcd as in [pair_cases](../23_rows/1_shapes.md#23_rows/1_shapes::lem::pair_cases). $\blacksquare$
