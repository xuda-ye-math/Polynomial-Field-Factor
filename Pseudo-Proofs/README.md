# Deterministic factorization over finite fields

The theorem [factorization](28_factorization/3_main.md#28_factorization/3_main::thm::factorization) gives a deterministic bit bound for complete factorization of one nonzero dense polynomial over a finite field. It assumes [RH](1_arithmetic/1_model.md#1_arithmetic/1_model::as::RH) for the specified Dedekind zeta functions and [multiplication](1_arithmetic/1_model.md#1_arithmetic/1_model::as::multiplication) for constructive bilinear matrix multiplication at exponent $\omega$. For $\omega>\frac94$ with $\omega\le3$ put

$$
\alpha(\omega)=\frac{61}{10}+\frac{102}{115}\left(\omega-\frac94\right).
$$

For a degree $e$ extension of $\mathbb F_p$ given by a monic irreducible polynomial, put $M=\lceil\log_2 p\rceil$. Write $d$ for the input degree and $r$ for the number of distinct monic irreducible factors, both raised to at least two. For every fixed $\epsilon>0$ the cost is

$$
\widetilde O_{\omega,\epsilon}\!\Bigl(
 (d^4+r^{\alpha(\omega)+\epsilon})eM+
 \bigl(r^{6+\epsilon}e^{1+\epsilon}+(de)^{1+\epsilon}\bigr)M^2
\Bigr).
$$

The output includes the leading coefficient and all multiplicities. Since $r\le d$, the two degree exponents are at most $\alpha(\omega)+\epsilon$ and $6+\epsilon$. When the available exponents approach $\frac94$ from above, choosing $\omega-\frac94<\epsilon/2$ and using allowance $\epsilon/2$ gives $6.1+\epsilon$ and $6+\epsilon$. See [input](1_arithmetic/1_model.md#1_arithmetic/1_model::def::input) and [time](1_arithmetic/1_model.md#1_arithmetic/1_model::def::time) for the representation and the suppressed logarithms.

[Tang](references.md#references::ref::Tang) obtains a deterministic polynomial bound for complete factorization over arbitrary finite fields. The bound above gives explicit exponents in terms of the degree, the number of distinct factors, the extension degree and the bit length of the characteristic.

## Where the exponents enter

The fixed algebra reduces the input to split squarefree polynomials of total size at most $2r$ by [queries](1_arithmetic/3_reduction.md#1_arithmetic/3_reduction::lem::queries). At a regular node, finding **one** proper factor suffices for the balanced recursion in [balance](1_arithmetic/8_tournaments.md#1_arithmetic/8_tournaments::lem::balance). The task is therefore to pay for [proper_split](28_factorization/2_split.md#28_factorization/2_split::prop::proper_split) at a node with $n$ roots.

The two entries of [cost](3_computation/6_support.md#3_computation/6_support::def::cost) charge ordinary work and Frobenius work. When direct division on a cyclic cover is too expensive, a partition of ordered pairs and triples restricts the possible row sizes. With $m$ nonidentity edge colors of valency $k$, fixing an ordered edge costs $nk$. In the reference calculation at $\frac94$ the tests beyond that edge have local exponents $(4.1,4)$. The sum over the $m$ sources and the sum over the stages on one chosen edge color each use $mnk=n(n-1)$. Adding two to the local exponents gives $(6.1,6)$.

The extra ordinary cost comes from the factor $\ell^{2(\omega-9/4)}$ in [split_cost](3_computation/10_splitting.md#3_computation/10_splitting::prop::split_cost). For $k\le n^{102/115}$ composite, the cost with one anchor is at most $nk^{\omega+7/2}$. In the remaining case the width $nk$ in the reference sum bounds the prime in each direct cut by $n^{51/115}$ up to the allowed factors. Both calculations give $\alpha(\omega)$. The Frobenius charge stays fixed.

A smaller call acts on at most $n^{3/4}$ roots. The bounded expansion in [truncation](4_relations/6_entry.md#4_relations/6_entry::lem::truncation) ends in direct splits and keeps the height of every tower bounded in terms of $\epsilon$. The last case also spends a fixed, arbitrarily small part of the exponent allowance in [slack](27_final_cases/1_minima.md#27_final_cases/1_minima::def::slack).

## Guide to the proof

| Chapters | Main step | Results to read first |
| --- | --- | --- |
| 1 | Compute on unknown roots, prepare the fields and reduce arbitrary multiplicities. | [tests](1_arithmetic/4_products.md#1_arithmetic/4_products::lem::tests), [field_table](1_arithmetic/6_fields.md#1_arithmetic/6_fields::lem::field_table), [queries](1_arithmetic/3_reduction.md#1_arithmetic/3_reduction::lem::queries), [balance](1_arithmetic/8_tournaments.md#1_arithmetic/8_tournaments::lem::balance) |
| 2–3 | Divide divisor classes on a cyclic cover. Detect a split by sums or a pairing at two levels. | [total](2_geometry/2_labels.md#2_geometry/2_labels::lem::total), [two_levels](2_geometry/4_two_levels.md#2_geometry/4_two_levels::prop::two_levels), [split_cost](3_computation/10_splitting.md#3_computation/10_splitting::prop::split_cost), [local_bounds](3_computation/10_splitting.md#3_computation/10_splitting::lem::local_bounds) |
| 4–5 | Refine ordered pairs and triples. Classify the remaining row sizes. | [closure](4_relations/2_closure.md#4_relations/2_closure::prop::closure), [entry](4_relations/6_entry.md#4_relations/6_entry::prop::entry), [common_sizes](5_sizes/5_classification.md#5_sizes/5_classification::prop::common_sizes), [alternatives](5_sizes/7_moments.md#5_sizes/7_moments::prop::alternatives) |
| 6–8 | Refine the fourth coordinate. Treat a composite index and the case of at least four colors. | [three_changes](6_four_points/1_restarts.md#6_four_points/1_restarts::lem::three_changes), [stage_cost](6_four_points/1_restarts.md#6_four_points/1_restarts::lem::stage_cost), [exclude_composite](7_composite_index/4_exclusion.md#7_composite_index/4_exclusion::prop::exclude_composite), [many_colors](8_prime_indices/2_many_colors.md#8_prime_indices/2_many_colors::prop::many_colors) |
| 9–10 | Handle a cell with only prime parameters and derive the obstruction from two signed classes. | [prime_exit](9_prime_parameters/5_exit.md#9_prime_parameters/5_exit::prop::prime_exit), [sign_obstruction](10_signs/4_obstruction.md#10_signs/4_obstruction::prop::sign_obstruction) |
| 11–14 | Eliminate small degrees between partners, then force divisibility. | [small_exit](13_forms/6_quartic.md#13_forms/6_quartic::prop::small_exit), [divides](14_divisibility/4_exit.md#14_divisibility/4_exit::prop::divides) |
| 15–21 | Follow two rows through refinements. Reduce the main parameters to products of two primes. | [tracking](15_mixed/1_tracking.md#15_mixed/1_tracking::lem::tracking), [semiprime_test](15_mixed/4_semiprimes.md#15_mixed/4_semiprimes::prop::semiprime_test), [no_triples](19_transfer/4_four.md#19_transfer/4_four::prop::no_triples), [only_semiprimes](21_two/4_counts.md#21_two/4_counts::prop::only_semiprimes) |
| 22–27 | Compare the three lists, lift integer congruences and apply the direction equations. | [static_counts](22_signed_counts/2_kernel.md#22_signed_counts/2_kernel::prop::static_counts), [equal_lists](26_moduli/4_equal.md#26_moduli/4_equal::prop::equal_lists), [final_gaps](27_final_cases/4_gaps.md#27_final_cases/4_gaps::lem::final_gaps), [final_exit](27_final_cases/5_exit.md#27_final_cases/5_exit::prop::final_exit) |
| 28 | Specify the order of the tests, count the restarts and sum over queries. | [all_stages](28_factorization/1_stage.md#28_factorization/1_stage::prop::all_stages), [proper_split](28_factorization/2_split.md#28_factorization/2_split::prop::proper_split), [factorization](28_factorization/3_main.md#28_factorization/3_main::thm::factorization) |

## Notation in the size arguments

A row always fixes all but the last point. With the first point fixed, the fibers have size $k$. Over an ordered pair the nonsingleton rows of triples become the sets for the fourth coordinate. A cell is an ordered product of two sets. Its colors partition the last choices into rows of fixed integer sizes. An exit splits a set or an earlier variable. These conventions are given in [triples](4_relations/4_triples.md#4_relations/4_triples::def::triples), [stage](6_four_points/1_restarts.md#6_four_points/1_restarts::def::stage) and [cells](6_four_points/2_rows.md#6_four_points/2_rows::def::cells).

In the three-prime case the indices are $a<b<c$ with logarithms $x,y,z$ to base $n$. The set sizes at $C,D,E$ are $ab,ac,bc$, respectively. Each index is the omitted prime. In the cell from $C$ to $D$ a color has forward and reverse degrees $ch,bh$. The parameters $h$ sum to $a$. See [main](8_prime_indices/1_parameters.md#8_prime_indices/1_parameters::def::main) for the choice of partners.

From [three_lists](15_mixed/1_tracking.md#15_mixed/1_tracking::def::three_lists) on, $G$ is the least common multiple of the parameters between $C,D$. At $F=C,D$ a tracked degree $t_F$ follows descendants of one row. The minimum $m_F$ in [minima](26_moduli/4_equal.md#26_moduli/4_equal::def::minima) is taken over the current partner cell. These degrees can differ. Only the final bit calculation returns to $M$ for the length of a prime-field element.

## Dependency Graph

Arrows run from a prerequisite to a module using it. The diagram includes the bibliography and omits an edge if a longer directed path has the same endpoints. The overview gives the full set of direct links between modules.

<details>
<summary>Show the module graph</summary>

```mermaid
flowchart TD
    m0["references.md"]
    m1["1_arithmetic/1_model.md"]
    m2["1_arithmetic/2_substitution.md"]
    m3["1_arithmetic/3_reduction.md"]
    m4["1_arithmetic/4_products.md"]
    m5["1_arithmetic/5_powers.md"]
    m6["1_arithmetic/6_fields.md"]
    m7["1_arithmetic/7_descent.md"]
    m8["1_arithmetic/8_tournaments.md"]
    m9["2_geometry/1_cover.md"]
    m10["2_geometry/2_labels.md"]
    m11["2_geometry/3_pairing.md"]
    m12["2_geometry/4_two_levels.md"]
    m13["2_geometry/5_sections.md"]
    m14["3_computation/1_matrices.md"]
    m15["3_computation/2_ideals.md"]
    m16["3_computation/3_divisors.md"]
    m17["3_computation/4_division.md"]
    m18["3_computation/5_projection.md"]
    m19["3_computation/6_support.md"]
    m20["3_computation/7_sum.md"]
    m21["3_computation/8_avoidance.md"]
    m22["3_computation/9_evaluation.md"]
    m23["3_computation/10_splitting.md"]
    m24["4_relations/1_prime.md"]
    m25["4_relations/2_closure.md"]
    m26["4_relations/3_permutations.md"]
    m27["4_relations/4_triples.md"]
    m28["4_relations/5_estimates.md"]
    m29["4_relations/6_entry.md"]
    m30["5_sizes/1_rules.md"]
    m31["5_sizes/2_paths.md"]
    m32["5_sizes/3_pairs.md"]
    m33["5_sizes/4_one_pair.md"]
    m34["5_sizes/5_classification.md"]
    m35["5_sizes/6_counts.md"]
    m36["5_sizes/7_moments.md"]
    m37["6_four_points/1_restarts.md"]
    m38["6_four_points/2_rows.md"]
    m39["6_four_points/3_directions.md"]
    m40["6_four_points/4_axes.md"]
    m41["6_four_points/5_large_index.md"]
    m42["6_four_points/6_decisions.md"]
    m43["7_composite_index/1_parameters.md"]
    m44["7_composite_index/2_internal.md"]
    m45["7_composite_index/3_propagation.md"]
    m46["7_composite_index/4_exclusion.md"]
    m47["8_prime_indices/1_parameters.md"]
    m48["8_prime_indices/2_many_colors.md"]
    m49["8_prime_indices/3_counts.md"]
    m50["8_prime_indices/4_products.md"]
    m51["9_prime_parameters/1_primes.md"]
    m52["9_prime_parameters/2_bounds.md"]
    m53["9_prime_parameters/3_exact.md"]
    m54["9_prime_parameters/4_after.md"]
    m55["9_prime_parameters/5_exit.md"]
    m56["10_signs/1_equations.md"]
    m57["10_signs/2_columns.md"]
    m58["10_signs/3_plane.md"]
    m59["10_signs/4_obstruction.md"]
    m60["11_small/1_entry.md"]
    m61["11_small/2_bounds.md"]
    m62["11_small/3_transfer.md"]
    m63["11_small/4_costs.md"]
    m64["11_small/5_path.md"]
    m65["11_small/6_simple.md"]
    m66["12_large_rows/1_bounds.md"]
    m67["12_large_rows/2_sizes.md"]
    m68["12_large_rows/3_choice.md"]
    m69["12_large_rows/4_support.md"]
    m70["12_large_rows/5_costs.md"]
    m71["13_forms/1_bounds.md"]
    m72["13_forms/2_linear.md"]
    m73["13_forms/3_quadratic.md"]
    m74["13_forms/4_cubic.md"]
    m75["13_forms/5_determinant.md"]
    m76["13_forms/6_quartic.md"]
    m77["14_divisibility/1_counts.md"]
    m78["14_divisibility/2_tests.md"]
    m79["14_divisibility/3_costs.md"]
    m80["14_divisibility/4_exit.md"]
    m81["15_mixed/1_tracking.md"]
    m82["15_mixed/2_other_rows.md"]
    m83["15_mixed/3_factors.md"]
    m84["15_mixed/4_semiprimes.md"]
    m85["16_coprime/1_pair.md"]
    m86["16_coprime/2_third.md"]
    m87["16_coprime/3_mixed.md"]
    m88["17_cubes/1_exact.md"]
    m89["17_cubes/2_partners.md"]
    m90["17_cubes/3_exit.md"]
    m91["17_cubes/4_intersection.md"]
    m92["18_intersection/1_data.md"]
    m93["18_intersection/2_repeated.md"]
    m94["18_intersection/3_cases.md"]
    m95["18_intersection/4_complements.md"]
    m96["19_transfer/1_comparisons.md"]
    m97["19_transfer/2_thresholds.md"]
    m98["19_transfer/3_total.md"]
    m99["19_transfer/4_four.md"]
    m100["20_single/1_exact.md"]
    m101["20_single/2_narrow.md"]
    m102["20_single/3_missing.md"]
    m103["20_single/4_signs.md"]
    m104["21_two/1_changes.md"]
    m105["21_two/2_lists.md"]
    m106["21_two/3_directions.md"]
    m107["21_two/4_counts.md"]
    m108["22_signed_counts/1_lift.md"]
    m109["22_signed_counts/2_kernel.md"]
    m110["23_rows/1_shapes.md"]
    m111["23_rows/2_tests.md"]
    m112["23_rows/3_three.md"]
    m113["23_rows/4_coprime.md"]
    m114["24_lists/1_extra.md"]
    m115["24_lists/2_estimates.md"]
    m116["24_lists/3_weights.md"]
    m117["24_lists/4_local.md"]
    m118["25_third/1_exception.md"]
    m119["25_third/2_cost.md"]
    m120["25_third/3_count.md"]
    m121["25_third/4_failures.md"]
    m122["25_third/5_thresholds.md"]
    m123["26_moduli/1_bound.md"]
    m124["26_moduli/2_pairs.md"]
    m125["26_moduli/3_triples.md"]
    m126["26_moduli/4_equal.md"]
    m127["27_final_cases/1_minima.md"]
    m128["27_final_cases/2_prime.md"]
    m129["27_final_cases/3_partner.md"]
    m130["27_final_cases/4_gaps.md"]
    m131["27_final_cases/5_exit.md"]
    m132["28_factorization/1_stage.md"]
    m133["28_factorization/2_split.md"]
    m134["28_factorization/3_main.md"]
    m0 --> m1
    m1 --> m2
    m2 --> m3
    m3 --> m4
    m4 --> m5
    m5 --> m6
    m5 --> m7
    m6 --> m8
    m3 --> m9
    m9 --> m10
    m5 --> m11
    m9 --> m11
    m10 --> m12
    m11 --> m12
    m9 --> m13
    m4 --> m14
    m9 --> m15
    m14 --> m15
    m13 --> m16
    m15 --> m16
    m16 --> m17
    m2 --> m18
    m15 --> m19
    m18 --> m19
    m16 --> m20
    m19 --> m20
    m19 --> m21
    m12 --> m22
    m20 --> m22
    m21 --> m22
    m7 --> m23
    m8 --> m23
    m17 --> m23
    m22 --> m23
    m8 --> m24
    m19 --> m25
    m24 --> m25
    m23 --> m26
    m25 --> m27
    m26 --> m27
    m27 --> m28
    m28 --> m29
    m29 --> m30
    m30 --> m31
    m31 --> m32
    m32 --> m33
    m33 --> m34
    m34 --> m35
    m35 --> m36
    m36 --> m37
    m37 --> m38
    m38 --> m39
    m39 --> m40
    m40 --> m41
    m37 --> m42
    m41 --> m43
    m43 --> m44
    m44 --> m45
    m45 --> m46
    m39 --> m47
    m47 --> m48
    m47 --> m49
    m47 --> m50
    m47 --> m51
    m51 --> m52
    m52 --> m53
    m51 --> m54
    m41 --> m55
    m42 --> m55
    m49 --> m55
    m50 --> m55
    m53 --> m55
    m54 --> m55
    m41 --> m56
    m47 --> m56
    m56 --> m57
    m57 --> m58
    m58 --> m59
    m55 --> m60
    m60 --> m61
    m61 --> m62
    m61 --> m63
    m62 --> m64
    m63 --> m64
    m64 --> m65
    m65 --> m66
    m66 --> m67
    m59 --> m68
    m67 --> m68
    m68 --> m69
    m69 --> m70
    m70 --> m71
    m71 --> m72
    m72 --> m73
    m73 --> m74
    m73 --> m75
    m74 --> m76
    m75 --> m76
    m76 --> m77
    m77 --> m78
    m78 --> m79
    m79 --> m80
    m80 --> m81
    m81 --> m82
    m81 --> m83
    m83 --> m84
    m84 --> m85
    m82 --> m86
    m85 --> m86
    m86 --> m87
    m87 --> m88
    m88 --> m89
    m89 --> m90
    m90 --> m91
    m91 --> m92
    m92 --> m93
    m93 --> m94
    m94 --> m95
    m95 --> m96
    m96 --> m97
    m97 --> m98
    m98 --> m99
    m99 --> m100
    m100 --> m101
    m101 --> m102
    m102 --> m103
    m103 --> m104
    m104 --> m105
    m105 --> m106
    m106 --> m107
    m107 --> m108
    m108 --> m109
    m107 --> m110
    m110 --> m111
    m108 --> m112
    m111 --> m112
    m111 --> m113
    m112 --> m114
    m114 --> m115
    m115 --> m116
    m113 --> m117
    m116 --> m117
    m117 --> m118
    m118 --> m119
    m119 --> m120
    m120 --> m121
    m121 --> m122
    m122 --> m123
    m123 --> m124
    m123 --> m125
    m124 --> m126
    m125 --> m126
    m109 --> m127
    m126 --> m127
    m127 --> m128
    m128 --> m129
    m129 --> m130
    m130 --> m131
    m46 --> m132
    m48 --> m132
    m131 --> m132
    m132 --> m133
    m133 --> m134
```

</details>

## File Overview

Each module number gives the chapter and the file within it. R denotes a citation to the bibliography.

| Module | Subject | Key tags | Direct dependencies |
| --- | --- | --- | --- |
| [R](references.md) | References | `ref::Harvey_van_der_Hoeven`, `ref::Hanaki_Uno` | None |
| [1.1](1_arithmetic/1_model.md) | Input and bit costs | `def::input`, `lem::elimination` | R |
| [1.2](1_arithmetic/2_substitution.md) | Substitution and Frobenius | `lem::grid`, `lem::sums` | R, 1.1 |
| [1.3](1_arithmetic/3_reduction.md) | Reduction to split polynomials | `def::query`, `lem::queries`, `lem::enumeration` | R, 1.1, 1.2 |
| [1.4](1_arithmetic/4_products.md) | Computation with unknown roots | `def::family`, `lem::extension` | R, 1.1, 1.2, 1.3 |
| [1.5](1_arithmetic/5_powers.md) | Roots of promised powers | `def::primary`, `lem::cofactor`, `lem::choices` | 1.1, 1.2, 1.4 |
| [1.6](1_arithmetic/6_fields.md) | Auxiliary fields | `lem::periods`, `lem::quadratic`, `lem::field_table` | R, 1.1, 1.2, 1.3, 1.4, 1.5 |
| [1.7](1_arithmetic/7_descent.md) | Descent through the last field extension | `lem::one_denominator`, `lem::descent` | 1.1, 1.2, 1.4, 1.5 |
| [1.8](1_arithmetic/8_tournaments.md) | Tournaments and balanced recursion | `def::tournament`, `lem::orientation`, `lem::balance` | 1.1, 1.2, 1.3, 1.4, 1.5, 1.6 |
| [2.1](2_geometry/1_cover.md) | A cyclic cover of the line | `def::cover`, `lem::rationality` | R, 1.3 |
| [2.2](2_geometry/2_labels.md) | Labels at the branch points | `def::lattice`, `lem::principal` | 2.1 |
| [2.3](2_geometry/3_pairing.md) | The pairing at complementary levels | `def::evaluation`, `lem::branch_pairing` | R, 1.5, 2.1 |
| [2.4](2_geometry/4_two_levels.md) | Two levels suffice | `def::levels`, `lem::rectangle`, `prop::two_levels` | 1.5, 2.1, 2.2, 2.3 |
| [2.5](2_geometry/5_sections.md) | Computing a class preimage | `def::short`, `prop::preimage` | R, 2.1 |
| [3.1](3_computation/1_matrices.md) | Polynomial matrices | `def::shifted`, `lem::bounded` | 1.1, 1.4 |
| [3.2](3_computation/2_ideals.md) | Finite ideals | `def::ideal`, `lem::generators` | 1.1, 2.1, 3.1 |
| [3.3](3_computation/3_divisors.md) | Divisor arithmetic | `def::size`, `lem::short_operations` | 1.1, 2.1, 2.5, 3.1, 3.2 |
| [3.4](3_computation/4_division.md) | Cost of one class division | `lem::section_matrix`, `prop::class_cost` | 1.1, 2.1, 2.5, 3.1, 3.2, 3.3 |
| [3.5](3_computation/5_projection.md) | Power projection and norms | `def::top`, `lem::norm` | 1.1, 1.2 |
| [3.6](3_computation/6_support.md) | Finite support with multiplicities | `def::cost`, `lem::support` | 1.1, 1.2, 1.4, 2.1, 3.2, 3.5 |
| [3.7](3_computation/7_sum.md) | Adding divisors across unknown roots | `lem::integer_bits`, `prop::ideal_sum` | 1.1, 1.4, 2.1, 2.5, 3.2, 3.3, 3.5, 3.6 |
| [3.8](3_computation/8_avoidance.md) | Moving divisors away from a family of points | `lem::packing`, `def::forbidden`, `lem::complement` | 1.1, 1.4, 2.1, 3.2, 3.5, 3.6 |
| [3.9](3_computation/9_evaluation.md) | Evaluating the two matrices | `lem::functions`, `prop::evaluation_cost` | 1.1, 1.4, 1.5, 2.1, 2.2, 2.4, 2.5, 3.2, 3.5, 3.6, 3.7, 3.8 |
| [3.10](3_computation/10_splitting.md) | Cost of a proper split | `def::avoidance_grid`, `lem::local_bounds` | 1.1, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 2.1, 2.2, 2.4, 2.5, 3.2, 3.3, 3.4, 3.6, 3.7, 3.8, 3.9 |
| [4.1](4_relations/1_prime.md) | Relations on a set of prime size | `def::configuration`, `lem::mixing` | R, 1.8 |
| [4.2](4_relations/2_closure.md) | Computing a coherent refinement | `def::fibers`, `prop::closure` | 1.1, 1.3, 1.4, 3.6, 4.1 |
| [4.3](4_relations/3_permutations.md) | Permutations of a color | `def::tuple`, `lem::permutation` | 1.1, 1.2, 1.4, 1.5, 1.6, 3.6, 3.10 |
| [4.4](4_relations/4_triples.md) | Edge colors and triple colors | `def::triples`, `lem::matching_blocks` | 1.1, 1.4, 1.5, 1.6, 1.8, 3.6, 3.10, 4.1, 4.2, 4.3 |
| [4.5](4_relations/5_estimates.md) | Size estimates | `def::counts`, `lem::prime_valency` | 4.1, 4.4 |
| [4.6](4_relations/6_entry.md) | Reduction to large products of two primes | `def::budget`, `prop::entry` | 1.1, 1.3, 1.4, 1.5, 1.6, 1.8, 3.6, 3.10, 4.1, 4.3, 4.4, 4.5 |
| [5.1](5_sizes/1_rules.md) | Splitting rows and counting attempts | `def::source`, `lem::initial_tests` | 3.10, 4.4, 4.5, 4.6 |
| [5.2](5_sizes/2_paths.md) | Refining a path of length two | `def::path`, `lem::path_cut` | 1.1, 1.4, 1.8, 3.6, 4.1, 4.2, 4.6, 5.1 |
| [5.3](5_sizes/3_pairs.md) | Several pair sizes | `lem::several` | 5.1, 5.2 |
| [5.4](5_sizes/4_one_pair.md) | One pair size and a witness | `lem::multiple_witness`, `def::exceptional`, `lem::touching` | 4.6, 5.1, 5.2, 5.3 |
| [5.5](5_sizes/5_classification.md) | Classification of the row sizes | `def::families`, `prop::common_sizes` | 3.10, 4.1, 4.6, 5.1, 5.3, 5.4 |
| [5.6](5_sizes/6_counts.md) | Counts modulo a missing factor | `def::list`, `lem::signs` | 4.1, 4.4, 4.5, 4.6, 5.5 |
| [5.7](5_sizes/7_moments.md) | Restrictions on the signs | `lem::negative`, `prop::alternatives` | 4.4, 4.5, 5.1, 5.5, 5.6 |
| [6.1](6_four_points/1_restarts.md) | Refining the rows over one edge | `def::stage`, `lem::three_changes`, `lem::stage_cost` | 1.1, 1.5, 3.10, 4.2, 4.3, 4.4, 4.6, 5.5, 5.6, 5.7 |
| [6.2](6_four_points/2_rows.md) | Costs within a stage | `def::cells`, `lem::power_cost` | 3.10, 4.5, 4.6, 6.1 |
| [6.3](6_four_points/3_directions.md) | Direction sums for two global colors | `def::direction`, `lem::lifted` | 4.5, 5.6, 5.7, 6.1, 6.2 |
| [6.4](6_four_points/4_axes.md) | A sum over two positions | `lem::axes` | 4.4, 5.7, 6.3 |
| [6.5](6_four_points/5_large_index.md) | A large third index | `lem::few_sets`, `prop::wide_test` | 4.5, 5.1, 5.6, 6.3, 6.4 |
| [6.6](6_four_points/6_decisions.md) | Decisions using degrees | `lem::decisions` | 1.1, 4.2, 4.6, 6.1 |
| [7.1](7_composite_index/1_parameters.md) | The composite index | `def::special`, `lem::shapes` | 4.6, 5.1, 5.2, 5.4, 5.6, 5.7, 6.1, 6.2, 6.3, 6.5 |
| [7.2](7_composite_index/2_internal.md) | Internal degrees at a failed test | `lem::internal_lower`, `lem::prime_parameter`, `lem::common_three` | 3.10, 4.6, 5.5, 6.2, 6.3, 7.1 |
| [7.3](7_composite_index/3_propagation.md) | Propagation along an internal edge | `lem::other_sets`, `prop::special_signs` | 4.6, 5.2, 5.7, 6.1, 6.2, 6.3, 7.1, 7.2 |
| [7.4](7_composite_index/4_exclusion.md) | Excluding the composite index | `prop::exclude_composite` | 6.1, 6.3, 6.5, 7.1, 7.3 |
| [8.1](8_prime_indices/1_parameters.md) | Three prime indices | `def::main`, `lem::partner_sums` | 4.6, 5.5, 5.6, 5.7, 6.1, 6.2, 6.3 |
| [8.2](8_prime_indices/2_many_colors.md) | At least four global colors | `lem::two_primes`, `lem::multiples`, `prop::many_colors` | 6.1, 6.2, 8.1 |
| [8.3](8_prime_indices/3_counts.md) | Counts for the three pairs of partners | `lem::negative_choice`, `lem::three_sums` | 5.6, 5.7, 6.3, 8.1 |
| [8.4](8_prime_indices/4_products.md) | A product of two primes in a partner cell | `def::product_row`, `lem::tail`, `lem::ratio` | 4.6, 6.2, 8.1 |
| [9.1](9_prime_parameters/1_primes.md) | A main cell with prime parameters | `lem::prime_list`, `def::bounds` | 4.6, 5.7, 6.2, 6.3, 8.1 |
| [9.2](9_prime_parameters/2_bounds.md) | Bounds for finding two exact rows | `lem::cut_bounds`, `lem::opposite` | 8.1, 9.1 |
| [9.3](9_prime_parameters/3_exact.md) | Obtaining two exact rows | `lem::auxiliary_cut`, `prop::exact_rows` | 4.6, 6.2, 8.1, 9.1, 9.2 |
| [9.4](9_prime_parameters/4_after.md) | Bounds once both rows are exact | `lem::after_bounds`, `lem::final_bounds` | 9.1 |
| [9.5](9_prime_parameters/5_exit.md) | From the two rows to an exit | `lem::first_sign`, `lem::four_equal`, `prop::prime_exit` | 4.6, 5.6, 6.1, 6.2, 6.3, 6.5, 6.6, 8.1, 8.3, 8.4, 9.1, 9.3, 9.4 |
| [10.1](10_signs/1_equations.md) | Two classes with known direction sums | `def::signed_classes`, `lem::image_test` | 5.6, 5.7, 6.3, 6.5, 8.1 |
| [10.2](10_signs/2_columns.md) | Bounds for the four columns | `def::scales`, `lem::small_equation` | 6.3, 6.5, 10.1 |
| [10.3](10_signs/3_plane.md) | The case of a plane | `lem::plane`, `lem::plane_counts` | 10.1, 10.2 |
| [10.4](10_signs/4_obstruction.md) | Excluding the two signed classes | `lem::higher`, `lem::positives` | 6.3, 6.4, 8.1, 10.1, 10.2, 10.3 |
| [11.1](11_small/1_entry.md) | A small nonmultiple between partners | `lem::tracked`, `def::extra`, `lem::extra_only` | 3.10, 4.6, 6.2, 8.1, 8.4, 9.5 |
| [11.2](11_small/2_bounds.md) | A divisor for the three pairs of sets | `lem::transfer_bounds`, `def::remaining`, `lem::gaps` | 9.1, 11.1 |
| [11.3](11_small/3_transfer.md) | Transferring the product | `prop::transferred`, `def::simple_parameter`, `lem::first_simple` | 4.6, 5.2, 6.2, 8.1, 8.4, 11.1, 11.2 |
| [11.4](11_small/4_costs.md) | Costs in the presence of a simple parameter | `lem::coefficient_bounds`, `lem::third_bounds` | 9.1, 11.2 |
| [11.5](11_small/5_path.md) | A triangle involving a simple parameter | `def::bridge`, `lem::list_cuts` | 1.4, 1.8, 4.6, 5.2, 6.2, 6.6, 8.3, 8.4, 11.1, 11.2, 11.3, 11.4 |
| [11.6](11_small/6_simple.md) | Counting changes of the extra prime | `lem::need_factor`, `lem::extra_count`, `prop::simple_exit` | 4.6, 6.1, 6.2, 8.3, 8.4, 11.1, 11.2, 11.3, 11.4, 11.5 |
| [12.1](12_large_rows/1_bounds.md) | Parameters with no single primes | `def::large_rows`, `lem::large_bounds` | 8.1, 8.4, 9.1, 11.1, 11.2, 11.3, 11.6 |
| [12.2](12_large_rows/2_sizes.md) | Small and large nonmultiples | `lem::large_list`, `lem::multiple` | 4.6, 6.2, 8.3, 11.3, 12.1 |
| [12.3](12_large_rows/3_choice.md) | Choosing the starting set | `def::start`, `lem::first_range`, `lem::second_range` | 6.3, 6.5, 8.3, 10.4, 11.2, 11.3, 12.1, 12.2 |
| [12.4](12_large_rows/4_support.md) | Paths of two rows of degree $N$ | `lem::next_target`, `lem::follow_target` | 4.6, 5.2, 8.4, 12.1, 12.2, 12.3 |
| [12.5](12_large_rows/5_costs.md) | Paying for a path | `lem::early_path`, `def::windows`, `lem::late_path` | 1.4, 1.8, 3.10, 4.6, 5.2, 6.2, 12.1, 12.2, 12.3, 12.4 |
| [13.1](13_forms/1_bounds.md) | Numerical bounds for the three cases | `lem::form_bounds` | 8.4, 9.1, 11.6, 12.1, 12.3, 12.5 |
| [13.2](13_forms/2_linear.md) | Three linear representations | `lem::two_sources`, `lem::heights` | 6.2, 6.3, 8.3, 11.3, 12.1, 12.2, 12.5, 13.1 |
| [13.3](13_forms/3_quadratic.md) | The quadratic form of the count equation | `def::count_form`, `lem::cone`, `lem::not_zero` | 5.6, 5.7, 8.1, 8.3, 12.3, 13.2 |
| [13.4](13_forms/4_cubic.md) | A cubic in the first two cases | `lem::cubic`, `prop::no_cubic` | 11.3, 12.5, 13.1, 13.2, 13.3 |
| [13.5](13_forms/5_determinant.md) | A second pair of signed forms in case III | `def::small_coeff`, `lem::second_forms` | 6.3, 8.3, 12.2, 12.3, 12.5, 13.1, 13.2, 13.3 |
| [13.6](13_forms/6_quartic.md) | Lifting a quartic identity | `def::determinant`, `prop::small_exit` | 6.1, 8.1, 8.4, 9.5, 11.1, 11.3, 11.6, 12.2, 12.3, 12.4, 12.5, 13.1, 13.2, 13.3, 13.4, 13.5 |
| [14.1](14_divisibility/1_counts.md) | Comparing a parameter with a partner row | `def::mismatch`, `lem::mismatch_bounds`, `lem::last_rows` | 6.2, 8.1, 9.5, 13.6 |
| [14.2](14_divisibility/2_tests.md) | Preliminary cuts for a mismatch | `lem::preliminary`, `lem::missed_prime` | 4.6, 6.2, 8.4, 14.1 |
| [14.3](14_divisibility/3_costs.md) | Costs on the nonmultiple | `lem::mismatch_table` | 9.1, 14.1, 14.2 |
| [14.4](14_divisibility/4_exit.md) | Cutting the nonmultiple | `lem::triple_power`, `lem::changed_list`, `prop::divides` | 4.6, 6.1, 6.2, 6.6, 8.1, 14.1, 14.2, 14.3 |
| [15.1](15_mixed/1_tracking.md) | Tracking a partner row on each side | `def::three_lists`, `lem::tracking` | 4.6, 6.1, 6.2, 8.1, 9.5, 13.6, 14.4 |
| [15.2](15_mixed/2_other_rows.md) | The other two lists | `lem::other_rows`, `lem::common_moduli`, `lem::two_moduli` | 4.6, 6.2, 14.1, 15.1 |
| [15.3](15_mixed/3_factors.md) | The possible main parameters | `def::thresholds`, `lem::factor_test`, `lem::main_shapes` | 4.6, 15.1 |
| [15.4](15_mixed/4_semiprimes.md) | A chain of semiprime parameters | `def::semiprimes`, `prop::semiprime_test` | 4.6, 6.2, 15.1, 15.3 |
| [16.1](16_coprime/1_pair.md) | A large parameter with a coprime partner | `def::coprime`, `lem::exact_pair` | 4.6, 14.4, 15.1, 15.3, 15.4 |
| [16.2](16_coprime/2_third.md) | Requiring a missing divisor on the third side | `def::third_side`, `lem::missing`, `lem::pure_powers` | 4.6, 6.2, 15.1, 15.2, 15.3, 16.1 |
| [16.3](16_coprime/3_mixed.md) | The two remaining kinds with coprime partners | `lem::three_factors`, `lem::third_cuts`, `prop::no_pair` | 3.10, 4.6, 6.1, 6.2, 14.4, 15.3, 16.1, 16.2 |
| [17.1](17_cubes/1_exact.md) | A cube among the main parameters | `lem::fourth_factor`, `lem::small_square` | 4.6, 14.4, 15.1, 15.2, 15.3, 15.4, 16.3 |
| [17.2](17_cubes/2_partners.md) | The third side in the presence of a cube | `lem::other_cube`, `def::cube_pair`, `lem::cube_third` | 6.2, 15.2, 15.3, 15.4, 17.1 |
| [17.3](17_cubes/3_exit.md) | Eliminating cube parameters | `lem::cube_cuts`, `prop::no_cube` | 3.10, 4.6, 6.2, 15.1, 15.2, 17.1, 17.2 |
| [17.4](17_cubes/4_intersection.md) | When all parameters meet | `prop::intersecting` | 6.2, 15.1, 15.3, 15.4, 16.3, 17.1, 17.3 |
| [18.1](18_intersection/1_data.md) | Intersecting lists containing a triple | `def::intersection`, `def::transfer_data`, `lem::full_test` | 4.6, 15.1, 15.3, 15.4, 16.1, 17.4 |
| [18.2](18_intersection/2_repeated.md) | Two lists with a repeated prime | `lem::fourth_list`, `lem::three_entries` | 15.3, 17.1, 18.1 |
| [18.3](18_intersection/3_cases.md) | The remaining intersecting lists | `lem::three_cases`, `lem::first_two` | 4.6, 6.2, 15.1, 18.1, 18.2 |
| [18.4](18_intersection/4_complements.md) | Products omitting one prime | `def::complements`, `prop::transfer_ready` | 15.1, 15.3, 15.4, 18.1, 18.2, 18.3 |
| [19.1](19_transfer/1_comparisons.md) | From a tracked degree to all target sets | `def::targets`, `lem::target_list`, `lem::target_size` | 4.6, 6.2, 14.4, 15.1, 15.2, 15.3, 18.1, 18.4 |
| [19.2](19_transfer/2_thresholds.md) | Three thresholds for divisibility | `lem::many_chains`, `lem::five_factors`, `prop::target_divisibility` | 3.10, 4.6, 6.1, 6.2, 14.4, 19.1 |
| [19.3](19_transfer/3_total.md) | Summing over all targets of one index | `lem::negative_total`, `lem::last_triples` | 4.6, 5.7, 6.2, 6.3, 8.3, 10.1, 10.4, 18.1, 18.4, 19.1, 19.2 |
| [19.4](19_transfer/4_four.md) | The last four triples | `lem::product_counts`, `lem::extra_product`, `prop::no_triples` | 4.6, 6.2, 15.1, 15.2, 17.4, 18.4, 19.1, 19.2, 19.3 |
| [20.1](20_single/1_exact.md) | A prime and a coprime semiprime | `def::single`, `lem::semiprime_margin`, `prop::exact_single` | 4.6, 6.2, 15.1, 15.2, 15.3, 15.4, 19.4 |
| [20.2](20_single/2_narrow.md) | The range near the direction threshold | `lem::narrow_bounds`, `prop::single_gap` | 4.6, 6.2, 8.1, 10.4, 15.2, 20.1 |
| [20.3](20_single/3_missing.md) | Nonmultiples missing a factor | `lem::single_list`, `lem::single_missing` | 4.6, 6.2, 15.2, 19.1, 19.2, 20.1, 20.2 |
| [20.4](20_single/4_signs.md) | Eliminating the coprime pair | `lem::single_positive`, `prop::no_single` | 4.6, 6.2, 6.3, 8.1, 8.3, 10.4, 14.4, 19.1, 19.3, 20.1, 20.2, 20.3 |
| [21.1](21_two/1_changes.md) | Two primes and their product | `def::two_values`, `lem::two_sizes`, `lem::two_changes` | 6.2, 8.1, 9.5, 15.1, 20.4 |
| [21.2](21_two/2_lists.md) | The remaining cofactors | `lem::fixed_divisor`, `lem::two_lists` | 4.6, 6.2, 15.2, 21.1 |
| [21.3](21_two/3_directions.md) | Passing divisibility to the other rows | `lem::two_positive`, `lem::two_extra` | 3.10, 4.6, 6.2, 6.3, 8.3, 10.4, 19.1, 19.2, 19.3, 20.3, 21.1, 21.2 |
| [21.4](21_two/4_counts.md) | Three terms in each sum | `lem::three_terms`, `prop::only_semiprimes` | 4.6, 6.2, 9.5, 14.4, 15.1, 19.4, 20.4, 21.1, 21.2, 21.3 |
| [22.1](22_signed_counts/1_lift.md) | Three lists with the same products | `def::common_lists`, `lem::counts_lift`, `lem::counts_negative` | 5.6, 6.3, 8.3, 10.1, 13.3, 15.1, 18.4, 21.4 |
| [22.2](22_signed_counts/2_kernel.md) | The count vectors in the block equations | `lem::kernel_points`, `lem::count_plane`, `prop::static_counts` | 6.3, 8.1, 10.1, 10.2, 10.3, 10.4, 22.1 |
| [23.1](23_rows/1_shapes.md) | Tracked rows when every main parameter is a semiprime | `def::all_pairs`, `lem::pair_cases`, `lem::four_cost` | 4.6, 6.2, 15.1, 15.3, 15.4, 18.4, 21.4 |
| [23.2](23_rows/2_tests.md) | Tests for the least prime and the extra powers | `lem::small_powers`, `lem::row_tests` | 4.6, 15.1, 18.4, 23.1 |
| [23.3](23_rows/3_three.md) | A tracked row with three factors | `lem::three_lists_exact`, `lem::three_sources`, `prop::no_three_rows` | 4.6, 6.2, 6.3, 8.3, 10.4, 15.2, 19.1, 19.3, 20.3, 22.1, 23.1, 23.2 |
| [23.4](23_rows/4_coprime.md) | Two coprime main parameters | `lem::coprime_four`, `lem::coprime_list` | 4.6, 6.2, 15.1, 15.2, 15.3, 15.4, 23.1, 23.2 |
| [24.1](24_lists/1_extra.md) | One or two extra factors | `def::extras`, `lem::extra_bounds` | 18.4, 23.1, 23.2, 23.3 |
| [24.2](24_lists/2_estimates.md) | Bounds for two extra primes | `def::five_gaps`, `lem::five_c`, `lem::five_d` | 4.6, 9.1, 18.4, 23.1, 24.1 |
| [24.3](24_lists/3_weights.md) | Entries at the third set | `def::weighted`, `lem::weights`, `lem::list_shapes` | 4.6, 6.2, 15.2, 18.4, 23.2, 24.1, 24.2 |
| [24.4](24_lists/4_local.md) | Divisibility on the source side | `lem::five_margin`, `lem::local_list`, `prop::third_list` | 4.6, 6.2, 14.4, 18.4, 23.1, 23.2, 23.3, 23.4, 24.1, 24.2, 24.3 |
| [25.1](25_third/1_exception.md) | Divisibility at the third source | `def::last_cells`, `lem::exception_source` | 6.2, 14.4, 23.1, 23.2, 23.4, 24.3, 24.4 |
| [25.2](25_third/2_cost.md) | The cells needed for the exceptional degree | `lem::exception_sizes`, `lem::exception_cuts` | 4.6, 6.2, 15.1, 15.2, 23.1, 23.2, 25.1 |
| [25.3](25_third/3_count.md) | Counting the exceptional degree | `prop::no_exception` | 4.6, 5.6, 6.2, 6.3, 8.3, 10.4, 14.4, 19.3, 25.1, 25.2 |
| [25.4](25_third/4_failures.md) | Bounds for a failure of divisibility | `lem::least_size`, `lem::failure_sizes` | 15.3, 15.4, 23.1, 23.2, 24.4, 25.1, 25.3 |
| [25.5](25_third/5_thresholds.md) | Three tests at fixed thresholds | `prop::third_divides` | 4.6, 6.2, 19.2, 23.4, 24.1, 25.1, 25.3, 25.4 |
| [26.1](26_moduli/1_bound.md) | Using the three partner cells | `lem::three_main`, `def::moduli`, `lem::third_size` | 14.4, 15.2, 23.1, 23.4, 24.1, 24.3, 24.4, 25.1, 25.5 |
| [26.2](26_moduli/2_pairs.md) | A pair of primes on the last side | `lem::four_both`, `lem::third_pairs` | 6.2, 23.1, 24.1, 24.3, 24.4, 25.5, 26.1 |
| [26.3](26_moduli/3_triples.md) | A triple of primes on the last side | `lem::missing_extra`, `prop::no_extra_entry` | 4.6, 6.2, 15.2, 18.4, 23.1, 23.2, 24.1, 24.2, 24.4, 25.5, 26.1 |
| [26.4](26_moduli/4_equal.md) | The same products in all three lists | `prop::equal_lists`, `def::minima`, `lem::minimum_cost` | 4.6, 14.4, 18.4, 22.1, 23.1, 24.3, 25.5, 26.1, 26.2, 26.3 |
| [27.1](27_final_cases/1_minima.md) | A final test of the minimum degrees | `def::slack`, `lem::last_main`, `lem::minimum_tests` | 4.6, 6.2, 18.4, 22.1, 22.2, 23.1, 24.1, 26.4 |
| [27.2](27_final_cases/2_prime.md) | The prime in the minimum quotient | `lem::last_sizes`, `lem::last_prime` | 4.6, 6.3, 8.1, 26.4, 27.1 |
| [27.3](27_final_cases/3_partner.md) | An extra parameter in a partner cell | `lem::last_cofactors`, `lem::extra_side` | 6.2, 15.2, 19.4, 26.4, 27.1, 27.2 |
| [27.4](27_final_cases/4_gaps.md) | The three gaps for the matrix argument | `lem::final_gaps` | 9.1, 27.1, 27.3 |
| [27.5](27_final_cases/5_exit.md) | The last negative index | `lem::minimum_divides`, `prop::final_exit` | 4.6, 6.2, 8.3, 10.1, 10.4, 19.3, 26.4, 27.1, 27.2, 27.3, 27.4 |
| [28.1](28_factorization/1_stage.md) | Completing a stage | `prop::all_stages` | 1.1, 1.5, 3.10, 4.6, 5.2, 5.7, 6.1, 6.2, 6.3, 6.6, 7.1, 7.4, 8.1, 8.2, 9.3, 9.5, 13.6, 14.4, 15.1, 15.3, 15.4, 19.4, 21.4, 23.1, 23.2, 23.3, 24.4, 25.5, 26.1, 26.4, 27.1, 27.5 |
| [28.2](28_factorization/2_split.md) | A proper split | `prop::proper_split` | 1.1, 1.3, 1.4, 1.5, 1.6, 3.6, 3.10, 4.1, 4.3, 4.4, 4.5, 4.6, 5.1, 5.5, 5.7, 6.1, 28.1 |
| [28.3](28_factorization/3_main.md) | Deterministic factorization over a finite field | `thm::factorization` | 1.1, 1.3, 1.6, 1.8, 3.6, 3.10, 28.2 |

## Reading Order

Read each row from left to right. Earlier chapters supply all cross-chapter dependencies.

- **Sources.** [references.md](references.md).
- **Chapter 1, Arithmetic.** [1_model.md](1_arithmetic/1_model.md), [2_substitution.md](1_arithmetic/2_substitution.md), [3_reduction.md](1_arithmetic/3_reduction.md), [4_products.md](1_arithmetic/4_products.md), [5_powers.md](1_arithmetic/5_powers.md), [6_fields.md](1_arithmetic/6_fields.md), [7_descent.md](1_arithmetic/7_descent.md), [8_tournaments.md](1_arithmetic/8_tournaments.md).
- **Chapter 2, Geometry.** [1_cover.md](2_geometry/1_cover.md), [2_labels.md](2_geometry/2_labels.md), [3_pairing.md](2_geometry/3_pairing.md), [4_two_levels.md](2_geometry/4_two_levels.md), [5_sections.md](2_geometry/5_sections.md).
- **Chapter 3, Computation.** [1_matrices.md](3_computation/1_matrices.md), [2_ideals.md](3_computation/2_ideals.md), [3_divisors.md](3_computation/3_divisors.md), [4_division.md](3_computation/4_division.md), [5_projection.md](3_computation/5_projection.md), [6_support.md](3_computation/6_support.md), [7_sum.md](3_computation/7_sum.md), [8_avoidance.md](3_computation/8_avoidance.md), [9_evaluation.md](3_computation/9_evaluation.md), [10_splitting.md](3_computation/10_splitting.md).
- **Chapter 4, Relations.** [1_prime.md](4_relations/1_prime.md), [2_closure.md](4_relations/2_closure.md), [3_permutations.md](4_relations/3_permutations.md), [4_triples.md](4_relations/4_triples.md), [5_estimates.md](4_relations/5_estimates.md), [6_entry.md](4_relations/6_entry.md).
- **Chapter 5, Sizes.** [1_rules.md](5_sizes/1_rules.md), [2_paths.md](5_sizes/2_paths.md), [3_pairs.md](5_sizes/3_pairs.md), [4_one_pair.md](5_sizes/4_one_pair.md), [5_classification.md](5_sizes/5_classification.md), [6_counts.md](5_sizes/6_counts.md), [7_moments.md](5_sizes/7_moments.md).
- **Chapter 6, Four points.** [1_restarts.md](6_four_points/1_restarts.md), [2_rows.md](6_four_points/2_rows.md), [3_directions.md](6_four_points/3_directions.md), [4_axes.md](6_four_points/4_axes.md), [5_large_index.md](6_four_points/5_large_index.md), [6_decisions.md](6_four_points/6_decisions.md).
- **Chapter 7, Composite index.** [1_parameters.md](7_composite_index/1_parameters.md), [2_internal.md](7_composite_index/2_internal.md), [3_propagation.md](7_composite_index/3_propagation.md), [4_exclusion.md](7_composite_index/4_exclusion.md).
- **Chapter 8, Prime indices.** [1_parameters.md](8_prime_indices/1_parameters.md), [2_many_colors.md](8_prime_indices/2_many_colors.md), [3_counts.md](8_prime_indices/3_counts.md), [4_products.md](8_prime_indices/4_products.md).
- **Chapter 9, Prime parameters.** [1_primes.md](9_prime_parameters/1_primes.md), [2_bounds.md](9_prime_parameters/2_bounds.md), [3_exact.md](9_prime_parameters/3_exact.md), [4_after.md](9_prime_parameters/4_after.md), [5_exit.md](9_prime_parameters/5_exit.md).
- **Chapter 10, Signs.** [1_equations.md](10_signs/1_equations.md), [2_columns.md](10_signs/2_columns.md), [3_plane.md](10_signs/3_plane.md), [4_obstruction.md](10_signs/4_obstruction.md).
- **Chapter 11, Small.** [1_entry.md](11_small/1_entry.md), [2_bounds.md](11_small/2_bounds.md), [3_transfer.md](11_small/3_transfer.md), [4_costs.md](11_small/4_costs.md), [5_path.md](11_small/5_path.md), [6_simple.md](11_small/6_simple.md).
- **Chapter 12, Large rows.** [1_bounds.md](12_large_rows/1_bounds.md), [2_sizes.md](12_large_rows/2_sizes.md), [3_choice.md](12_large_rows/3_choice.md), [4_support.md](12_large_rows/4_support.md), [5_costs.md](12_large_rows/5_costs.md).
- **Chapter 13, Forms.** [1_bounds.md](13_forms/1_bounds.md), [2_linear.md](13_forms/2_linear.md), [3_quadratic.md](13_forms/3_quadratic.md), [4_cubic.md](13_forms/4_cubic.md), [5_determinant.md](13_forms/5_determinant.md), [6_quartic.md](13_forms/6_quartic.md).
- **Chapter 14, Divisibility.** [1_counts.md](14_divisibility/1_counts.md), [2_tests.md](14_divisibility/2_tests.md), [3_costs.md](14_divisibility/3_costs.md), [4_exit.md](14_divisibility/4_exit.md).
- **Chapter 15, Mixed.** [1_tracking.md](15_mixed/1_tracking.md), [2_other_rows.md](15_mixed/2_other_rows.md), [3_factors.md](15_mixed/3_factors.md), [4_semiprimes.md](15_mixed/4_semiprimes.md).
- **Chapter 16, Coprime.** [1_pair.md](16_coprime/1_pair.md), [2_third.md](16_coprime/2_third.md), [3_mixed.md](16_coprime/3_mixed.md).
- **Chapter 17, Cubes.** [1_exact.md](17_cubes/1_exact.md), [2_partners.md](17_cubes/2_partners.md), [3_exit.md](17_cubes/3_exit.md), [4_intersection.md](17_cubes/4_intersection.md).
- **Chapter 18, Intersection.** [1_data.md](18_intersection/1_data.md), [2_repeated.md](18_intersection/2_repeated.md), [3_cases.md](18_intersection/3_cases.md), [4_complements.md](18_intersection/4_complements.md).
- **Chapter 19, Transfer.** [1_comparisons.md](19_transfer/1_comparisons.md), [2_thresholds.md](19_transfer/2_thresholds.md), [3_total.md](19_transfer/3_total.md), [4_four.md](19_transfer/4_four.md).
- **Chapter 20, Single.** [1_exact.md](20_single/1_exact.md), [2_narrow.md](20_single/2_narrow.md), [3_missing.md](20_single/3_missing.md), [4_signs.md](20_single/4_signs.md).
- **Chapter 21, Two.** [1_changes.md](21_two/1_changes.md), [2_lists.md](21_two/2_lists.md), [3_directions.md](21_two/3_directions.md), [4_counts.md](21_two/4_counts.md).
- **Chapter 22, Signed counts.** [1_lift.md](22_signed_counts/1_lift.md), [2_kernel.md](22_signed_counts/2_kernel.md).
- **Chapter 23, Rows.** [1_shapes.md](23_rows/1_shapes.md), [2_tests.md](23_rows/2_tests.md), [3_three.md](23_rows/3_three.md), [4_coprime.md](23_rows/4_coprime.md).
- **Chapter 24, Lists.** [1_extra.md](24_lists/1_extra.md), [2_estimates.md](24_lists/2_estimates.md), [3_weights.md](24_lists/3_weights.md), [4_local.md](24_lists/4_local.md).
- **Chapter 25, Third.** [1_exception.md](25_third/1_exception.md), [2_cost.md](25_third/2_cost.md), [3_count.md](25_third/3_count.md), [4_failures.md](25_third/4_failures.md), [5_thresholds.md](25_third/5_thresholds.md).
- **Chapter 26, Moduli.** [1_bound.md](26_moduli/1_bound.md), [2_pairs.md](26_moduli/2_pairs.md), [3_triples.md](26_moduli/3_triples.md), [4_equal.md](26_moduli/4_equal.md).
- **Chapter 27, Final cases.** [1_minima.md](27_final_cases/1_minima.md), [2_prime.md](27_final_cases/2_prime.md), [3_partner.md](27_final_cases/3_partner.md), [4_gaps.md](27_final_cases/4_gaps.md), [5_exit.md](27_final_cases/5_exit.md).
- **Chapter 28, Factorization.** [1_stage.md](28_factorization/1_stage.md), [2_split.md](28_factorization/2_split.md), [3_main.md](28_factorization/3_main.md).
