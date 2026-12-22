---
namespace: 15_mixed/4_semiprimes
imports:
  - ../4_relations/6_entry.md
  - ../6_four_points/2_rows.md
  - 1_tracking.md
  - 3_factors.md
---

# A chain of semiprime parameters

We consider only main parameters in this subsection. The tests of [factor_test](3_factors.md#15_mixed/3_factors::lem::factor_test) used the number of parameters of a given size. To treat a small semiprime we can follow a single chain inside the chosen color.

<a id="15_mixed/4_semiprimes::def::semiprimes"></a>`def::semiprimes` << [15_mixed/3_factors::def::thresholds](3_factors.md#15_mixed/3_factors::def::thresholds)

**Definition (Two size tests).**
Put

$$
H_1=\min\{0.390,(3.1-x-y)/5.75\},\qquad
H_2=\min\{H_1,(3.1-x-2y)/4.5\}.
$$

A semiprime parameter is eligible if $H\le H_1$ for a nonsquare or $H\le H_2$ for a square. Put $\sigma=42/115$ and $\sigma_0=16/45$. Thus $H_1\ge\sigma$ and $H_2\ge\sigma_0$.

---

<a id="15_mixed/4_semiprimes::lem::eligible"></a>`lem::eligible` << [def::semiprimes](#15_mixed/4_semiprimes::def::semiprimes)

**Lemma (Restrictions before a cut).**
Every semiprime parameter satisfies

$$
3y+4.75H>3.1\quad\text{or}\quad4y+3.5H>3.1 ,
$$

where only the first alternative is needed for a nonsquare. In particular

$$
x>21/55,\qquad H>0.314,\qquad z+H+H_0>1 .
$$

All primes dividing an eligible parameter are smaller than $n^{H_0}$.

**Proof.**

For a nonsquare use the first test of [factor_test](3_factors.md#15_mixed/3_factors::lem::factor_test) on the smaller factor, and for a square the second test. They give $2x+y+4.75H>3.1$ or $2x+2y+3.5H>3.1$. Using $H\le x$, $y\le1/2$ gives $x>21/55$. Using $x\le y\le1/2$ gives $H>0.314$. Furthermore

$$
H+z>\min\{(3.1+1.75y)/4.75,(3.1-0.5y)/3.5\}
>1-2.1/9.5
$$

by $y\ge x>21/55$.

For eligibility we have $9.5H_0\ge3.1-x-y\ge5.75H$. A square now has the required property. For a nonsquare write $P$ for the logarithm of the smaller prime. By the first test,

$$
7.5P>4.75H-x,\qquad H-P<(2.75H+x)/7.5<5.75H/9.5\le H_0,
$$

where $H>0.314$ and $x\le1/2$ suffice. $\blacksquare$

---

<a id="15_mixed/4_semiprimes::lem::next_semiprime"></a>`lem::next_semiprime` << [def::semiprimes](#15_mixed/4_semiprimes::def::semiprimes)

**Lemma (A descendant must still be eligible).**
Cut an eligible main color and restore [factor_test](3_factors.md#15_mixed/3_factors::lem::factor_test), [main_shapes](3_factors.md#15_mixed/3_factors::lem::main_shapes) and the preceding conditions. If $t_C$ is unchanged and there is no exit, an eligible descendant occurs.

**Proof.**

Let $h$ be the old parameter. Since $H\le0.390$, the bounds of [main_shapes](3_factors.md#15_mixed/3_factors::lem::main_shapes) exclude descendants having at least four factors or three factors other than a cube. For instance $2\alpha+\beta>0.390$. A cube $p^3$ would give $H>3\pi_3=0.384$ and

$$
(12.5/3)H>12.5P>3.1-2x-y\ge5.75H-x
$$

by [factor_test](3_factors.md#15_mixed/3_factors::lem::factor_test). This gives $x>(19/12)H>1/2$, impossible.

Suppose no descendant is eligible. The remaining parameters inside the old color are then primes and possibly squares $p^2$ with $H_2<2P<H\le H_1$. All of them, and $h$, divide $t_C$. Each new prime parameter is coprime to $h$ by [eligible](#15_mixed/4_semiprimes::lem::eligible).

1. **A shared base.** If such a square occurs, $H_2=(3.1-x-2y)/4.5$ gives

   $$
   z+3P> y+(3.1-x-2y)/3\ge 3.1/3 .
   $$

   If $p\mid h$, then $h=pr$ for a prime $r>p$. There must be another value $w$ among the descendants since $p^2\nmid h$. It is coprime to $p^2r$. Indeed a prime parameter exceeds both primes of $h$, and a different square has base other than $p,r$ since $r^2>h$. Thus $p^2rw\mid t_C$. Comparing $cw$ with $t_C$ by [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows) gives $cp^2r\le n$, impossible.

2. **Coprime values.** All remaining descendants are now coprime to $h$. The sum over all descendants is $h$. If all had a common value, that value would exceed one and divide $h$, a contradiction. Choose two different values $w,w'$. They are coprime to one another, since the bases of squares are below $n^{0.195}$ while prime parameters exceed $n^{H_0}$. Thus $hww'\mid t_C$. Comparing $cw$ with $t_C$ gives $chw'\le n$, contrary to $z+H+H_0>1$ by [eligible](#15_mixed/4_semiprimes::lem::eligible). $\blacksquare$

---

<a id="15_mixed/4_semiprimes::prop::semiprime_test"></a>`prop::semiprime_test` << [def::semiprimes](#15_mixed/4_semiprimes::def::semiprimes), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Proposition (Removing eligible entries).**
We may require $H>H_1$ for nonsquare semiprimes and $H>H_2$ for squares. Thus every semiprime satisfies

$$
H>\sigma_0,\qquad y+H>0.8 ,
$$

and every nonsquare semiprime has $H>\sigma$.

**Proof.**

Cut $bh$ from $D$, continuing within the chosen color by [next_semiprime](#15_mixed/4_semiprimes::lem::next_semiprime). While $t_C$ is unchanged, parameters on the chain decrease strictly among divisors of $t_C$. By [tracking](1_tracking.md#15_mixed/1_tracking::lem::tracking) it suffices to add $\delta$ for repetitions.

For a nonsquare use part 1 of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors) on the smaller prime. For a square use part 2. The ordinary bound is $1+x+y+5.75H$, with the additional bound $1+x+2y+4.5H$ to check for a square. These fit by eligibility. The second cost is at most $2+3.5(0.390)<4$.

For the last claims use [eligible](#15_mixed/4_semiprimes::lem::eligible). We have $3y+4.75H\le3.875(y+H)$ since $H\le y$, and if $4y+3.5H>3.1$ then $4(y+H)>3.1+\sigma_0/2>3.2$. $\blacksquare$
