---
namespace: 27_final_cases/1_minima
imports:
  - ../4_relations/6_entry.md
  - ../6_four_points/2_rows.md
  - ../18_intersection/4_complements.md
  - ../22_signed_counts/1_lift.md
  - ../22_signed_counts/2_kernel.md
  - ../23_rows/1_shapes.md
  - ../24_lists/1_extra.md
  - ../26_moduli/4_equal.md
---

# A final test of the minimum degrees

Restore [equal_lists](../26_moduli/4_equal.md#26_moduli/4_equal::prop::equal_lists) and [minimum_cost](../26_moduli/4_equal.md#26_moduli/4_equal::lem::minimum_cost). We use a small part of the arbitrary increase in the ordinary exponent from [budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget). It gives a fixed gap for a final application of the direction equations.

<a id="27_final_cases/1_minima::def::slack"></a>`def::slack` << [22_signed_counts/1_lift::def::common_lists](../22_signed_counts/1_lift.md#22_signed_counts/1_lift::def::common_lists), [26_moduli/4_equal::def::minima](../26_moduli/4_equal.md#26_moduli/4_equal::def::minima), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Definition (The last thresholds).**
Choose any fixed rational $0<\xi\le10^{-5}$ and write $\theta=4.1+100\xi$. In the concluding estimates put

$$
p=P_1,\quad r=P_2,\quad t=P_3,\quad H=p+r,\quad K=r+t,\quad
u'=x+z,\quad W=y+z .
$$

Thus $\Lambda=H+t$, $L=u+W$, $T=u,u'$ at $C,D$ respectively. We use $M=M_F$ for the logarithm of the minimum at the side under consideration.

---

<a id="27_final_cases/1_minima::lem::last_main"></a>`lem::last_main` << [def::slack](#27_final_cases/1_minima::def::slack)

**Lemma (The smallest main parameter).**
We may require

$$
u+W+2H+7.5p>\theta,\qquad 2H+t\le1+\xi .
$$

In particular

$$
\begin{gathered}
\sigma<H\le2(1+\xi)/5,\quad
0.1733<p\le(1+\xi)/5,\quad t<0.270,\quad K<0.462,\qquad
y+3p>1 .
\end{gathered}
$$

**Proof.**

Repeat the test of $bh_3$ in [pair_cases](../23_rows/1_shapes.md#23_rows/1_shapes::lem::pair_cases) with ordinary limit $\theta$. This costs only logarithmic powers in repetitions by [complement_count](../18_intersection/4_complements.md#18_intersection/4_complements::lem::complement_count). Use [static_counts](../22_signed_counts/2_kernel.md#22_signed_counts/2_kernel::prop::static_counts) with $\epsilon_0=\xi$, possible by [equal_lists](../26_moduli/4_equal.md#26_moduli/4_equal::prop::equal_lists), $x>21/55$ by [all_pairs](../23_rows/1_shapes.md#23_rows/1_shapes::def::all_pairs) and $u>164/195$ by [extra_bounds](../24_lists/1_extra.md#24_lists/1_extra::lem::extra_bounds). This gives the second inequality.

Now $t\ge H/2$, $2p\le H$ and $7.5p>\theta-2-2H$. The size bounds follow using $K\le1+\xi-H-p$. Finally

$$
2y+6p>\theta-2-\xi-0.5p>2
$$

since $u\le2y$, $W\le1$ and $2H\le1+\xi-p$. $\blacksquare$

---

<a id="27_final_cases/1_minima::lem::minimum_tests"></a>`lem::minimum_tests` << [def::slack](#27_final_cases/1_minima::def::slack)

**Lemma (Two bounds at each minimum).**
For both $F=C,D$ we may impose

$$
T+2M+7.5p>\theta,\qquad M+W\le1+2K .
$$

**Proof.**

1. **Cutting a minimum.** Suppose the first bound fails. If $p_1$ occurs just once in $m_F$, use part 1 of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors). For $m_F=G p_1$ use part 2, since

   $$
   T+3M+3p\le1+3(\Lambda+2p)\le4+3\xi .
   $$

   Otherwise $m_F=G p_1 d$ with $d>1$. Compare with $qh_3$ by [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows) to get $q p_3 p_1 d\le n$. Thus $\log_n d<p$ by [last_main](#27_final_cases/1_minima::lem::last_main) and $y+3p>1$. Hence every prime of $d$ lies outside $G$ and has the same multiplicity in $d$ as in $m_F$. Cut on any such prime at full multiplicity. In all cases the second total is at most $3+3p<4$. Repetitions use [minimum_cost](../26_moduli/4_equal.md#26_moduli/4_equal::lem::minimum_cost).

2. **Summing the comparison.** Let $N_i$ count entries $h_i$ between $F,E$ with their weights. We have $q\sum N_i h_i=bc$. By [minimum_cost](../26_moduli/4_equal.md#26_moduli/4_equal::lem::minimum_cost) the gcd of $m_D$ with any weight is one, and from $C$ all weights are one. Thus [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows) gives

   $$
   n\ge q m_F\sum_i N_i/h_i\ge m_Fbc/n^{2K} .
   $$

   This proves the other bound. $\blacksquare$
