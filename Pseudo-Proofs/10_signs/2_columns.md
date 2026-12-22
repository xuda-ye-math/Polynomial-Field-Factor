---
namespace: 10_signs/2_columns
imports:
  - ../6_four_points/3_directions.md
  - ../6_four_points/5_large_index.md
  - 1_equations.md
---

# Bounds for the four columns

Assume [signed_classes](1_equations.md#10_signs/1_equations::def::signed_classes) and use the integral linear system of [pencil](1_equations.md#10_signs/1_equations::def::pencil). Bounds in this module refer to individual scalar coefficients. All estimates are uniform in the counts $l,j,h$.

<a id="10_signs/2_columns::def::scales"></a>`def::scales` << [10_signs/1_equations::def::signed_classes](1_equations.md#10_signs/1_equations::def::signed_classes)

**Definition (Sizes for the coefficient bounds).**
Use the following real numbers, all at least one except possibly $P_0$.

$$
M_0=\frac n{p^2},\quad P_0=\frac n{v^2},\quad
R=\frac n{pv},\quad T_1=\frac n{pQ},\quad S=\frac n{vQ},\quad H=n^{1-u}.
$$

In particular $RT_1=M_0 S$ and $T_1P_0=RS$.

---

<a id="10_signs/2_columns::lem::column_sizes"></a>`lem::column_sizes` << [def::scales](#10_signs/2_columns::def::scales), [10_signs/1_equations::def::pencil](1_equations.md#10_signs/1_equations::def::pencil)

**Lemma (Coefficient bounds).**
In the order $w,A,B,C$, the four coefficients of any individual equation are

$$
O(\sqrt{RT_1}),\qquad O(M_0),\qquad O(R),\qquad O(T_1).
$$

In particular all entries are $o(n^x)$ since $x>0.38$ and $R,T_1\le H\le n^{1-2x}$.

**Proof.**

1. **Sizes.** The prime $p$ is within a factor two of $n^x$. Indeed if $Q<p$ then $\eta=1$ and $1+spv=(v+p)Q$ gives $p<2Q$. Thus

   $$
   S\ll R,T_1\le H\ll M_0,\qquad P_0\le R,\qquad
   l,j,h\le S,\qquad s<2Q/p .
   $$

   Here the count bound uses [few_sets](../6_four_points/5_large_index.md#6_four_points/5_large_index::lem::few_sets). We use $\ll$ for a bound up to an absolute factor. In particular $sS<2R$.

2. **Operators.** By [square](../6_four_points/3_directions.md#6_four_points/3_directions::lem::square), [equations](1_equations.md#10_signs/1_equations::lem::equations) and the triangle inequality,

   $$
   \begin{gathered}
   \|S_A\|,\|S_B\|\ll\sqrt S,\quad
   \|D\|\ll\sqrt{M_0},\quad\|E\|\ll\sqrt{P_0},\\
   \|X\|\le\sqrt R,\qquad\|V\|\le\sqrt{T_1},\qquad\|W\|\le\sqrt S .
   \end{gathered}
   $$

   Here $\|E\|\le(\sqrt n+\|S_B\|)/v$ also works for $P_0<1$. Each of $G_A,G_B,LM^\top$ has entries of magnitude at most three. Apply these bounds to [pencil](1_equations.md#10_signs/1_equations::def::pencil). For example $\|T_A\|\ll\sqrt{M_0 S}$, $\|T_X\|\ll\sqrt{RS}$, and the scalar parts of $M_A,M_B$ are $O(R)$. This gives the four column bounds. $\blacksquare$

---

<a id="10_signs/2_columns::lem::columns"></a>`lem::columns` << [10_signs/1_equations::def::sign_data](1_equations.md#10_signs/1_equations::def::sign_data), [def::scales](#10_signs/2_columns::def::scales), [10_signs/1_equations::def::pencil](1_equations.md#10_signs/1_equations::def::pencil)

**Lemma (Independence by minors).**
Under [sign_data](1_equations.md#10_signs/1_equations::def::sign_data), the four coordinate forms on $\mathcal L$ are pairwise independent. In particular $\dim\mathcal L\ge2$.

**Proof.**

By [column_sizes](#10_signs/2_columns::lem::column_sizes) all minors of orders up to three are

$$
O(M_0H^2)=O(n^{3-2x-2u})=o(n^x)
$$

by [sign_data](1_equations.md#10_signs/1_equations::def::sign_data). If two coordinates were dependent on $\mathcal L$, the row span would contain a nonzero vector supported on them. Take an independent basis of rows. To annihilate the other two columns, take a minimal dependent subset of the rows restricted to those columns.

Its size is at most three. Using signed maximal minors on independent restricted columns gives an integral combination whose full entries are minors of order at most three. In the one-row case use coefficient one. The full vector is nonzero by independence and kills $(1,p,v,Q)$ by [equations](1_equations.md#10_signs/1_equations::lem::equations). This is impossible since each remaining entry has magnitude below the smaller prime bound $n^x$ and the two coordinates are coprime. $\blacksquare$

---

<a id="10_signs/2_columns::lem::small_equation"></a>`lem::small_equation` << [10_signs/1_equations::def::sign_data](1_equations.md#10_signs/1_equations::def::sign_data), [def::scales](#10_signs/2_columns::def::scales), [10_signs/1_equations::def::pencil](1_equations.md#10_signs/1_equations::def::pencil)

**Lemma (An equation for two-by-two minors).**
Assume the gaps of [sign_data](1_equations.md#10_signs/1_equations::def::sign_data). Unless $\dim\mathcal L=4$ or a contradiction is already obtained, there is a nonzero row or difference of rows whose $w,B,C$ coefficients are bounded by

$$
O(\sqrt{RS}),\quad O(P_0),\quad O(\sqrt{T_1 S}) .
$$

For this row and any general row, the absolute minors on columns $(C,w),(B,w),(B,C)$ are respectively bounded by

$$
O(T_1\sqrt{RS}),\qquad O(R\sqrt{RS}),\qquad O(R\sqrt{T_1S}) .
$$

**Proof.**

1. **If $E\ne0$.** Its square is not scalar, since a skew matrix of odd order is singular and $E^2=0$ implies $E=0$. In the second expression of [pencil](1_equations.md#10_signs/1_equations::def::pencil) take an off-diagonal entry or the difference of two diagonal entries with nonzero $B$ coefficient. This removes the scalar part of $M_B$. Thus the $w,A,B$ coefficients are $O(\sqrt{SP_0}),O(R),O(P_0)$, respectively, since $s\le2Q/p\le2R$. Substituting $(1,p,v,Q)$ gives the fourth bound

   $$
   O\big((\sqrt{SP_0}+pR+vP_0)/Q\big)=O(S).
   $$

2. **If $E=0$.** The second expression and [columns](#10_signs/2_columns::lem::columns) imply $J_B=K_B=0$. Thus $X^\top X=M_B$ is positive definite. If the third expression has a nonzero row, use it. Its $w$ coefficient is $O(\sqrt{RS})$, its $B$ coefficient vanishes and its $C$ coefficient is $O(\sqrt{T_1S})$.

   Otherwise $DX=0$ and $S_AX=-XS_B$. If $\eta=1$, $X$ has rank $j\ge9$ so [image_test](1_equations.md#10_signs/1_equations::lem::image_test) forces $l=j$. Then $D=0$ and the first expression vanishes by independence of $B,C$. This gives dimension four.

   If $\eta=-1$, $K_B=0$ gives $l\ge h$ from its diagonal. Since $X^\top X=M_B$ has trace $3h$, oddness gives $3l\le3h$. Hence $l=h$ and every entry of $X$ is a sign. By [image_test](1_equations.md#10_signs/1_equations::lem::image_test) its columns are in the span of $L$. As in that proof the spectrum of $X^\top X$ is then $l+2,l-1,l-1$, whereas $M_B$ has spectrum $h-2s,h+s,h+s$.

3. **Minors.** Use [column_sizes](#10_signs/2_columns::lem::column_sizes) for the other row. For $(C,w)$ the products are $O(T_1\sqrt{RS})$. For $(B,w)$ use $P_0\sqrt{RT_1}\le R\sqrt{RS}$ since $P_0 T_1=RS$ and $P_0\le R$. For $(B,C)$ use $P_0 T_1=RS\ll R\sqrt{T_1S}$. $\blacksquare$
