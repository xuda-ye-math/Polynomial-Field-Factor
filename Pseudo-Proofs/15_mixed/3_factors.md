---
namespace: 15_mixed/3_factors
imports:
  - ../4_relations/6_entry.md
  - 1_tracking.md
---

# The possible main parameters

Use [three_lists](1_tracking.md#15_mixed/1_tracking::def::three_lists) and count prime factors with multiplicity. A semiprime is a product of two primes, possibly equal. All logarithms of sizes at this stage are to base $n$.

<a id="15_mixed/3_factors::def::thresholds"></a>`def::thresholds` << [15_mixed/1_tracking::def::three_lists](1_tracking.md#15_mixed/1_tracking::def::three_lists)

**Definition (Thresholds for prime powers).**
Put

$$
\beta=11/75,\qquad \alpha=11/85,\qquad
\pi_3=0.128,\qquad \pi_4=16/145,\qquad \pi_5=16/165 .
$$

Thus $7.5\beta=8.5\alpha=1.1$ and $(6.5+2j)\pi_j=1.6$ for $3\le j\le5$.

---

<a id="15_mixed/3_factors::lem::factor_test"></a>`lem::factor_test` << [def::thresholds](#15_mixed/3_factors::def::thresholds), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (Tests for each full prime power).**
For every $\ell^j\parallel h$ write $l=\log_n\ell$, $i=\lceil j/2\rceil$. Within the local budget we can require

$$
\begin{aligned}
1+2x+y+H+(6.5+j)l&>4.1,\\
\max\{1+2x+y+H+(6.5+i)l,\,
1+2x+2y+2H+(2+i)l\}&>4.1 .
\end{aligned}
$$

**Proof.**

From $D$ split the degree $bh$. Since $h<a<b$, the prime $\ell$ has multiplicity $j$ and $\ell^2<bh$. Add $x-H+\delta$ by [tracking](1_tracking.md#15_mixed/1_tracking::lem::tracking) and use $x+z+2y+\delta\le1+x+y$ in the two choices of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors). Thus if either inequality fails we can pay the ordinary cost. For $l\ge0.04$ the second cost saves at least $4.5(0.04)$ from the corresponding first expression. For $l<0.04$ it is at most $2.5+2H+2l<4$ since $jl\le H$. $\blacksquare$

---

<a id="15_mixed/3_factors::lem::main_shapes"></a>`lem::main_shapes` << [def::thresholds](#15_mixed/3_factors::def::thresholds)

**Lemma (A short list).**
The remaining parameters have one of the following forms. Distinct letters for primes in one row denote distinct primes. Use capitals for their logarithms.

| Parameter | Bounds |
| --- | --- |
| $p$ | $P>H_0$ |
| $p^2$ or $pr$ | logarithms of all prime factors exceed $\beta$ |
| $p^3$ | $P>\pi_3$ |
| $p^2r$ | $P>\alpha$, $R>\beta$ |
| $prs$ | $P,R,S>\beta$ |
| $p^3r$ | $1.1/9.5<P<R$, $R>\beta$ |
| $p^4$ or $p^5$ | $P>\pi_4$ or $P>\pi_5$, respectively |

**Proof.**

The first bound comes from [three_lists](1_tracking.md#15_mixed/1_tracking::def::three_lists). By [factor_test](#15_mixed/3_factors::lem::factor_test), for each factor $(6.5+j)l>1.1$, using $1+2x+y+H\le3$. For a pure power we have $(6.5+2j)l>1.6$. For a square the second test at $l\le\beta$ would have maximum at most

$$
\max(2.5+9.5\beta,3+7\beta)<4.1 .
$$

These give the individual bounds.

For at least six factors take the smallest. Then $l\le1/12$, $jl\le H$ and the first test is at most $3.5+6.5/12<4.1$. With five factors and multiplicity of the least at most four it is at most $3+10.5/10<4.1$. With four factors and multiplicity of the least at most two it is at most $3+8.5/8<4.1$. This leaves the table. $\blacksquare$
