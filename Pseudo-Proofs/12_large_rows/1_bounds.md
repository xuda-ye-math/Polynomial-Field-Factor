---
namespace: 12_large_rows/1_bounds
imports:
  - ../8_prime_indices/1_parameters.md
  - ../8_prime_indices/4_products.md
  - ../9_prime_parameters/1_primes.md
  - ../11_small/1_entry.md
  - ../11_small/2_bounds.md
  - ../11_small/3_transfer.md
  - ../11_small/6_simple.md
---

# Parameters with no single primes

Assume the conclusion of [simple_exit](../11_small/6_simple.md#11_small/6_simple::prop::simple_exit) at the same fixed $J$ as in [tracked](../11_small/1_entry.md#11_small/1_entry::lem::tracked). Use [transferred](../11_small/3_transfer.md#11_small/3_transfer::prop::transferred) throughout. In particular the nonmultiples within and between each of the three designated pairs have degrees divisible by $N$.

<a id="12_large_rows/1_bounds::def::large_rows"></a>`def::large_rows` << [11_small/2_bounds::def::remaining](../11_small/2_bounds.md#11_small/2_bounds::def::remaining), [11_small/3_transfer::def::simple_parameter](../11_small/3_transfer.md#11_small/3_transfer::def::simple_parameter)

**Definition (Two sizes of coefficients).**
Take the parameters between $C$ and $D$ in [main](../8_prime_indices/1_parameters.md#8_prime_indices/1_parameters::def::main). They all have the form $pv$ where $p\in\{r,s\}$ and $v<r$ is prime. Put

$$
\beta=(2.1-2S)/9.5,\qquad D_0=1-U-2\beta .
$$

A nonmultiple of degree $Nd$ is called small if $d\le n^{D_0}$ and large otherwise.

---

<a id="12_large_rows/1_bounds::lem::large_bounds"></a>`lem::large_bounds` << [def::large_rows](#12_large_rows/1_bounds::def::large_rows), [9_prime_parameters/1_primes::def::bounds](../9_prime_parameters/1_primes.md#9_prime_parameters/1_primes::def::bounds)

**Lemma (Numerical bounds).**
For each extra prime $v$ one has $\log_n v>\beta$. Also

$$
\begin{gathered}
x>0.4436,\quad u>0.8907,\quad R>0.251,\quad S<0.354,\quad \beta>0.1465,\\
0<D_0<0.133,\quad U+3\beta>1.032,\quad
x+R+2\beta>1.043,\quad U-x-\beta<0.031 .
\end{gathered}
$$

Suppose $x+U\le1.0001$. Then $S<0.281$ and

$$
u+U+5.75(u-U)<3.84 .
$$

If also $u\ge z+R+\beta$, then $y+U>1.025$, $z<U$ and

$$
x+z+U+5.75(x+z-U)<3.92 .
$$

**Proof.**

The bound $\log_n v>\beta$ follows from [simple_exit](../11_small/6_simple.md#11_small/6_simple::prop::simple_exit) since $L\le2$. Thus $D_0>0$ by [tail](../8_prime_indices/4_products.md#8_prime_indices/4_products::lem::tail). Take any parameter $sv$ and let $t=\log_n v$. The following quantities are nonnegative by [extra](../11_small/1_entry.md#11_small/1_entry::def::extra), [transferred](../11_small/3_transfer.md#11_small/3_transfer::prop::transferred) and [simple_exit](../11_small/6_simple.md#11_small/6_simple::prop::simple_exit).

$$
\begin{aligned}
(g_1,g_2,g_3)&=(y-x,z-y,1-y-z),\\
(g_4,g_5)&=(2/3-U,S-R),\\
g_6&=x-S-t,\\
(g_7,g_8,g_9)&=(x+z+2U+7.5R-4.1,L+2S+9.5t-4.1,1-U-S).
\end{aligned}
$$

Use the convention of [bounds](../9_prime_parameters/1_primes.md#9_prime_parameters/1_primes::def::bounds), with $d$ for the positive integer multiplier in place of $D$.

| $f$ | $d$ | $A$ | Bound for $f$ |
| --- | --- | --- | --- |
| $-x$ | $513$ | $8g_{2}+84g_{3}+285g_{5}+437g_{6}+30g_{7}+46g_{8}$ | $< -0.4436$ |
| $-u$ | $529$ | $497g_{1}+152g_{3}+570g_{5}+874g_{6}+60g_{7}+92g_{8}$ | $< -0.8907$ |
| $-R$ | $285$ | $114g_{1}+46g_{2}+84g_{3}+76g_{6}+30g_{7}+8g_{8}$ | $< -0.251$ |
| $S$ | $30$ | $42g_{1}+23g_{2}+27g_{3}+38g_{6}+4g_{8}$ | $< 0.354$ |
| $D_0$ | $437$ | $60g_{1}+60g_{3}+133g_{5}+60g_{7}$ | $< 0.133$ |
| $1-U-3\beta$ | $437$ | $52g_{1}+52g_{3}+57g_{5}+52g_{7}$ | $< -0.032$ |
| $1-x-R-2\beta$ | $10051$ | $202g_{1}+1950g_{3}+171g_{5}+8303g_{6}+1076g_{7}+874g_{8}$ | $< -0.043$ |
| $U-x-\beta$ | $798$ | $38g_{2}+114g_{3}+597g_{4}+201g_{5}+722g_{6}+76g_{8}$ | $< 0.031$ |

Now $\beta>0.1465$ by $S<0.354$. Add $g_{10}=1.0001-x-U$ for the next table, and $g_{11}=u-z-R-\beta$ only for its last three rows.

| $f$ | $d$ | $A$ | Bound for $f$ |
| --- | --- | --- | --- |
| $S$ | $630$ | $8g_{1}+84g_{3}+361g_{6}+46g_{7}+38g_{8}+437g_{10}$ | $< 0.281$ |
| $u+U+5.75(u-U)$ | $152$ | $329g_{2}+697g_{3}+1380g_{5}+368g_{7}+1394g_{10}$ | $< 3.84$ |
| $1-y-U$ | $3908$ | $10038g_{5}+3401g_{6}+2834g_{7}+358g_{8}+9785g_{10}+3192g_{11}$ | $< -0.025$ |
| $z-U$ | $616$ | $437g_{3}+703g_{5}+258g_{7}+695g_{10}+437g_{11}$ | $< -0.036$ |
| $x+z+U+5.75(x+z-U)$ | $2464$ | $13243g_{3}+28937g_{5}+9854g_{7}+39729g_{10}+13243g_{11}$ | $< 3.92$ |

Expansion proves the bounds. $\blacksquare$
