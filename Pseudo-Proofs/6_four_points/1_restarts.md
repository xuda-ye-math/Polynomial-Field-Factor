---
namespace: 6_four_points/1_restarts
imports:
  - ../1_arithmetic/1_model.md
  - ../1_arithmetic/5_powers.md
  - ../3_computation/10_splitting.md
  - ../4_relations/2_closure.md
  - ../4_relations/3_permutations.md
  - ../4_relations/4_triples.md
  - ../4_relations/6_entry.md
  - ../5_sizes/5_classification.md
  - ../5_sizes/6_counts.md
  - ../5_sizes/7_moments.md
---

# Refining the rows over one edge

Fix a single global color $i$ until the global colors change. In the two-color case take it to be the forward direction. Keep the common list of [alternatives](../5_sizes/7_moments.md#5_sizes/7_moments::prop::alternatives) whenever it holds, and otherwise restore it by [common_sizes](../5_sizes/5_classification.md#5_sizes/5_classification::prop::common_sizes).

<a id="6_four_points/1_restarts::def::stage"></a>`def::stage` << [5_sizes/6_counts::def::list](../5_sizes/6_counts.md#5_sizes/6_counts::def::list), [5_sizes/5_classification::def::families](../5_sizes/5_classification.md#5_sizes/5_classification::def::families), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Definition (Refinement at a fixed edge).**
Let $(X,Y)$ vary over $E_i$. A stage starts with one of the common lists. Use its nonsingleton rows over $(X,Y)$ as the fibers of a coherent configuration. To distinguish the levels, call these fibers **sets** and their ordered products **cells**. A row now refers to a color of this configuration from a point $Z$ in a specified source set. Its size is the number of choices for the fourth point. The diagonal is excluded when discussing rows.

An exit from a stage means splitting a set, the global edge, $S$ or an earlier variable. After splitting a set, restore the triple calculation while retaining the split. The local budget for a stage is $(4.1,4)$ in exponents before multiplying by $nk$.

---

<a id="6_four_points/1_restarts::lem::three_changes"></a>`lem::three_changes` << [def::stage](#6_four_points/1_restarts::def::stage)

**Lemma (Repeated lists).**
While the global colors stay fixed, the number of stages that end by an exit is $O(m\log^2 n)$. This bound holds if the two kinds of lists alternate.

**Proof.**

Count consecutive appearances of each kind separately. Between two appearances there is a genuine refinement on the fixed edge color. Once a singleton is created it persists. A new singleton occurs in at most $m$ transitions per kind by [matching_blocks](../4_relations/4_triples.md#4_relations/4_triples::lem::matching_blocks). On every other stretch the old sizes are nonnegative integral combinations of the new, and at least one row splits.

1. **Three prime indices.** If two sizes persist the three primes are unchanged and [unique](../5_sizes/6_counts.md#5_sizes/6_counts::lem::unique) precludes a split. If no size persists, the minimum decreases by at least a factor two. If only $ab$ persists, write $c,c'$ for the third primes. In an expression for $ac$ the coefficient of $bc'$ is zero by reduction modulo $a$ and the coefficient bound from [unique](../5_sizes/6_counts.md#5_sizes/6_counts::lem::unique). Likewise for $bc$. Hence

   $$
   c=A b+B c'=C a+D c',\qquad B,D\ge1 .
   $$

   Positivity follows since $c$ is prime and different from both $a,b$. If $B=D=1$ then $ab\mid c-c'$. Yet every prime in either list is at most $n/\sqrt G$, since the product of the two smaller primes exceeds $G$. Since $1-\gamma/2<\gamma$, this is impossible. Thus $abc'\le abc/2$.

2. **One composite index.** This list has $m=2$, hence no new singleton. Its smallest size is $pv$. In its representation by $p'v',p'Q',v'Q'$, both larger sizes cannot occur, as their sum exceeds $2Q'\sqrt{p'v'}>n^{2\beta+\gamma/2}>n^{2\rho}$. If just one larger size occurs, say $p'Q'$, all terms are divisible by $p'$. Then $p'$ equals one of $p,v$ and $Q'$ is larger than the other, again impossible. A changed minimum therefore at least halves.

   With unchanged minimum use the same $p,v$. Expressing $pQ,vQ$ and reducing modulo $p,v$, respectively, gives

   $$
   Q=A v+B Q'=C p+D Q',\qquad B,D\ge1 .
   $$

   This time positivity uses coprimality. If $B=D=1$, then $pv\mid Q-Q'$ and $Q,Q'<n^{0.705}<pv$. Equality precludes any split. Otherwise $Q'\le Q/2$.

The minimum never increases on a stretch without new singletons. Between its halvings the product of the three indices at least halves at every transition. Both quantities are polynomially bounded in $n$, giving the asserted count. $\blacksquare$

---

<a id="6_four_points/1_restarts::lem::stage_cost"></a>`lem::stage_cost` << [def::stage](#6_four_points/1_restarts::def::stage), [4_relations/3_permutations::def::tuple](../4_relations/3_permutations.md#4_relations/3_permutations::def::tuple), [1_arithmetic/5_powers::def::primary](../1_arithmetic/5_powers.md#1_arithmetic/5_powers::def::primary), [1_arithmetic/1_model::as::RH](../1_arithmetic/1_model.md#1_arithmetic/1_model::as::RH), [3_computation/10_splitting::def::avoidance_grid](../3_computation/10_splitting.md#3_computation/10_splitting::def::avoidance_grid)

**Lemma (Maintenance and matchings).**
Within the local budget maintain coherence, the global edge restrictions, odd degrees prime to the characteristic, and the triple colors on every choice of three among the four positions. Each index $s$ admits two designated sets of size $T_s$ related by a nonidentity coordinate permutation of the triple. In the two-color case any chosen set can serve as the first. A nondiagonal matching within a set or a matching between such partners gives an exit. Between two other sets of equal size one may retain at most one matching. A permutation used to exit is charged separately, at total exponents $(6,5)$ over all stages.

**Proof.**

1. **Implementation.** Use [closure](../4_relations/2_closure.md#4_relations/2_closure::prop::closure) with anchors $X,Y$. The two additional triple faces are imposed by marking each triple color indicator with one unused coordinate. Lift and permute in the unrestricted algebra on four coordinates, restricting $(X,Y)$ to $E_i$.

   More economically, reduce the two anchor axes first. For a fixed $i$, the other two axes then have size $n^2$ and marking an already restricted indicator costs $(n^2,0)$ relative to $nk$, by [mark](../4_relations/2_closure.md#4_relations/2_closure::lem::mark). There are $O(mn)$ indicators by [common_sizes](../5_sizes/5_classification.md#5_sizes/5_classification::prop::common_sizes). Even the unrestricted cost $n^4$ per indicator fits after division by $nk$, since $m^2 n^3=O(n^4)$.

   Degree tests are paid as in [upkeep](../4_relations/4_triples.md#4_relations/4_triples::lem::upkeep), at sizes $(n^4,n^4)$ relative to $nk$.

2. **Partners.** Take a triple from cell $(i,i^*)$ of index $s$, possible since $v_s>0$ by [count_symmetry](../5_sizes/6_counts.md#5_sizes/6_counts::lem::count_symmetry). Its rotation $(X,Y,Z)\mapsto(Z,X,Y)$ still starts with color $i$ and is a different triple color by [upkeep](../4_relations/4_triples.md#4_relations/4_triples::lem::upkeep). With two colors, any triple has three forward ordered edges giving three distinct choices in its coordinate orbit. Select a partner from those choices.

3. **Exit.** A matching between partners composed with the inverse coordinate permutation is fixed-point free on one of the triple colors. Indeed the matching preserves both initial endpoints, while a nonidentity coordinate permutation of distinct entries cannot preserve both. Internally compare a matching with the identity, and for two matchings compare one with the other. Use linear row factors and substitutions to read the images. In [permutation](../4_relations/3_permutations.md#4_relations/3_permutations::lem::permutation), $N=nkT_s\le n^3/m$ and every prime divisor is at most $n$. The output is a split of a set or of an earlier variable. The cost per exit is

   $$
   (N^2+n^3 N,n^2 N).
   $$

   Summation by [three_changes](#6_four_points/1_restarts::lem::three_changes) gives the claimed separate bound. $\blacksquare$
