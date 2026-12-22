---
namespace: 26_moduli/1_bound
imports:
  - ../14_divisibility/4_exit.md
  - ../15_mixed/2_other_rows.md
  - ../23_rows/1_shapes.md
  - ../23_rows/4_coprime.md
  - ../24_lists/1_extra.md
  - ../24_lists/3_weights.md
  - ../24_lists/4_local.md
  - ../25_third/1_exception.md
  - ../25_third/5_thresholds.md
---

# Using the three partner cells

Restore [third_divides](../25_third/5_thresholds.md#25_third/5_thresholds::prop::third_divides). Choose $H_a,H_b,H_c$ dividing the sums of the nonmultiples in the respective partner cells. Put

$$
B_*=\frac{H_aH_bH_c}{\operatorname{lcm}(H_a,H_b,H_c)} .
$$

By [common_moduli](../15_mixed/2_other_rows.md#15_mixed/2_other_rows::lem::common_moduli), $B_*\le3nw$ for any actual mixed parameter $w$. We will use only the lists of sums $a,b$ for this bound.

<a id="26_moduli/1_bound::lem::three_main"></a>`lem::three_main` << [23_rows/1_shapes::def::all_pairs](../23_rows/1_shapes.md#23_rows/1_shapes::def::all_pairs), [25_third/1_exception::def::last_cells](../25_third/1_exception.md#25_third/1_exception::def::last_cells)

**Lemma (The three main products).**
The number $G$ has exactly three factors.

**Proof.**

Otherwise by [third_list](../24_lists/4_local.md#24_lists/4_local::prop::third_list) we have $t_C=G$ with four factors and $G_b\mid G$. Use $H_b=H_c=G$ by [divides](../14_divisibility/4_exit.md#14_divisibility/4_exit::prop::divides) and $H_a=G_b$ by [third_divides](../25_third/5_thresholds.md#25_third/5_thresholds::prop::third_divides). Thus $B_*=GG_b$. For a smallest parameter $w$ between $C,E$, $G_b/w$ contains at least one prime of $G$. By [coprime_four](../23_rows/4_coprime.md#23_rows/4_coprime::lem::coprime_four) this gives $B_*/w>4n$, impossible. $\blacksquare$

---

<a id="26_moduli/1_bound::def::moduli"></a>`def::moduli` << [24_lists/1_extra::def::extras](../24_lists/1_extra.md#24_lists/1_extra::def::extras), [24_lists/3_weights::def::weighted](../24_lists/3_weights.md#24_lists/3_weights::def::weighted), [25_third/1_exception::def::last_cells](../25_third/1_exception.md#25_third/1_exception::def::last_cells)

**Definition (The three divisors).**
Use [three_main](#26_moduli/1_bound::lem::three_main). Keep the conclusions of [third_list](../24_lists/4_local.md#24_lists/4_local::prop::third_list) and [third_divides](../25_third/5_thresholds.md#25_third/5_thresholds::prop::third_divides). The initial divisors that we can use for the partner sums at $E,D,C$ respectively are

$$
G_b,\qquad \operatorname{lcm}(G,K_c),\qquad
\operatorname{lcm}(G,G_b)
$$

by [local_list](../24_lists/4_local.md#24_lists/4_local::lem::local_list). They divide each respective partner nonmultiple. Write $\Gamma=\log_n G_b$. The symbol $K_c$ refers to the entries with weights removed as in [weighted](../24_lists/3_weights.md#24_lists/3_weights::def::weighted).

---

<a id="26_moduli/1_bound::lem::third_size"></a>`lem::third_size` << [def::moduli](#26_moduli/1_bound::def::moduli)

**Lemma (Size of the divisor at the third source).**
Let $w$ be a smallest entry of the list of sum $b$. Then

$$
\Gamma>1.5\sigma,\qquad \log_n(G_b/w)\ge P_2 .
$$

For every choice of the partner divisors in [common_moduli](../15_mixed/2_other_rows.md#15_mixed/2_other_rows::lem::common_moduli),

$$
B_*<t_FG_b,\qquad B_*<t_FG\qquad(F=C,D).
$$

**Proof.**

1. **The first two bounds.** If $G_b$ has four factors, $G_b=t_C$ and $G_b/w$ has two factors of logarithms above $\beta$, with $2\beta>1/4>P_2$. For three factors the entries are the three pairwise products, so $G_b/w$ is the largest prime. At least two of those primes come from $G$. If $G_b=G$ we have $\Gamma=\Lambda\ge1.5H$.

   Otherwise $t_C=Gp_4$ and $G_b$ contains $p_4$ outside $G$ and two main primes. Since the four primes are distinct, [four_cost](../23_rows/1_shapes.md#23_rows/1_shapes::lem::four_cost) gives

   $$
   P_4>(3.1-2\Lambda)/9.5\ge(2.1-H)/9.5 .
   $$

   Indeed $2P_3+H\le2(P_3+P_2)<1$. Thus $\Gamma\ge H+P_4>1.5\sigma$.

2. **The product bounds.** For a side with four factors the least prime logarithm is at most $P_2$, so $U_F+P_2>1+\log_n4$ by [four_cost](../23_rows/1_shapes.md#23_rows/1_shapes::lem::four_cost). For five factors use [five_margin](../24_lists/4_local.md#24_lists/4_local::lem::five_margin). Apply [common_moduli](../15_mixed/2_other_rows.md#15_mixed/2_other_rows::lem::common_moduli) with $w$ and with $h_3$, since $G/h_3=p_3>p_2$. $\blacksquare$
