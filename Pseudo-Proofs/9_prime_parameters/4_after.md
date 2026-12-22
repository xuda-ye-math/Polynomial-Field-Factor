---
namespace: 9_prime_parameters/4_after
imports:
  - 1_primes.md
---

# Bounds once both rows are exact

In this module assume [left_exact](1_primes.md#9_prime_parameters/1_primes::def::left_exact). Keep the following eight nonnegative expressions in the arithmetic tables<sup>[bounds](1_primes.md#9_prime_parameters/1_primes::def::bounds)</sup>.

$$
\begin{aligned}
(g_1,\ldots,g_4)&=(y-x,z-y,1-y-z,9.5x+2y-4.1),\\
(g_5,g_6)&=(R-H,S-R),\\
(g_7,g_8)&=(u-z-S,u+9.5R+2S-4.1).
\end{aligned}
$$

<a id="9_prime_parameters/4_after::lem::after_bounds"></a>`lem::after_bounds` << [9_prime_parameters/1_primes::def::prime_pair](1_primes.md#9_prime_parameters/1_primes::def::prime_pair), [9_prime_parameters/1_primes::def::left_exact](1_primes.md#9_prime_parameters/1_primes::def::left_exact), [9_prime_parameters/1_primes::def::bounds](1_primes.md#9_prime_parameters/1_primes::def::bounds)

**Lemma (A parameter with an extra factor).**
Assume $R+V\le x$, $S+V\le1-z$ and

$$
3x+2y+z+8.5V\ge4.1 .
$$

Then

$$
1-x-y-R-V<-0.30,\qquad 3-4x-y-2R-2V<-0.021.
$$

If also $V\le t\le\min(1-y-x+S-R,1-y-2S+R+\eta)$, then

$$
y+U>1.02,\qquad t-V<0.017,\qquad
x+z+2U+9.5V+1-y-S<4.01 .
$$

**Proof.**

Use

$$
\begin{aligned}
(g_9,g_{10})&=(x-R-V,1-z-S-V),\\
g_{11}&=3x+2y+z+8.5V-4.1,\\
(g_{12},g_{13},g_{14})&=(1-y-x+S-R-t,1-y-2S+R+\eta-t,t-V)
\end{aligned}
$$

with the last line only for the last three estimates. Expand as follows.

| $f$ | $D$ | $A$ | Bound for $f$ |
| --- | --- | --- | --- |
| $1-x-y-R-V$ | $599$ | $287g_{1}+66g_{2}+102g_{8}+370g_{9}+204g_{10}+138g_{11}$ | $< -0.30$ |
| $3-4x-y-2R-2V$ | $330$ | $131g_{2}+43g_{3}+136g_{8}+632g_{9}+272g_{10}+184g_{11}$ | $< -0.021$ |
| $1-y-U$ | $601$ | $608g_{1}+158g_{8}+495g_{9}+120g_{10}+120g_{11}+405g_{12}+405g_{14}$ | $< -0.02$ |
| $t-V$ | $1843$ | $943g_{1}+164g_{8}+917g_{9}+368g_{10}+368g_{11}+1242g_{12}+601g_{13}$ | $< 0.017$ |
| $x+z+2U+9.5V+1-y-S$ | $368$ | $1541g_{1}+140g_{8}+1815g_{9}+368g_{10}+782g_{12}+531g_{13}+1313g_{14}$ | $< 4.01$ |

All sums are nonnegative under the stated conditions. $\blacksquare$

---

<a id="9_prime_parameters/4_after::lem::final_bounds"></a>`lem::final_bounds` << [9_prime_parameters/1_primes::def::prime_pair](1_primes.md#9_prime_parameters/1_primes::def::prime_pair), [9_prime_parameters/1_primes::def::left_exact](1_primes.md#9_prime_parameters/1_primes::def::left_exact), [9_prime_parameters/1_primes::def::bounds](1_primes.md#9_prime_parameters/1_primes::def::bounds)

**Lemma (The two rank errors).**
Assume $x+z-y-2R+\eta\ge0$ and at least one of

$$
2-2z-3S\ge0,\qquad x+z-y-U+\eta\ge0 .
$$

Then

$$
\begin{gathered}
x>0.423,\qquad z>0.54,\qquad 1-x-z<0.014,\\
2-x-z-U<0.45,\qquad y+z+2x+2R+9.5(1-z-S)<3.97.
\end{gathered}
$$

**Proof.**

Set $g_9=x+z-y-2R+\eta$, $g_{10}=2-2z-3S$, $g_{11}=x+z-y-U+\eta$. First use only $g_1,\ldots,g_9$.

| $f$ | $D$ | $A$ | Bound for $f$ |
| --- | --- | --- | --- |
| $-x$ | $17$ | $g_{3}+3g_{6}+7g_{7}+2g_{8}+8g_{9}$ | $< -0.423$ |
| $2-x-z-U$ | $58$ | $36g_{1}+21g_{6}+7g_{7}+22g_{8}+65g_{9}$ | $< 0.45$ |
| $y+z+2x+2R+9.5(1-z-S)$ | $30$ | $771g_{1}+334g_{3}+41g_{6}+122g_{8}+589g_{9}$ | $< 3.97$ |

In the next table the first two expansions use $g_{10}\ge0$ and the last two use $g_{11}\ge0$.

| $f$ | $D$ | $A$ | Bound for $f$ |
| --- | --- | --- | --- |
| $-z$ | $17$ | $69g_{1}+24g_{3}+12g_{8}+57g_{9}+8g_{10}$ | $< -0.54$ |
| $1-x-z$ | $90$ | $88g_{1}+17g_{7}+28g_{8}+133g_{9}+13g_{10}$ | $< 0.014$ |
| $-z$ | $15$ | $27g_{1}+8g_{3}+4g_{8}+15g_{9}+8g_{11}$ | $< -0.54$ |
| $1-x-z$ | $58$ | $44g_{1}+15g_{7}+14g_{8}+60g_{9}+13g_{11}$ | $< 0.014$ |

This proves all five bounds. $\blacksquare$
