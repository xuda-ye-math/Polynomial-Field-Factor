---
namespace: 7_composite_index/1_parameters
imports:
  - ../4_relations/6_entry.md
  - ../5_sizes/1_rules.md
  - ../5_sizes/2_paths.md
  - ../5_sizes/4_one_pair.md
  - ../5_sizes/6_counts.md
  - ../5_sizes/7_moments.md
  - ../6_four_points/1_restarts.md
  - ../6_four_points/2_rows.md
  - ../6_four_points/3_directions.md
  - ../6_four_points/5_large_index.md
---

# The composite index

Suppose the list has type II. By [alternatives](../5_sizes/7_moments.md#5_sizes/7_moments::prop::alternatives) there are two global colors. A stage<sup>[stage](../6_four_points/1_restarts.md#6_four_points/1_restarts::def::stage)</sup> has the local budget $(4.1,4)$. We first restrict the sizes of the three indices and the mixed rows at a failed direction test.

<a id="7_composite_index/1_parameters::def::special"></a>`def::special` << [6_four_points/3_directions::def::block_form](../6_four_points/3_directions.md#6_four_points/3_directions::def::block_form), [5_sizes/4_one_pair::def::exceptional](../5_sizes/4_one_pair.md#5_sizes/4_one_pair::def::exceptional)

**Definition (Exponents and classes).**
Use $p,v,Q$ as in [exceptional](../5_sizes/4_one_pair.md#5_sizes/4_one_pair::def::exceptional), ordered so that $d_p=1$ and $d_v<0$. Use the classes $A,B,C$ of [block_form](../6_four_points/3_directions.md#6_four_points/3_directions::def::block_form), of sizes $vQ,pQ,pv$. Put

$$
x=\log_n p,\quad y=\log_n v,\quad z=\log_n Q,\quad
\psi=\max(1-x-z,1-y-z).
$$

---

<a id="7_composite_index/1_parameters::lem::ranges"></a>`lem::ranges` << [def::special](#7_composite_index/1_parameters::def::special)

**Lemma (Restricting the indices).**
One can exit or assume

$$
\begin{gathered}
0.393<x,y<0.44,\quad 0.56<z<0.587,\quad
0\le\psi<\min(0.031,1.875(z-0.56)),\\
2x+5.75z>4.1,\qquad
y\le (1.875(0.44)+x)/2.875 .
\end{gathered}
$$

Each class contains at most $n/(Q\max(p,v))\le n^\psi$ sets.

**Proof.**

Temporarily arrange $x\le y$, without regard to signs. Try splitting one set of size $pQ$ by the smallest prime in $Q$. Its multiplicity is at most two since $p\nmid Q$. The first term in part 2 of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors) has exponent at most $2x+5.75z$. The other term is bounded by $3+1.5z$, less than $4.1$ if the first bound is within budget since $x>0.295$<sup>[degrees](../5_sizes/1_rules.md#5_sizes/1_rules::def::degrees)</sup>. The second cost exponent is at most $3.5$. Hence we may take $2x+5.75z>4.1$, or $\psi<1.875(z-0.56)$.

Take a pair row of size $pv$ from the forward to the reverse fiber in [connected](../5_sizes/2_paths.md#5_sizes/2_paths::lem::connected). There is a larger row in that cell since $pv\nmid k$, and the pair occurs by [count_symmetry](../5_sizes/6_counts.md#5_sizes/6_counts::lem::count_symmetry). For a path to such a target both input degrees are $pv$. For target $pQ$ we have $d_L=vg$, for target $vQ$ we have $d_L=pg$, where $g\le pv/Q<\min(p,v)$. Use [path_cut](../5_sizes/2_paths.md#5_sizes/2_paths::lem::path_cut). At $g=1$ the two exponents are at most $1+6.1(0.44)<4$. Otherwise the ordinary exponent is bounded by

$$
x+z+2y+9.5(x+y-z),
$$

using $x\le y$ to compare the two targets. The second is at most $1+2(0.44)+5(0.32)<4$. Hence the display may be taken greater than $4.1$.

Here $\psi=1-x-z$. The last strict inequality reads $10.5\psi+11.5(1-y-z)+30.5(z-0.56)<0.82$. Together with $\psi<1.875(z-0.56)$ it gives

$$
\psi<\frac{1.875(0.82)}{30.5+10.5(1.875)}<0.031,\qquad
x>0.44-\frac{2.875(0.82)}{30.5+10.5(1.875)}>0.393 .
$$

Also $z<0.56+0.82/30.5<0.587$. Restore the signs. Both $x,y$ are at most $1-z$ and greater than $0.44-2.875(z-0.56)$, giving the stated bound on $y$. As $Q>p,v$, [few_sets](../6_four_points/5_large_index.md#6_four_points/5_large_index::lem::few_sets) gives the bound on all three classes. $\blacksquare$

---

<a id="7_composite_index/1_parameters::def::special_cell"></a>`def::special_cell` << [def::special](#7_composite_index/1_parameters::def::special), [6_four_points/2_rows::def::cells](../6_four_points/2_rows.md#6_four_points/2_rows::def::cells)

**Definition (A cell at a failed test).**
If the test of [direction](../6_four_points/3_directions.md#6_four_points/3_directions::def::direction) fails at $p$, fix $F$ of class $A$ as in [positive_test](../6_four_points/3_directions.md#6_four_points/3_directions::lem::positive_test). Choose a set $C_0$ of class $C$ with $X_0\to Z$ for every $Z\in C_0(X_0,Y_0)$ over the forward edge $X_0\to Y_0$. This exists by [parity](../5_sizes/7_moments.md#5_sizes/7_moments::lem::parity). Take these as two of the six designated sets. Use [short_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::short_rows), including the rows to $C_0$ from every set and from $F$ to every set of class $A$.

The parameters $h$ in $F\to C_0$ sum to $v$ and have gcd one. Write $H=\log_n h$. Every internal nonmultiple $u$ at $F$ satisfies

$$
g=\gcd(u,h)>1,\qquad uph/g^2\le n
$$

by [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows) and [short_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::short_rows).

---

<a id="7_composite_index/1_parameters::lem::shapes"></a>`lem::shapes` << [def::special_cell](#7_composite_index/1_parameters::def::special_cell), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (Possible parameters).**
Within the local budget one can impose the following list at all returns. Here $r,s$ are primes and $R,S$ their logarithms to base $n$.

| Parameter | Bounds |
| --- | --- |
| prime | $H>0.233$ |
| $rs$, possibly square | $0.15<R\le S$ |
| $r^2s$, $r\ne s$ | $0.13<R<0.145$, $0.15<S<0.18$, $x>0.409$ |
| $r^3$ | $0.129<R<0.147$ |
| $r^4$ | $0.10<R<0.11$ |

At returns with no prime parameter one can further require just semiprimes and cubes, with

$$
H>K=\frac{3.1-2x}{5.75}>0.386,\qquad
R>R_0=\frac{3.1-2x-3y+K}{7.5}>0.171
$$

where the bound on $R$ applies only to the smaller factor of a semiprime. Its other factor then has $S<0.269$.

**Proof.**

1. **All returns.** Use a smallest parameter first. For $1<h\le n^{0.233}$ use the full chain on a factor of $h$ in the degree $ph$ by [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors). The ordinary exponent including source width is $1+2(0.44)+9.5(0.233)<4.1$. For $h=1$ the degree is below the threshold in [short_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::short_rows). The smallest parameter never increases and at least halves upon every such cut. Later mixed cuts cost at most $1+y-0.233<1.207$ in source width and repetitions, since a cut increases the number of parameters by [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows).

   For a nonsquare semiprime with $R\le0.15$ use the full chain at $r$. For a square use complementary levels at $r$. For both the first ordinary term costs at most $1.207+4(0.44)+7.5(0.15)<4.1$ and the square has second ordinary term at most $1.207+3(0.44)+9(0.15)<4.1$.

   For all higher powers and products use the full chain. The increment over $2(x+H)$ for a smallest factor of multiplicity $j$ is $(6.5+j)R$. For three distinct primes this is at most $2.5H$, for four factors other than a fourth power at most $9.5H/4$, and for five or more at most $2.3H$. For $r^2s$ use $r$ if $R\le0.13$ or $s$ if $S\le0.15$. For a fourth power cut when $R\le0.10$. All these cuts fit by

   $$
   1.207+4(0.44)+\max\{2.5(0.44),8.5(0.13),7.5(0.15),10.5(0.10)\}<4.1 .
   $$

   For a cube with $R\le0.129$ use $1.207+2(0.44)+15.5(0.129)<4.1$. In the remaining $r^2s$ case the bounds on $R,S$ follow from $2R+S<0.44$. The smaller of $8.5R,7.5S$ is at most $(255/94)H$. Thus $x\le0.409$ permits a cut since

   $$
   1.207+2(0.409)+(2+255/94)(0.44)<4.1 .
   $$

2. **No primes.** For $H\le K$ cut the smallest parameter. For a semiprime the two ordinary bounds are $1+2x+5.75K$ and $1+3x+4.5K$ by [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors), with $1.25K>x$. The other shapes have full-chain increment at most $3.75H$. The smallest parameter argument applies even if prime parameters occur between these returns.

   Now the combined exponent for source width and repetitions is at most $1+y-K<1.054$. Eliminate $r^2s$ and fourth powers by

   $$
   1.054+4(0.44)+(255/94)(0.44)<4.1 .
   $$

   For a semiprime with $R\le R_0$ we have $K<H<y$ by $h<v$, so $2R_0<K$. Thus $r$ occurs once. The full-chain bound is $1+y-K+2(x+y)+7.5R_0=4.1$.

3. **Second costs.** Every chosen factor is smaller than $p$, with its maximal power inside $h$. For logarithm $l\ge0.025$ the second exponent saves at least $4.5(0.025)$ from the first ordinary term. Otherwise the second exponent is at most $1.207+4(0.44)+0.05+0.44<4$. $\blacksquare$
