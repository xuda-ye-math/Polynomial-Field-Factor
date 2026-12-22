---
namespace: 6_four_points/6_decisions
imports:
  - ../1_arithmetic/1_model.md
  - ../4_relations/2_closure.md
  - ../4_relations/6_entry.md
  - 1_restarts.md
---

# Decisions using degrees

The inequalities that select a split use degrees read from the configuration. We separate their cost from the calls that manipulate field elements.

<a id="6_four_points/6_decisions::lem::decisions"></a>`lem::decisions` << [6_four_points/1_restarts::def::stage](1_restarts.md#6_four_points/1_restarts::def::stage), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (Reading a state).**
Within the local budget, after each strict refinement one may inspect all degrees and their prime factors, sum and compare degrees, and form gcds and least common multiples of lists of degrees. Comparisons of fixed rational linear forms in logarithms to base $n$ can be exact. One may use linear scans of the list of colors up to logarithmic factors, or quadratic scans in a bounded number of cells. One may also find a path using the table of a bounded number of cells with at most $O(\sqrt n)$ colors in each, at most $O(n^2)$ times over a stage.

**Proof.**

The table is maintained by [closure](../4_relations/2_closure.md#4_relations/2_closure::prop::closure). There are at most $n^2$ colors and $O(n^2)$ changes of state. Each cell has at most $n$ colors. Sieve positive integers through $n$ once, storing the factor lists. In taking a least common multiple take maxima of exponents, with total bit length bounded by the sum of the input lengths up to a constant factor. Use product trees when the result is large.

To compare logarithmic forms clear denominators and exponentiate with base $n$. This compares products with fixed integer exponents. All such operations fit a cost of $\widetilde O(n^2)$ per state by [arithmetic](../1_arithmetic/1_model.md#1_arithmetic/1_model::lem::arithmetic) or elementary integer arithmetic on short operands. The path search takes $O(n^{3/2})$ table operations by checking the three colors and testing their intersection numbers. $\blacksquare$
