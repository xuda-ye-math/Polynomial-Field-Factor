---
namespace: 5_sizes/3_pairs
imports:
  - 1_rules.md
  - 2_paths.md
---

# Several pair sizes

Use [initial_tests](1_rules.md#5_sizes/1_rules::lem::initial_tests) after every refinement. At a fixed source we consider only the nonsingleton rows. A multiple in this module means a strict multiple.

<a id="5_sizes/3_pairs::lem::several"></a>`lem::several` << [5_sizes/1_rules::def::degrees](1_rules.md#5_sizes/1_rules::def::degrees), [5_sizes/2_paths::def::path](2_paths.md#5_sizes/2_paths::def::path)

**Lemma (At least two pair sizes).**
Within the local bounds, a source with at least two different pair sizes can be made to have only pairs, or to lose this condition on the number of pair sizes.

**Proof.**

1. **Possible sizes.** Two different pairs have sizes $pq,pv$ for distinct primes $p,q,v$. A row missing $p$ must contain $qv$. In particular $pqv>G n^b>n$. If there were a third pair $pw$ with $w$ outside the three primes, the row missing $p$ would contain $qvw$. Comparing it with $pq$ in [repeated](1_rules.md#5_sizes/1_rules::lem::repeated) would give $pvw\le2n$, impossible. Thus the only possible third pair size is $qv$.

   Suppose a nonpair exists. If $qv$ is a pair size, each row is divisible by exactly one of the three pair products. If it is not, fix a row missing $p$ of size $qvA$. By [initial_tests](1_rules.md#5_sizes/1_rules::lem::initial_tests) the extra factor $A$ is prime and exceeds $n^\sigma$. Comparing with both pair sizes gives

   $$
   \max(pq,pv,qv)A\le2n,\qquad A<n^\tau .
   $$

   A row divisible by $p$ and by neither $q$ nor $v$ would share just $A$ with $qvA$, giving $pqv\le2n$. Thus in both cases every nonpair is one of $pqA,pvA,qvA$, with $A$ allowed for now to vary. For a multiple of a pair size one has $A\le n/G$. Comparing it with each of the other available pairs bounds the corresponding products by $2n$ as above.

   If $qv$ is absent as a pair and there is a multiple of $pq$ or $pv$, its extra prime must agree with the one on $qvA$. Indeed for two different types with different extras the estimate would bound the product of the two unshared original primes times both extras by $2n$. That pair product is greater than $G$ and $\gamma+2\sigma>1$.

   The same comparison applies to different types when all three pairs occur. In particular if at least two types of nonpairs occur, all their extra primes agree and the displayed bound holds for all. If only one type occurs and two pair sizes occur, this type must be $qvA$.

2. **Two pair sizes, or several types of nonpairs.** The row count is $O(n^{\tau-\sigma})$. To count the pairs, compare each kind with a fixed nonpair of a different type by [repeated](1_rules.md#5_sizes/1_rules::lem::repeated). When only $pq,pv$ occur as pairs, compare both with $qvA$. Every summand is at least $G n^\sigma$, since the two unshared primes form an available pair. For the nonpairs, each multiple of an available pair has size at least $G n^\sigma$. If $qv$ is absent, compare all $qvA$ with $pq$ to get the same lower bound on each summand.

   All three original primes are below $n^{0.464}$ since $1-\sigma-b<0.464$. All pairs have size at most $2n^{1-\sigma}$ and the nonpairs have size greater than $n^{2b+\sigma}$, with $2b+\sigma>1-\sigma$. The pair rows together have total $O(n^{1+\tau-2\sigma})=o(k)$. Thus any pair $J$ reaches a nonpair target with a pair $R$ by [connected](2_paths.md#5_sizes/2_paths::lem::connected), applied with only pairs and singletons allowed.

   When several types of nonpairs occur write $a_0=\log_n A$ for the common extra exponent. If $a_0\le0.278$, split a nonpair by $A$. Using dyadic intervals the same count with $a_0$ in place of $\sigma$ gives exponent

   $$
   2+\tau+6.5(0.278)<4.1 .
   $$

   Otherwise if the target is a multiple of an available pair, [projections](2_paths.md#5_sizes/2_paths::lem::projections) gives

   $$
   d_L\le 4n^{2-\gamma-3a_0}\le4n^{0.454}.
   $$

   Such a target here requires several types or all three pairs. Use [path_cut](2_paths.md#5_sizes/2_paths::lem::path_cut) and smaller calls, at ordinary exponent at most $1+\tau-\sigma+6.1(0.454)<4$. The case $d_L=1$ is covered by the final step there.

3. **The target $qvA$ with only two pair sizes.** On every uniform portion $d_L=pg$ by [path_cut](2_paths.md#5_sizes/2_paths::lem::path_cut). Interchange $q,v$ if necessary so that $q\ge v$. Since $pqA\le2n$,

   $$
   g\le\frac{pq}{vA}\le 2n^{1-2\sigma-b}<p .
   $$

   If $g=1$, use a smaller call. Otherwise $p\nmid g$, and the ordinary charge with the actual width $qvA$ satisfies

   $$
   qvA\,p^2g^{9.5}\le\frac{(pqA)^{11.5}}{qv^{8.5}A^{20}}\le 2^{11.5}n^{11.5-9.5b-20\sigma}.
   $$

   Including repetitions the maximum is

   $$
   \tau-\sigma+\max\{1+6.1(0.464),11.5-20\sigma-9.5b\}<4 .
   $$

4. **Three pair sizes with only $pqA$ as nonpairs.** All pair products are between $G$ and $2n^{1-\sigma}$. Dividing the product of two by the third bounds each prime between $n^{0.333}$ and $n^{0.403}$, so none divides $k$. The source $a^*$ has the same row sizes as $a$ by exchanging the first two vertices. There is a row $J$ of size $pv$ in $(a,a^*)$, since otherwise $q\mid k$.

   Take a cell $(a,c)$ containing a nonpair, and fix a point in $Y_c(x)$. On the two sides of the connected graph of $J$<sup>[connected](2_paths.md#5_sizes/2_paths::lem::connected)</sup> mark points joined to that fixed point by a nonpair. The first side has both marked and unmarked points since $pq\nmid k$ and column degrees are positive. A crossing edge gives a path consisting of $J$ or its transpose and an unmarked relation $R$ to the fixed point. The target has size $U=pqA$. A singleton $R$ is impossible as $U>pv$. Thus $R$ is a pair. Find the colors by a positive intersection number in the table.

   By [projections](2_paths.md#5_sizes/2_paths::lem::projections), $U d_L=pv d_J=T_R d_R$. Thus $d_L=v g$ where $g\le T_R/(qA)\le2n^{1-2\sigma-0.333}<n^{0.184}$. As in [path_cut](2_paths.md#5_sizes/2_paths::lem::path_cut) use $g$ if $g>1$, and a smaller call otherwise. Allow the full count at the two transpose sources. A change at either induces a change at the other by exchanging the first two vertices. The larger exponent is at most

   $$
   1+\tau+\max\{6.1(0.403),2(0.403)+9.5(0.184)\}<4.
   $$

In every case [repeated](1_rules.md#5_sizes/1_rules::lem::repeated) pays for the calls over the whole history, also after excursions to other cases. The direct cuts of step 2 have second exponent at most $3.5+\tau<4$. All other ordinary bounds below four dominate their second bounds. $\blacksquare$
