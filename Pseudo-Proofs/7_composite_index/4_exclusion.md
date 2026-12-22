---
namespace: 7_composite_index/4_exclusion
imports:
  - ../6_four_points/1_restarts.md
  - ../6_four_points/3_directions.md
  - ../6_four_points/5_large_index.md
  - 1_parameters.md
  - 3_propagation.md
---

# Excluding the composite index

The same block calculation applies to both lists with three indices. For the composite index the path test gave the required separation.

<a id="7_composite_index/4_exclusion::prop::exclude_composite"></a>`prop::exclude_composite` << [7_composite_index/1_parameters::def::special](1_parameters.md#7_composite_index/1_parameters::def::special), [6_four_points/1_restarts::def::stage](../6_four_points/1_restarts.md#6_four_points/1_restarts::def::stage), [6_four_points/3_directions::def::direction](../6_four_points/3_directions.md#6_four_points/3_directions::def::direction)

**Proposition (Exit for type II).**
Every stage with one composite index admits an exit within its local budget, apart from the separate permutation cost of [stage_cost](../6_four_points/1_restarts.md#6_four_points/1_restarts::lem::stage_cost).

**Proof.**

Apply [ranges](1_parameters.md#7_composite_index/1_parameters::lem::ranges) and [special_signs](3_propagation.md#7_composite_index/3_propagation::prop::special_signs). If neither exits, then

$$
2\psi-(z-0.56)<(2-1/1.875)(0.031)<0.046,\qquad
z>0.51+2\psi.
$$

All the conditions of [wide](../6_four_points/5_large_index.md#6_four_points/5_large_index::def::wide) hold. This contradicts [wide_test](../6_four_points/5_large_index.md#6_four_points/5_large_index::prop::wide_test) since the test at $p$ passes. $\blacksquare$
