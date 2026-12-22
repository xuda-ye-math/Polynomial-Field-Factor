---
namespace: 10_signs/4_obstruction
imports:
  - ../6_four_points/3_directions.md
  - ../6_four_points/4_axes.md
  - ../8_prime_indices/1_parameters.md
  - 1_equations.md
  - 2_columns.md
  - 3_plane.md
---

# Excluding the two signed classes

The remaining kernels have dimension at least three. If a correction matrix is nonzero, all coefficient rows are proportional and one modified skew matrix relates the two square spectra.

<a id="10_signs/4_obstruction::lem::higher"></a>`lem::higher` << [10_signs/1_equations::def::pencil](1_equations.md#10_signs/1_equations::def::pencil)

**Lemma (At most one independent equation).**
Suppose the four coordinate forms on $\mathcal L$ are pairwise independent. If $\dim\mathcal L\ge3$, then $\eta=1$, $l=j$, $h=3$, $s=1$ and $D=E=0$.

**Proof.**

1. **A nonzero correction.** First suppose $D\ne0$. If only $E$ is nonzero and $\eta=1$ we may exchange the two positive classes in the argument below, interchanging $V,W$ and replacing $X$ by $-X^\top$. The order $p<v$ is no longer needed.

   All coefficient bounds used after exchanging are just the $o(n^x)$ bound on single entries from [column_sizes](2_columns.md#10_signs/2_columns::lem::column_sizes). If $\eta=-1$ and $D=0$, independence of $B,C$ gives $J_A=0$, impossible since $M_A$ has rank $l$ and $X$ has only three columns.

   As $D^2\ne0$, the row space has dimension one. Write its generator as $(\lambda,1,\beta,\gamma)$ in the coordinate order of [pencil](1_equations.md#10_signs/1_equations::def::pencil). Taking ratios gives

   $$
   \begin{aligned}
   T_A&=\lambda D^2,& J_A&=\beta D^2,& K_A&=\gamma D^2,\\
   T_X&=\lambda DX,& E^2&=\beta J_B,& K_B&=\gamma J_B .
   \end{aligned}
   $$

   Thus $S'=S_A-\lambda D$ satisfies $(S')^2=S_A^2$ and $S'X=-XS_B$. In particular $S_A^2X=XS_B^2$.

2. **Unequal counts.** If $l\ne j$, then $\operatorname{rank}X\le3$ by [image_test](1_equations.md#10_signs/1_equations::lem::image_test). Since $l\ge9$, $J_A=M_A-XX^\top$ is positive in some direction. Hence $\beta<0$ and both $J_A,J_B$ are positive semidefinite. At least one of $K_A,K_B$ is positive semidefinite. If $\eta=-1$, either diagonal bound gives $l\ge h$ since $j=3$ and entries of $V,W$ are odd. This contradicts [image_test](1_equations.md#10_signs/1_equations::lem::image_test).

   For $\eta=1$ the two diagonal bounds on $K_A,K_B$ are $j-l+3-h$ and $l-j+3-h$. Hence $\max(l,j)\ge\min(l,j)+h-3$. Taking the trace of $XX^\top\preceq M_A$ on the column space of $L$ gives

   $$
   lj\le\|X\|_{\mathrm F}^2\le3h .
   $$

   This contradicts $\min(l,j)\ge9$.

3. **Equal counts.** Thus $l=j$ and $\eta=1$. If $\beta\ge0$, the equation $\lambda+p+\beta v+\gamma Q=0$ implies $\gamma<0$, since $|\lambda|=o(n^x)$ by taking an entry with nonzero integral coefficient of $A$. Then $K_A=\gamma D^2$ has a positive diagonal entry, whereas its diagonal entries are at most $3-h\le0$.

   If $\beta<0$, at least one of $K_A,K_B$ is positive semidefinite as in step 2. Thus $h=3$, $s=1$. Now $\operatorname{tr}M_A=l^2$ and $\operatorname{tr}XX^\top\ge l^2$, contradicting $J_A=\beta D^2$ with strictly positive trace.

4. **Zero corrections.** We must have $D=E=0$. By pairwise independence this forces $K_A=K_B=J_A=J_B=0$. Positive definiteness of $M_A,M_B$ gives $l=j$, hence $\eta=1$. The diagonal bounds then give $h=3$ and $s=1$. $\blacksquare$

---

<a id="10_signs/4_obstruction::lem::signed_end"></a>`lem::signed_end` << [10_signs/1_equations::def::pencil](1_equations.md#10_signs/1_equations::def::pencil)

**Lemma (The common contradiction).**
Suppose the coordinates on $\mathcal L$ are pairwise independent. If $\dim\mathcal L=2$, suppose also that $\eta=1$ and the identities of [plane](3_plane.md#10_signs/3_plane::lem::plane) hold there for nonzero $\rho,\sigma$ of the same sign. These conditions are impossible for large $n$.

**Proof.**

By [plane_counts](3_plane.md#10_signs/3_plane::lem::plane_counts) and [higher](#10_signs/4_obstruction::lem::higher), we have $\eta=1$, $D=E=0$, $l=j$, $h=3$, $s=1$. Pairwise independence gives $K_A=K_B=J_A=J_B=0$ and $T_X=Q_X=0$. Thus

$$
VV^\top=LL^\top,\qquad WW^\top=MM^\top,\qquad VW^\top=-LM^\top .
$$

Since $L,M$ have full column rank and $h=3$, there is a real orthogonal matrix $O$ of order three with $V=LO$ and $W=-MO$. For instance the first identity makes the column spaces equal and a left inverse of $L$ gives $OO^\top=I$. The third then fixes $W$.

As $P_A=P_B$, we have $L^\top V+M^\top W=0$. The block from the singletons to class $C$ in [square](../6_four_points/3_directions.md#6_four_points/3_directions::lem::square) therefore gives $B_C N=-NT$. Put $Y=VN=LK$ with $K=ON$ invertible since $P_C$ is positive definite. In the $AC$ block of the square divide by $\sqrt{pQ}$ and multiply on the right by $N$. Then

$$
S_A Y-YT+v(XWN-LP_C)=0 .
$$

Since $\|S_A\|=O(\sqrt l)$, $\|Y\|=O(\sqrt l)$, the integer matrix $S_A Y-YT$ has norm $O(l)=o(v)$ and is divisible by $v$. Thus it vanishes. By [lifted](../6_four_points/3_directions.md#6_four_points/3_directions::lem::lifted), $S_A L=-LT$, giving $TK=-KT$. Finally $4l\|Y\|^2=O(l^2)=o(v)$ since $l^2/v\le n^{2-2u-x}=o(1)$ by [signed_classes](1_equations.md#10_signs/1_equations::def::signed_classes). This contradicts [axes](../6_four_points/4_axes.md#6_four_points/4_axes::lem::axes). $\blacksquare$

---

<a id="10_signs/4_obstruction::prop::sign_obstruction"></a>`prop::sign_obstruction` << [10_signs/1_equations::def::sign_data](1_equations.md#10_signs/1_equations::def::sign_data), [10_signs/1_equations::def::pencil](1_equations.md#10_signs/1_equations::def::pencil)

**Proposition (Two signed classes are impossible).**
The hypotheses of [sign_data](1_equations.md#10_signs/1_equations::def::sign_data) cannot hold for large $n$.

**Proof.**

Apply [signed_end](#10_signs/4_obstruction::lem::signed_end) using [columns](2_columns.md#10_signs/2_columns::lem::columns) for independence and [plane](3_plane.md#10_signs/3_plane::lem::plane) in dimension two. $\blacksquare$

---

<a id="10_signs/4_obstruction::lem::positives"></a>`lem::positives` << [8_prime_indices/1_parameters::def::main](../8_prime_indices/1_parameters.md#8_prime_indices/1_parameters::def::main), [6_four_points/3_directions::def::direction](../6_four_points/3_directions.md#6_four_points/3_directions::def::direction)

**Lemma (Two positive indices).**
Suppose two indices have $d_q=1$ and both direction tests pass. For any fixed $\epsilon_0>0$ and sufficiently large $n$ it is impossible to have

$$
x>0.4+\epsilon_0,\qquad x+4u>4+\epsilon_0 .
$$

**Proof.**

Order the two positive indices increasingly for $p,v$ and use $\eta=1$. We have

$$
3x+2u=(5x+x+4u)/2,\quad x+3u=x+4u-u,\quad
4x+3y+2z\ge x+4u .
$$

For the last inequality use $2z\ge x+y$. Since $u\le1$, these give the fixed gaps of [sign_data](1_equations.md#10_signs/1_equations::def::sign_data), contradicting [sign_obstruction](#10_signs/4_obstruction::prop::sign_obstruction). $\blacksquare$
