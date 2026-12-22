---
namespace: 11_small/4_costs
imports:
  - ../9_prime_parameters/1_primes.md
  - 2_bounds.md
---

# Costs in the presence of a simple parameter

Use [remaining](2_bounds.md#11_small/2_bounds::def::remaining). For each extra prime put

$$
V_1=W+6Q,\qquad V_2=W+2Q+9.5(S-t) .
$$

The first expression concerns a prime completion degree and the second concerns a completion degree with an extra factor.

<a id="11_small/4_costs::lem::coefficient_bounds"></a>`lem::coefficient_bounds` << [11_small/2_bounds::def::remaining](2_bounds.md#11_small/2_bounds::def::remaining), [9_prime_parameters/1_primes::def::bounds](../9_prime_parameters/1_primes.md#9_prime_parameters/1_primes::def::bounds)

**Lemma (Cutting a multiple of the extra prime).**
For $T=x+y$, $Z=z$ one has

$$
T+2U+2t+9.5(\rho_Z-t)+\rho_Z<4.07 .
$$

The same holds for $T=x+z$, $Z=y$ provided $\xi_z\ge0$. In both cases

$$
T+2U+2t+5(\rho_Z-t)+\rho_Z<3.77 .
$$

**Proof.**

Use $g_1,\ldots,g_{11}$ from [transfer_bounds](2_bounds.md#11_small/2_bounds::lem::transfer_bounds), $g_{13}=1-U-S$ and, when specified, $g_{14}=1-z-Q-t$. Put $D_Z=T+2U+2t+9.5(\rho_Z-t)+\rho_Z$. As $P=R$ or $P=S$, we can also use $g_{15}=R-P$ for the former and $g_{16}=P-S$ for the latter. In each case the extra expression used is zero.

| $f$ | $D$ | $A$ | Bound for $f$ |
| --- | --- | --- | --- |
| $D_z$ | $34$ | $187g_{1}+285g_{2}+49g_{6}+40g_{8}+32g_{9}+17g_{10}+74g_{13}$ | $< 4.07$ |
| $D_y\ (P=R)$ | $1000$ | $7620g_{1}+2682g_{6}+1058g_{8}+1440g_{9}+309g_{13}+3498g_{14}+2256g_{15}$ | $< 4.07$ |
| $D_y\ (P=S)$ | $1150$ | $12693g_{1}+3930g_{3}+7107g_{6}+1124g_{8}+1656g_{9}+903g_{10}+4548g_{16}$ | $< 4.07$ |
| $1+2U+2t+5(\rho-t)+\rho$ | $425$ | $2650g_{1}+712g_{3}+1632g_{6}+406g_{8}+306g_{9}+1326g_{10}+831g_{13}$ | $< 3.77$ |

The last expression dominates both second costs since $T\le1$ and $\rho_Z\le\rho$. $\blacksquare$

---

<a id="11_small/4_costs::lem::third_bounds"></a>`lem::third_bounds` << [11_small/2_bounds::def::remaining](2_bounds.md#11_small/2_bounds::def::remaining), [9_prime_parameters/1_primes::def::bounds](../9_prime_parameters/1_primes.md#9_prime_parameters/1_primes::def::bounds)

**Lemma (When both ends have small coefficients).**
Suppose $V_1>4$ or $V_2>4.1$. If $U+Q+t\le1.001$, then

$$
z<U,\qquad 2-x-y-z-2S<-0.03 .
$$

**Proof.**

Use $g_1,\ldots,g_{11},g_{13}$ as above. For $V_1>4$ add $g_{17}=V_1-4$ in the first row, which excludes this alternative. For $V_2>4.1$ add $g_{18}=V_2-4.1$ and $g_{19}=1.001-U-Q-t$ in the last two rows.

| $f$ | $D$ | $A$ | Bound for $f$ |
| --- | --- | --- | --- |
| $1-U-Q-t$ | $1087$ | $920g_{1}+447g_{2}+960g_{3}+106g_{8}+80g_{9}+795g_{10}+327g_{17}$ | $< -0.02$ |
| $z-U$ | $17013$ | $16705g_{1}+24423g_{3}+4431g_{6}+2546g_{8}+2854g_{9}+2010g_{18}+5597g_{19}$ | $< -0.02$ |
| $2-x-y-z-2S$ | $24$ | $8g_{1}+6g_{2}+4g_{8}+8g_{9}+21g_{11}+6g_{18}+25g_{19}$ | $< -0.03$ |

These expansions prove the assertion. $\blacksquare$
