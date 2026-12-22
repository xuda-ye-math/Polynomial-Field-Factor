---
namespace: 16_coprime/3_mixed
imports:
  - ../3_computation/10_splitting.md
  - ../4_relations/6_entry.md
  - ../6_four_points/1_restarts.md
  - ../6_four_points/2_rows.md
  - ../14_divisibility/4_exit.md
  - ../15_mixed/3_factors.md
  - 1_pair.md
  - 2_third.md
---

# The two remaining kinds with coprime partners

Suppose $h$ is $p^3r$ or a noncube triple in [coprime](1_pair.md#16_coprime/1_pair::def::coprime). First use [exact_pair](1_pair.md#16_coprime/1_pair::lem::exact_pair) and [missing](2_third.md#16_coprime/2_third::lem::missing). We bound the cost of following a nonmultiple in the partner cell at $E$.

<a id="16_coprime/3_mixed::lem::three_factors"></a>`lem::three_factors` << [16_coprime/2_third::def::third_side](2_third.md#16_coprime/2_third::def::third_side)

**Lemma (Every third-side nonmultiple has at least three factors).**
The following bounds hold for each prime divisor of $G$, with $l$ its logarithm.

$$
\begin{array}{c|ccc}
h & x & \Lambda & l\\ \hline
p^3r & >0.494 & >0.9905 & >0.1157\\
p^2r,\ prs & >0.4618 & >0.8718 & >0.128
\end{array}
$$

Every nonmultiple $t$ at $E$ in [third_side](2_third.md#16_coprime/2_third::def::third_side) has at least three factors. If $t$ misses any $w$ then $B<0.783$.

**Proof.**

1. **Prime sizes.** When $h=p^3r$, the partner $h'$ cannot be a fifth power by the order of selection. If it is a fourth power its base has exponent $H'/4>(0.9905-0.5)/4$. All other bounds follow from [main_shapes](../15_mixed/3_factors.md#15_mixed/3_factors::lem::main_shapes), [coprime](1_pair.md#16_coprime/1_pair::def::coprime) and [exact_pair](1_pair.md#16_coprime/1_pair::lem::exact_pair). For a missed divisor use $B\le1.5-x-2V$ in [missing](2_third.md#16_coprime/2_third::lem::missing) with $V$ at least the minimum exponent for the row of the table.

2. **Two factors.** If $t$ has only two factors, they are distinct. Both occur among the $w$ since every $w$ meets $t$ and their gcd is one. They cannot both divide $h$ or both divide $h'$, since $t>n^\kappa>a$. Write $A$ for the exponent of the factor from $h$. Take $w$ missing the other factor. Then $\log_n g=A$ and

   $$
   B\le1-x-W+2A\le2-2x-\Lambda+2A
   <0.45-2(H-A)+f/2 .
   $$

   Here $W\ge\Lambda+z-1$ and $2\Lambda+f>3.1$.

   For $p^3r$ we have $2(H-A)\ge6P>f/2$, since $R>P$. For three distinct primes the least exponent is at most $(H-A)/2$, giving $f/2\le1.875(H-A)$. For $p^2r$ with $A=P$,

   $$
   f/2=\min(4.25P,3.75R)\le 2(P+R)
   $$

   since $1/4.25+1/3.75>1/2$. With $A=R$ the excess $f/2-2(H-A)$ is at most $0.25P$ and $P<(0.5-\beta)/2<0.177$. Thus $B<0.45+0.25(0.177)<\kappa$ in every case, contradicting [short_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::short_rows). $\blacksquare$

---

<a id="16_coprime/3_mixed::lem::third_cuts"></a>`lem::third_cuts` << [16_coprime/2_third::def::third_side](2_third.md#16_coprime/2_third::def::third_side), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (Two thresholds at $E$).**
Every return in these two cases permits a cut within the cumulative local budget.

**Proof.**

Use two separate applications of [chain_count](../6_four_points/2_rows.md#6_four_points/2_rows::lem::chain_count) for nonmultiples at $E$. Each pays at most $1+0.5-x<1.039$ for width and repetitions, with no extra charge from changes of the pair.

First cut all such rows with $B\le0.68$. Use [three_factors](#16_coprime/3_mixed::lem::three_factors) and [local_bounds](../3_computation/10_splitting.md#3_computation/10_splitting::lem::local_bounds) at both exponents at most $1.039+4.5(0.68)<4.1$, with the second below $1.039+3(0.68)<4$.

Now use the threshold $B\le0.783$. Such a row exists by [missing](2_third.md#16_coprime/2_third::lem::missing) and [three_factors](#16_coprime/3_mixed::lem::three_factors). It need not itself miss a divisor. Use part 2 of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors) with least prime $\ell=n^l$ of multiplicity $j$. Put $i=\lceil j/2\rceil$. The ordinary bounds before the charge of $1.039$ are

$$
2B+(6.5+i)l,\qquad 3B+(2+i)l .
$$

The second cost is at most $1.039+3(0.783)<4$.

1. **At least four factors.** For $j\le2$ the two ordinary bounds are at most $3.875B$. With at least five factors and $j\ge3$ use $(23/6)B$ as in [triple_power](../14_divisibility/4_exit.md#14_divisibility/4_exit::lem::triple_power). With $t=\ell^3s$ for a prime $s>\ell$, take a $w$ missing $\ell$. It must contain $s$. If $w=s$ then $3l<0.783-0.333$. Otherwise comparison gives $3l\le1-x-V<1-0.4618-0.1157$. Thus $l<0.150$. The total is at most

   $$
   1.039+\max\{3.875(0.783),2(0.783)+8.5(0.150),3(0.783)+4(0.150)\}<4.1 .
   $$

2. **Three factors with a missed $w$.** Here $i=1$. If $g=\gcd(t,w)$ has at least two factors,

   $$
   l\le(W-V)/2<(0.5-0.1157)/2<0.193 .
   $$

   If $g$ is prime, $l\le(1-x-V)/2<0.206$ using the two rows of [three_factors](#16_coprime/3_mixed::lem::three_factors) separately. In this latter case $\log_n g\le x-\beta$. Indeed a prime belonging to a composite $h$ or $h'$ leaves at least $\beta$ in the exponent of the remaining factors, by the bounds for semiprimes and the table. If $g=h'$ is itself a prime, $v$ must have a factor from $h$. For the triple case this would give $W>0.8718-0.5+\alpha>0.5$, and for $p^3r$ it gives $W>0.9905-0.5+0.1157>0.5$.

   Thus for prime $g$ we also have $B\le1-x+\log_n g-V<1-\beta-0.1157<0.738$. The ordinary cost is at most

   $$
   1.039+\max\{2(0.783)+7.5(0.193),2(0.738)+7.5(0.206),3(0.783)+3(0.206)\}<4.1 .
   $$

3. **Three factors with no missed $w$.** Choose another nonmultiple $t'$ missing some $w$ in the same state. Here $1<w/\gcd(t',w)\mid w\mid t$, so

   $$
   0.68<\log_n t'\le1.5-x-2l,\qquad l<0.18 .
   $$

   Thus the numerical bound with $l<0.193$ in step 2 applies. $\blacksquare$

---

<a id="16_coprime/3_mixed::prop::no_pair"></a>`prop::no_pair` << [16_coprime/1_pair::def::coprime](1_pair.md#16_coprime/1_pair::def::coprime), [6_four_points/1_restarts::def::stage](../6_four_points/1_restarts.md#6_four_points/1_restarts::def::stage)

**Proposition (What remains with three or more factors).**
Within the local budget the main list has no fourth or fifth powers. Any main parameter with at least three factors, other than a cube, must meet every main parameter.

**Proof.**

Choose by [coprime](1_pair.md#16_coprime/1_pair::def::coprime). Use [exact_pair](1_pair.md#16_coprime/1_pair::lem::exact_pair), [missing](2_third.md#16_coprime/2_third::lem::missing), then [pure_powers](2_third.md#16_coprime/2_third::lem::pure_powers) or [third_cuts](#16_coprime/3_mixed::lem::third_cuts). All histories are retained across changes of kind, and each call is a strict refinement or an exit. A remaining pure power of degree four or five would have a coprime partner. $\blacksquare$
