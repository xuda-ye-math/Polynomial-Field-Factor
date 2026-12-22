---
namespace: 5_sizes/5_classification
imports:
  - ../3_computation/10_splitting.md
  - ../4_relations/1_prime.md
  - ../4_relations/6_entry.md
  - 1_rules.md
  - 3_pairs.md
  - 4_one_pair.md
---

# Classification of the row sizes

We use the preliminary tests<sup>[initial_tests](1_rules.md#5_sizes/1_rules::lem::initial_tests)</sup>, followed by [several](3_pairs.md#5_sizes/3_pairs::lem::several), [multiple_witness](4_one_pair.md#5_sizes/4_one_pair::lem::multiple_witness) and [touching](4_one_pair.md#5_sizes/4_one_pair::lem::touching). Whenever they change a row, restore all earlier tests. The estimates apply to the entire history while global colors are fixed.

<a id="5_sizes/5_classification::def::families"></a>`def::families` << [5_sizes/1_rules::def::degrees](1_rules.md#5_sizes/1_rules::def::degrees), [5_sizes/4_one_pair::def::exceptional](4_one_pair.md#5_sizes/4_one_pair::def::exceptional)

**Definition (Three alternatives).**
Say a source is of type

- I if its nonsingleton sizes are $pq,pv,qv$ for three distinct primes,
- II if they are as in [exceptional](4_one_pair.md#5_sizes/4_one_pair::def::exceptional),
- III if they are all four products of three out of four distinct primes, each product exceeding $H=64n^{6/7}$, and at least one row is a witness.

All sizes in this list occur at the source, and exceed $G$.

---

<a id="5_sizes/5_classification::lem::sets"></a>`lem::sets` << [def::families](#5_sizes/5_classification::def::families)

**Lemma (Intersecting sets of primes).**
If all nonsingleton rows are pairs, the source is of type I. If all have three prime factors and any two share at least two factors with multiplicity, then their sizes are all four products of three out of four distinct primes.

**Proof.**

In the first case take two pairs $pq,pv$. There must be a row missing $p$, hence $qv$ by [repeated](1_rules.md#5_sizes/1_rules::lem::repeated). These three exclude all others. In the second case no row has a repeated prime because another row misses that prime. Two different supports are $\{p,q,r\}$ and $\{p,q,s\}$. A support missing $p$ has to be $\{q,r,s\}$, and one missing $q$ has to be $\{p,r,s\}$. Meeting each of these four in two primes excludes further possibilities. In both cases the gcd condition ensures that two different sizes exist. $\blacksquare$

---

<a id="5_sizes/5_classification::lem::no_pairs"></a>`lem::no_pairs` << [def::families](#5_sizes/5_classification::def::families)

**Lemma (A witness without a pair).**
At a source with a witness but no pair one can require type III, or a change of the hypotheses, within the local bounds.

**Proof.**

Every other nonsingleton shares at least two factors with the witness by [touching](4_one_pair.md#5_sizes/4_one_pair::lem::touching), first paragraph of the proof. Thus by [initial_tests](1_rules.md#5_sizes/1_rules::lem::initial_tests) each has exactly three prime factors, two greater than $n^\beta$ and one greater than $n^\sigma$. There are at most $n^{1-2\beta-\sigma}$ such rows, counting the witness as well. Cut any of size at most $H$ by [local_bounds](../3_computation/10_splitting.md#3_computation/10_splitting::lem::local_bounds). With the count in [repeated](1_rules.md#5_sizes/1_rules::lem::repeated) the two exponents are at most

$$
1-2\beta-\sigma+4.5(6/7)<4.06,\qquad
1-2\beta-\sigma+3(6/7)<3.
$$

Any two of the rows share at least two factors. Otherwise removing the only common prime leaves a product of four factors greater than $n^{2\beta+2\sigma}>2n$, contrary to [repeated](1_rules.md#5_sizes/1_rules::lem::repeated). Apply [sets](#5_sizes/5_classification::lem::sets). $\blacksquare$

---

<a id="5_sizes/5_classification::lem::no_witness"></a>`lem::no_witness` << [def::families](#5_sizes/5_classification::def::families)

**Lemma (A source without a witness).**
In the absence of a witness, the source can be required to have type I, or a change of the hypothesis, within the local bounds.

**Proof.**

1. **A retained pair.** Keep a row of the internal cell, following a smallest descendant whenever it splits, including splits during other procedures. It can change at most $O(\log n)$ times. In a state without witnesses, if it is not a pair, split it. For three factors the smallest prime has exponent $l\le\beta+\log_n4$ and multiplicity at most two, so [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors) gives ordinary exponent at most $\max\{2+7.5\beta,3+3\beta\}=4.1$ up to constants.

   For at least four factors and multiplicity at most two use $l\le1/4$. For multiplicity $j\ge3$ and at least five factors use $l\le1/5$ and $\lceil j/2\rceil l\le1/2$ since the row is not a prime power.

   The remaining case is $\ell^3p$ with $\ell<p$. Compare with a row $pV$ missing $\ell$ to get $\ell^3 V\le2n$. Since $pV>G$ and $\ell^3p\le n$, one has $\ell^6<2n^2/G$ and $l<0.215$. Thus even $2+8.5l,3+4l$ fit. The second exponent is at most $3.5$ throughout.

2. **Two further rows.** While the retained row is a pair $pq$, suppose it is the only pair size, since several sizes have been dealt with by [several](3_pairs.md#5_sizes/3_pairs::lem::several). Among the two cells $(a,a),(a,a^*)$ there are rows

   $$
   X=pA,\quad q\nmid X,\qquad Y=qC,\quad p\nmid Y .
   $$

   Here $X,Y$ denote their sizes. Existence follows from the two cell totals and intersection with $pq$. In these cells no singleton can occur off the diagonal. Keep tracking these rows even through other procedures, always taking the smallest descendant missing the indicated prime. Such a descendant exists by addition of degrees. Start a new interval at every step which at least halves either tracked size. There are $O(\log n)$ intervals per retained pair.

   At a return with only this pair size and no witness, $A,C$ are composite and $g=\gcd(A,C)>1$. Within one interval every decrease of $X$ or $Y$ is a multiple of $pq$. Indeed if two descendants missed the indicated prime the smaller would have at most half the size. All discarded rows therefore contain that prime and the retained row at each comparison is still a multiple of the other prime by [repeated](1_rules.md#5_sizes/1_rules::lem::repeated). Here and below, intervening splits may equivalently be read at consecutive restored states with the retained pair still present.

3. **Equal cofactors.** When $A=C$ split $X$ by step 1. The common value decreases strictly on a return to equality. In an interval the difference between two common values would be divisible by both $p$ and $q$ but smaller than $n^{1-b}<pq$. Thus equality costs at most once per interval.

4. **Both greater than the gcd.** When $A,C>g$, one has $(A/g)(C/g)\le2n/(pq)$. At least one quotient has a prime factor of logarithm at most $\tau/2$. Take such a prime and split the corresponding row by part 2 of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors). Its entire power has logarithm at most $1-b$ since the prime is smaller than $p,q$. Thus the ordinary exponent including repetitions is at most

   $$
   \tau+\max\{2+3.5\tau,3+1.25\tau\}+(1-b)/2<4.01 .
   $$

5. **One greater than the gcd.** Suppose $A>g=C$, exchanging the roles if needed. Then $A$ has at least three prime factors. If $A=\ell^3$, cut $Y=q\ell^2$ by $\ell$. Otherwise cut $X$ by the smallest prime of $A$. For multiplicity at most two in the row being cut we have $l\le(1-b)/3$. For multiplicity $j\ge3$ the chosen $A$ has at least four factors, giving $l\le(1-b)/4$ and $jl\le1-b$. In either case the chosen prime is smaller than both $p,q$. Part 2 of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors), with repetitions, gives at most

   $$
   \tau+\max\{2+2.5(1-b),3+(1-b),2+2.25(1-b),3+1.125(1-b)\}<4.1 .
   $$

For steps 4 and 5 use [repeated](1_rules.md#5_sizes/1_rules::lem::repeated) with $B=n^\tau$, even if the chosen rows change under another procedure. The second exponent is at most $3.5+\tau$. All calls make progress, and when only pairs remain [sets](#5_sizes/5_classification::lem::sets) applies. $\blacksquare$

---

<a id="5_sizes/5_classification::prop::common_sizes"></a>`prop::common_sizes` << [def::families](#5_sizes/5_classification::def::families), [5_sizes/1_rules::def::source](1_rules.md#5_sizes/1_rules::def::source)

**Proposition (A common list).**
Within the local bounds one obtains an exit or one of the three types of [families](#5_sizes/5_classification::def::families) at every source, with the same distinct nonsingleton sizes. This cost is cumulative over every restoration at fixed global colors.

**Proof.**

1. **Schedule.** Apply [repeated](1_rules.md#5_sizes/1_rules::lem::repeated) and [initial_tests](1_rules.md#5_sizes/1_rules::lem::initial_tests). If there are at least two pair sizes, apply [several](3_pairs.md#5_sizes/3_pairs::lem::several). If there is a unique pair size and a witness, apply [multiple_witness](4_one_pair.md#5_sizes/4_one_pair::lem::multiple_witness) and [touching](4_one_pair.md#5_sizes/4_one_pair::lem::touching). A witness without pairs uses [no_pairs](#5_sizes/5_classification::lem::no_pairs). All remaining cases use [no_witness](#5_sizes/5_classification::lem::no_witness). Each call producing a split is followed by restoration in this order. The numbers of splits are finite by strict refinement, and the estimates used in these results were charged across all returns.

   Size tests and searches use the color tables. The degrees are integers at most $n$, which may be factored by trial division. There are $O(mn)$ row colors and at most $O(mn)$ strict refinements at fixed global colors. A pass over triples of row colors and over single degrees for factor tests, even repeated at each refinement, costs $O((mn)^4)$ up to logarithms. This is integer work on a single common table, with no anchor multiplier. It costs less than $n^5$ up to logarithms by [large](../4_relations/6_entry.md#4_relations/6_entry::def::large). Conditions with rational exponents compare integer powers. Dyadic intervals need only be used in the estimates.

2. **Propagation.** Take $a\not\sim b$. The cell $(a,b)$ has total degree $k$ and is identified by transposition with $(b,a)$ with degrees unchanged.

   For type I at $a$, there are at least two different pair sizes in this cell. Otherwise the only degree divides $k$ and equals $k$ by the number of prime factors. Then a single global color covers the entire product of the fibers, contradicting [mixing](../4_relations/1_prime.md#4_relations/1_prime::lem::mixing), since $k>\!2\sqrt n$ and $k/n<1/2$. Two different pair sizes force type I and the same three primes at $b$.

   For type II there must be a row of size $pv$ and one of $pQ,vQ$. Otherwise $Q\mid k$ or $pv\mid k$. Each has two prime factors, as does $k$. Yet $Q<k$ since $pQ$ is a row size, and $pv<n^{2\rho}<k$. These two rows force type II at $b$ and determine the primes $p,v$ and the integer $Q$.

   For type III at least two sizes occur since none divides $k$. They determine the four primes by their least common multiple, and the previous two implications exclude other types at $b$. The graph of nonmatching cells is connected because $a\not\sim a^*$ for all $a$ and the matching classes are disjoint. $\blacksquare$
