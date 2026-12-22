---
namespace: 9_prime_parameters/2_bounds
imports:
  - ../8_prime_indices/1_parameters.md
  - 1_primes.md
---

# Bounds for finding two exact rows

Use [prime_pair](1_primes.md#9_prime_parameters/1_primes::def::prime_pair) and [main_lower](../8_prime_indices/1_parameters.md#8_prime_indices/1_parameters::lem::main_lower). The following nonnegative quantities will enter the arithmetic tables<sup>[bounds](1_primes.md#9_prime_parameters/1_primes::def::bounds)</sup>.

$$
\begin{aligned}
(g_1,\ldots,g_4)&=(y-x,z-y,1-y-z,9.5x+2y-4.1),\\
(g_5,g_6)&=(R-H,S-R).
\end{aligned}
$$

Whenever the conditions of [left_exact](1_primes.md#9_prime_parameters/1_primes::def::left_exact) are assumed we may add

$$
(g_7,g_8)=(u-z-S,u+9.5R+2S-4.1).
$$

<a id="9_prime_parameters/2_bounds::lem::cut_bounds"></a>`lem::cut_bounds` << [9_prime_parameters/1_primes::def::prime_pair](1_primes.md#9_prime_parameters/1_primes::def::prime_pair), [9_prime_parameters/1_primes::def::left_exact](1_primes.md#9_prime_parameters/1_primes::def::left_exact), [9_prime_parameters/1_primes::def::bounds](1_primes.md#9_prime_parameters/1_primes::def::bounds)

**Lemma (Cost of a nonmultiple).**
For either $F=C,D$ take $0\le t\le b_F$ and put $B_F=T+1/2-Z+2U+9.5t$. For $F=D$ assume also [left_exact](1_primes.md#9_prime_parameters/1_primes::def::left_exact). Then $t<R$. Here $B_F$ is the charge before replacing a negative repetition exponent by zero. If $Z\ge1/2$, the single charge $T+2U+9.5t$ is less than $4.1$. If $B_F\ge4.1$ then

$$
2-2Z-2t-3S<0,\qquad 2x-2S-R<0 .
$$

**Proof.**

For each choice of end use

$$
(g_9,\ldots,g_{12})=(T-U-t,1-Z-S-t,1-Z-x+S-R-t,1-Z-2S+R+\eta-t).
$$

Use $g_{13}=B_F-4.1$ only when $B_F\ge4.1$, and $g_{14}=Z-1/2$ only when $Z\ge1/2$. At $D$ we have $Z=y<1/2$.

For $F=C$ the expansions give the following bounds.

| $f$ | $D$ | $A$ | Bound for $f$ |
| --- | --- | --- | --- |
| $t-R$ | $2286$ | $1387g_{2}+48g_{4}+3724g_{5}+507g_{9}+1355g_{11}+424g_{12}$ | $< -0.01$ |
| $T+2U+9.5t$ | $38$ | $74g_{2}+18g_{4}+19g_{10}+209g_{11}+133g_{12}+287g_{14}$ | $< 3.79$ |
| $2-2Z-2t-3S$ | $500$ | $421g_{1}+982g_{2}+1330g_{5}+1415g_{6}+159g_{9}+122g_{13}$ | $< -0.025$ |
| $2x-2S-R$ | $374$ | $313g_{1}+559g_{2}+874g_{5}+35g_{6}+589g_{11}+62g_{13}$ | $< -0.03$ |

For $F=D$ the expansions give the following bounds.

| $f$ | $D$ | $A$ | Bound for $f$ |
| --- | --- | --- | --- |
| $t-R$ | $292$ | $66g_{1}+87g_{7}+52g_{8}+87g_{9}+160g_{11}+45g_{12}$ | $< -0.01$ |
| $2-2Z-2t-3S$ | $1607$ | $2254g_{1}+4549g_{6}+902g_{7}+450g_{8}+510g_{9}+392g_{13}$ | $< -0.025$ |
| $2x-2S-R$ | $403$ | $461g_{1}+17g_{6}+58g_{7}+90g_{8}+551g_{11}+58g_{13}$ | $< -0.03$ |

This proves the claims. $\blacksquare$

---

<a id="9_prime_parameters/2_bounds::lem::opposite"></a>`lem::opposite` << [9_prime_parameters/1_primes::def::prime_pair](1_primes.md#9_prime_parameters/1_primes::def::prime_pair), [9_prime_parameters/1_primes::def::left_exact](1_primes.md#9_prime_parameters/1_primes::def::left_exact), [9_prime_parameters/1_primes::def::bounds](1_primes.md#9_prime_parameters/1_primes::def::bounds)

**Lemma (Costs at another end).**
Retain the hypotheses on $F,t$ in [cut_bounds](#9_prime_parameters/2_bounds::lem::cut_bounds) and assume $B_F\ge4.1$. Take either end $G$, writing $T',Z'$ for its exponents.

1. If $V\le1-Z'-U+b_G$ then $V<0.315$ and $T'+2Z'+6.25V<3.50$.
2. If $V\le b_G$ then $T'+2Z'+9.5V<4.09$.

**Proof.**

Keep $g_1,\ldots,g_{13}$ from the preceding proof, with $g_7,g_8$ used only for $F=D$. For either end $G$ put

$$
(g_{15},\ldots,g_{17})=(T'-U-W,1-Z'-x+S-R-W,1-Z'-2S+R+\eta-W).
$$

Take $W=V+Z'+U-1$ for the first part and $W=V$ for the second. These three quantities are nonnegative in the respective cases.

For $G=C$ the following three rows apply regardless of $F$.

| $f$ | $D$ | $A$ | Bound for $f$ |
| --- | --- | --- | --- |
| $V$ | $92$ | $18g_{1}+115g_{2}+266g_{5}+82g_{6}+41g_{15}+51g_{16}$ | $< 0.315$ |
| $T'+2Z'+6.25V$ | $368$ | $146g_{1}+2507g_{2}+6042g_{5}+1442g_{6}+721g_{15}+1579g_{16}$ | $< 3.50$ |
| $T'+2Z'+9.5V$ | $4572$ | $21781g_{2}+912g_{4}+27322g_{5}+9633g_{15}+25745g_{16}+8056g_{17}$ | $< 4.09$ |

For $G=D$ and $F=C$ we get the following bounds.

| $f$ | $D$ | $A$ | Bound for $f$ |
| --- | --- | --- | --- |
| $V$ | $368$ | $75g_{1}+1254g_{5}+173g_{6}+437g_{11}+46g_{13}+351g_{15}+17g_{16}$ | $< 0.315$ |
| $T'+2Z'+6.25V$ | $1472$ | $659g_{1}+28918g_{5}+1893g_{6}+10925g_{11}+1150g_{13}+7559g_{15}+1641g_{16}$ | $< 3.50$ |
| $T'+2Z'+9.5V$ | $53854$ | $6080g_{4}+500992g_{5}+252111g_{9}+72428g_{11}+34162g_{13}+378195g_{16}+133418g_{17}$ | $< 4.09$ |

For $G=D$ and $F=D$ we get the following bounds.

| $f$ | $D$ | $A$ | Bound for $f$ |
| --- | --- | --- | --- |
| $V$ | $127$ | $94g_{1}+107g_{6}+61g_{7}+38g_{8}+61g_{15}+66g_{16}$ | $< 0.315$ |
| $T'+2Z'+6.25V$ | $508$ | $1858g_{1}+1915g_{6}+1557g_{7}+870g_{8}+1049g_{15}+2126g_{16}$ | $< 3.50$ |
| $T'+2Z'+9.5V$ | $584$ | $686g_{1}+1913g_{7}+452g_{8}+1329g_{15}+3592g_{16}+627g_{17}$ | $< 4.09$ |

1. **The shifted bound.** With $W=V+Z'+U-1\le b_G$, expand $f+A/D$ in the first two rows of each table. These give $V<0.315$ and the bound $3.50$ for the cost.

2. **The direct bound.** With $W=V\le b_G$, the last row of each table gives the bound $4.09$ in the same way. $\blacksquare$
