---
namespace: 4_relations/6_entry
imports:
  - ../1_arithmetic/1_model.md
  - ../1_arithmetic/3_reduction.md
  - ../1_arithmetic/4_products.md
  - ../1_arithmetic/5_powers.md
  - ../1_arithmetic/6_fields.md
  - ../1_arithmetic/8_tournaments.md
  - ../3_computation/6_support.md
  - ../3_computation/10_splitting.md
  - 1_prime.md
  - 3_permutations.md
  - 4_triples.md
  - 5_estimates.md
---

# Reduction to large products of two primes

We work with a proper split over a family, with the common table of [field_table](../1_arithmetic/6_fields.md#1_arithmetic/6_fields::lem::field_table) prepared and the grid condition<sup>[avoidance_grid](../3_computation/10_splitting.md#3_computation/10_splitting::def::avoidance_grid)</sup> in force. Throughout, a test that splits a preceding variable terminates the current calculation.

<a id="4_relations/6_entry::def::budget"></a>`def::budget` << [3_computation/6_support::def::cost](../3_computation/6_support.md#3_computation/6_support::def::cost), [1_arithmetic/3_reduction::def::query](../1_arithmetic/3_reduction.md#1_arithmetic/3_reduction::def::query)

**Definition (Local accounting).**
At size $n\le r$, a pair of exponents $(u,v)$ means the sizes $(n^u,n^v)$ in [cost](../3_computation/6_support.md#3_computation/6_support::def::cost). We allow fixed powers of logarithms and arbitrarily small increases of exponents. The numerical estimates from here through the stage calculation use the reference charges of [local_bounds](../3_computation/10_splitting.md#3_computation/10_splitting::lem::local_bounds).

For every call to [split_cost](../3_computation/10_splitting.md#3_computation/10_splitting::prop::split_cost) keep the ordinary summand $s^2\ell^{11/2}\ell^{1+i}$ before bounding it by a power of $n$, with $i=v_\ell(s)$ in part 1 and $i=\lceil v_\ell(s)/2\rceil$ in part 2. All multiplicities and widths are retained. This convention measures the work of the same tests for every $\omega$. Decimals in exponents are exact rationals. An inequality up to absolute factors in sizes allows an additive $O(1/\log n)$ in exponents.

A **smaller call** asks for one proper split of size $2\le s\le n^{3/4}$ with nominal sizes

$$
(s^{6.1},s^6).
$$

This assigns charges to operations in a finite procedure. A call inherits the preceding family including all current anchors. The total charges include these widths and every repetition. We allow the program to use direct splits<sup>[local_bounds](../3_computation/10_splitting.md#3_computation/10_splitting::lem::local_bounds)</sup> instead.

---

<a id="4_relations/6_entry::lem::truncation"></a>`lem::truncation` << [def::budget](#4_relations/6_entry::def::budget), [3_computation/10_splitting::def::avoidance_grid](../3_computation/10_splitting.md#3_computation/10_splitting::def::avoidance_grid), [1_arithmetic/1_model::as::multiplication](../1_arithmetic/1_model.md#1_arithmetic/1_model::as::multiplication), [1_arithmetic/1_model::as::RH](../1_arithmetic/1_model.md#1_arithmetic/1_model::as::RH)

**Lemma (Bounded depth).**
Suppose the total exponents of a procedure including its nominal smaller calls are $(a,6)$, and the nominal exponents on each child are the same. Suppose direct splits have exponents at most $(a+5,6)$. Then the procedure can achieve $(a,6)$ with bounded recursion depth, allowing arbitrarily small exponent increases. This applies in particular to the reference charges with $a=6.1$.

**Proof.**

At depth zero use [local_bounds](../3_computation/10_splitting.md#3_computation/10_splitting::lem::local_bounds) directly. Allow a factor $n^\eta$ for the work and nominal charges at one node, apart from constants and fixed powers of logarithms. If expanding children to depth $h$ loses at most a factor $s^{u_h}$ at size $s$, every such factor is at most $n^{3u_h/4}$. All widths and repetitions are already in the nominal sum. Thus a common loss in the two exponents satisfies

$$
u_0=5,\qquad u_{h+1}=\eta+\tfrac34u_h,\qquad
u_h\le4\eta+5(3/4)^h.
$$

Given $\epsilon_0>0$, choose $\eta\le\epsilon_0/8$ and $h$ with $5(3/4)^h<\epsilon_0/2$ before reading the input. The heights of all towers are bounded in terms of these choices. The sums in [cost](../3_computation/6_support.md#3_computation/6_support::def::cost) and direct work for bounded $n$ change only constants and logarithmic powers. $\blacksquare$

---

<a id="4_relations/6_entry::lem::factors"></a>`lem::factors` << [def::budget](#4_relations/6_entry::def::budget), [3_computation/10_splitting::def::avoidance_grid](../3_computation/10_splitting.md#3_computation/10_splitting::def::avoidance_grid), [1_arithmetic/1_model::as::multiplication](../1_arithmetic/1_model.md#1_arithmetic/1_model::as::multiplication), [1_arithmetic/1_model::as::RH](../1_arithmetic/1_model.md#1_arithmetic/1_model::as::RH)

**Lemma (Using one prime factor).**
For an odd row size $s=n^U$ prime to the characteristic, write $l=\log_n \ell$ and $j=v_\ell(s)>0$ for a prime $\ell$. The following exponents suffice for a proper split, before the row source and the other anchors are charged.

1. Use $i=j$ with

   $$
   2U+(6.5+i)l,\qquad 2U+(2+i)l .
   $$

2. If $2l\le U$ use $i=\lceil j/2\rceil$ with

   $$
   \max\{2U+(6.5+i)l,3U+(2+i)l\},\qquad 2U+(2+i)l .
   $$

In particular, let $h>1$ divide $s$ and suppose the least prime factor of $h$ does not divide $s/h$. The first choice gives sizes $(s^2 h^{7.5},s^2 h^3)$. For composite $h$ the second gives $(s^2 h^{3.75}+s^3 h^{1.5},s^2 h^{1.5})$.

**Proof.**

Use $[F(\zeta_\ell):F]\le\ell$ and evaluate the first ordinary term at the reference value $\frac94$ in [split_cost](../3_computation/10_splitting.md#3_computation/10_splitting::prop::split_cost).

1. **Full chain.** Its first choice uses extension degree at most $\ell^{1+j}$. Multiplying the two costs by this degree gives the first pair. For the stated divisor $h$ take its least prime factor $\ell$. Since $\ell\nmid s/h$, the full power $\ell^j$ in $s$ divides $h$. Both $\ell$ and $\ell^j$ are at most $h$, giving the asserted bounds.

2. **Two levels.** For $\ell^2\le s$ the extension degree of the second choice is at most $\ell^{1+\lceil j/2\rceil}$. This gives both ordinary terms and the stated Frobenius term. For composite $h$ use the same least prime factor, still with $\ell\nmid s/h$. Then $\ell\le\sqrt h$ and $\ell^{1+\lceil j/2\rceil}\le h$, using the first inequality when $j=1$ and $\ell^j\mid h$ otherwise. $\blacksquare$

---

<a id="4_relations/6_entry::def::large"></a>`def::large` << [4_relations/4_triples::def::triples](4_triples.md#4_relations/4_triples::def::triples), [def::budget](#4_relations/6_entry::def::budget)

**Definition (Remaining valency).**
The conditions on $n,k,m$ are

$$
n=mk+1\text{ prime},\qquad k>n^{102/115},\qquad m<n^{13/115},
$$

where $m$ is even and $k$ is a product of two odd primes, possibly equal. Both lie strictly between $n^{0.41}$ and $n^{0.59}$. Use the refinements and matching conditions of [upkeep](4_triples.md#4_relations/4_triples::lem::upkeep) and [matching_blocks](4_triples.md#4_relations/4_triples::lem::matching_blocks).

---

<a id="4_relations/6_entry::prop::entry"></a>`prop::entry` << [def::budget](#4_relations/6_entry::def::budget), [def::large](#4_relations/6_entry::def::large), [4_relations/3_permutations::def::tuple](3_permutations.md#4_relations/3_permutations::def::tuple), [3_computation/10_splitting::def::avoidance_grid](../3_computation/10_splitting.md#3_computation/10_splitting::def::avoidance_grid), [1_arithmetic/5_powers::def::primary](../1_arithmetic/5_powers.md#1_arithmetic/5_powers::def::primary), [1_arithmetic/1_model::as::multiplication](../1_arithmetic/1_model.md#1_arithmetic/1_model::as::multiplication), [1_arithmetic/1_model::as::RH](../1_arithmetic/1_model.md#1_arithmetic/1_model::as::RH)

**Proposition (Entry to the triple calculation).**
At exponents $(6.1,6)$ a proper split reduces to the case [large](#4_relations/6_entry::def::large). A strict global refinement can restart this reduction with the new global colors.

**Proof.**

1. **Order and orientation.** Use [orientation](../1_arithmetic/8_tournaments.md#1_arithmetic/8_tournaments::lem::orientation) and [characteristic](../1_arithmetic/4_products.md#1_arithmetic/4_products::lem::characteristic) whenever applicable. Composite order costs at most $(5.75,3.5)$ by [local_bounds](../3_computation/10_splitting.md#3_computation/10_splitting::lem::local_bounds). Otherwise take a regular tournament on an odd prime number of points, refining it by [upkeep](4_triples.md#4_relations/4_triples::lem::upkeep) and [matching_blocks](4_triples.md#4_relations/4_triples::lem::matching_blocks). For $k=1$ a global color is a fixed-point-free permutation on $S$. Apply [permutation](3_permutations.md#4_relations/3_permutations::lem::permutation).

2. **Prime valency.** For prime $k$ use [prime_valency](5_estimates.md#4_relations/5_estimates::lem::prime_valency). Fix the same global color until a global refinement or exit. Split an internal row in that fiber over its $nk$ anchors. For $t\le2\sqrt n$ the smaller call costs at most exponents $(2+6.1/2,2+6/2)$. For the other case [local_bounds](../3_computation/10_splitting.md#3_computation/10_splitting::lem::local_bounds) gives $(2+4.5(3/4),2+3(3/4))$. Restore coherence. A proper split of the row strictly decreases the common internal valency at the chosen fiber by a factor at least two by [prime_order](1_prime.md#4_relations/1_prime::prop::prime_order), unless an earlier variable splits. Bounded $n$ can use direct work as in [truncation](#4_relations/6_entry::lem::truncation).

3. **Composite valency.** Split $Y_a(x)$ over the single anchor $x$. If $k$ has at least three prime factors counted with multiplicity, [local_bounds](../3_computation/10_splitting.md#3_computation/10_splitting::lem::local_bounds) gives exponents at most $(35/6,13/3)$. If $k\le n^{102/115}$ the two exponents are at most $1+5.75(102/115)=6.1$ and $1+3.5$. With two prime factors and the smaller one at most $n^{0.41}$, use part 2 of [factors](#4_relations/6_entry::lem::factors). Its $i$ is one even for a square. The ordinary exponent is at most $\max\{3+7.5(0.41),4+3(0.41)\}<6.1$, and the second is smaller than $4.5$. This leaves precisely the stated restrictions.

   Each split under this step refines a global color or splits $S$. Strict homogeneous global refinements occur only logarithmically often by [prime_order](1_prime.md#4_relations/1_prime::prop::prime_order). $\blacksquare$
