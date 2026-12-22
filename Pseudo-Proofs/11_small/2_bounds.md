---
namespace: 11_small/2_bounds
imports:
  - ../9_prime_parameters/1_primes.md
  - 1_entry.md
---

# A divisor for the three pairs of sets

Use a fixed color $J$ and [extra_only](1_entry.md#11_small/1_entry::lem::extra_only). In particular at least one main parameter has an extra prime. The bounds first use just this one parameter.

<a id="11_small/2_bounds::lem::transfer_bounds"></a>`lem::transfer_bounds` << [11_small/1_entry::def::extra](1_entry.md#11_small/1_entry::def::extra), [9_prime_parameters/1_primes::def::bounds](../9_prime_parameters/1_primes.md#9_prime_parameters/1_primes::def::bounds)

**Lemma (Size bounds before transfer).**
Under the conditions on $P,Q,t$ in [extra](1_entry.md#11_small/1_entry::def::extra) we have

$$
x>0.410,\qquad z+U>1.004,\qquad \kappa+x+2S-y>1 .
$$

If $\kappa+x+2R-y\le1$ then $x+U>1.006$.

**Proof.**

Use $Q=U-P$. For the arithmetic table take

$$
\begin{aligned}
(g_1,g_2,g_3)&=(y-x,z-y,1-y-z),\\
(g_4,g_5)&=(S-R,x-S),\\
(g_6,g_7)&=(x-P-t,1-y-Q-t),\\
g_8&=x+z+2U+7.5R-4.1,\\
g_9&=x+L+P+9.5t-4.1,\\
(g_{10},g_{11})&=(P-R,S-P).
\end{aligned}
$$

Only the last line of the table also uses $g_{12}=1-\kappa-x-2R+y\ge0$.

| $f$ | $D$ | $A$ | Bound for $f$ |
| --- | --- | --- | --- |
| $-x$ | $473$ | $64g_{3}+56g_{5}+319g_{6}+4g_{7}+30g_{8}+34g_{9}+281g_{10}$ | $< -0.410$ |
| $1-z-U$ | $49$ | $33g_{1}+37g_{2}+29g_{4}+19g_{6}+10g_{8}+2g_{9}+17g_{10}$ | $< -0.004$ |
| $1-\kappa-x-2S+y$ | $1126$ | $475g_{2}+803g_{3}+1748g_{4}+722g_{6}+252g_{8}+76g_{9}+646g_{10}$ | $< -0.02$ |
| $1-x-U$ | $504$ | $223g_{2}+551g_{3}+722g_{6}+252g_{8}+76g_{9}+646g_{10}+622g_{12}$ | $< -0.006$ |

Expansion as in [bounds](../9_prime_parameters/1_primes.md#9_prime_parameters/1_primes::def::bounds) proves the claims. $\blacksquare$

---

<a id="11_small/2_bounds::def::remaining"></a>`def::remaining` << [11_small/1_entry::def::extra](1_entry.md#11_small/1_entry::def::extra)

**Definition (Coefficient bounds).**
Use $U+S\le1$ in addition to [extra](1_entry.md#11_small/1_entry::def::extra). For $Z=y,z$ put $\rho_Z=1-Z-R$ and $\xi_Z=1-Z-Q-t$. Write $\rho=\rho_y$, $\xi=\xi_y\ge0$ and $W=2x+y+z+t$.

---

<a id="11_small/2_bounds::lem::gaps"></a>`lem::gaps` << [def::remaining](#11_small/2_bounds::def::remaining), [9_prime_parameters/1_primes::def::bounds](../9_prime_parameters/1_primes.md#9_prime_parameters/1_primes::def::bounds)

**Lemma (Further size bounds).**
One has

$$
R>0.247,\qquad y>0.415,\qquad
\rho<0.337,\quad \xi<0.138,\quad\rho<2t,\quad S-t<Q .
$$

**Proof.**

Take $g_1,\ldots,g_{11}$ of [transfer_bounds](#11_small/2_bounds::lem::transfer_bounds) and $g_{13}=1-U-S$. Apply [bounds](../9_prime_parameters/1_primes.md#9_prime_parameters/1_primes::def::bounds).

| $f$ | $D$ | $A$ | Bound for $f$ |
| --- | --- | --- | --- |
| $-R$ | $17$ | $2g_{1}+2g_{3}+2g_{8}+2g_{13}$ | $< -0.247$ |
| $-y$ | $25$ | $25g_{1}+4g_{3}+19g_{6}+2g_{8}+2g_{9}+17g_{10}+2g_{13}$ | $< -0.415$ |
| $\rho$ | $425$ | $475g_{1}+118g_{3}+323g_{6}+84g_{8}+34g_{9}+289g_{10}+84g_{13}$ | $< 0.337$ |
| $\xi$ | $575$ | $551g_{1}+160g_{3}+71g_{4}+299g_{6}+68g_{8}+92g_{9}+368g_{11}$ | $< 0.138$ |
| $\rho-2t$ | $425$ | $375g_{1}+154g_{3}+119g_{6}+52g_{8}+102g_{9}+17g_{10}+52g_{13}$ | $< -0.0009$ |
| $S-t-Q$ | $34$ | $62g_{1}+33g_{2}+45g_{3}+42g_{6}+4g_{8}+8g_{9}+4g_{13}$ | $< -0.005$ |

All inequalities follow by expansion. $\blacksquare$
