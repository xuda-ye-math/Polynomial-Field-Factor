---
namespace: 4_relations/2_closure
imports:
  - ../1_arithmetic/1_model.md
  - ../1_arithmetic/3_reduction.md
  - ../1_arithmetic/4_products.md
  - ../3_computation/6_support.md
  - 1_prime.md
---

# Computing a coherent refinement

Let $S$ be the $n$ roots of a split query<sup>[query](../1_arithmetic/3_reduction.md#1_arithmetic/3_reduction::def::query)</sup> over $F$. Use the cost convention<sup>[cost](../3_computation/6_support.md#3_computation/6_support::def::cost)</sup>, with $w$ including the fixed outer family. We describe a calculation that works without the list of roots.

<a id="4_relations/2_closure::def::fibers"></a>`def::fibers` << [1_arithmetic/4_products::def::family](../1_arithmetic/4_products.md#1_arithmetic/4_products::def::family), [4_relations/1_prime::def::configuration](1_prime.md#4_relations/1_prime::def::configuration)

**Definition (Fibers over fixed coordinates).**
For each tuple of fixed outer coordinates, called anchors, use disjoint nonempty subsets $Y_i\subseteq S$ given by monic factors $Q_i$ over the anchor algebra. Their sizes $s_i$ are fixed, with $\sum_i s_i\le n$. A color $A$ in $Y_i\times Y_j$ is stored by its row and reverse row polynomials

$$
R_A(y,T)=\prod_{z:(y,z)\in A}(T-z),\qquad
R_A^\vee(z,T)=\prod_{y:(y,z)\in A}(T-y).
$$

The degrees $d_A,d_A^\vee$ are constant across all rows and anchors and satisfy $s_i d_A=s_j d_A^\vee$. A failure of constancy splits a fiber or an anchor. A split of either is called an exit. A split inside a color is retained as two new colors after their row and column checks.

---

<a id="4_relations/2_closure::lem::mark"></a>`lem::mark` << [def::fibers](#4_relations/2_closure::def::fibers), [3_computation/6_support::def::cost](../3_computation/6_support.md#3_computation/6_support::def::cost)

**Lemma (Restricting an indicator).**
An indicator on the two unrestricted coordinates can be imposed on the current colors at cost $(n^2,0)$ per attempt. An attempt either certifies that the indicator is a union of colors, splits a color or exits. One new color, its transpose and the two row polynomials can be stored for the same cost.

**Proof.**

Restrict the first coordinate to all $Q_i$ by a remainder tree. For each $i$ restrict the second coordinate to the row factors of the current colors from $i$. In a fixed target fiber these factors multiply to $Q_j$, so the total ranks across all cells are at most $n^2$ relative to the anchors. Use [arithmetic](../1_arithmetic/1_model.md#1_arithmetic/1_model::lem::arithmetic).

A restriction other than zero or one splits the color by [masks](../1_arithmetic/4_products.md#1_arithmetic/4_products::lem::masks) unless an earlier variable splits. Reconstruct an indicator on the full coordinates by CRT, taking zero on each complementary factor. Transpose by exchanging coordinates. In each direction apply [masks](../1_arithmetic/4_products.md#1_arithmetic/4_products::lem::masks) to form the row polynomial and check degrees. If a fiber diagonal splits, exit on that fiber. $\blacksquare$

---

<a id="4_relations/2_closure::lem::path_counts"></a>`lem::path_counts` << [def::fibers](#4_relations/2_closure::def::fibers), [3_computation/6_support::def::cost](../3_computation/6_support.md#3_computation/6_support::def::cost)

**Lemma (Integer intersection numbers).**
Suppose $A$ in $Y_i\times Y_j$ and $B$ in $Y_j\times Y_l$ are stored colors or earlier colors which have since been partitioned. Their path counts can be checked on all current colors of $Y_i\times Y_l$ at cost

$$
\bigl(s_i s_l(d_A+d_B^\vee),0\bigr)
$$

per attempt, plus $(n^2,0)$ for recording a split or an exit.

**Proof.**

For endpoints $y,z$ the exact number of intermediate vertices is

$$
\deg_T \gcd\bigl(R_A(y,T),R_B^\vee(z,T)\bigr).
$$

Indeed the two polynomials are squarefree divisors of the same $Q_j$. Expand each coefficient on $Y_i\times Y_l$ and restrict simultaneously to all target color algebras by a remainder tree. Their relative ranks sum to $s_i s_l$. A gcd in each restricted algebra now uses [tests](../1_arithmetic/4_products.md#1_arithmetic/4_products::lem::tests). A disagreement in the last coordinate splits the target color. An earlier disagreement is an exit. Otherwise store the degree, an integer even when it exceeds the characteristic. Recording uses [mark](#4_relations/2_closure::lem::mark). $\blacksquare$

---

<a id="4_relations/2_closure::prop::closure"></a>`prop::closure` << [def::fibers](#4_relations/2_closure::def::fibers), [3_computation/6_support::def::cost](../3_computation/6_support.md#3_computation/6_support::def::cost), [4_relations/1_prime::def::configuration](1_prime.md#4_relations/1_prime::def::configuration)

**Proposition (Cumulative refinement).**
For fixed anchors and fibers one may successively refine to coherence, retaining the history after additional color splits, at cumulative cost $(n^4,0)$. This includes transposition, the intersection tables and $O(n^2)$ additional binary indicators. Each extra indicator not known to split costs $(n^2,0)$ to check. Construction of external indicators is separate.

**Proof.**

1. **Generators.** Start with the full cells, mark the diagonals and check new colors as in [mark](#4_relations/2_closure::lem::mark). In each cell keep the initial color as a generator. At each binary split add only a smaller child, choosing either in a tie. Keep old generators permanently. The current colors and generators have the same integral span, since subtraction gives the other child. Test each composable ordered generator pair by [path_counts](#4_relations/2_closure::lem::path_counts). A success remains valid after every later refinement. Retry an interrupted pair after recording the split. Empty queues and closure under transpose imply coherence by bilinearity.

2. **Successful tests.** Let $c_{ij}$ be the last number of colors in a cell, before any terminal exit. Each row and column of a nonempty color is nonempty, whence $c_{ij}\le\min(s_i,s_j)$. The list $\mathcal G_{ij}$ of generators has length $c_{ij}$. Every ordered pair belongs to at most $O(\log(2n))$ selected children, since the cell portion containing that pair halves at every selection. Thus

   $$
   \sum_{A\in\mathcal G_{ij}} s_i d_A
   =\sum_{A\in\mathcal G_{ij}} s_j d_A^\vee
   =O\bigl(s_i s_j\log(2n)\bigr).
   $$

   Summing the first degree term from [path_counts](#4_relations/2_closure::lem::path_counts) over successes gives, up to logarithms,

   $$
   \sum_j\Bigl(\sum_{i,A\in\mathcal G_{ij}}s_i d_A\Bigr)
         \Bigl(\sum_l s_l c_{jl}\Bigr)
     \ \ll\ \log(2n)\sum_j n s_j\sum_l s_l^2\ \le\ n^4\log(2n).
   $$

   Reverse the two sides for the second term.

3. **Interruptions and marks.** Charge a failed test to the binary split in its target cell or to the terminal exit. The total size is bounded up to constants by

   $$
   n^3+\sum_{i,l}c_{il}(n s_i s_l+n^2)=O(n^4).
   $$

   This uses $c_{il}\le n$ and $\sum c_{il}\le n^2$. Every new color contributes its transpose as one mark. There are $O(n^2)$ nodes in all the binary trees. Failed marks cost one attempt per binary split. A mark known to separate a color is charged to the split itself.

4. **Reading the table.** For a fixed triple of cells propagate the successful counts down the target tree. In each input tree, knowing a parent and its selected child gives its other child by subtraction. Two such passes recover all current products for that triple at size $O(c_{ij}c_{jl}c_{il})$. Rebuild only after one of the three cells changes, at most $O(n)$ times per triple. Since $\sum_{i,j,l} c_{ij} c_{jl} c_{il}\le\sum_{i,j,l} s_i s_j s_l\le n^3$ and each entry has logarithmic bit length, all rebuilds together cost $\widetilde O(n^4)$. Updating the affected cell triples takes $O(n)$ indices per split. $\blacksquare$
