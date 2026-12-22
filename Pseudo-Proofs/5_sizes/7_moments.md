---
namespace: 5_sizes/7_moments
imports:
  - ../4_relations/4_triples.md
  - ../4_relations/5_estimates.md
  - 1_rules.md
  - 5_classification.md
  - 6_counts.md
---

# Restrictions on the signs

Retain the notation of [vectors](6_counts.md#5_sizes/6_counts::def::vectors). A negative coefficient limits the size of a row when there are at least four global colors. With two colors we use parity instead.

<a id="5_sizes/7_moments::lem::negative"></a>`lem::negative` << [5_sizes/6_counts::def::vectors](6_counts.md#5_sizes/6_counts::def::vectors)

**Lemma (Second moment).**
Let $m\ge4$ and $s$ be a prime index with $d_s<0$. Then

$$
sT_s^2\le2k^2 .
$$

**Proof.**

1. **Lifting the congruence.** Suppose $sT^2>2k^2$. For $a\ne b$ put $W_{ab}=Z_{ab}+dE_{ab}$ and let $q(a,b)$ denote the vector of counts<sup>[counts](../4_relations/5_estimates.md#4_relations/5_estimates::def::counts)</sup>. By commutation and the Frobenius inner product,

   $$
   \|q(a,b)\|^2=k+\langle q(a,a),q(b,b)\rangle .
   $$

   Indeed compute $\operatorname{tr}(A_b^\top A_a A_a^\top A_b)/(nk)$ first as a squared norm and then with the two internal products paired. Multiply by $d^2$ and reduce modulo $s$, using [unique](6_counts.md#5_sizes/6_counts::lem::unique) and $k\equiv vT$. This gives

   $$
   \|W_{ab}\|^2\equiv dv+\langle X_a,X_b\rangle\bmod s .
   $$

   An unmatched cell has $\|W_{ab}\|^2\le v^2$. A matched cell has $\|W_{ab}\|^2\le u^2+d^2$ since $d<0$. The difference of the displayed sides lies between $-u^2$ and $u^2+d^2-dv\le2u^2$. Since $2u^2\le2k^2/T^2<s$, the congruence is equality.

2. **Summing the rows.** Every $W_{ab}$ has coordinate sum $v$. Sum the equality over $b\ne a$ and apply [count_symmetry](6_counts.md#5_sizes/6_counts::lem::count_symmetry) and Cauchy–Schwarz to obtain

   $$
   \frac{m-1}{m}v^2\le \sum_{b\ne a}\|W_{ab}\|^2
      =(m-1)dv+u^2-\|X_a\|^2
      \le (m-1)dv+\frac{m-1}{m}u^2 .
   $$

   This forces $0\le d((m-2)v+d)$, hence $u\ge(m-1)v$.

3. **Deficits.** Set $D_{aj}=v-X_a(j)$. These are nonnegative and each row sums to at most $v$. Whenever $j\ne a$ and $j\not\sim a^*$, we have $D_{aj}+D_{ja}\ge v$. For fixed $a$ the number of such $j$ is $m-1-w$, where $w$ is the class size of $a^*$. This is at least two by [matching_blocks](../4_relations/4_triples.md#4_relations/4_triples::lem::matching_blocks) and $m\ge4$. Therefore

   $$
   2mv\le\sum_{a,j:\ j\ne a,\ j\not\sim a^*}(D_{aj}+D_{ja})\le2mv .
   $$

   Equality gives $u=(m-1)v$, hence equality also in step 2. Every $X_a(j)$ is $u/m$. On the indicated pairs the sum of the two coordinates is $2(m-1)v/m>v$ since $v>0$, contrary to [count_symmetry](6_counts.md#5_sizes/6_counts::lem::count_symmetry). $\blacksquare$

---

<a id="5_sizes/7_moments::def::two"></a>`def::two` << [5_sizes/6_counts::def::list](6_counts.md#5_sizes/6_counts::def::list)

**Definition (Two global colors).**
Let $m=2$ and fix a directed edge $x\to y$. Put $H=A-A^\top$ for the forward adjacency matrix $A$. A third point $z$ gives either a transitive tournament, in one of the three positions relative to $x,y$, or a directed cycle. The position counts for rows of index $s$ are denoted by $w_s$ per transitive position. Write $b_s$ for the number of orbits of cyclic rows under rotation. Put $l_s=u_s+v_s$.

---

<a id="5_sizes/7_moments::lem::parity"></a>`lem::parity` << [def::two](#5_sizes/7_moments::def::two), [5_sizes/6_counts::def::vectors](6_counts.md#5_sizes/6_counts::def::vectors)

**Lemma (Parity and position counts).**
The quantities satisfy

$$
u_s=2w_s,\qquad v_s=w_s+3b_s,\qquad
d_s=3b_s-w_s,\qquad l_s=3(w_s+b_s).
$$

Both $l_s$ and $d_s$ are odd and $w_s>0$.

**Proof.**

In this case there are no nonidentity matchings. All position counts are well defined by the coordinate permutations of [upkeep](../4_relations/4_triples.md#4_relations/4_triples::lem::upkeep). Transitive triples have three ordered forward edges, giving the three different positions. Every cyclic orbit has length three. Counting with $x\to z$ and $z\to x$ separately gives the formulas. By [signs](6_counts.md#5_sizes/6_counts::lem::signs), if $w_s$ were zero, $d_s$ would be zero or at least three.

Partition $S$ into the two singletons $x,y$ and all rows over this edge. Every block of $H$ has constant row and column sums by [rows](../4_relations/5_estimates.md#4_relations/5_estimates::lem::rows), by the fixed directions and by coherence within each row. More explicitly, the path count proof of [rows](../4_relations/5_estimates.md#4_relations/5_estimates::lem::rows) works also when the two rows coincide. The diagonal blocks have row sum zero by skew symmetry. Write $B$ for the matrix of block row sums, $z$ for the vector of block sizes and $D=\operatorname{diag}(z)$. By [bessel](../4_relations/5_estimates.md#4_relations/5_estimates::lem::bessel), $H^2=J-nI$. Therefore

$$
B\mathbf1=0,\qquad B^2=\mathbf1 z^\top-nI,\qquad DB=-B^\top D.
$$

Reduce modulo a prime divisor $l$ of $s$ and keep just the coordinates with nonzero block size, namely the two singletons and the $l_s$ rows of index $s$. The entries from retained to discarded coordinates vanish by the last identity, so the same identities hold after restriction. Since $n$ is prime and $l<n$, the second identity gives a kernel of dimension at most one for $B$, and the first gives dimension one. Now $DB$ is alternating with invertible $D$, whence $l_s+1$ is even. This proves both parity assertions. $\blacksquare$

---

<a id="5_sizes/7_moments::prop::alternatives"></a>`prop::alternatives` << [5_sizes/5_classification::def::families](5_classification.md#5_sizes/5_classification::def::families), [5_sizes/6_counts::def::list](6_counts.md#5_sizes/6_counts::def::list)

**Proposition (Surviving cases).**
Under [common_sizes](5_classification.md#5_sizes/5_classification::prop::common_sizes) the following are the only possibilities.

1. Type I occurs. Order the primes $a<b<c$. If $m\ge4$, then $(ab)^2c\le2k^2$.
2. Type II occurs, $m=2$, and of $d_p,d_v$ one is $1$ and the other is negative.

**Proof.**

For type III and $m=2$, all $T_s$ are odd by [upkeep](../4_relations/4_triples.md#4_relations/4_triples::lem::upkeep) and all $d_s$ by [parity](#5_sizes/7_moments::lem::parity). Four odd summands cannot add to one in [unique](6_counts.md#5_sizes/6_counts::lem::unique). For $m\ge4$ take a negative coefficient. Then

$$
sT_s^2=P T_s> (64n^{6/7})^{7/3}>2k^2
$$

by the product of the four sizes, contrary to [negative](#5_sizes/7_moments::lem::negative).

1. **Type I.** If $m\ge4$, take a negative coefficient and use [negative](#5_sizes/7_moments::lem::negative) with $T_s\ge ab$. This gives $P(ab)\le2k^2$.

2. **Type II.** Compare $pQ$ and $vQ$ separately with all rows of size $pv$ at a source. By [repeated](1_rules.md#5_sizes/1_rules::lem::repeated),

   $$
   |d_Q|\le u_Q+v_Q\le \frac{2n}{Q\max(p,v)} .
   $$

   If $d_p=d_v=1$ then $|d_Q|=(Q(p+v)-1)/(pv)>Q/\min(p,v)$, impossible since $Q^2>2n$. If both were negative, even $d_Q=1$ could not give [unique](6_counts.md#5_sizes/6_counts::lem::unique), since $Q>p,v$. By [signs](6_counts.md#5_sizes/6_counts::lem::signs) the two signs are as stated. For $s=p,v$,

   $$
   sT_s^2=(pvQ)^2/s>n^{2\gamma+4\beta-\rho}>2k^2 ,
   $$

   so [negative](#5_sizes/7_moments::lem::negative) excludes $m\ge4$. $\blacksquare$
