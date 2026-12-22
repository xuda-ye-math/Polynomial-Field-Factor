---
namespace: 7_composite_index/2_internal
imports:
  - ../3_computation/10_splitting.md
  - ../4_relations/6_entry.md
  - ../5_sizes/5_classification.md
  - ../6_four_points/2_rows.md
  - ../6_four_points/3_directions.md
  - 1_parameters.md
---

# Internal degrees at a failed test

Keep $F,C_0$ of [special_cell](1_parameters.md#7_composite_index/1_parameters::def::special_cell) and restore [shapes](1_parameters.md#7_composite_index/1_parameters::lem::shapes) after each cut. Set $U=\log_n u$ for the size $u$ of an internal nonmultiple at $F$. Such rows exist by [positive_test](../6_four_points/3_directions.md#6_four_points/3_directions::lem::positive_test). Any common divisor $\Gamma$ of all their degrees must satisfy

$$
p\Gamma<n,\qquad \Gamma/h\le n^{1-2x}<n^{0.214}\quad\text{if }h\mid\Gamma
$$

for a mixed parameter $h$ from $F$ to $C_0$.

<a id="7_composite_index/2_internal::lem::internal_lower"></a>`lem::internal_lower` << [7_composite_index/1_parameters::def::special_cell](1_parameters.md#7_composite_index/1_parameters::def::special_cell)

**Lemma (The lower bound on internal nonmultiples).**
One can require $U>1-x$ within the local budget. Consequently $\gcd(u,h)>\sqrt h$ for each mixed parameter.

**Proof.**

1. **Tracking.** Use [chain_count](../6_four_points/2_rows.md#6_four_points/2_rows::lem::chain_count) at $B=n^{1-x}$. The source width and number of cuts together cost exponent at most $1.5-x<1.107$. While $U\le1-x<0.607$, use [local_bounds](../3_computation/10_splitting.md#3_computation/10_splitting::lem::local_bounds) if there are at least three prime factors. For two distinct primes use the smaller one if its exponent is at most $0.226$. A prime power is excluded by [short_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::short_rows). The ordinary exponent is bounded by

   $$
   1.107+\max\{4.5(0.607),2(0.607)+7.5(0.226)\}<4.1 .
   $$

2. **Two larger primes.** Let $u=aw$ with both primes exceeding $n^{0.226}$. In a dyadic interval of the tracking argument at most one cut of this kind is needed. Otherwise just before the second, a sibling divisible by $p$ would also have to share one of the two primes with the current row by [short_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::short_rows) and [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows). Its size would exceed $n^{x+0.226}>B$. We may therefore charge just the source width.

   Both primes must occur in the mixed parameters since their gcd is one and each meets $u$. If no parameter is prime, [shapes](1_parameters.md#7_composite_index/1_parameters::lem::shapes) gives $U<2(0.269)$ and $1+5.75(0.538)<4.1$ suffices. If a parameter is prime, all internal nonmultiples contain that prime. If two prime parameters were distinct, take their product for $\Gamma$ and either one for $h$ in the bound above. The other would be below $n^{0.214}$, whereas both divide $u$ and exceed $n^{0.226}$. Denote the only prime parameter by $a$. For $\min(a,w)\le n^{0.25}$ the exponent is at most $1+2(0.607)+7.5(0.25)<4.1$.

3. **A different row.** Now $a,w>n^{0.25}$. Some parameter misses $a$ and is divisible by $w$. By [shapes](1_parameters.md#7_composite_index/1_parameters::lem::shapes) it is $wr$ with $r$ prime and $R=\log_n r<0.19$. The common divisor bound with $\Gamma=aw$ shows some internal nonmultiple $u'$ misses $w$. Therefore $r\mid u'$ and

   $$
   \log_n u'\le1-x+R-\log_n w<1-x+y-2(0.25)<0.547
   $$

   by [special_cell](1_parameters.md#7_composite_index/1_parameters::def::special_cell). Split this row instead. For two factors $r$ occurs once, and otherwise there are at least three factors. Charge these cuts by all internal colors, at most $O(\sqrt n)$ by [short_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::short_rows). The exponent is

   $$
   1.5+\max\{2(0.547)+7.5(0.19),4.5(0.547)\}<4.1 .
   $$

   Keep the old tracking record while making these other cuts. All second exponents fit by $1.5+3.5(0.607)<4$. Once $U>1-x$, the last assertion follows from $uph/\gcd(u,h)^2\le n$. $\blacksquare$

---

<a id="7_composite_index/2_internal::lem::prime_parameter"></a>`lem::prime_parameter` << [7_composite_index/1_parameters::def::special_cell](1_parameters.md#7_composite_index/1_parameters::def::special_cell)

**Lemma (Excluding a prime parameter).**
At a failed direction test the presence of a prime parameter in $F\to C_0$ can be eliminated within the local budget.

**Proof.**

Assume [internal_lower](#7_composite_index/2_internal::lem::internal_lower). There is at most one distinct prime parameter $a$ and all the internal nonmultiples contain it. Choose a parameter $h$ missing $a$. A cube or fourth power forces its base squared or cubed respectively to divide every nonmultiple, since $\gcd(u,h)>\sqrt h$. These powers exceed $n^{0.214}$ by [shapes](1_parameters.md#7_composite_index/1_parameters::lem::shapes), contradicting [positive_test](../6_four_points/3_directions.md#6_four_points/3_directions::lem::positive_test) with $a$ times that power.

1. **Semiprime.** Write $h=rs$, $R\le S$ for the two logarithms. Every nonmultiple contains $s$ and hence $as$. The bound on the common divisor gives $S\le1-2x$. If $R\le0.17$, cut the mixed row by $r$, using complementary levels for a square. With mixed color counts as in [shapes](1_parameters.md#7_composite_index/1_parameters::lem::shapes), the two ordinary terms are at most

   $$
   1.207+2x+2(1-2x)+9.5(0.17)<4.1,\qquad
   1.207+3(0.44)+9(0.17)<4.1
   $$

   where the second term is needed only for a square.

   Now $R>0.17$. An internal nonmultiple missing any factor of $h$, with multiplicity, has $U\le1-x+S-R<0.651$. All internal nonmultiples have at least three prime factors. Otherwise one equals $as$, contradicting $pas\le n$ and [internal_lower](#7_composite_index/2_internal::lem::internal_lower). Eliminate all those with $U\le0.651$ using [chain_count](../6_four_points/2_rows.md#6_four_points/2_rows::lem::chain_count) and $1.107+4.5(0.651)<4.1$. Now $ah$ is a common divisor, contradicting [positive_test](../6_four_points/3_directions.md#6_four_points/3_directions::lem::positive_test) since $h>n^{0.214}$.

2. **The parameter $r^2s$.** By [shapes](1_parameters.md#7_composite_index/1_parameters::lem::shapes) we have $x>0.409$, $0.13<R<0.145$, $S<0.18<2R$. Every internal nonmultiple contains $r$ by [internal_lower](#7_composite_index/2_internal::lem::internal_lower). If it misses any factor of $h$, then $\log_n(h/\gcd(u,h))\ge R$ and $U\le1-x+H-2R<0.771$. Eliminate all $U\le0.771$ in this case. For the smallest prime with exponent $l<0.145$ its full power has exponent at most $U-0.233$ because of $a$. In part 2 of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors) this gives, with [chain_count](../6_four_points/2_rows.md#6_four_points/2_rows::lem::chain_count),

   $$
   1.091+\max\{2U+6.5l,3U+2l\}+(U-0.233+l)/2<4.1 .
   $$

   Again $ah$ is now impossible as a common divisor.

For the mixed cuts the second costs are bounded as in [shapes](1_parameters.md#7_composite_index/1_parameters::lem::shapes). The internal cuts use at most $1.107+3.5(0.771)<4$ in the second exponent. Keep a separate parent for each fixed upper bound in [chain_count](../6_four_points/2_rows.md#6_four_points/2_rows::lem::chain_count), regardless of changes of the mixed parameters. $\blacksquare$

---

<a id="7_composite_index/2_internal::lem::common_three"></a>`lem::common_three` << [7_composite_index/1_parameters::def::special_cell](1_parameters.md#7_composite_index/1_parameters::def::special_cell)

**Lemma (Three remaining parameters).**
At a failed direction test one can exit or assume

$$
0.393<x<0.4,\qquad h_i=\Gamma/r_i,\qquad
\Gamma=r_1r_2r_3 ,
$$

where $r_1,r_2,r_3$ are distinct primes. The $h_i$ are exactly the distinct parameters from $F$ to $C_0$. Every internal nonmultiple at $F$ is divisible by $\Gamma$. With $\Lambda=\log_n\Gamma$ and $H_*=\max_i\log_n h_i$,

$$
0.60<1.5K<\Lambda<0.607,\qquad
0.193<\log_n r_i<0.207,\qquad H_*<2\Lambda-2K .
$$

**Proof.**

1. **Divisibility.** By [shapes](1_parameters.md#7_composite_index/1_parameters::lem::shapes) and [prime_parameter](#7_composite_index/2_internal::lem::prime_parameter) the parameters are cubes or semiprimes. All internal nonmultiples have at least three prime factors. A cube forces the square of its base and there is no prime power among the rows. With only semiprimes, the larger prime of each divides every nonmultiple by [internal_lower](#7_composite_index/2_internal::lem::internal_lower). At least two of these primes are different since the parameters have gcd one, and two such factors alone would give $U<0.538<1-x$.

   For a semiprime $rs$, $R\le S$, failure of divisibility implies

   $$
   U\le1-x+S-R<1-x+y-2R_0<0.658 .
   $$

   Indeed use $y\le(1.875(0.44)+x)/2.875$ from [ranges](1_parameters.md#7_composite_index/1_parameters::lem::ranges) and the formula for $R_0$ from [shapes](1_parameters.md#7_composite_index/1_parameters::lem::shapes). The resulting affine bound is less than $0.658$ at both $x=0.393$ and $x=0.44$. Cut all $U\le0.658$ at cost $1.107+4.5(0.658)<4.1$ by [chain_count](../6_four_points/2_rows.md#6_four_points/2_rows::lem::chain_count).

   For a cube, failure implies $U\le1-x+0.147<0.754$. A nonmultiple contains the base squared and a different prime of exponent greater than $0.129$ from a parameter missing that base. Hence its smallest prime has exponent $l<0.147$ and its full power has exponent at most $U-0.129$. For all $U\le0.754$ in the presence of a cube, the same calculation as in [prime_parameter](#7_composite_index/2_internal::lem::prime_parameter) gives

   $$
   1.107+\max\{2U+6.5l,3U+2l\}+(U-0.129+l)/2<4.1.
   $$

   For the bound on the full power, if the smallest prime is different from the base then the base itself suffices. The second costs are bounded by $1.107+3.5(0.754)<4$.

2. **Supports.** The least common multiple $\Gamma$ of the parameters now divides all internal nonmultiples, so $p\Gamma<n$ by [positive_test](../6_four_points/3_directions.md#6_four_points/3_directions::lem::positive_test). Two coprime parameters give $\Gamma>n^{2K}$, impossible since $x+2K>1$. As the gcd of all parameters is one, no cube or square remains. Pairwise intersecting two-element supports must form a triangle by the argument of [sets](../5_sizes/5_classification.md#5_sizes/5_classification::lem::sets). Thus $\Lambda>1.5K$. For $x\ge0.4$ one has $x+1.5K\ge1$. Hence $x<0.4$, $K>0.4$, $\Lambda<1-x<0.607$. Each $\log_n r_i$ lies between $2K-\Lambda$ and $\Lambda-K$. This gives all the stated inequalities. $\blacksquare$
