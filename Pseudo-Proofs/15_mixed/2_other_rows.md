---
namespace: 15_mixed/2_other_rows
imports:
  - ../4_relations/6_entry.md
  - ../6_four_points/2_rows.md
  - ../14_divisibility/1_counts.md
  - 1_tracking.md
---

# The other two lists

Assume [three_lists](1_tracking.md#15_mixed/1_tracking::def::three_lists). We give a test for the rows divisible by the local index, and two counting inequalities for the partner cells.

<a id="15_mixed/2_other_rows::lem::other_rows"></a>`lem::other_rows` << [15_mixed/1_tracking::def::three_lists](1_tracking.md#15_mixed/1_tracking::def::three_lists), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (Divisibility at a tracked row).**
At $F=C,D$ take all the rows of degree $qw$ in one of the cells from $F$ to $E$ or $F'$. Suppose $\sum w\le n^J$ and let $N$ denote their number. For $W=\log_n w$, put

$$
d=w/\gcd(t_F,w),\qquad V_0=(1+J-Z-U_F)/2 .
$$

For each such row

$$
W\ge U_F+Z-1,\qquad \log_n d\le(1+W-Z-U_F)/2\le V_0,\qquad N\le n^{V_0}.
$$

One can take $J=y$ at $C$ and $J=z$ at $D$.

On returns with $qG>n$, if $V_0\le11/85$ and every prime in $qt_F$ exceeds $n^{V_0}$, we can require $w\mid t_F$ throughout this cell. Still on returns with $qG>n$, for $d>1$ prime to $qt_F$, a cut is available at exponents

$$
3+7.5\log_n d+\log_n N,\qquad
3+3\log_n d+\log_n N
$$

including repetitions.

**Proof.**

Apply [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows) to get

$$
(t_F/\gcd(t_F,w)) qd\le n,\quad
N^2\le n^J\sum_w 1/w\le n^J n/(q t_F).
$$

The two choices of $J$ follow from the list sums and $|C|/c<b$, $|D|/b<c$.

Between such returns the number $N$ cannot decrease. In a partner cell, all nonmultiple descendants of an old multiple have total degree divisible by $q$ and by the **new** $G$, so their total is zero. In a mixed cell use the parameter sum rule. A cut of $qw$ strictly increases $N$. When $d$ is prime to $qt_F$, its prime factors have their full multiplicities in $d$. Apply part 1 of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors) to one of them and sum using $\log_n N$ as in [mismatch_bounds](../14_divisibility/1_counts.md#14_divisibility/1_counts::lem::mismatch_bounds). The stated special case uses $3+8.5(11/85)=4.1$ and $3+4(11/85)<4$. $\blacksquare$

---

<a id="15_mixed/2_other_rows::lem::common_moduli"></a>`lem::common_moduli` << [15_mixed/1_tracking::def::three_lists](1_tracking.md#15_mixed/1_tracking::def::three_lists)

**Lemma (A bound from all three partner sums).**
For each $p=a,b,c$ let the sum of the nonmultiples in its partner cell be $H_p u_p$ with positive integer factors. Write

$$
M=\operatorname{lcm}(H_a,H_b,H_c),\qquad B=H_a H_b H_c/M .
$$

For any parameter $w$ between two of $C,D,E$,

$$
B\le3\min(abc,nw).
$$

In particular if $H_b=H_c=G$ and $H_a\mid G$, then $B=G H_a$.

**Proof.**

Let $T_p=abc/p$. By the partner sum and [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows),

$$
u_p\le T_p/H_p,\qquad
u_p\le nw/(pH_p)\quad\text{at either end of the mixed row}.
$$

Since $T_p\equiv H_pu_p\bmod p$,

$$
0<\sum_p (M/H_p)T_p\prod_{j\ne p}u_j-M\prod_p u_p
\equiv0\bmod abc .
$$

Indeed each positive term is at least the subtracted term, and modulo $p$ the other two positive terms vanish. At least one of the two factors $u_j$ in each term admits the mixed bound. Thus each term is at most $abc\min(abc,nw)/B$, proving the inequality. $\blacksquare$

---

<a id="15_mixed/2_other_rows::lem::two_moduli"></a>`lem::two_moduli` << [15_mixed/1_tracking::def::three_lists](1_tracking.md#15_mixed/1_tracking::def::three_lists)

**Lemma (Two coprime divisors).**
Let $r,s>1$ be coprime to each other and to $abc$. Suppose $rs$ divides all partner nonmultiples at $C,D$. Assume each main parameter and each cofactor $w$ of a degree $cw$ or $bw$ in the corresponding partner cells is divisible by $r$ or $s$. Then

$$
a^2\ge rs\min(r,s).
$$

**Proof.**

Group each summand by a divisor, breaking ties arbitrarily. Thus

$$
a=Ar+Bs,\quad ab=i rs+c(Xr+Ys),\quad ac=j rs+b(X'r+Y's)
$$

with nonnegative coefficients and $i,j>0$. The first coefficients $A,B$ are both positive by coprimality. Multiplying the last two equations and reducing modulo $s$ and $r$ gives $XX'\equiv A^2\bmod s$, $YY'\equiv B^2\bmod r$. If the conclusion fails, $A^2<s$ and $B^2<r$. Then

$$
a^2>(Xr+Ys)(X'r+Y's)\ge(r\sqrt{XX'}+s\sqrt{YY'})^2\ge a^2 ,
$$

a contradiction. $\blacksquare$
