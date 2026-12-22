---
namespace: 14_divisibility/2_tests
imports:
  - ../4_relations/6_entry.md
  - ../6_four_points/2_rows.md
  - ../8_prime_indices/4_products.md
  - 1_counts.md
---

# Preliminary cuts for a mismatch

Each call retains all previous refinements. After a split restore the starting conditions of [mismatch](1_counts.md#14_divisibility/1_counts::def::mismatch). We use the same tests even on returns reached through other branches.

<a id="14_divisibility/2_tests::lem::preliminary"></a>`lem::preliminary` << [14_divisibility/1_counts::def::mismatch](1_counts.md#14_divisibility/1_counts::def::mismatch), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (A single missing prime).**
We can require every mismatch to satisfy

$$
\gcd(v,t)=1,\qquad v\text{ prime},\qquad
L+2A+7.5V+\rho>4.1 .
$$

**Proof.**

1. **A shared prime.** If $\ell\mid\gcd(v,t)$ is prime, write $l=\log_n\ell$, $j=v_\ell(t)$. Then $(j+1)l\le A\le x$. Cut $t$ on $\ell$ by part 1 of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors). Including $B$ of [last_rows](1_counts.md#14_divisibility/1_counts::lem::last_rows), the two exponents are at most

   $$
   11/6+2+1.5/6=49/12,\qquad 11/6+2=23/6 ,
   $$

   using $U\le1-2V$ and $l\le V<1/6$ by [mismatch_bounds](1_counts.md#14_divisibility/1_counts::lem::mismatch_bounds).

2. **Cutting the main color.** When $\gcd(v,t)=1$, use part 1 of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors) on the least prime of $v$ in the degree $bh$ from $D$. The prime has the same multiplicity in $bh$ as in $v$. Including the count in [mismatch_bounds](1_counts.md#14_divisibility/1_counts::lem::mismatch_bounds), the ordinary exponent for prime $v$ is at most $L+2A+7.5V+\rho$.

   For composite $v$ replace $7.5V$ by $4.25V$, since $l\le V/2$ and the full prime power has exponent at most $V$. This gives at most $3+4.25/6+1/6<4.1$. Both second exponents are at most $3+3/6+1/6<4$. $\blacksquare$

---

<a id="14_divisibility/2_tests::lem::missed_prime"></a>`lem::missed_prime` << [14_divisibility/1_counts::def::mismatch](1_counts.md#14_divisibility/1_counts::def::mismatch)

**Lemma (Bounds after the cuts).**
At a remaining mismatch,

$$
x>0.4208,\qquad V>0.1244,\qquad U<0.7412,\qquad B+3U<3.484 .
$$

The degree $t$ has at least three prime factors counted with multiplicity.

**Proof.**

1. **Sizes.** For $E=L+2A+7.5V+\rho$ use [preliminary](#14_divisibility/2_tests::lem::preliminary) and [mismatch_bounds](1_counts.md#14_divisibility/1_counts::lem::mismatch_bounds). Since $L+2A\le1+3x+y$,

   $$
   4.1<E\le1+3x+y+4.25(1/3+x-y)\le29/12+4x .
   $$

   The two bounds $E\le3+7.5V+1/6$ and $E\le3+4.25(1-U)$ give the next two claims. From $E>4.1$ we also get

   $$
   B<17/6-4.1+2x+y+7.5V\le10/3-4.1+2x+7.5V .
   $$

   Use $U\le1-2V$ for the last numerical claim.

2. **Two prime factors.** If $t=rs$ with $r<s$ prime, then $t>c$ since $z\le1-y<0.5792$. The mixed cells from $F$ to the other two indices have parameters below $t$. Each parameter shares a prime with $t$ by [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows), and each cell has parameters of both kinds by its prime sum. In particular $r,s<a$. For a parameter $pv'$ there, with $p=r$ or $s$, comparison with $t$ gives $q(t/p)v'\le n$.

   At either end of one of those mixed cells, a partner nonmultiple $w$ missing $p$ has gcd at most $v'$ with the local mixed degree. Thus

   $$
   n\ge w a p/v'\ge w a q t/n>n
   $$

   since $\kappa+2x+U>2$ and $w>n^\kappa$ by [short_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::short_rows). Every partner nonmultiple at the three sources is therefore divisible by $t$. Hence [ratio](../8_prime_indices/4_products.md#8_prime_indices/4_products::lem::ratio) yields $ts\le n$, impossible since $t>n^{2/3}$. Prime powers were excluded by [short_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::short_rows). $\blacksquare$
