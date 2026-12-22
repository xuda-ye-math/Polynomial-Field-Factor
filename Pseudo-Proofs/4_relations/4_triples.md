---
namespace: 4_relations/4_triples
imports:
  - ../1_arithmetic/1_model.md
  - ../1_arithmetic/4_products.md
  - ../1_arithmetic/5_powers.md
  - ../1_arithmetic/6_fields.md
  - ../1_arithmetic/8_tournaments.md
  - ../3_computation/6_support.md
  - ../3_computation/10_splitting.md
  - 1_prime.md
  - 2_closure.md
  - 3_permutations.md
---

# Edge colors and triple colors

Let $S$ have odd prime size $n\le r$. Start with a tournament<sup>[tournament](../1_arithmetic/8_tournaments.md#1_arithmetic/8_tournaments::def::tournament)</sup> on $S$. We use the table of [field_table](../1_arithmetic/6_fields.md#1_arithmetic/6_fields::lem::field_table) and the large-grid condition<sup>[avoidance_grid](../3_computation/10_splitting.md#3_computation/10_splitting::def::avoidance_grid)</sup>. All costs exclude any family preceding $S$.

<a id="4_relations/4_triples::def::triples"></a>`def::triples` << [4_relations/1_prime::def::scheme](1_prime.md#4_relations/1_prime::def::scheme), [4_relations/2_closure::def::fibers](2_closure.md#4_relations/2_closure::def::fibers), [3_computation/6_support::def::cost](../3_computation/6_support.md#3_computation/6_support::def::cost)

**Definition (Two refinements).**
The global colors form an oriented homogeneous configuration on $S$. For a nonidentity global color $a$ write

$$
E_a=\{(x,y)\in S^2:(x,y)\text{ has color }a\},\qquad
Y_a(x)=\{y:(x,y)\in E_a\}.
$$

By [prime_order](1_prime.md#4_relations/1_prime::prop::prime_order), $|Y_a(x)|=k$ and $n=mk+1$. With $x$ as anchor in [fibers](2_closure.md#4_relations/2_closure::def::fibers), form a coherent configuration on the fibers $Y_a(x)$. A triple color is one of its nondiagonal relations, viewed as a set of distinct triples $(x,y,z)$ for all $x$. Require the three ordered edge colors to be fixed on it and coordinate permutations to take it to a triple color. For $R$ over $E_a$, write $R(x,y)$ for its set of third coordinates. Each coordinate permutation of $R$ has constant row degree over its first edge. Counting triples over the $nk$ possible edges gives the same degree $t_R=|R|/(nk)$ for every projection.

---

<a id="4_relations/4_triples::lem::upkeep"></a>`lem::upkeep` << [def::triples](#4_relations/4_triples::def::triples), [3_computation/6_support::def::cost](../3_computation/6_support.md#3_computation/6_support::def::cost), [4_relations/3_permutations::def::tuple](3_permutations.md#4_relations/3_permutations::def::tuple), [1_arithmetic/5_powers::def::primary](../1_arithmetic/5_powers.md#1_arithmetic/5_powers::def::primary), [3_computation/10_splitting::def::avoidance_grid](../3_computation/10_splitting.md#3_computation/10_splitting::def::avoidance_grid), [1_arithmetic/1_model::as::RH](../1_arithmetic/1_model.md#1_arithmetic/1_model::as::RH)

**Lemma (Refinement with fixed global colors).**
The initial global closure costs $(n^4,0)$ plus $(n^4,n^4)$ for the degree tests. Without a split of $S$, the global partition changes strictly between successive completed closures only $O(\log(2n))$ times. Between such changes one can maintain the triple refinement at cumulative cost $(n^5,n^5)$, including the following two requirements.

1. The valency $k$ and every triple degree $t_R$ are odd and prime to $p$.
2. No nonidentity permutation of the coordinates fixes a triple color.

**Proof.**

1. **Degree tests and closures.** Apply [closure](2_closure.md#4_relations/2_closure::prop::closure) first with one fiber and no new anchors, then with anchor $x$ and all fibers $Y_a(x)$. A split of $Y_a(x)$ is a global edge refinement and a split of the anchor splits $S$. By [prime_order](1_prime.md#4_relations/1_prime::prop::prime_order) each strict homogeneous change at the global level at least halves $k$.

   Add restrictions of the global colors to each endpoint pair. For every new triple color add the indicators of its six permutations by exchanging axes in the full three-variable algebra. Since the inverses also preserve unions, these permutations take single colors to single colors. There are $O(n^2)$ such marks.

   Record the target colors on success. If the source remains a single color up to a closed state, its image must then still be one color, so the saved target gives its image without another scan.

   In any fixed fiber closure one can test even rows by [orientation](../1_arithmetic/8_tournaments.md#1_arithmetic/8_tournaments::lem::orientation) and rows of size divisible by $p$ by [characteristic](../1_arithmetic/4_products.md#1_arithmetic/4_products::lem::characteristic). Each such test splits the row or exits. In cell $(i,j)$ the cost per new color on either axis is bounded in both entries by $O(s_i s_j(s_i+s_j))$ relative to the anchors. The number of colors ever created there is at most $2\min(s_i,s_j)$. Summing costs at most $O(n^4)$ per entry relative to the anchors. For global colors the same tests can be run as the colors appear.

2. **Permutations.** A transposition cannot preserve a triple color since it reverses an oriented edge. If a cyclic rotation preserves it, apply [permutation](3_permutations.md#4_relations/3_permutations::lem::permutation) on that color with known cycle length three and $N=nkt_R$. Read the coordinate images directly by permutation and monic reduction. A distinction splits this color, an edge color or $S$. At most $O(n^2)$ such attempts, each with both sizes $O(n^3)$, fit the bound. A distinction in this proof always gives a genuine refinement, so the old generators and checks in [closure](2_closure.md#4_relations/2_closure::prop::closure) remain available. $\blacksquare$

---

<a id="4_relations/4_triples::def::matching"></a>`def::matching` << [def::triples](#4_relations/4_triples::def::triples)

**Definition (Matching).**
A relation of valency one between $Y_a(x)$ and $Y_b(x)$ is a matching. Include the identity on each fiber. All fibers have size $k$, so each matching is a bijection on every anchor. Write $a\sim b$ when a matching exists.

---

<a id="4_relations/4_triples::lem::matching_blocks"></a>`lem::matching_blocks` << [def::triples](#4_relations/4_triples::def::triples), [def::matching](#4_relations/4_triples::def::matching), [4_relations/3_permutations::def::tuple](3_permutations.md#4_relations/3_permutations::def::tuple), [1_arithmetic/5_powers::def::primary](../1_arithmetic/5_powers.md#1_arithmetic/5_powers::def::primary), [3_computation/6_support::def::cost](../3_computation/6_support.md#3_computation/6_support::def::cost), [3_computation/10_splitting::def::avoidance_grid](../3_computation/10_splitting.md#3_computation/10_splitting::def::avoidance_grid), [1_arithmetic/1_model::as::RH](../1_arithmetic/1_model.md#1_arithmetic/1_model::as::RH)

**Lemma (Blocks from matchings).**
At cost $(n^6,n^5)$ one can obtain a global refinement or a split of $S$, or ensure that each matching is unique between its two fibers, $\sim$ is an equivalence relation and every class of $w$ colors satisfies

$$
w(w+1)\le m,\qquad a\not\sim a^*.
$$

The permutation cost is paid only if it gives global progress.

**Proof.**

1. **Uniqueness.** Two matchings between the same fibers differ by a fixed-point-free permutation on $E_a$. This includes comparing an internal matching to the identity. Use [permutation](3_permutations.md#4_relations/3_permutations::lem::permutation), whose variable split here is a global refinement or a split of $S$. Otherwise the matchings are unique. Their inverses are matchings by transposition. Their compositions are matchings since their matrices have products of row sum one in the color algebra. Write the bijections as $\phi_{ab,x}$.

2. **Changing the center.** For $(x,y)\in E_a$ form

   $$
   B(x,y)=\{x\}\cup\{\phi_{ab,x}(y):b\sim a\}.
   $$

   It has $w+1$ elements, and replacing $y$ by any other element of $B(x,y)\setminus\{x\}$ preserves it by composition. For $z$ in the block different from $x,y$, the matching triple $(x,y,z)$ remains a matching triple on exchanging $x,y$ by [triples](#4_relations/4_triples::def::triples). Thus $B(x,y)\subseteq B(y,x)$ and the reverse inclusion follows in the same way. Each ordered pair of distinct elements of the block therefore determines the same block.

3. **Distinct positions.** Label the positions by $0$ for $x$ and $b$ for the image in $Y_b(x)$. Each ordered pair of distinct positions gives a fixed global color $c$. For two nonzero positions this follows from the edge information on their matching. The induced map $E_a\to E_c$ is a bijection. Move the second endpoint first by the matching to the first indicated nonzero position, complete by the matching to the other position, then project the resulting triple. That projection is one-to-one onto $E_c$. Pairs involving zero use a single matching and possibly reversal.

   Repetition of a color on two different ordered position pairs gives, by composing one such bijection with the inverse of the other, a fixed-point-free permutation on an edge color. In the absence of that exit all $w(w+1)$ colors are distinct. In particular $a^*\sim a$ would repeat the edge from position $a$ back to zero.

4. **Cost.** Check the position colors and the matching conditions on the color and permutation tables first. Per closed state, comparing all positions of each type takes $O(m^3)$ table work by recording the first occurrence of each color. Even $O(n^2)$ such checks are affordable. For a detected repetition read the coordinate images from monic linear factors. The inverse uses the corresponding permuted triple color. A bounded number of substitutions suffices. In [permutation](3_permutations.md#4_relations/3_permutations::lem::permutation) we have $N=nk\le n^2$ and $l\le n$, which fits both bounds. $\blacksquare$
