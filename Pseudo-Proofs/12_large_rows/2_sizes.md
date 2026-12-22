---
namespace: 12_large_rows/2_sizes
imports:
  - ../4_relations/6_entry.md
  - ../6_four_points/2_rows.md
  - ../8_prime_indices/3_counts.md
  - ../11_small/3_transfer.md
  - 1_bounds.md
---

# Small and large nonmultiples

Fix the cell from $C$ to $D$. Use [large_rows](1_bounds.md#12_large_rows/1_bounds::def::large_rows) only on rows starting at one of these two sets. The opposite endpoint of a partner cell will not need its own list of extra primes.

<a id="12_large_rows/2_sizes::lem::large_list"></a>`lem::large_list` << [12_large_rows/1_bounds::def::large_rows](1_bounds.md#12_large_rows/1_bounds::def::large_rows), [8_prime_indices/3_counts::def::coefficients](../8_prime_indices/3_counts.md#8_prime_indices/3_counts::def::coefficients), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (The two extra primes).**
At $C$ and at $D$ consider every cell to another set of the same index or to itself. Leave out all matchings and the diagonal. Each nonmultiple has degree $Nd$ and in each cell

$$
\sum_{\text{small}}d\le n^{D_0}.
$$

In the partner and internal cells at these two sources we can require $d=1$ on small rows. If a large row occurs, exactly two different extra primes $v_1<v_2$ occur in the fixed main cell. Then $V=v_1v_2$ divides every large coefficient $d$.

**Proof.**

1. **Missing divisors.** At a source of index $q$, if a nonmultiple of degree $w$ misses $p=r$ or $s$, compare it with a row $qpv$ as in [transferred](../11_small/3_transfer.md#11_small/3_transfer::prop::transferred). By [short_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::short_rows) and [large_bounds](1_bounds.md#12_large_rows/1_bounds::lem::large_bounds),

   $$
   n\ge w q p/v\ge w p^2>n
   $$

   since $w>\sqrt n$ and $R>0.251$. Thus $w=Nd$.

   If $v\nmid d$ then $\gcd(Nd,qpv)=p$. Summing [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows) for all rows in one cell missing $v$ gives

   $$
   q p_* v\sum_{v\nmid d}d\le n .
   $$

   Here $x>S+\beta$ since a parameter belonging to $s$ occurs. Hence every summand is small, and every small $d$ misses every $v$ by $D_0<\beta$. This gives the sum bound.

2. **Cuts.** In the four specified cells cut a small $Nd$ with $d>1$ using [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors) on $d$, since $d<r$. The number of strict refinements is bounded by $O(n^{1-\kappa})$ by [short_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::short_rows). Both exponents are at most

   $$
   1+2(1-2\beta)+7.5D_0+1-\kappa<3.88 .
   $$

3. **Large rows.** A large coefficient contains all the extra primes. There are at least two by the gcd in [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows), and three would give degree greater than $n^{U+3\beta}>n$. $\blacksquare$

---

<a id="12_large_rows/2_sizes::lem::multiple"></a>`lem::multiple` << [12_large_rows/1_bounds::def::large_rows](1_bounds.md#12_large_rows/1_bounds::def::large_rows)

**Lemma (A multiple at the same source).**
Let $X$ be $C$ or $D$ with index $q$, $qN>n$. If a large nonmultiple occurs at $X$ in the preceding cells, every nondiagonal row there with degree divisible by $q$ has degree of the form

$$
q p v_i e,\qquad p\in\{r,s\},\quad i\in\{1,2\},\quad e\le n^{D_0} .
$$

**Proof.**

Write $w$ for the cofactor of $q$ and $t'$ for the large degree. Then [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows) gives

$$
q t'/\gcd(t',w)\le qwt'/\gcd(t',w)^2\le n .
$$

By [large_list](#12_large_rows/2_sizes::lem::large_list), $NV\mid t'$. Missing both $r,s$ contradicts $qN>n$, and $w<N$ rules out containing both. Missing both extra primes now contradicts $qrV>n$ by [large_bounds](1_bounds.md#12_large_rows/1_bounds::lem::large_bounds). Finally $\log_n e\le1-x-R-\beta\le D_0$ since $x>S+\beta$. $\blacksquare$
