---
namespace: 17_cubes/4_intersection
imports:
  - ../6_four_points/2_rows.md
  - ../15_mixed/1_tracking.md
  - ../15_mixed/3_factors.md
  - ../15_mixed/4_semiprimes.md
  - ../16_coprime/3_mixed.md
  - 1_exact.md
  - 3_exit.md
---

# When all parameters meet

We combine the cases of a cube, a triple and a cube times a prime.

<a id="17_cubes/4_intersection::prop::intersecting"></a>`prop::intersecting` << [15_mixed/1_tracking::def::three_lists](../15_mixed/1_tracking.md#15_mixed/1_tracking::def::three_lists), [15_mixed/3_factors::def::thresholds](../15_mixed/3_factors.md#15_mixed/3_factors::def::thresholds), [15_mixed/4_semiprimes::def::semiprimes](../15_mixed/4_semiprimes.md#15_mixed/4_semiprimes::def::semiprimes)

**Proposition (Pairwise common primes).**
If any main parameter has at least three prime factors, every two main parameters share a prime. All parameters then have at least two distinct prime factors, and every semiprime parameter has exponent $H>\sigma$.

**Proof.**

After [no_cube](3_exit.md#17_cubes/3_exit::prop::no_cube) use [fourth_factor](1_exact.md#17_cubes/1_exact::lem::fourth_factor) if some parameter is a cube times another prime. Otherwise there is a noncube triple $h$ and every triple meets all entries by [no_pair](../16_coprime/3_mixed.md#16_coprime/3_mixed::prop::no_pair).

1. **A single prime.** A main parameter that is a prime $s$ has $S=\log_n s>H_0>0.221$ and must divide $h$. A triple of distinct primes has every prime exponent below $0.5-2\beta$ by [main_shapes](../15_mixed/3_factors.md#15_mixed/3_factors::lem::main_shapes). Thus $h=p^2s$, with $P<(0.5-0.221)/2<\beta$. A parameter missing $s$ exists. It must contain $p$, hence has the form $p^2r$ by [main_shapes](../15_mixed/3_factors.md#15_mixed/3_factors::lem::main_shapes). But it misses the prime parameter $s$.

2. **Two coprime semiprimes.** Suppose $d,e$ are such a pair. Every prime in $h$ has exponent above $\beta$, since otherwise $h=p^2r$ with $P\le\beta$ and both semiprimes would contain $r$. Each of $d,e$ meets $h$ in only one factor, since a product of two factors of $h$ has exponent below $0.5-\beta<\sigma_0$ by [semiprime_test](../15_mixed/4_semiprimes.md#15_mixed/4_semiprimes::prop::semiprime_test).

   Consequently $sde\mid G$ for some prime $s$ of $h$. This prime occurs with multiplicity one in some main parameter. Indeed if it occurs twice in $h$ then $h=s^2r$ and one of $d,e$ contains it exactly once. Put $z_0=\min(z,1/2)$. By [factor_test](../15_mixed/3_factors.md#15_mixed/3_factors::lem::factor_test) applied at multiplicity one,

   $$
   S=\log_n s>(3.1-4z_0)/7.5 .
   $$

   We have $z_0>0.4608$. For three distinct primes use the least factor in [factor_test](../15_mixed/3_factors.md#15_mixed/3_factors::lem::factor_test) to get $3.1<6.5z_0$. For $p^2r$ use $R\le x-2P$ on the single factor to get $3.1<11.5z_0-15\beta$.

   Now [semiprime_test](../15_mixed/4_semiprimes.md#15_mixed/4_semiprimes::prop::semiprime_test) gives

   $$
   z+S+\log_n e>
   z_0+\frac{3.1-4z_0}{7.5}+
   \min\Bigl\{0.390,\frac{3.1-2z_0}{5.75},\frac{3.1-3z_0}{4.5}\Bigr\}>1 .
   $$

   Each affine expression exceeds one at $0.4608$ and $1/2$. But $se\mid t_C/d$, and comparison with $cd$ gives $ct_C/d\le n$ by [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows). This is impossible.

Thus the list intersects pairwise. It has gcd one, excluding all prime powers. The final bound follows from [semiprime_test](../15_mixed/4_semiprimes.md#15_mixed/4_semiprimes::prop::semiprime_test). $\blacksquare$
