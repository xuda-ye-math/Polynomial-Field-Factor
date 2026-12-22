---
namespace: 3_computation/6_support
imports:
  - ../1_arithmetic/1_model.md
  - ../1_arithmetic/2_substitution.md
  - ../1_arithmetic/4_products.md
  - ../2_geometry/1_cover.md
  - 2_ideals.md
  - 5_projection.md
---

# Finite support with multiplicities

Work over a field $k$ of the cover<sup>[cover](../2_geometry/1_cover.md#2_geometry/1_cover::def::cover)</sup>, possibly repeated over a family<sup>[family](../1_arithmetic/4_products.md#1_arithmetic/4_products::def::family)</sup> of preceding variables. Write $w$ for the absolute dimension including these variables. A varying field test can always interrupt with the corresponding earlier split. Points used only for divisor arithmetic can be nonrational.

<a id="3_computation/6_support::def::cost"></a>`def::cost` << [1_arithmetic/1_model::def::time](../1_arithmetic/1_model.md#1_arithmetic/1_model::def::time), [1_arithmetic/4_products::def::family](../1_arithmetic/4_products.md#1_arithmetic/4_products::def::family)

**Definition (Cost convention).**
For sizes $A,B\ge0$, the pair $(A,B)$ denotes, for every fixed $\delta>0$, a bit cost at most

$$
\widetilde O_\delta\bigl((wA)^{1+\delta}M+(wB)^{1+\delta}M^2\bigr).
$$

The first entry charges ordinary operations and substitutions. The second pays for Frobenius operations. A newly introduced split variable of width $h$ multiplies both entries by $h$ until eliminated. Sums of simultaneous costs use the sum of sizes, since $\sum_i a_i^{1+\delta}\le(\sum_i a_i)^{1+\delta}$ for nonnegative $a_i$.

---

<a id="3_computation/6_support::lem::radical"></a>`lem::radical` << [1_arithmetic/4_products::def::family](../1_arithmetic/4_products.md#1_arithmetic/4_products::def::family), [def::cost](#3_computation/6_support::def::cost)

**Lemma (Multiplicity groups).**
Given a monic $G$ of degree $D\ge1$ over the coefficient family, compute its squarefree part and the monic squarefree polynomials $g_r$ of roots of exact multiplicity $r$ at cost $(D,D)$. Empty groups are omitted.

**Proof.**

The quotient $V=G/\gcd(G,G')$ contains once each root of multiplicity prime to $p$. Strip those roots completely by dividing $G$ by $\gcd(G,V^D\bmod G)$. What remains is a $p$th power. Take the formal $p$th root by inverse Frobenius on the coefficients and recurse for its distinct roots. Multiply the result by $V$. The degrees in this recursion decrease at least geometrically. For coefficient fields of degree $h$ over $\mathbb F_p$ the inverse is the $p^{h-1}$ power by [Frobenius](../1_arithmetic/2_substitution.md#1_arithmetic/2_substitution::lem::Frobenius).

To separate multiplicities at a threshold $j$ use $G/\gcd(G,(\operatorname{rad} G)^j\bmod G)$. Its roots are precisely those of multiplicity greater than $j$, with $j$ removed. Take its squarefree part and use a sufficiently high power to strip exactly these roots from the original polynomial for the complementary child. Record the removed offset in the first child. Bisect the remaining possible multiplicities, stopping at a single value. At each depth total degree is at most $D$. Use [arithmetic](../1_arithmetic/1_model.md#1_arithmetic/1_model::lem::arithmetic) and [tests](../1_arithmetic/4_products.md#1_arithmetic/4_products::lem::tests) throughout. $\blacksquare$

---

<a id="3_computation/6_support::def::blocks"></a>`def::blocks` << [2_geometry/1_cover::def::cover](../2_geometry/1_cover.md#2_geometry/1_cover::def::cover), [1_arithmetic/4_products::def::family](../1_arithmetic/4_products.md#1_arithmetic/4_products::def::family)

**Definition (Point blocks).**
A block specifies the geometric points of

$$
\bigl(k[X]/g\bigr)[Y]/J
$$

with $g$ monic squarefree prime to $P$ and $J$ a monic divisor of $Y^\ell-P(X)$ modulo $g$. Both degrees are positive. Its size is $\deg g\cdot\deg_Y J$. A positive multiplicity is attached separately. In a family the equations vary over the preceding variables and the degrees are common.

---

<a id="3_computation/6_support::lem::support"></a>`lem::support` << [2_geometry/1_cover::def::cover](../2_geometry/1_cover.md#2_geometry/1_cover::def::cover), [3_computation/2_ideals::def::ideal](2_ideals.md#3_computation/2_ideals::def::ideal), [def::blocks](#3_computation/6_support::def::blocks), [def::cost](#3_computation/6_support::def::cost), [1_arithmetic/1_model::as::multiplication](../1_arithmetic/1_model.md#1_arithmetic/1_model::as::multiplication)

**Lemma (Reading a finite divisor).**
Suppose $s\le D=O(\ell s^2)$. Let $A$ be finite effective of degree $D$ avoiding the branch divisor $R$, with known $G_A$ and reduced basis for $J_A$. One can obtain disjoint blocks for its support, their multiplicities and the binary indicators of these multiplicities in

$$
\bigl(k[X]/\operatorname{rad}G_A\bigr)[Y]/(Y^\ell-P(X))
$$

at cost $(\ell^3D,D)$. The block sizes times multiplicities sum to $D$. The same bound holds for the zero divisor on the affine curve of a polynomial of weight $O(D/\ell+s)$ with known degree $D$ of its finite zeros, avoiding $R$.

**Proof.**

1. **Orders.** Take the groups of [radical](#3_computation/6_support::lem::radical) for $G_A$. For one group $g_r$ of degree $d_r$, work modulo $g_r(X),Z^r$. Lift the simple root

   $$
   B(Z)^\ell=P(X+Z)/P(X),\qquad B(0)=1 .
   $$

   In the power series substitutions $X\mapsto X+Z$, $Y\mapsto YB(Z)$, the variable $Z$ is the local parameter at each point above the group. Start at $H_0=Y^\ell-P(X)$. Obtain $H_{j+1}$ by taking the gcd of $H_j$ with the coefficients of $Z^j$ in all substituted basis columns, for $0\le j<r$. Thus $H_j$ cuts out the points of multiplicity at least $j$, since one of the generators attains the ideal order. Set $H_{r+1}=1$ since the total above a horizontal coordinate is $r$.

   Take the quotients $H_j/H_{j+1}$ for $1\le j\le r$. In each degree slice retain a block only when the quotient has positive degree. This test is part of the degree calculation below.

   A polynomial can itself serve as sole generator. Its projection is the monic associate of the product of its conjugates. Divide by the nonzero leading coefficient before grouping the multiplicities.

2. **Costs.** First distribute $P$ and each input coordinate by a remainder tree to the moduli $g_r^r$. These suffice since $g_r(X+Z)^r$ vanishes in the indicated algebra. Compute the substitutions by [projection](5_projection.md#3_computation/5_projection::lem::projection), with length $r d_r$ for each coordinate, and the powers of $B$ by ordinary series operations. There are at most $\ell^2$ coordinates, and $\sum_r r d_r=D$. Computing a projection by a balanced product as in [generators](2_ideals.md#3_computation/2_ideals::lem::generators) also fits.

   A gcd in $Y$ of degrees at most $\ell$ can use ordinary Euclidean division. On a leading coefficient test split the current squarefree horizontal modulus by gcd, retaining both pieces and continuing from that test. Unit inversions use extended gcd over the horizontal variable. Any disagreement below the horizontal variable interrupts as in [tests](../1_arithmetic/4_products.md#1_arithmetic/4_products::lem::tests).

   Along any one horizontal coordinate the polynomial calculation costs $O(\ell^2)$ scalar operations and tests. At a horizontal split reduce the current $O(\ell)$ coefficients on the two pieces. There are $O(\ell)$ degree tests along a path, since the degrees decrease and skipped leading coefficients are discarded.

   Thus each gcd costs $\widetilde O(\ell^2 d_r)$ scalar work, charging each step to the horizontal degree on which it runs. Recombine by CRT, using zero padding and recording the degree slices. One may group the slices anew at each gcd. The $\ell$ columns and $r$ orders give the stated cost.

3. **Indicators.** In each fixed-degree slice put $C=Y^\ell-P(X)$. The element

   $$
   H_j'(Y)\,(C/H_j)(Y)/C'(Y)\pmod C
   $$

   is one on $H_j$ and zero elsewhere by differentiating the product. The inverse exists by separability. Successive differences indicate exact multiplicities. Add the disjoint indicators selected by a given bit, and combine the horizontal slices by CRT. These calculations fit the same cost. $\blacksquare$
