---
namespace: 28_factorization/2_split
imports:
  - ../1_arithmetic/1_model.md
  - ../1_arithmetic/3_reduction.md
  - ../1_arithmetic/4_products.md
  - ../1_arithmetic/5_powers.md
  - ../1_arithmetic/6_fields.md
  - ../3_computation/6_support.md
  - ../3_computation/10_splitting.md
  - ../4_relations/1_prime.md
  - ../4_relations/3_permutations.md
  - ../4_relations/4_triples.md
  - ../4_relations/5_estimates.md
  - ../4_relations/6_entry.md
  - ../5_sizes/1_rules.md
  - ../5_sizes/5_classification.md
  - ../5_sizes/7_moments.md
  - ../6_four_points/1_restarts.md
  - 1_stage.md
---

# A proper split

Let the preceding family consist of copies of $F$. Assume the large field condition<sup>[avoidance_grid](../3_computation/10_splitting.md#3_computation/10_splitting::def::avoidance_grid)</sup> and the common table of [field_table](../1_arithmetic/6_fields.md#1_arithmetic/6_fields::lem::field_table). A split of any variable preceding the query is an allowed outcome.

<a id="28_factorization/2_split::prop::proper_split"></a>`prop::proper_split` << [1_arithmetic/3_reduction::def::query](../1_arithmetic/3_reduction.md#1_arithmetic/3_reduction::def::query), [1_arithmetic/4_products::def::family](../1_arithmetic/4_products.md#1_arithmetic/4_products::def::family), [3_computation/6_support::def::cost](../3_computation/6_support.md#3_computation/6_support::def::cost), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget), [1_arithmetic/5_powers::def::primary](../1_arithmetic/5_powers.md#1_arithmetic/5_powers::def::primary), [3_computation/10_splitting::def::avoidance_grid](../3_computation/10_splitting.md#3_computation/10_splitting::def::avoidance_grid), [1_arithmetic/1_model::as::multiplication](../1_arithmetic/1_model.md#1_arithmetic/1_model::as::multiplication), [1_arithmetic/1_model::as::RH](../1_arithmetic/1_model.md#1_arithmetic/1_model::as::RH)

**Proposition (One split of a query).**
For $\omega>\frac94$ with $\omega\le3$ put

$$
\alpha(\omega)=1+\frac{102}{115}\left(\omega+\frac72\right)
=\frac{61}{10}+\frac{102}{115}\left(\omega-\frac94\right).
$$

For $2\le n\le r$ one proper split has sizes $(n^{\alpha(\omega)},n^6)$ in [cost](../3_computation/6_support.md#3_computation/6_support::def::cost), including all repetitions and smaller calls.

**Proof.**

1. **Keeping the global colors.** First charge smaller calls as in [budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget). Use [entry](../4_relations/6_entry.md#4_relations/6_entry::prop::entry). In the remaining case [large](../4_relations/6_entry.md#4_relations/6_entry::def::large), keep both refinements of [triples](../4_relations/4_triples.md#4_relations/4_triples::def::triples). Obtain [common_sizes](../5_sizes/5_classification.md#5_sizes/5_classification::prop::common_sizes) at all sources and apply [alternatives](../5_sizes/7_moments.md#5_sizes/7_moments::prop::alternatives). Fix one edge color for [all_stages](1_stage.md#28_factorization/1_stage::prop::all_stages). If an exit splits a set, retain this split in the triple partition, restore [common_sizes](../5_sizes/5_classification.md#5_sizes/5_classification::prop::common_sizes) and repeat on the same edge color. Any split of a global color ends this calculation. A split of $S$ or an earlier variable finishes the procedure.

2. **Adding the reference charges.** At fixed global colors, [upkeep](../4_relations/4_triples.md#4_relations/4_triples::lem::upkeep) and [matching_blocks](../4_relations/4_triples.md#4_relations/4_triples::lem::matching_blocks) together cost at most $(n^6,n^5)$. By [source](../5_sizes/1_rules.md#5_sizes/1_rules::def::source) and [common_sizes](../5_sizes/5_classification.md#5_sizes/5_classification::prop::common_sizes) all triple tests over all sources and returns together have sizes at most

   $$
   mnk\,(n^{4.1},n^4).
   $$

   By [three_changes](../6_four_points/1_restarts.md#6_four_points/1_restarts::lem::three_changes) there are $O(m\log^2 n)$ stages, including a possible last exit to an earlier level. Each has edge width $nk$. Hence [all_stages](1_stage.md#28_factorization/1_stage::prop::all_stages) gives the same total bound up to logarithms. The two sums are separate. The triple calculation retains the entire history at every source, and only one edge color is used for the stages.

   In an exit by [stage_cost](../6_four_points/1_restarts.md#6_four_points/1_restarts::lem::stage_cost), the permutation acts on $N=nkT_s\le n^3/m$ triples. Each prime divisor of $N$ is at most $n$. For [permutation](../4_relations/3_permutations.md#4_relations/3_permutations::lem::permutation) the cumulative sizes, up to logarithms, are at most

   $$
   m\bigl((n^3/m)^2+n^3(n^3/m),\ n^2(n^3/m)\bigr)
      \ \ll\ (n^6,n^5).
   $$

   Here the permutation cost already includes the edge. Since $mnk=n(n-1)$, all costs fit the exponents $(61/10,6)$.

3. **Changing the matrix exponent.** Write $\Delta=\omega-\frac94$. Use [multiplication](../1_arithmetic/1_model.md#1_arithmetic/1_model::as::multiplication) at the given exponent $\omega$ throughout.

   In [split_cost](../3_computation/10_splitting.md#3_computation/10_splitting::prop::split_cost) only the first ordinary term changes. Its multiplier is $\ell^{2\Delta}$. The Frobenius charge is unchanged. For a composite order $n$, the least prime factor is at most $\sqrt n$, so the first exponent is at most $23/4+\Delta\le\alpha(\omega)$.

   Consider the exits in [entry](../4_relations/6_entry.md#4_relations/6_entry::prop::entry). For composite $k\le n^{102/115}$ the single anchor and the composite bound cost at most

   $$
   n k^{23/4+\Delta}\le n^{1+(102/115)(\omega+7/2)}.
   $$

   With at least three prime factors in $k$, the least is at most $n^{1/3}$. The exponent is at most $35/6+2\Delta/3$. The two-factor case with a prime at most $n^{0.41}$ gives at most $\max\{3+(7.5+2\Delta)0.41,4+3(0.41)\}$. At prime valency the direct cut uses a row of size at most $n^{3/4}$ with at least three distinct prime factors by [prime_valency](../4_relations/5_estimates.md#4_relations/5_estimates::lem::prime_valency), giving $2+(9/2)(3/4)+\Delta/2$. All these bounds are at most $\alpha(\omega)$.

   In the remaining case every use of the cyclic cover in the triple tests and the stages is over an ordered edge, possibly with further anchors. Even when a projection changes the edge, the projected color over the first point has size at least $k$. The maintenance and permutation costs in step 2 use no such matrix products. Let $H\ge1$ collect the logarithms and arbitrarily small powers in the reference bound $H n^{61/10}$. Orientation and the characteristic test keep their original charges. For each cyclic cover the retained nonnegative summand of [budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget) satisfies

   $$
   n^{1+102/115}\ell^{19/2}
   \le nk\,s^2\ell^{11/2}\ell^{1+i}
   \le H n^{61/10},
   $$

   since $k>n^{102/115}$, $s\ge\ell$ and $i\ge1$. This uses the upper estimate $\ell^{1+i}$ for the extension degree in the reference sum. Raising the resulting inequality for $\ell^{19/2}$ to $4\Delta/19\le1$ gives

   $$
   \ell^{2\Delta}\le H n^{(102/115)\Delta},
   \qquad \frac{61/10-1-102/115}{19/2}=\frac{51}{115}.
   $$

   A smaller call of size $s$ receives the new nominal first charge $s^{\alpha(\omega)}$, a factor $s^{(102/115)\Delta}$ above the old one. This too is within the same multiplier. Summing once over the retained charges gives $H^2 n^{\alpha(\omega)}$. Fixed powers of logarithms remain fixed powers. Choose the original exponent allowances sufficiently small for any prescribed increase.

4. **Removing the nominal charges.** After each strict global refinement restore global coherence by [upkeep](../4_relations/4_triples.md#4_relations/4_triples::lem::upkeep). A split of $S$ or an earlier variable finishes the calculation. Otherwise the configuration is homogeneous. The old valency is a sum of equal new valencies and at least one such sum has two terms. Thus [prime_order](../4_relations/1_prime.md#4_relations/1_prime::prop::prime_order) bounds the number of restarts by $O(\log n)$.

   The direct exponents are at most $(2\omega+5,5)$, and $2\omega+5-\alpha(\omega)\le5$. Apply [truncation](../4_relations/6_entry.md#4_relations/6_entry::lem::truncation) with $a=\alpha(\omega)$. At every level, [tests](../1_arithmetic/4_products.md#1_arithmetic/4_products::lem::tests) either implements the same choices over the preceding family or returns a split there. The field $F$ stays fixed, the query sizes decrease and each new width has already been charged. A bounded number of levels suffices for each exponent allowance. If a required choice justified only for sufficiently large $n$ is unavailable, one can use [local_bounds](../3_computation/10_splitting.md#3_computation/10_splitting::lem::local_bounds) directly at that node. This changes only the constant for bounded $n$.

   This gives the two exponents with arbitrarily small increases. To read them in the convention of [cost](../3_computation/6_support.md#3_computation/6_support::def::cost) with a prescribed $\delta>0$, use bit allowance $\delta/2$ there and take each final exponent increase below $\delta/(1+\delta)$. For $a=\alpha(\omega),6$ this gives $(a+\delta/(1+\delta))(1+\delta/2)\le a(1+\delta)$. $\blacksquare$
