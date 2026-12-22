---
namespace: 5_sizes/6_counts
imports:
  - ../4_relations/1_prime.md
  - ../4_relations/4_triples.md
  - ../4_relations/5_estimates.md
  - ../4_relations/6_entry.md
  - 5_classification.md
---

# Counts modulo a missing factor

Assume a common list as in [common_sizes](5_classification.md#5_sizes/5_classification::prop::common_sizes). We first use the integral counts in all the cells. Modular reductions in this module concern these integers only.

<a id="5_sizes/6_counts::def::list"></a>`def::list` << [5_sizes/5_classification::def::families](5_classification.md#5_sizes/5_classification::def::families), [4_relations/5_estimates::def::counts](../4_relations/5_estimates.md#4_relations/5_estimates::def::counts)

**Definition (Indices).**
Write $\mathcal P$ for the three or four primes of type I or III, or the three integers $p,v,Q$ of type II. In every case put

$$
P=\prod_{s\in\mathcal P}s,\qquad T_s=P/s .
$$

The indices are pairwise coprime, and the $T_s$ are all the nonsingleton sizes. A row of size $T_s$ has index $s$.

---

<a id="5_sizes/6_counts::lem::unique"></a>`lem::unique` << [def::list](#5_sizes/6_counts::def::list)

**Lemma (Representations).**
Every nonnegative integer at most $n$ has at most one representation as a nonnegative integral combination of the $T_s$. Write

$$
k-1=\sum_s u_sT_s,\qquad k=\sum_s v_sT_s,\qquad d_s=v_s-u_s .
$$

These two representations exist and satisfy

$$
\sum_s d_sT_s=1,\qquad d_sT_s\equiv1\bmod s.
$$

In particular no $d_s$ is zero, and both signs occur. Each cell between matched colors has $u_s$ nonsingleton rows of index $s$ and each other cell has $v_s$.

**Proof.**

If there are $h$ indices, $P^{h-1}=\prod_s T_s$. For $h=3$ use $T_s>G$ and $\gamma>2/3$. For $h=4$ use $T_s>64n^{6/7}$ by [families](5_classification.md#5_sizes/5_classification::def::families). Both give $P>n$. Each coefficient is less than the corresponding $s$. Reduce modulo $s$ to recover it. Matched cells have one singleton including the diagonal and unmatched ones have none. Both occur by [matching_blocks](../4_relations/4_triples.md#4_relations/4_triples::lem::matching_blocks). Subtraction gives the identities and the signs since every $T_s>1$. $\blacksquare$

---

<a id="5_sizes/6_counts::def::vectors"></a>`def::vectors` << [def::list](#5_sizes/6_counts::def::list)

**Definition (Counts by the third edge).**
For a fixed $s$ abbreviate $T_s,u_s,v_s,d_s$ by $T,u,v,d$. Write $Z_{ab}(j)$ for the number of rows of size $T$ in cell $(a,b)$ with third edge color $j$. Write $E_{ab}(j)$ for the count of nondiagonal singleton rows there, and $X_a=Z_{aa}$. Then

$$
q_j(a,b)=E_{ab}(j)+\sum_{s\in\mathcal P}T_s Z_{ab,s}(j)
$$

with the index restored in the summation. For distinct matched $a,b$ the vector $E_{ab}$ is a coordinate vector. Otherwise it is zero.

---

<a id="5_sizes/6_counts::lem::count_symmetry"></a>`lem::count_symmetry` << [def::vectors](#5_sizes/6_counts::def::vectors)

**Lemma (Symmetries).**
One has

$$
X_a(j)=X_a(j^*)=X_{a^*}(j),\qquad
\sum_j X_a(j)=\sum_a X_a(j)=u ,
$$

$$
X_a(j)\le v,\qquad X_a(j)+X_j(a)\le v
\quad\text{if }j\ne a,\ j\not\sim a^* ,
$$

where the first inequality holds for all $a,j$. Moreover $v>0$ and every prime divisor of $s$ is prime to $k$.

**Proof.**

Exchanging the last two vertices gives the first symmetry. For the second use $A_a^\top A_a=A_a A_a^\top$ and [unique](#5_sizes/6_counts::lem::unique). The row sum is immediate. For the column sum, [mixing](../4_relations/1_prime.md#4_relations/1_prime::lem::mixing) gives $\sum_a q_j(a,a)=k-1$, so uniqueness applies again.

Changing the center of a triple gives $X_a(j)=Z_{a^*j}(a)$ and $X_j(a)=Z_{a^*j}(j)$. For the second identity start with $X_{j^*}(a^*)$ and exchange the last two vertices after changing center. This proves the sum inequality by counting two distinct coordinates in an unmatched cell. At least one of $j,j^*$ is not matched to $a^*$ by [matching_blocks](../4_relations/4_triples.md#4_relations/4_triples::lem::matching_blocks). Thus $X_a(j)\le v$ also without the restrictions.

If $v=0$ then $u=0$, contrary to [unique](#5_sizes/6_counts::lem::unique). For a prime index $s$, $k\equiv vT\bmod s$ with $0<v<s$. For a prime $q\mid Q$ in type II, if $q\mid k$ then $q>n^{0.41}$ by [large](../4_relations/6_entry.md#4_relations/6_entry::def::large). But $0<v_Q\le n/T_Q<n^\tau$ since $T_Q>G$. This contradicts $q\mid v_Q$. $\blacksquare$

---

<a id="5_sizes/6_counts::lem::trace_rank"></a>`lem::trace_rank` << [4_relations/1_prime::def::configuration](../4_relations/1_prime.md#4_relations/1_prime::def::configuration)

**Lemma (Rank inequality for two fibers).**
Let two fibers have equal size $k$ prime to a prime $l$. In each of their four cells count the colors of valency prime to $l$, including the diagonals. If the two internal counts are $h,h'$ and the cross count is $j$, then $j^2\le hh'$.

**Proof.**

1. **Trace.** Take the color algebra on these two fibers over the algebraic closure of $\mathbb F_l$. On basis matrices the pairing $\operatorname{tr}(A_R A_S^\top)$ has entries $\mathbf1_{R=S} k t_R$. Thus the radical of $(U,V)\mapsto\operatorname{tr}(UV)$ is exactly the span of the discarded colors. It is a two-sided ideal by cyclicity.

2. **Quotient.** Take a composition series of the point module. Trace is the sum of traces on its simple factors. On representatives $V_i$ of the distinct simple factors, the image algebra is the product of the full matrix algebras.

   To see this, in $\bigoplus_i V_i^{\dim V_i}$ take the vector whose entries in the copies of $V_i$ are a basis. The submodule it generates is everything. Otherwise the quotient has a simple quotient, necessarily some $V_i$. A map to it is a scalar combination of the projections to that factor, since a nonzero map of simples is invertible and any endomorphism has an eigenvalue. Such a nonzero map cannot kill the basis vector tuple. This proves simultaneous arbitrary action on those bases.

   On this product trace is the sum of the ordinary matrix traces weighted by the multiplicities. Each matrix trace pairing is nondegenerate. Hence the quotient by the trace radical is the product of precisely the factors whose multiplicity is nonzero in the field.

3. **Corners.** In this quotient let $r_i,r'_i$ be the ranks in factor $i$ of the two fiber idempotents. The dimensions of the two diagonal corners and the cross corner are $\sum r_i^2,\sum (r'_i)^2,\sum r_i r'_i$. By step 1 these are $h,h',j$. Apply Cauchy–Schwarz. $\blacksquare$

---

<a id="5_sizes/6_counts::lem::signs"></a>`lem::signs` << [def::vectors](#5_sizes/6_counts::def::vectors)

**Lemma (Positive coefficients).**
Each $d_s$ is at most one.

**Proof.**

Take a prime divisor $l$ of $s$. It does not divide $k$ by [count_symmetry](#5_sizes/6_counts::lem::count_symmetry). Of the nonsingletons it retains precisely those of index $s$. Use [trace_rank](#5_sizes/6_counts::lem::trace_rank) on $a,a^*$. The diagonal dimensions are $1+u$ and the cross dimension is $v$, so $v\le1+u$. $\blacksquare$
