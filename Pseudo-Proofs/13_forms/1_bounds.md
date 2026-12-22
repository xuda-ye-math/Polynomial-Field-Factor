---
namespace: 13_forms/1_bounds
imports:
  - ../8_prime_indices/4_products.md
  - ../9_prime_parameters/1_primes.md
  - ../11_small/6_simple.md
  - ../12_large_rows/1_bounds.md
  - ../12_large_rows/3_choice.md
  - ../12_large_rows/5_costs.md
---

# Numerical bounds for the three cases

Keep [windows](../12_large_rows/5_costs.md#12_large_rows/5_costs::def::windows). In each case a large row occurs between $X$ and $X'$ by [second_range](../12_large_rows/3_choice.md#12_large_rows/3_choice::lem::second_range). Also $d_a=1$ and $d_b,d_c<0$.

<a id="13_forms/1_bounds::lem::form_bounds"></a>`lem::form_bounds` << [12_large_rows/5_costs::def::windows](../12_large_rows/5_costs.md#12_large_rows/5_costs::def::windows), [9_prime_parameters/1_primes::def::bounds](../9_prime_parameters/1_primes.md#9_prime_parameters/1_primes::def::bounds)

**Lemma (Bounds for the coefficients).**
In all three cases

$$
f<0.102,\qquad z+2f-U<-0.0001,\qquad 4f<x.
$$

In cases I and II,

$$
2-3U<t-0.04,\qquad 3-4U<2t+w-0.04.
$$

In case III,

$$
\begin{gathered}
x>0.4922,\quad R>0.267,\quad t>0.221,\quad U<0.558,\\
f<0.0156,\quad 1-U-t-w<0.016 .
\end{gathered}
$$

**Proof.**

Use the first nine $g_i$ of [large_bounds](../12_large_rows/1_bounds.md#12_large_rows/1_bounds::lem::large_bounds), now with $t$ the lesser extra exponent. The inequalities $g_6,g_8\ge0$ follow from parameters containing $s$ and $v_1$, respectively. Add the following four nonnegative quantities by [tail](../8_prime_indices/4_products.md#8_prime_indices/4_products::lem::tail) and [simple_exit](../11_small/6_simple.md#11_small/6_simple::prop::simple_exit), using a parameter with $v_2$ and one with $r$.

$$
(g_{10},g_{11},g_{12},g_{13})=(w-t,x-R-w,1-U-2w,L+2R+9.5w-4.1).
$$

For each case add only the corresponding quantities below.

$$
\begin{aligned}
\mathrm{I}\quad&g_{14}=x+z+2U+5(U-t-w)-4,\\
\mathrm{II}\quad&g_{15}=2U+5S-3-y+x-g,\\
&g_{16}=11.5U-3.1-7.5x-8.5(y-x)-g-2S,\\
\mathrm{III}\quad&g_{17}=x+z+U+2(t+w)+7.5t-4.1 .
\end{aligned}
$$

Apply [bounds](../9_prime_parameters/1_primes.md#9_prime_parameters/1_primes::def::bounds), using $d$ for the multiplier. The first two rows concern case I, the next two case II, and the rest case III.

| $F$ | $d$ | $A$ | Bound for $F$ |
| --- | --- | --- | --- |
| $z+2f-U$ | $2919$ | $1863g_{1}+7243g_{3}+3377g_{6}+1830g_{8}+4401g_{9}+860g_{13}+1634g_{14}$ | $< -0.02$ |
| $3-4U-2t-w$ | $2907$ | $3882g_{1}+2438g_{2}+6320g_{3}+1372g_{8}+612g_{9}+1066g_{13}+1444g_{14}$ | $< -0.04$ |
| $z+2f-U$ | $3279$ | $8362g_{1}+6517g_{3}+11682g_{6}+1920g_{8}+560g_{15}+758g_{16}$ | $< -0.02$ |
| $3-4U-2t-w$ | $62301$ | $138814g_{1}+61978g_{3}+76836g_{6}+21204g_{8}+6558g_{13}+16568g_{15}+17648g_{16}$ | $< -0.04$ |
| $-x$ | $529$ | $84g_{1}+84g_{3}+315g_{5}+437g_{6}+38g_{7}+92g_{11}+46g_{17}$ | $< -0.4922$ |
| $-R$ | $361$ | $122g_{1}+38g_{2}+84g_{3}+76g_{6}+38g_{7}+8g_{12}+8g_{17}$ | $< -0.267$ |
| $-t$ | $19$ | $2g_{1}+2g_{3}+2g_{12}+2g_{17}$ | $< -0.221$ |
| $U$ | $19$ | $42g_{1}+19g_{2}+23g_{3}+19g_{5}+38g_{6}+4g_{12}+4g_{17}$ | $< 0.558$ |
| $f$ | $529$ | $168g_{1}+168g_{3}+101g_{5}+345g_{6}+76g_{7}+184g_{11}+92g_{17}$ | $< 0.0156$ |
| $1-U-t-w$ | $529$ | $168g_{1}+168g_{3}+285g_{5}+76g_{7}+345g_{10}+92g_{17}$ | $< 0.016$ |

Expanding gives the bounds. In case III use $z\le1-x$ to get

$$
z+2f-U<0.5078+2(0.0156)-62/115<-0.0001 .
$$

For cases I and II, $2f<U-z-0.02<2/3-0.4436-0.02$ by [large_bounds](../12_large_rows/1_bounds.md#12_large_rows/1_bounds::lem::large_bounds). Also $U+t+w\le1$ by the large partner row, so $2-3U-t\le3-4U-2t-w$. In all three cases $4f<x$. $\blacksquare$
