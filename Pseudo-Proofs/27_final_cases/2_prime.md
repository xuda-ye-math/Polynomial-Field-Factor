---
namespace: 27_final_cases/2_prime
imports:
  - ../4_relations/6_entry.md
  - ../6_four_points/3_directions.md
  - ../8_prime_indices/1_parameters.md
  - ../26_moduli/4_equal.md
  - 1_minima.md
---

# The prime in the minimum quotient

Use [last_main](1_minima.md#27_final_cases/1_minima::lem::last_main) and [minimum_tests](1_minima.md#27_final_cases/1_minima::lem::minimum_tests). At this point the first two indices and both minimum degrees are large enough for the remaining sign tests.

<a id="27_final_cases/2_prime::lem::last_sizes"></a>`lem::last_sizes` << [27_final_cases/1_minima::def::slack](1_minima.md#27_final_cases/1_minima::def::slack)

**Lemma (Bounds for the two minima).**
At either side let $R_F=M_F-\Lambda$. Then

$$
\begin{gathered}
x>0.4+97\xi,\qquad x+\Lambda>1+97\xi,\qquad
u>0.8666,\qquad y>0.4333,\\
M_F>0.8+97\xi,\qquad M_F+p>1+97\xi,\qquad
0.165<R_F<2-\theta/2+\xi+1.75p<0.3001 .
\end{gathered}
$$

All positive indices pass their direction tests.

**Proof.**

Use $M_F\le1+2K-W$, $K\le1+\xi-H-p$ and $H\ge2p$ below. Add the first estimate of [last_main](1_minima.md#27_final_cases/1_minima::lem::last_main) to that of [minimum_tests](1_minima.md#27_final_cases/1_minima::lem::minimum_tests) at $D$. Then add twice the main estimate to the minimum estimate at $C$. This gives

$$
\begin{aligned}
2\theta&<2x+2+2H+4K+15p\le2x+6+4\xi+7p,\\
3\theta&<3u+2+4H+4K+22.5p\le3u+6+4\xi+18.5p .
\end{aligned}
$$

Use $p\le(1+\xi)/5$ for the first line of the conclusion, adding $\Lambda\ge3p$ before substitution for $x+\Lambda$. Thus $qG>n$ even at $q=a$. Since the first sets were chosen as in [main](../8_prime_indices/1_parameters.md#8_prime_indices/1_parameters::def::main), [positive_test](../6_four_points/3_directions.md#6_four_points/3_directions::lem::positive_test) and [equal_lists](../26_moduli/4_equal.md#26_moduli/4_equal::prop::equal_lists) show that all positive indices pass.

Since $T\le W$,

$$
M_F>\theta-1-2K-7.5p\ge\theta-3-2\xi-1.5p .
$$

This gives the two bounds for $M_F$ and $M_F+p$. Use $\Lambda\le1+\xi-H$ and $H>\sigma$ for the lower bound on $R_F$. For the upper bound substitute $2W>\theta-2H-7.5p$ in

$$
R_F\le1+\Lambda-2p-W .
$$

$\blacksquare$

---

<a id="27_final_cases/2_prime::lem::last_prime"></a>`lem::last_prime` << [27_final_cases/1_minima::def::slack](1_minima.md#27_final_cases/1_minima::def::slack)

**Lemma (One extra prime at each minimum).**
For both sides we may require $m_F=G v_F$ with $v_F$ prime, possibly dividing $G$.

**Proof.**

If $m_F/G$ is composite its least prime logarithm is at most $R_F/2<p$ by [last_sizes](#27_final_cases/2_prime::lem::last_sizes). Use part 1 of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors) at full multiplicity. The ordinary total by [minimum_cost](../26_moduli/4_equal.md#26_moduli/4_equal::lem::minimum_cost) is at most

$$
1+2M_F+4.25R_F
\le3+2\xi-4p+6.25(2-\theta/2+\xi+1.75p)<4.076
$$

using $\Lambda\le1+\xi-2p$ and $p\le(1+\xi)/5$. The second total is at most $3+2R_F<4$. Since $R_F>0$, the result follows. $\blacksquare$
