---
namespace: 16_coprime/1_pair
imports:
  - ../4_relations/6_entry.md
  - ../14_divisibility/4_exit.md
  - ../15_mixed/1_tracking.md
  - ../15_mixed/3_factors.md
  - ../15_mixed/4_semiprimes.md
---

# A large parameter with a coprime partner

Maintain [three_lists](../15_mixed/1_tracking.md#15_mixed/1_tracking::def::three_lists), [main_shapes](../15_mixed/3_factors.md#15_mixed/3_factors::lem::main_shapes) and [semiprime_test](../15_mixed/4_semiprimes.md#15_mixed/4_semiprimes::prop::semiprime_test). We deal first with five factors, then with a cube times a prime, then with fourth powers, and finally with three factors other than a cube. This order will let us use uniform lower bounds on the prime factors on the third side.

<a id="16_coprime/1_pair::def::coprime"></a>`def::coprime` << [15_mixed/1_tracking::def::three_lists](../15_mixed/1_tracking.md#15_mixed/1_tracking::def::three_lists), [15_mixed/3_factors::def::thresholds](../15_mixed/3_factors.md#15_mixed/3_factors::def::thresholds)

**Definition (Ordered choices).**
Take coprime main parameters $h,h'$ with $h$ of the first available kind in the following order. Put $H'=\log_n h'$. For primes written in lower case use the corresponding upper case for their logarithms.

| Order | $h$ | $f$ |
| --- | --- | --- |
| 1 | $p^5$ | $11.5P$ |
| 2 | $p^3r$ with $p\ne r$ | $9.5P$ |
| 3 | $p^4$ | $10.5P$ |
| 4 | $p^2r$ with $p\ne r$ | $\min(8.5P,7.5R)$ |
| 4 | $prs$ with distinct primes | $7.5\min(P,R,S)$ |

For a pure power take the least base among parameters of that kind. Each pure power has a coprime partner since the main list has gcd one. If a preceding kind has no coprime partner, it cannot occur as $h'$.

---

<a id="16_coprime/1_pair::lem::exact_pair"></a>`lem::exact_pair` << [def::coprime](#16_coprime/1_pair::def::coprime), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (Determining the tracked rows).**
Within the local budget we may require

$$
G=t_C=t_D=hh',\qquad 2\Lambda+f>3.1 .
$$

In particular the following lower bounds are strict.

| $h$ | $\Lambda$ | $x$ |
| --- | --- | --- |
| $p^5$ | $0.975$ | $0.4875$ |
| $p^3r$ | $0.9905$ | $0.494$ |
| $p^4$ | $0.89375$ | $0.4679$ |
| $p^2r$ or $prs$ | $0.8718$ | $0.4618$ |

**Proof.**

1. **A small quotient.** From [factor_test](../15_mixed/3_factors.md#15_mixed/3_factors::lem::factor_test),

   $$
   3.1<3y+H+f .
   $$

   For $p^2r$ we have $f\le H/(2/8.5+1/7.5)=(255/94)H$. This bound holds for $prs$ as $f\le2.5H$. Thus $y+H>(3.1-(255/94-2)/2)/3>0.914$. For $p^j$ with $j=4,5$ use $3(y+H)>3.1+(j-6.5)P$ with $P\le1/(2j)$. For $p^3r$,

   $$
   x\ge H>3(1.1/9.5)+\beta>0.494,\qquad
   P<(0.5-\beta)/3 .
   $$

   Thus $y+H>0.914$ in all cases.

   For either tracked row, $hh'\mid t_F$ by [divides](../14_divisibility/4_exit.md#14_divisibility/4_exit::prop::divides). Comparison with $qh'$ gives

   $$
   t_F/(hh')\le n/(qh)<n^{0.086}.
   $$

   Every prime factor of a main parameter has exponent above $0.096$ by [main_shapes](../15_mixed/3_factors.md#15_mixed/3_factors::lem::main_shapes). Thus $G=hh'$ and the quotient is coprime to it. Since $y+\Lambda>0.914+H_0>1$, use [tracking](../15_mixed/1_tracking.md#15_mixed/1_tracking::lem::tracking) part 3 on any nontrivial quotient, with increments at most $7.5(0.086),3(0.086)$.

2. **One more test.** Split $t_C=G$ on the indicated factor of $h$ by part 1 of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors). The width and repetitions have combined exponent at most one by [tracking](../15_mixed/1_tracking.md#15_mixed/1_tracking::lem::tracking). The second exponent is at most $3+5/6$ for a cube times a prime or a pure power in the table. For a triple, a factor attaining the minimum has $(2+j)l<1$ at multiplicity $j$ and exponent $l$, since $P<(0.5-\beta)/2$ for the doubled prime and $R\le0.5-2\alpha$ for the other prime of $p^2r$. For $prs$ take the smallest prime.

   We obtain $2\Lambda+f>3.1$. For a pure power and for the triples use $\Lambda\le2x$, $f\le c_0 H\le c_0 x$ with $c_0=11.5/5,10.5/4,255/94$ respectively. Then $x>3.1/(4+c_0)$ and $\Lambda>(3.1-c_0/2)/2$. For $p^3r$ use the bounds on $x,P$ in step 1. $\blacksquare$
