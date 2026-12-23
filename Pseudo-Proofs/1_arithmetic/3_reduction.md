---
namespace: 1_arithmetic/3_reduction
imports:
  - 1_model.md
  - 2_substitution.md
---

# Reduction to split polynomials

Work over the given field $F$<sup>[input](1_model.md#1_arithmetic/1_model::def::input)</sup>. The fixed algebra separates primary factors before any multiplicities are removed.

<a id="1_arithmetic/3_reduction::def::query"></a>`def::query` << [1_arithmetic/1_model::def::input](1_model.md#1_arithmetic/1_model::def::input)

**Definition (Split query).**
A query of size $n\ge1$ asks for all the roots of a monic squarefree polynomial of degree $n$ which splits over $F$. A proper split returns any nonconstant proper factor.

---

<a id="1_arithmetic/3_reduction::lem::queries"></a>`lem::queries` << [1_arithmetic/1_model::def::input](1_model.md#1_arithmetic/1_model::def::input), [def::query](#1_arithmetic/3_reduction::def::query), [1_arithmetic/1_model::def::time](1_model.md#1_arithmetic/1_model::def::time)

**Lemma (Total query size).**
If $g$ has $s>0$ distinct monic irreducible factors, complete factorization reduces to queries of size at most $s$ and total size at most $2(s-1)$. A constant needs no queries. For any fixed $\delta>0$ the work outside these queries costs

$$
\widetilde O_\delta\bigl(d^4 eM+(de)^{1+\delta}M^2\bigr)\quad\text{bits}.
$$

**Proof.**

1. **Fixed space.** Record the leading coefficient and divide it out. A constant is finished. Write $G$ for the monic polynomial. In $F[X]/(G)$ form the matrix of $z\mapsto z^q$ by computing $X^q$ once by [Frobenius](2_substitution.md#1_arithmetic/2_substitution::lem::Frobenius) and then its consecutive powers by [arithmetic](1_model.md#1_arithmetic/1_model::lem::arithmetic). Find a basis of the fixed space by ordinary elimination. On each local factor $F[X]/(P^a)$ a fixed element reduces modulo $P$ to a scalar in $F$. Its difference from that scalar is both nilpotent and fixed, hence zero. The Chinese remainder theorem identifies the fixed algebra with one copy of $F$ per distinct $P$.

2. **Partition.** As in [Tang](../references.md#references::ref::Tang), we use the minimal polynomial of a fixed element to partition the factors. Tang takes the fixed space of $z\mapsto z^p$ on squarefree inputs and obtains queries over $\mathbb F_p$. Here the fixed space of $z\mapsto z^q$ gives queries over $F$ and keeps each primary factor intact.

   At a current product $H$ of primary factors reduce the original basis modulo $H$. The images still span all tuples of scalars on those factors. If all images are constant there is exactly one primary factor. Otherwise choose a nonconstant image $z$. Find the first linear dependence of $1,z,z^2,\ldots$ by incremental elimination. The monic relation of least degree is the product of $T-c$ over the distinct coordinate values $c$. Query this split polynomial. For each returned $c$, the polynomial $\gcd(H,z-c)$ is precisely the product of the full primary factors carrying $c$, because the other differences are units there.

   The leaves correspond to the $s$ primary factors. The outdegree $n$ at each internal node equals its query size, so $2\le n\le s$. Counting edges for $I$ internal nodes gives

   $$
   \sum n=s-1+I,\qquad I\le s-1,\qquad \sum n\le2(s-1).
   $$

   Count repeated calls separately. There are at most $2d$ nodes. Reductions of the old basis, powers, gcds and elimination at a node take $\widetilde O(d^3)$ field operations.

3. **Leaves.** For $H=P^a$ find the largest $p^j$ dividing every positive exponent with nonzero coefficient. To verify this step, write $a=p^v m$ with $p\nmid m$. If $Q$ is obtained by raising the coefficients of $P$ to $p^v$, then

   $$
   H(X)=B(X^{p^v}),\qquad B=Q^m,\qquad \gcd(B,B')=Q^{m-1}.
   $$

   Indeed $Q$ is separable and $m$ is nonzero in $F$. Hence $B'\ne0$, which forces $j=v$. Contract the exponents of $H$ by $p^j$ to get $B$ and take $B/\gcd(B,B')=Q$.

   Apply the $p^h$ power to its coefficients, where $0\le h<e$ and $h+j\equiv0\bmod e$, and return $\deg H/\deg P$ as multiplicity. There are $O(d)$ coefficients over all leaves. Their cost by [Frobenius](2_substitution.md#1_arithmetic/2_substitution::lem::Frobenius) and that of the initial power fit the second term. $\blacksquare$

---

<a id="1_arithmetic/3_reduction::lem::enumeration"></a>`lem::enumeration` << [1_arithmetic/1_model::def::input](1_model.md#1_arithmetic/1_model::def::input), [def::query](#1_arithmetic/3_reduction::def::query), [1_arithmetic/1_model::def::time](1_model.md#1_arithmetic/1_model::def::time)

**Lemma (Small field).**
For any fixed $C\ge1$, if $q\le Cd^3$, all queries in [queries](#1_arithmetic/3_reduction::lem::queries) can be answered in $\widetilde O(d^4 eM)$ bits.

**Proof.**

A constant needs no work here. Otherwise enumerate all coefficient tuples in the power basis of $F$. Starting the Horner accumulator at zero costs $n+1$ steps per point for a degree $n$ query. With $s$ leaves and $I$ internal nodes as in [queries](#1_arithmetic/3_reduction::lem::queries), the total number of steps is

$$
q\sum(n+1)=q(s-1+2I)\le3q(s-1)\le3Cd^4.
$$

Each step costs $\widetilde O(eM)$ bits by [arithmetic](1_model.md#1_arithmetic/1_model::lem::arithmetic), which also covers generating the next tuple and testing the answer. $\blacksquare$
