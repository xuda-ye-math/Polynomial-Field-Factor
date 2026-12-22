---
namespace: 26_moduli/2_pairs
imports:
  - ../6_four_points/2_rows.md
  - ../23_rows/1_shapes.md
  - ../24_lists/1_extra.md
  - ../24_lists/3_weights.md
  - ../24_lists/4_local.md
  - ../25_third/5_thresholds.md
  - 1_bound.md
---

# A pair of primes on the last side

Assume [moduli](1_bound.md#26_moduli/1_bound::def::moduli). We compare an entry between $D,E$ with a partner nonmultiple at $E$. Its actual parameter includes its weight.

<a id="26_moduli/2_pairs::lem::four_both"></a>`lem::four_both` << [26_moduli/1_bound::def::moduli](1_bound.md#26_moduli/1_bound::def::moduli)

**Lemma (An inequality for two rows with four factors).**
If $t_C=Gp_4$ and $t_D=Gp_5$, then

$$
J+P_5>1,\qquad J=x+P_1+P_4 .
$$

**Proof.**

If $P_5=P_1$, use $J\ge U$ and $U+P_1>1$ by [four_cost](../23_rows/1_shapes.md#23_rows/1_shapes::lem::four_cost). Otherwise only the first alternative of that test at $D$ is possible. Since $\Lambda<1.5x$ it gives $P_5>(3.1-3x)/9.5$. For $x\le0.47$ use $J>3.6/4.375$ by [extra_bounds](../24_lists/1_extra.md#24_lists/1_extra::lem::extra_bounds).

For $x\ge0.47$ the least prime logarithm in $t_C$ is at most $(J-x)/2$. Use $U\le J$ and $u\le x+0.5$ in [four_cost](../23_rows/1_shapes.md#23_rows/1_shapes::lem::four_cost) to get

$$
J>\min\{(3.6+2.75x)/5.75,(3.6+0.5x)/4.5\}>0.850 .
$$

Now use $P_5>16/95$. $\blacksquare$

---

<a id="26_moduli/2_pairs::lem::third_pairs"></a>`lem::third_pairs` << [26_moduli/1_bound::def::moduli](1_bound.md#26_moduli/1_bound::def::moduli)

**Lemma (A two-factor entry divides at the third source).**
Each entry $w$ with two factors between $D,E$ divides every partner nonmultiple $t$ at $E$.

**Proof.**

By [third_divides](../25_third/5_thresholds.md#25_third/5_thresholds::prop::third_divides), $G_b\mid t$. Suppose $w\nmid t$. Choose a prime $s\mid w/\gcd(t,w)$ and write $g=\gcd(t,wd)$ with $d$ the weight. By [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows) and [weights](../24_lists/3_weights.md#24_lists/3_weights::lem::weights),

$$
n\ge (t/g)a(wd/g),\qquad
G_b/\gcd(G_b,w)\mid t/g,\qquad s\mid wd/g .
$$

Indeed $d$ is prime to $G_b$ whose primes have logarithms above $\beta$. At most one factor of $w$ cancels against $G_b$.

1. **Four factors in $G_b$.** At least three remain, including at least two main primes. As $s$ has logarithm above $\beta$ by [list_shapes](../24_lists/3_weights.md#24_lists/3_weights::lem::list_shapes), the logarithm on the right of the inequality is at least $x+H+2\beta>2\sigma+2\beta>1$.

2. **Three factors and $s=p_5$.** This alternative refers to $t_D=Gp_5$. If two main primes remain in $t/g$, use $x+H+P_5>1$ from [extra_bounds](../24_lists/1_extra.md#24_lists/1_extra::lem::extra_bounds). Otherwise $G_b$ contains $p_4$ outside $G$, and $t/g$ retains it and at least one main prime. Use [four_both](#26_moduli/2_pairs::lem::four_both).

3. **Three factors and a missing main prime.** In the remaining case $s\mid G$ and it occurs only once in $w$ by [list_shapes](../24_lists/3_weights.md#24_lists/3_weights::lem::list_shapes). Hence $s\nmid t$, so $G_b\ne G$. Now $G_b$ contains $p_4$ outside $G$ and two main primes different from $s$. If $p_4$ remains in $t/g$, one other main prime remains with it. Including $s$ gives logarithm at least $x+H+P_4>1$.

   Otherwise $p_4\mid w$ and $p_4=p_5$. By [local_list](../24_lists/4_local.md#24_lists/4_local::lem::local_list), both $H_b,H_c$ can be taken equal to $t_C$, since adjoining $p_4$ to $G$ on each side gives $Gp_4$. With $H_a=G_b$ this gives $B_*=t_CG_b$, contrary to [third_size](1_bound.md#26_moduli/1_bound::lem::third_size). $\blacksquare$
