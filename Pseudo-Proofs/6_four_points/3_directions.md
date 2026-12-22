---
namespace: 6_four_points/3_directions
imports:
  - ../4_relations/5_estimates.md
  - ../5_sizes/6_counts.md
  - ../5_sizes/7_moments.md
  - 1_restarts.md
  - 2_rows.md
---

# Direction sums for two global colors

Suppose $m=2$, and keep $H$ for the signed tournament matrix of [two](../5_sizes/7_moments.md#5_sizes/7_moments::def::two). The entries of the following small matrices are determined by the triple colors, before any refinement of a fourth point.

<a id="6_four_points/3_directions::def::direction"></a>`def::direction` << [6_four_points/1_restarts::def::stage](1_restarts.md#6_four_points/1_restarts::def::stage), [5_sizes/7_moments::def::two](../5_sizes/7_moments.md#5_sizes/7_moments::def::two)

**Definition (Direction sums).**
For two sets $F,J$ over the same edge, let $\beta_{FJ}$ be the row sum of $H$ on $F\times J$. It is constant by [rows](../4_relations/5_estimates.md#4_relations/5_estimates::lem::rows), including the case $F=J$ as in [parity](../5_sizes/7_moments.md#5_sizes/7_moments::lem::parity). It is known from the triple intersection numbers, and satisfies $|F|\beta_{FJ}=-|J|\beta_{JF}$. The test at a prime index $q$ with $d_q=1$ is

$$
\beta_{FJ}\equiv\pm1\bmod q\qquad
(F\ne J\text{ of index }q).
$$

---

<a id="6_four_points/3_directions::lem::positive_test"></a>`lem::positive_test` << [def::direction](#6_four_points/3_directions::def::direction), [6_four_points/2_rows::def::cells](2_rows.md#6_four_points/2_rows::def::cells)

**Lemma (A failed direction test).**
If the test fails, choose the offending $F$ as one designated set of this index before making the cuts in [short_rows](2_rows.md#6_four_points/2_rows::lem::short_rows). On every return without an exit, $F$ has an internal nonmultiple. For any prime index $q$ with $d_q=1$, if internal nonmultiples at $F$ exist and are all divisible by $G_0$, then

$$
q\nmid G_0,\qquad qG_0<|F| .
$$

For a mixed row of degree $qh$ from $F$ with $h\mid G_0$ we also have $q^2 G_0\le n h$.

**Proof.**

We have $T_q\equiv1\bmod q$ by [unique](../5_sizes/6_counts.md#5_sizes/6_counts::lem::unique). Since the stage contains all sets, the product of the block $H_{FJ}$ with its transpose lies in the internal color algebra by [stage_cost](1_restarts.md#6_four_points/1_restarts::lem::stage_cost). Its diagonal is $T_q$ and its row sums are $\beta_{FJ}^2$. If all internal off-diagonal degrees are divisible by $q$, the test passes. A partner of the chosen set is available by [stage_cost](1_restarts.md#6_four_points/1_restarts::lem::stage_cost).

The sum of the internal nonmultiples is divisible by $q$ and strictly less than $|F|$. Hence it is at least $qG_0$. For a mixed row as stated, its degree has gcd $h$ with each such internal degree. Use [mixed_rows](2_rows.md#6_four_points/2_rows::lem::mixed_rows) with bound $n$ to get $q^2G_0/h\le n$. $\blacksquare$

---

<a id="6_four_points/3_directions::def::block_form"></a>`def::block_form` << [def::direction](#6_four_points/3_directions::def::direction), [6_four_points/2_rows::def::cells](2_rows.md#6_four_points/2_rows::def::cells), [5_sizes/6_counts::def::vectors](../5_sizes/6_counts.md#5_sizes/6_counts::def::vectors)

**Definition (Normalized direction matrix).**
Order the indices as $p,v,Q$, keeping the composite index last if present, for either list with three indices. Call their classes of sets $A,B,C$, of sizes $vQ,pQ,pv$ respectively. Use $l_A,d_A$ for $l_p,d_p$ and likewise for $B,C$. Write

$$
T=\begin{pmatrix}0&1&1\\-1&0&1\\-1&-1&0\end{pmatrix},
\qquad R=2I+T^2=\nu\nu^\top-I,\qquad \nu=(1,-1,1)^\top .
$$

For a fixed forward edge $(X_0,Y_0)$ let $L,M,N$ have rows $(1,H_{X_0Z},H_{Y_0Z})$ for sets of classes $A,B,C$ respectively and any point $Z$ of the indicated set. Write $P_A=L^\top L$, $P_B=M^\top M$, $P_C=N^\top N$.

---

<a id="6_four_points/3_directions::lem::square"></a>`lem::square` << [def::block_form](#6_four_points/3_directions::def::block_form)

**Lemma (Squaring after adding a point).**
In the order of [block_form](#6_four_points/3_directions::def::block_form) the matrix

$$
\mathcal F=
\begin{pmatrix}
 T&\sqrt{vQ} L^\top&\sqrt{pQ} M^\top&\sqrt{pv} N^\top\\
 -\sqrt{vQ}L&B_A&\sqrt{pv} X&\sqrt{pQ} V\\
 -\sqrt{pQ}M&-\sqrt{pv} X^\top&B_B&\sqrt{vQ} W\\
 -\sqrt{pv} N&-\sqrt{pQ}V^\top&-\sqrt{vQ}W^\top&B_C
\end{pmatrix}
$$

satisfies $\mathcal F^2=-nI$. Here each $B_j$ is the skew matrix of direction sums within the class $j$. The matrices $X,V,W$ are integral with odd entries, and

$$
P_j=l_j I+d_j R\qquad(j=A,B,C)
$$

are positive definite.

**Proof.**

Adjoin a point preceding all vertices of $H$. The enlarged matrix squares to $-nI$ by [parity](../5_sizes/7_moments.md#5_sizes/7_moments::lem::parity) and $H\mathbf1=0$. Keep the added point and the two endpoints as individual blocks. The space of block-constant vectors is invariant. Use the orthonormal basis consisting of the block indicators divided by the square roots of the block sizes. The matrix there is $\mathcal F$, since, for example, the direction sum from class $A$ to class $B$ is $p$ times a signed sum of parameters, which is odd by [mixed_rows](2_rows.md#6_four_points/2_rows::lem::mixed_rows) since their sum is $Q$. Equivalently $X_{ij}$ is that signed sum.

The three transitive positions give rows $(1,1,1),(1,1,-1),(1,-1,-1)$. Each occurs $w_j$ times by [parity](../5_sizes/7_moments.md#5_sizes/7_moments::lem::parity) and the three span. The remaining row is $\nu^\top$, occurring $3b_j$ times. The four different outer products sum to $4I$. This gives the asserted Gram matrices. $\blacksquare$

---

<a id="6_four_points/3_directions::lem::lifted"></a>`lem::lifted` << [def::block_form](#6_four_points/3_directions::def::block_form)

**Lemma (A small block at a positive index).**
Suppose $d_A=1$, the test of [direction](#6_four_points/3_directions::def::direction) passes there and $l_A=o(p)$. Take $S_A$ skew with each off-diagonal entry the unique representative $\pm1$ of the corresponding entry of $B_A$ modulo $p$. Put $D_A=(B_A-S_A)/p$. Then $D_A$ is even integral and

$$
S_A^2=LL^\top-(l_A+2)I,\qquad S_A L=-L T .
$$

The analogous assertion holds at the second index after reordering.

**Proof.**

The entries of $B_A$ off the diagonal are odd. In [square](#6_four_points/3_directions::lem::square) reduce the $AA$ block of the square modulo $p$, and reduce the $A0$ block after dividing by $\sqrt{vQ}$. Use $vQ\equiv1\bmod p$ and $n=2+l_AvQ+l_BpQ+l_Cpv$. The differences in the asserted equations have integer entries of magnitude $O(1+l_A)<p$ for large $n$. $\blacksquare$
