---
namespace: 5_sizes/2_paths
imports:
  - ../1_arithmetic/1_model.md
  - ../1_arithmetic/4_products.md
  - ../1_arithmetic/8_tournaments.md
  - ../3_computation/6_support.md
  - ../4_relations/1_prime.md
  - ../4_relations/2_closure.md
  - ../4_relations/6_entry.md
  - 1_rules.md
---

# Refining a path of length two

A set of paths has three projections on pairs of its vertices. We use the sizes of the fibers of these projections, also after restricting the path set.

<a id="5_sizes/2_paths::def::path"></a>`def::path` << [4_relations/1_prime::def::configuration](../4_relations/1_prime.md#4_relations/1_prime::def::configuration), [4_relations/2_closure::def::fibers](../4_relations/2_closure.md#4_relations/2_closure::def::fibers)

**Definition (Three projections).**
Use three fibers with repetition allowed. Take a color $R$ from the first to the second, $J$ from the second to the third and $L$ from the first to the third. Consider triples $(y,z,w)$ with

$$
(y,z)\in R,\qquad(z,w)\in J,\qquad(y,w)\in L .
$$

Call $L$ the target. Put $T_R,T_J,U$ for the three forward valencies. The support of the product $RJ$ consists of the possible targets. A nonempty portion is uniform if over every element of each indicated color, throughout the anchor family, the number of completions is constant. Denote these three positive integers by $d_R,d_J,d_L$.

---

<a id="5_sizes/2_paths::lem::projections"></a>`lem::projections` << [def::path](#5_sizes/2_paths::def::path), [3_computation/6_support::def::cost](../3_computation/6_support.md#3_computation/6_support::def::cost)

**Lemma (Uniform portions).**
The full set for a possible target is uniform. On a uniform portion one has

$$
|L|d_L=|R|d_R=|J|d_J,\qquad d_L\le T_R T_J/U ,
$$

where color sizes count ordered pairs in one component. One can split the completions over any projection of degree greater than one, at the price of a proper split on that degree times the size of the projected color. Either a color, a fiber or an earlier variable splits, or the portion can be replaced by a uniform portion of at most half its size. Besides the splitting calls, the cost per step relative to the anchors is $(n^3,0)$ for fibers of size at most $n$.

**Proof.**

The initial counts are intersection numbers using transposes as necessary. Count the restricted triples three ways, and count all paths starting at a vertex of the first fiber for the inequality.

Store the portion by an indicator on the three unrestricted coordinates in the fibers. Restrict it to the chosen color by its row polynomial and take the monic factor of completions by [masks](../1_arithmetic/4_products.md#1_arithmetic/4_products::lem::masks). This also checks uniformity, with an earlier distinction allowed. A split of that factor gives two indicators by CRT. Impose zero outside the projected color. Run the same test on one part over all three projections. In case of disagreement one has a genuine refinement by [tests](../1_arithmetic/4_products.md#1_arithmetic/4_products::lem::tests). Otherwise either part is uniform by subtraction. These operations use rank at most $n^3$ by [arithmetic](../1_arithmetic/1_model.md#1_arithmetic/1_model::lem::arithmetic). No list of the points of a fiber is needed. $\blacksquare$

---

<a id="5_sizes/2_paths::lem::connected"></a>`lem::connected` << [5_sizes/1_rules::def::source](1_rules.md#5_sizes/1_rules::def::source), [def::path](#5_sizes/2_paths::def::path)

**Lemma (Finding a target).**
Let $J$ be a row at $a$ in a cell $(a,b)$, of degree $T_J>G$. Regard the two fibers as separate copies even if $a=b$. The bipartite graph of $J$ is connected.

Suppose a class of allowed rows at $a$ contains $J$ and the singleton rows, including the diagonal, and every excluded row is larger than $T_J$. If an excluded row occurs in either of these two cells $(a,a),(a,b)$, there is a path from an allowed nonsingleton row $R$ followed by $J$ or its transpose to an excluded target. One can find the three colors on the intersection table.

**Proof.**

The relation on the starting fiber of being connected by an even walk is a union of colors, since it is the union of the supports of powers of $JJ^\top$ including power zero. Hence the classes have the same size dividing $k$. Their size is at least $T_J$ by going out and back. By [large](../4_relations/6_entry.md#4_relations/6_entry::def::large) every proper divisor of $k$ is below $n^{0.59}$. The even walks therefore reach the whole starting fiber, and one more step reaches all of the other fiber.

From a fixed starting point take a first step into an excluded row. The preceding row cannot be a singleton, since its next steps reach only $T_J$ points, whereas the entire target occurs by coherence. This proves the assertion. Searching all products on these two fibers suffices. $\blacksquare$

---

<a id="5_sizes/2_paths::lem::path_cut"></a>`lem::path_cut` << [5_sizes/1_rules::def::degrees](1_rules.md#5_sizes/1_rules::def::degrees), [def::path](#5_sizes/2_paths::def::path), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (Paths between pair rows).**
Suppose in [connected](#5_sizes/2_paths::lem::connected) the allowed nonsingletons are pairs and $U>T_J$. Relative to $nk$ the cost per projection test is at most $(n^2,0)$. All three colors have sizes $k$ times their respective degrees, and

$$
U d_L=T_R d_R=T_J d_J .
$$

One may follow $d_L$ down, using smaller calls when eligible. If a prime $w$ divides every such $d_L=w g$ and $1<g<w$, the ordinary and second sizes of a split over $L$ are at most

$$
U w^2g^{9.5},\qquad U w^2g^5 .
$$

When $d_L=1$ a final step of exponents at most $(1+6.1\tau,1+6\tau)$ suffices. The path calculation ends after $O(\log n)$ calls by a refinement at $a$ or an exit.

**Proof.**

Apply [projections](#5_sizes/2_paths::lem::projections) with bound $k$ in place of $n$, leaving the initial anchor $x$ outside. Dividing by $nk$ gives the stated cost. If $g>1$ use [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors) on $g$ when $w g$ is odd and prime to the characteristic. For even sizes or multiples of the characteristic the cheaper tests [orientation](../1_arithmetic/8_tournaments.md#1_arithmetic/8_tournaments::lem::orientation) and [characteristic](../1_arithmetic/4_products.md#1_arithmetic/4_products::lem::characteristic) suffice. If $d_L=1$, then $d_J=U/T_J$ is an integer strictly between one and $n^\tau$. Split over this last edge. A uniform smaller portion is impossible. Every split involves the chosen source because $J$ or its transpose lies there, as do $R,L$. $\blacksquare$
