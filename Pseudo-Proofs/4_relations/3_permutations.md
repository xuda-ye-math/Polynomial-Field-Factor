---
namespace: 4_relations/3_permutations
imports:
  - ../1_arithmetic/1_model.md
  - ../1_arithmetic/2_substitution.md
  - ../1_arithmetic/4_products.md
  - ../1_arithmetic/5_powers.md
  - ../1_arithmetic/6_fields.md
  - ../3_computation/6_support.md
  - ../3_computation/10_splitting.md
---

# Permutations of a color

We use the large field condition<sup>[avoidance_grid](../3_computation/10_splitting.md#3_computation/10_splitting::def::avoidance_grid)</sup> and prepared primary data<sup>[primary](../1_arithmetic/5_powers.md#1_arithmetic/5_powers::def::primary)</sup>. The coordinates of a tuple are distinct or not according to the defining equations. They determine its points uniquely.

<a id="4_relations/3_permutations::def::tuple"></a>`def::tuple` << [1_arithmetic/4_products::def::family](../1_arithmetic/4_products.md#1_arithmetic/4_products::def::family), [3_computation/6_support::def::cost](../3_computation/6_support.md#3_computation/6_support::def::cost)

**Definition (Tuple algebra).**
Over a preceding family of copies of $F$, let a fixed number of split variables describe $N$ tuples in each component. An explicit permutation gives the images of the coordinate functions as elements of this algebra. A proper distinction between tuples means a proper split of a variable over the preceding ones. Such a split at an earlier level is always allowed.

---

<a id="4_relations/3_permutations::lem::permutation"></a>`lem::permutation` << [def::tuple](#4_relations/3_permutations::def::tuple), [1_arithmetic/5_powers::def::primary](../1_arithmetic/5_powers.md#1_arithmetic/5_powers::def::primary), [3_computation/6_support::def::cost](../3_computation/6_support.md#3_computation/6_support::def::cost), [3_computation/10_splitting::def::avoidance_grid](../3_computation/10_splitting.md#3_computation/10_splitting::def::avoidance_grid), [1_arithmetic/1_model::as::RH](../1_arithmetic/1_model.md#1_arithmetic/1_model::as::RH)

**Lemma (From a permutation to a split).**
Suppose an explicit permutation is fixed-point free and every prime divisor of $N$ is at most $r$. Write $l$ for the largest prime divisor of $N$. One can make a proper distinction at cost

$$
(N^2+l^3N,l^2 N).
$$

For a known common prime cycle length $b$ one can use $(b^3N,b^2N)$.

**Proof.**

1. **Cycles.** Compute successive powers on coordinate functions by [substitution](../1_arithmetic/2_substitution.md#1_arithmetic/2_substitution::lem::substitution). Test equality to each original coordinate by [tests](../1_arithmetic/4_products.md#1_arithmetic/4_products::lem::tests), stopping on a disagreement. At the shortest cycle length some tuple is fixed. Without a distinction all coordinates then agree everywhere. Thus this length $f>1$ is common and divides $N$. At most $N$ steps suffice. Take a prime $b\mid f$ by trial division and use the $f/b$ power of the permutation. This part is unnecessary when $b$ is given as in the statement.

2. **Projection.** Let $U$ be pullback by the resulting permutation. If $b\ne p$, take $\xi$ of order $b$ in the extension of degree at most $b$ from [field_table](../1_arithmetic/6_fields.md#1_arithmetic/6_fields::lem::field_table). For $b=p$ take $\xi=1$. We seek a function $g$ with

   $$
   V=\sum_{j=0}^{b-1}\xi^{-j}U^j g\ne0 .
   $$

   For coordinates $X_0,\ldots,X_{a-1}$ try $g=(\sum_{h<a}t^h X_h)^i$ for $0\le i<b$ and $(a-1)(b-1)+1$ distinct scalars $t$. If the base field is smaller than this list, enumerate it and test each coordinate for each possible value at size $O_a(bN)$. Two different tuples disagree in some coordinate, so one such test distinguishes.

   On any cycle the $b$ linear combinations as formal polynomials in $t$ are distinct. The Vandermonde matrix over the rational function field is invertible, so some exponent gives a nonzero projected polynomial on that cycle. The degree bound guarantees a successful test. If zero and nonzero values coexist, [tests](../1_arithmetic/4_products.md#1_arithmetic/4_products::lem::tests) already makes a distinction.

   For each trial use doubling. Given the sum of length $u$ and the coordinate functions for $U^u$, add the translate by $U^u$ multiplied by $\xi^{-u}$ and square the substitution. Append one term for odd length. This takes logarithmically many substitutions in rank at most $b N$ relative to the preceding family. The total ordinary size is $O(b^3N)$ up to logarithms.

3. **Selection.** We have $UV=\xi V$ and $V$ everywhere nonzero. If $b\ne p$, apply [choices](../1_arithmetic/5_powers.md#1_arithmetic/5_powers::lem::choices) to $V^b$. Its chosen root is constant on each cycle, so equality with $V$ selects exactly one member. The cost is $(0,b^2N)$ since $N\ge b$. A factor found after the field extension descends by [extension](../1_arithmetic/4_products.md#1_arithmetic/4_products::lem::extension).

   If $b=p$, set $W=-V^{-1}\sum_{j<b}j U^j g$. Reindexing gives $UW=W+1$. The absolute trace of $cW$ with $c$ from [trace_one](../1_arithmetic/4_products.md#1_arithmetic/4_products::lem::trace_one) takes all prime field values on each cycle. Select zero by [sums](../1_arithmetic/2_substitution.md#1_arithmetic/2_substitution::lem::sums) and [tests](../1_arithmetic/4_products.md#1_arithmetic/4_products::lem::tests). The extra weighted sum fits even by direct iteration. $\blacksquare$
