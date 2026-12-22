---
namespace: 12_large_rows/4_support
imports:
  - ../4_relations/6_entry.md
  - ../5_sizes/2_paths.md
  - ../8_prime_indices/4_products.md
  - 1_bounds.md
  - 2_sizes.md
  - 3_choice.md
---

# Paths of two rows of degree $N$

Keep the conclusions of [large_list](2_sizes.md#12_large_rows/2_sizes::lem::large_list) and use the starting set $X$ of [first_range](3_choice.md#12_large_rows/3_choice::lem::first_range) or [second_range](3_choice.md#12_large_rows/3_choice::lem::second_range).

<a id="12_large_rows/4_support::lem::next_target"></a>`lem::next_target` << [12_large_rows/3_choice::def::start](3_choice.md#12_large_rows/3_choice::def::start), [5_sizes/2_paths::def::path](../5_sizes/2_paths.md#5_sizes/2_paths::def::path)

**Lemma (Obtaining a target).**
There is a path starting at $X$ with both successive degrees $N$, ending in a target $B$ from $X$ to $X$ or $X'$ whose degree $t_B$ is large in the sense of [large_rows](1_bounds.md#12_large_rows/1_bounds::def::large_rows) or is a multiple of $q$. Every uniform portion satisfies

$$
t_B d_B=N d_1=N d_2\le N^2
$$

with $d_1,d_2$ the numbers of completions over the successive edges.

**Proof.**

Use walks from $X$ along $K$ and its transpose alternately. The even-walk classes in $X$ are unions of rows, all of the same size, as in [connected](../5_sizes/2_paths.md#5_sizes/2_paths::lem::connected). They have size at least $N$, so [start](3_choice.md#12_large_rows/3_choice::def::start) implies that every point of $X$ can be reached. If all the products starting at $X$ only reached the diagonal and small rows, then by [large_list](2_sizes.md#12_large_rows/2_sizes::lem::large_list)

$$
|X|-1\le n^{U+D_0}=n^{1-2\beta},
$$

contrary to $T\ge u>0.8907$.

At a first step reaching another color, some preceding color followed by $K$ or $K^\top$ reaches that target. The preceding color is small, since the diagonal followed by $K$ gives only $K$. This gives the path. The first and target colors start at $X$. The last step is $K$ or $K^\top$, of degree $N$ either way. Use [projections](../5_sizes/2_paths.md#5_sizes/2_paths::lem::projections) for the counts. $\blacksquare$

---

<a id="12_large_rows/4_support::lem::follow_target"></a>`lem::follow_target` << [12_large_rows/3_choice::def::start](3_choice.md#12_large_rows/3_choice::def::start), [5_sizes/2_paths::def::path](../5_sizes/2_paths.md#5_sizes/2_paths::def::path), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (Persistence of the two steps).**
For each fixed $J$ the following rule needs only a power of $\log n$ calls. Find a path as in [next_target](#12_large_rows/4_support::lem::next_target). At each step either cut $B$ directly or cut the completions over one of the three projections of degree greater than one. Keep a smaller uniform portion as long as possible in the latter case. After any true refinement first restore the preceding conditions.

**Proof.**

1. **Colors.** Compare returns with the same choice of $X$. All relevant cells have matching exits. By [large_list](2_sizes.md#12_large_rows/2_sizes::lem::large_list) and $qN>n$, no descendants of one color in either of the two cells from $X$ to $X,X'$ can mix multiples of $q$ with nonmultiples. Indeed if the old degree is divisible by $q$, the sum of the new nonmultiples is divisible by $qN$. If the old degree is divisible by $N$, the sum of the multiples is divisible by $qN$. Thus both path edges persist, using transposition if needed. A true refinement in the path must split $B$. All its descendants stay in the support of the product of the same two edges by coherence.

2. **Sizes.** For a multiple of $q$ continue with its smallest descendant. A large nonmultiple has a large descendant, since its coefficient exceeds $n^{D_0}$ and this bounds the sum of all the small coefficients by [large_list](2_sizes.md#12_large_rows/2_sizes::lem::large_list). Compare the old and new pairs of extra primes in $C,D$. If these pairs share a prime, it divides the sum of the new small coefficients within $B$, since it divides the old coefficient and all new large ones. The sum is less than that prime by [large_list](2_sizes.md#12_large_rows/2_sizes::lem::large_list), so all descendants are large. Again take the smallest. In both cases the degree at least halves.

   If the pairs are disjoint, allow a fresh choice of path. Every old parameter $pv_i$ partitions into parameters of the same kind by [tail](../8_prime_indices/4_products.md#8_prime_indices/4_products::lem::tail). Thus each old extra prime is a sum of at least two new ones. The least extra prime at least halves, and on all other returns it cannot increase. This argument is used on the subsequence with large targets. No pair is needed while following multiples of $q$.

3. **Calls.** Keep separate histories for each choice of $X$. There are $O(\log n)$ changes halving the least extra prime. Between changes one has $O(\log n)$ target halvings and within each attempt $O(\log n)$ halvings of the path portion in [projections](../5_sizes/2_paths.md#5_sizes/2_paths::lem::projections). This gives $O(\log^3 n)$ calls per fixed $J$. Searching on the intersection table for a path and working with the indicators as in [projections](../5_sizes/2_paths.md#5_sizes/2_paths::lem::projections) fit the local budget. $\blacksquare$
