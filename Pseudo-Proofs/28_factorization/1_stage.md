---
namespace: 28_factorization/1_stage
imports:
  - ../1_arithmetic/1_model.md
  - ../1_arithmetic/5_powers.md
  - ../3_computation/10_splitting.md
  - ../4_relations/6_entry.md
  - ../5_sizes/2_paths.md
  - ../5_sizes/7_moments.md
  - ../6_four_points/1_restarts.md
  - ../6_four_points/2_rows.md
  - ../6_four_points/3_directions.md
  - ../6_four_points/6_decisions.md
  - ../7_composite_index/1_parameters.md
  - ../7_composite_index/4_exclusion.md
  - ../8_prime_indices/1_parameters.md
  - ../8_prime_indices/2_many_colors.md
  - ../9_prime_parameters/3_exact.md
  - ../9_prime_parameters/5_exit.md
  - ../13_forms/6_quartic.md
  - ../14_divisibility/4_exit.md
  - ../15_mixed/1_tracking.md
  - ../15_mixed/3_factors.md
  - ../15_mixed/4_semiprimes.md
  - ../19_transfer/4_four.md
  - ../21_two/4_counts.md
  - ../23_rows/1_shapes.md
  - ../23_rows/2_tests.md
  - ../23_rows/3_three.md
  - ../24_lists/4_local.md
  - ../25_third/5_thresholds.md
  - ../26_moduli/1_bound.md
  - ../26_moduli/4_equal.md
  - ../27_final_cases/1_minima.md
  - ../27_final_cases/5_exit.md
---

# Completing a stage

We work over one fixed global edge color in the case of [large](../4_relations/6_entry.md#4_relations/6_entry::def::large). The triple calculation has reached [alternatives](../5_sizes/7_moments.md#5_sizes/7_moments::prop::alternatives). As in [budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget), smaller calls are charged their nominal sizes.

<a id="28_factorization/1_stage::prop::all_stages"></a>`prop::all_stages` << [6_four_points/1_restarts::def::stage](../6_four_points/1_restarts.md#6_four_points/1_restarts::def::stage), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget), [6_four_points/2_rows::def::cells](../6_four_points/2_rows.md#6_four_points/2_rows::def::cells), [1_arithmetic/5_powers::def::primary](../1_arithmetic/5_powers.md#1_arithmetic/5_powers::def::primary), [3_computation/10_splitting::def::avoidance_grid](../3_computation/10_splitting.md#3_computation/10_splitting::def::avoidance_grid), [1_arithmetic/1_model::as::multiplication](../1_arithmetic/1_model.md#1_arithmetic/1_model::as::multiplication), [1_arithmetic/1_model::as::RH](../1_arithmetic/1_model.md#1_arithmetic/1_model::as::RH)

**Proposition (A split at a fixed edge).**
Every stage ends by an exit. Apart from the permutation at an exit, its sizes relative to the edge are $(n^{4.1},n^4)$ with arbitrarily small exponent increases.

**Proof.**

1. **Choosing sets.** Use [stage_cost](../6_four_points/1_restarts.md#6_four_points/1_restarts::lem::stage_cost) on all sets. For the list with a composite index apply [exclude_composite](../7_composite_index/4_exclusion.md#7_composite_index/4_exclusion::prop::exclude_composite), including the choices in [special_cell](../7_composite_index/1_parameters.md#7_composite_index/1_parameters::def::special_cell) when needed. For the list with prime indices fix partners as in [main](../8_prime_indices/1_parameters.md#8_prime_indices/1_parameters::def::main). If $m=2$, the sums in [direction](../6_four_points/3_directions.md#6_four_points/3_directions::def::direction) depend only on triples. Make the choices for failed tests before refining the rows, and keep them throughout the stage.

   Impose [short_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::short_rows) on the six sets, from them to all sets of their respective indices, and to them from all sets. Apply [main_lower](../8_prime_indices/1_parameters.md#8_prime_indices/1_parameters::lem::main_lower). For $m\ge4$ use [many_colors](../8_prime_indices/2_many_colors.md#8_prime_indices/2_many_colors::prop::many_colors).

2. **Two colors and three primes.** Use the following tests in order. After a strict split within the stage, restore [stage_cost](../6_four_points/1_restarts.md#6_four_points/1_restarts::lem::stage_cost), [short_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::short_rows) and [main_lower](../8_prime_indices/1_parameters.md#8_prime_indices/1_parameters::lem::main_lower), then start at the first test, preserving the six sets, the row partitions and the histories of all earlier calls.

   - **Prime cells.** Use [prime_exit](../9_prime_parameters/5_exit.md#9_prime_parameters/5_exit::prop::prime_exit) whenever all parameters in one main cell are prime. On a return to such a cell resume any pending chain of [auxiliary_cut](../9_prime_parameters/3_exact.md#9_prime_parameters/3_exact::lem::auxiliary_cut) first. The temporary exchange of partners there ends on leaving this test.
   - **Small degrees.** Apply [small_exit](../13_forms/6_quartic.md#13_forms/6_quartic::prop::small_exit) if either chosen partner cell at $C,D$ contains a nonmultiple of size at most $n^{2/3}$. Then impose [divides](../14_divisibility/4_exit.md#14_divisibility/4_exit::prop::divides) for the original $C,D$.
   - **Main parameters.** Use the tracked rows of [three_lists](../15_mixed/1_tracking.md#15_mixed/1_tracking::def::three_lists) with [tracking](../15_mixed/1_tracking.md#15_mixed/1_tracking::lem::tracking). Restore [factor_test](../15_mixed/3_factors.md#15_mixed/3_factors::lem::factor_test), [main_shapes](../15_mixed/3_factors.md#15_mixed/3_factors::lem::main_shapes) and [semiprime_test](../15_mixed/4_semiprimes.md#15_mixed/4_semiprimes::prop::semiprime_test). Apply [no_triples](../19_transfer/4_four.md#19_transfer/4_four::prop::no_triples) and then [only_semiprimes](../21_two/4_counts.md#21_two/4_counts::prop::only_semiprimes).
   - **Other two lists.** Apply [pair_cases](../23_rows/1_shapes.md#23_rows/1_shapes::lem::pair_cases), [small_powers](../23_rows/2_tests.md#23_rows/2_tests::lem::small_powers), [row_tests](../23_rows/2_tests.md#23_rows/2_tests::lem::row_tests), [no_three_rows](../23_rows/3_three.md#23_rows/3_three::prop::no_three_rows) and [third_list](../24_lists/4_local.md#24_lists/4_local::prop::third_list). Restore [third_divides](../25_third/5_thresholds.md#25_third/5_thresholds::prop::third_divides). By [three_main](../26_moduli/1_bound.md#26_moduli/1_bound::lem::three_main) only three factors of $G$ remain. Impose [equal_lists](../26_moduli/4_equal.md#26_moduli/4_equal::prop::equal_lists).
   - **Minimum degrees.** Use [minimum_cost](../26_moduli/4_equal.md#26_moduli/4_equal::lem::minimum_cost) and [final_exit](../27_final_cases/5_exit.md#27_final_cases/5_exit::prop::final_exit), with the minima and the tracked rows kept separately. The choice in [slack](../27_final_cases/1_minima.md#27_final_cases/1_minima::def::slack) can make $100\xi$ smaller than any prescribed positive allowance.

3. **Progress and costs.** If [projections](../5_sizes/2_paths.md#5_sizes/2_paths::lem::projections) replaces a path portion by a smaller uniform one, continue within the same attempt until a strict refinement or exit.

   Restoring an earlier condition never removes a refinement. The bounds at each test count its own calls, including those separated by calls in other tests. In particular, update each tracked nonmultiple only at returns with its prerequisites restored. Keep its parent throughout intervening splits. At the next such return choose a smallest nonmultiple among all its descendants, as in [chain_count](../6_four_points/2_rows.md#6_four_points/2_rows::lem::chain_count). The costs therefore add.

   The comparisons and choices use [decisions](../6_four_points/6_decisions.md#6_four_points/6_decisions::lem::decisions). Upper bounds on the number of calls and the contradictions used to prove that a choice exists need not be computed.

   A split of a preceding variable exits, and every other successful cut strictly increases the number of colors within the stage. There are at most $n^2$ colors. The last test excludes a state in which all the conditions have been restored. This proves termination and the stated bound. $\blacksquare$
