---
namespace: 27_final_cases/4_gaps
imports:
  - ../9_prime_parameters/1_primes.md
  - 1_minima.md
  - 3_partner.md
---

# The three gaps for the matrix argument

Keep $x,y,z$ in increasing order. We will be able to order the indices anew when taking the two signed classes.

<a id="27_final_cases/4_gaps::lem::final_gaps"></a>`lem::final_gaps` << [27_final_cases/1_minima::def::slack](1_minima.md#27_final_cases/1_minima::def::slack), [9_prime_parameters/1_primes::def::bounds](../9_prime_parameters/1_primes.md#9_prime_parameters/1_primes::def::bounds)

**Lemma (Fixed gaps).**
We have

$$
L_1=3x+2u\ge3+\xi,\qquad
L_2=x+3u\ge3+\xi,\qquad
L_3=4x+3y+2z\ge4+\xi .
$$

**Proof.**

By [last_main](1_minima.md#27_final_cases/1_minima::lem::last_main), [minimum_tests](1_minima.md#27_final_cases/1_minima::lem::minimum_tests) and [extra_side](3_partner.md#27_final_cases/3_partner::lem::extra_side) take

$$
\begin{aligned}
(g_1,g_2,g_3)&=(z-y,H-2p,t-H+p),\\
g_4&=1-2H-t,\\
g_5&=u+W+2H+7.5p-4.1,\\
g_6&=u+2M_C+7.5p-4.1,\\
g_7&=u'+2M_D+7.5p-4.1,\\
g_8&=u-z-M_C+K,\\
(g_9,g_{10})&=(u'-y-M_D+K,u-z-K).
\end{aligned}
$$

Here $g_1,g_2,g_3\ge0$, $g_4\ge-\xi$ and $g_5,g_6,g_7>100\xi$. Use the rows marked $C$ if $C$ has an extra cofactor, so $g_8\ge0$. Otherwise $D$ has an extra cofactor and $g_9,g_{10}\ge0$.

Each row is an identity $D(L_i-c)=A$. The last column gives a lower bound for $A/\xi$ by the preceding inequalities.

| Side | $i$ | $c$ | $D$ | $A$ | Bound for $A/\xi$ |
| --- | --- | --- | --- | --- | --- |
| $C$ | $1$ | $63/20$ | $40$ | $125g_{1}+213g_{2}+31g_{3}+161g_{4}+5g_{5}+65g_{6}+130g_{8}$ | $6839$ |
| $C$ | $2$ | $63/20$ | $40$ | $65g_{1}+253g_{2}+71g_{3}+161g_{4}+25g_{5}+45g_{6}+90g_{8}$ | $6839$ |
| $C$ | $3$ | $81/20$ | $40$ | $95g_{1}+371g_{2}+137g_{3}+207g_{4}+55g_{5}+35g_{6}+70g_{8}$ | $8793$ |
| $D$ | $1$ | $121/40$ | $80$ | $491g_{2}+217g_{3}+127g_{4}+35g_{5}+55g_{7}+110g_{9}+200g_{10}$ | $8873$ |
| $D$ | $2$ | $61/20$ | $40$ | $279g_{2}+133g_{3}+83g_{4}+35g_{5}+15g_{7}+30g_{9}+80g_{10}$ | $4917$ |
| $D$ | $3$ | $4$ | $10$ | $96g_{2}+42g_{3}+42g_{4}+15g_{5}+5g_{7}+10g_{9}+10g_{10}$ | $1958$ |

Each lower bound exceeds $D$. In the last row $c=4$, so it is the increase in the two cut thresholds that supplies the fixed gap. $\blacksquare$
