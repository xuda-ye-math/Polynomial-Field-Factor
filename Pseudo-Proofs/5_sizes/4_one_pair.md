---
namespace: 5_sizes/4_one_pair
imports:
  - ../4_relations/6_entry.md
  - 1_rules.md
  - 2_paths.md
  - 3_pairs.md
---

# One pair size and a witness

Retain the preliminary cuts<sup>[initial_tests](1_rules.md#5_sizes/1_rules::lem::initial_tests)</sup>. The same-source estimates apply to rows in different cells. All divisibility statements about rows in this module concern nonsingletons.

<a id="5_sizes/4_one_pair::lem::multiple_witness"></a>`lem::multiple_witness` << [5_sizes/1_rules::def::degrees](1_rules.md#5_sizes/1_rules::def::degrees), [5_sizes/2_paths::def::path](2_paths.md#5_sizes/2_paths::def::path)

**Lemma (A witness divisible by the pair).**
Suppose $pq$ is the only pair size at a source, $p<q$, and $pqA$ is a witness there. Such states can be eliminated within the local bounds.

**Proof.**

1. **At most five sizes.** We have $4n^\beta<A<n^\tau<n^b$ and $pq<n^{1-\beta}$. Thus $p<n^{0.36}$ and $q<n^{0.425}$. There is a row $pV$ missing $q$. If it also misses $A$, then $qAV\le2n$ by [repeated](1_rules.md#5_sizes/1_rules::lem::repeated). Thus $V<2n^{1-b-\beta}$ and the last part of [initial_tests](1_rules.md#5_sizes/1_rules::lem::initial_tests) excludes a composite $V$. A prime would give a different pair.

   Hence every row missing $q$ has the form $pAD$ with $D$ a prime exceeding $n^\sigma$ by [initial_tests](1_rules.md#5_sizes/1_rules::lem::initial_tests), since $pA$ is not an allowed pair. Similarly those missing $p$ are $qAD'$. If $D\ne D'$ comparison gives $pqDD'\le2n$, contrary to $\gamma+2\sigma>1$. Thus there is a single $D$, possibly $A$.

   Every remaining nonpair has the form $pqL$ with $L$ a prime between $n^\sigma$ and $n^\tau$. If $L\notin\{A,D\}$ then comparing with $pAD$ gives $qLAD\le2n$, impossible by $b+2\sigma+\beta>1$.

2. **Counts.** Compare $pAD$ with all pairs. Their total degree is at most $2np/(AD)$, with exponent at most $1+0.36-\beta-\sigma<102/115$. In particular the pairs and singletons together have degree $o(k)$. All nonpairs are larger than $pq$ since $AD>q$. The number of pairs is at most $2n/(qAD)$. All possible nonpair sizes exceed $n^{b+\beta+\sigma}$, so there are $O(n^{0.184})$ rows altogether.

   If $D\le n^{0.26}$ use part 1 of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors) with the prime $D$ in $pAD$. Even charging $n^\tau$ attempts per source, the two exponents are at most

   $$
   \tau+2(0.36+\tau+0.26)+7.5(0.26)<4.1,\qquad
   \tau+2+3(0.26)<4 .
   $$

3. **Path.** Otherwise apply [connected](2_paths.md#5_sizes/2_paths::lem::connected) with pairs and singletons allowed. Here $T_R=T_J=pq$. For target $pqL$ with $L=A$ or $D$ the number $d_L$ of completions is at most $pq/L<n^{0.46}$. With [path_cut](2_paths.md#5_sizes/2_paths::lem::path_cut) the larger exponent is at most $1.184+6.1(0.46)<4$.

   For target $pAD$ or $qAD$ one has $d_L=w g$ with $w=q$ or $p$, respectively. Here $g\le pq/(AD)<n^{0.199}$ since $pq<n^{1-\beta}$ and $AD>n^{\beta+\sigma}$. For $g=1$ use a smaller call. Otherwise use the cofactor in [path_cut](2_paths.md#5_sizes/2_paths::lem::path_cut). The ordinary exponent is at most

   $$
   1.184+\max\{6.1(0.425),2(0.425)+9.5(0.199)\}<4.1 .
   $$

   The second uses $6$ and $5$ in place of $6.1$ and $9.5$, giving less than $4$. Apply [repeated](1_rules.md#5_sizes/1_rules::lem::repeated) throughout. $\blacksquare$

---

<a id="5_sizes/4_one_pair::def::exceptional"></a>`def::exceptional` << [5_sizes/1_rules::def::degrees](1_rules.md#5_sizes/1_rules::def::degrees)

**Definition (Three sizes with one composite index).**
At one source the nonsingleton sizes are precisely

$$
pv,\quad pQ,\quad vQ,\qquad Q=qr ,
$$

where $p,v$ are distinct primes exceeding $n^b$, the primes $q,r$ exceed $4n^\beta$ and may be equal, and $p,v,Q$ are pairwise coprime. Each of $p,v$ is less than $n^\rho$.

---

<a id="5_sizes/4_one_pair::lem::touching"></a>`lem::touching` << [5_sizes/1_rules::def::degrees](1_rules.md#5_sizes/1_rules::def::degrees), [def::exceptional](#5_sizes/4_one_pair::def::exceptional)

**Lemma (A witness meeting the pair in one factor).**
If a pair and a witness occur together, after [several](3_pairs.md#5_sizes/3_pairs::lem::several) and [multiple_witness](#5_sizes/4_one_pair::lem::multiple_witness) one can impose [exceptional](#5_sizes/4_one_pair::def::exceptional) within the local bounds.

**Proof.**

First observe that if a row has gcd a single prime $w$ with a witness, it is a pair. Write the witness $wU$ and that row $wV$. Then $U>n^{2\beta}$ and $UV\le2n$ by [repeated](1_rules.md#5_sizes/1_rules::lem::repeated). Thus $w\le n^\rho$ and $V\le2n^\rho$. Use [initial_tests](1_rules.md#5_sizes/1_rules::lem::initial_tests).

The only pair size is now $pv$, say, and a witness shares exactly $p$ with it. Every row missing $p$ must contain $v$ and share at least two factors with the witness. Thus the witness contains $p$ just once and is $pQ$ as in [exceptional](#5_sizes/4_one_pair::def::exceptional). Each row missing $p$ is divisible by $vQ$. It equals $vQ$ by part 2 of [initial_tests](1_rules.md#5_sizes/1_rules::lem::initial_tests) with the two specified primes $v,q$. In particular $p,v<n^\rho$.

Any nonpair not containing $Q$ must have size $pqA$ after exchanging $q,r$ if necessary. Here $A$ is prime and exceeds $n^\sigma$ by [initial_tests](1_rules.md#5_sizes/1_rules::lem::initial_tests). If $v$ occurs then $A=v$, giving a witness divisible by the pair, already excluded. Otherwise $\gcd(pqA,vQ)=q$, even if $q=r$. This gives

$$
2n\ge \frac{pqA\cdot vQ}{q^2}=pvr A>n^{\gamma+\beta+\sigma},
$$

a contradiction. Thus each nonpair contains $Q$ and at least one of $p,v$. It equals $pQ$ or $vQ$ by another application of [initial_tests](1_rules.md#5_sizes/1_rules::lem::initial_tests). $\blacksquare$
