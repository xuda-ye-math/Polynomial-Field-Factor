---
namespace: 5_sizes/1_rules
imports:
  - ../3_computation/10_splitting.md
  - ../4_relations/4_triples.md
  - ../4_relations/5_estimates.md
  - ../4_relations/6_entry.md
---

# Splitting rows and counting attempts

Keep the global colors fixed under [large](../4_relations/6_entry.md#4_relations/6_entry::def::large). An exit here is a proper split of an earlier variable, of $S$, or of a global color. The coefficients are computed over the field of the query, while all statements about counts and sizes are over the integers.

<a id="5_sizes/1_rules::def::source"></a>`def::source` << [4_relations/6_entry::def::large](../4_relations/6_entry.md#4_relations/6_entry::def::large), [4_relations/4_triples::def::triples](../4_relations/4_triples.md#4_relations/4_triples::def::triples), [4_relations/4_triples::def::matching](../4_relations/4_triples.md#4_relations/4_triples::def::matching), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Definition (Source and local bounds).**
A source is a nonidentity global color $a$. A row at $a$ is a triple color of degree $t$ from $Y_a(x)$ to a specified $Y_b(x)$, called its cell. We omit the diagonal. Singletons are matchings. At a fixed pair $(x,y)\in E_a$, the rows partition $S\setminus\{x,y\}$.

Write

$$
\gamma=82/115,\qquad \tau=1-\gamma,\qquad G=4n^\gamma .
$$

Local exponents are quoted before multiplying by the anchor width $nk$. We allow $(4.1,4)$ per source or $(m n^{4.1},m n^4)$ in sizes for all sources, since $mnk<n^2$. The upkeep and the work at exits in [entry](../4_relations/6_entry.md#4_relations/6_entry::prop::entry) are already counted. The bounds are for sufficiently large $n$ as permitted by [truncation](../4_relations/6_entry.md#4_relations/6_entry::lem::truncation).

---

<a id="5_sizes/1_rules::lem::repeated"></a>`lem::repeated` << [def::source](#5_sizes/1_rules::def::source)

**Lemma (Retained refinements).**
In the whole history at fixed global colors the following rules hold, including returns from other calculations.

1. If a class of calls is made at a source with at most $B$ nonsingleton rows, and each refines a row at that source or exits, there are $O(m(B+1))$ such calls in all. The same rule applies at the transpose cell provided the change is also a change at the chosen source.
2. One may restore the condition $t>G$ on every nonsingleton row after any other row splits within the local bounds. On return, for every source the nonsingleton degrees have gcd one, none is a prime power and

   $$
   \sum_i \frac{t s_i}{\gcd(t,s_i)^2}\le2n
   $$

   for any one of them $t$ and the remaining ones $s_i$. In particular every two have a common prime divisor.

**Proof.**

1. **Counting.** Every old nonsingleton row leaves a nonsingleton descendant since its cell has at most one matching. A refinement either increases the count or creates a new matching. At most $m$ matchings can ever be created per source. Here $B$ may be enlarged by $m$. In fact each source always has at least $m$ nonsingleton rows since $k>2$. If $B<m$ no qualifying calls occur. Apply monotonicity up to the last qualifying call.

2. **Short rows.** Use [upkeep](../4_relations/4_triples.md#4_relations/4_triples::lem::upkeep) and [matching_blocks](../4_relations/4_triples.md#4_relations/4_triples::lem::matching_blocks) first. If a nonsingleton row has size at most $n^{3/5}$ use a smaller call. If all at that source exceed that bound, [rows](../4_relations/5_estimates.md#4_relations/5_estimates::lem::rows) and [bessel](../4_relations/5_estimates.md#4_relations/5_estimates::lem::bessel) give the displayed inequality and pairwise intersection of prime factors. The cells $(a,a)$ and $(a,a^*)$ have nonsingleton totals $k-1,k$ by [matching_blocks](../4_relations/4_triples.md#4_relations/4_triples::lem::matching_blocks). Thus the gcd is one and a prime power is impossible.

   Now use the composite bound of [local_bounds](../3_computation/10_splitting.md#3_computation/10_splitting::lem::local_bounds) through $G$. At a source needing either operation always take its smallest nonsingleton degree. If no matching is added, a split at the source at least halves this minimum. Other refinements do not increase it between additions of matchings.

   If a new matching appeared in a cell already linked by earlier matchings, composition would give a second matching or an exit. Thus any change in the equivalence relation merges classes. In particular this alone bounds the number of merges by $m-1$. We can arrange to work on only one small row at a time, following it at its source until the next merge or exit. Without either event every split leaves two nonsingleton descendants, so the process cannot last more than $O(\log n)$ steps.

   Other tasks wait until no such row exists. The cost of one attempt is at most the larger of $(6.1(3/5),6(3/5))$ and $(5.75\gamma,3.5\gamma)$ in exponents, with $5.75\gamma=4.1$. This pays for all restorations. $\blacksquare$

---

<a id="5_sizes/1_rules::def::degrees"></a>`def::degrees` << [def::source](#5_sizes/1_rules::def::source)

**Definition (Prime factors of the degrees).**
In a restored configuration call a nonsingleton row with exactly two prime factors a **pair**. They are distinct. Call a row with three prime factors all exceeding $4n^\beta$ a **witness**. Prime factors are always counted with multiplicity. Put

$$
b=0.295,\qquad \beta=0.28,\qquad \rho=1-2\beta=0.44,\qquad \sigma=0.2416 .
$$

In size arguments lower-case letters used as primes refer to ordinary integers. In particular a local prime $p$ in these arguments is unrelated to the field characteristic. An upper-case letter such as $P$ for $p$ denotes $\log_n p$ when specified.

---

<a id="5_sizes/1_rules::lem::initial_tests"></a>`lem::initial_tests` << [def::degrees](#5_sizes/1_rules::def::degrees), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (Preliminary cuts).**
Within the local bounds one can impose all the following conditions at every return.

1. Both factors of a pair exceed $n^b$.
2. A row $uvA$ with primes $u,v>n^\beta$ and $A>1$ has $A$ prime and $A>n^\sigma$.
3. A row $pV$ with a prime $n^\beta<p\le2n^\rho$ and $V\le2n^\rho$ cannot have $V$ composite.

**Proof.**

1. **Pairs.** Fix a pair $pq$ with $p<q$ and write $P=\log_n p$, $Q=\log_n q$. Every nonsingleton row is one of $pqZ,pV,qW$, where $q\nmid V$ and $p\nmid W$. All three classes occur by [repeated](#5_sizes/1_rules::lem::repeated).

   The first class has at most $n^{1-P-Q}$ rows. For the second, $\sum qV\le2n$ and $pV>G$, so the count is at most $2n^{\tau+P-Q}$ and $Q<P+\tau$. Compare one such $pV$ with each $qW$. Since $\gcd(pV,qW)=\gcd(V,W)$,

   $$
   2n\ge pqVW/\gcd(V,W)^2\ge pqV/W,\qquad W>n^{Q-\tau}/2 .
   $$

   Thus the third count is $O(n^{1-2Q+\tau})$, which also bounds the first. In each pair of dyadic intervals for $p,q$ use part 1 of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors) on $pq$ if $P\le b$. Charge repetitions by [repeated](#5_sizes/1_rules::lem::repeated) with the counts just found. The total ordinary exponent before $mnk$ is at most

   $$
   \max\{1+9.5b+\tau,11.5b+2\tau\}<4.09 .
   $$

2. **A cofactor after two primes.** We have $A\le n^\rho$. For composite $A$ its smallest prime factor is at most $n^{\rho/2}$ and hence smaller than $u,v$. Its full power in $uvA$ therefore divides $A$. Apply the composite bound of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors) with $h=A$, $w=uv$, using $w\le n/h$. For $1<A\le n^\sigma$ prime, use the full chain. Including $n^\tau$ repetitions per source by [repeated](#5_sizes/1_rules::lem::repeated), the ordinary exponent is at most

   $$
   \tau+\max\{2+7.5\sigma,2+3.75\rho,3+1.5\rho\}<4.1 .
   $$

3. **A cofactor after one prime.** For composite $V$ its smallest prime is at most $\sqrt{2}n^{\rho/2}<p$, so its full power in $pV$ divides $V$. In [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors) use $h=V$, $w=p$, both at most $2n^\rho$. The ordinary exponent with repetitions is at most $\tau+\max\{7.75\rho,7.5\rho\}<4.1$ up to an absolute factor in sizes.

   In all three tests the second exponent is at most $3.5$ per call and the number of calls per source costs at most the additional exponent $\tau$. $\blacksquare$
