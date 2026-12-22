---
namespace: 2_geometry/5_sections
imports:
  - 1_cover.md
---

# Computing a class preimage

Fix the cover<sup>[cover](1_cover.md#2_geometry/1_cover::def::cover)</sup> over a finite extension $k$ of $K$ and a branch point $P_i$. The index $i$ may be a root variable. Put $m=8s$.

<a id="2_geometry/5_sections::def::short"></a>`def::short` << [2_geometry/1_cover::def::cover](1_cover.md#2_geometry/1_cover::def::cover)

**Definition (Short divisor).**
Represent a degree zero class by $D=E-mI$, where $E$ is finite effective of degree $\ell m$ and avoids the branch points. Write $G_0$ for the monic polynomial of $\pi_*E$ and $G=G_0/G_0(x_i)$.

---

<a id="2_geometry/5_sections::lem::moving"></a>`lem::moving` << [2_geometry/1_cover::def::cover](1_cover.md#2_geometry/1_cover::def::cover), [def::short](#2_geometry/5_sections::def::short)

**Lemma (Existence of short representatives).**
Every rational divisor $D_0$ of degree zero has a short representative over its field of definition. The correcting function can be prescribed to have leading coefficient one, after removal of the allowed poles, at all branch and infinity points.

**Proof.**

For a divisor $Z$ let $L(Z)$ consist of zero and the functions $f$ with $\operatorname{div}f+Z\ge0$. At a point $Q$ use the local parameter to multiply by its $Z_Q$th power before evaluation. For $Z=D_0+mI$ the simultaneous evaluation map at $R+I$ has kernel $L(Z-R-I)$. Since $\ell m-s-\ell>2g-2$ by [local](1_cover.md#2_geometry/1_cover::lem::local), Riemann–Roch<sup>[Curves](../references.md#references::ref::Curves)</sup> gives codimension $s+\ell$. Choose all values one. Then $E=Z+\operatorname{div}f$ has the required properties. $\blacksquare$

---

<a id="2_geometry/5_sections::def::sections"></a>`def::sections` << [2_geometry/1_cover::def::cover](1_cover.md#2_geometry/1_cover::def::cover), [def::short](#2_geometry/5_sections::def::short)

**Definition (Data for division).**
Suppose $[D]=\lambda[H]$ over $k$. For the existence argument take $D=\lambda H+\operatorname{div}h$. After scaling $h(P_i)=1$ one has $\operatorname{Norm}h=G$, by pushing down the divisor and evaluating at $x_i$. Choose any $\gamma\in k[X]/P$ with $\gamma^\ell=G\bmod P$. Such roots exist by evaluating $h$ at the branch points.

Adding integral multiples of $P_j$ to $H$ changes neither $\lambda H$ nor $h$. Thus take $\zeta^{H_{P_j}}h(P_j)=\gamma(x_j)$ for all $j$, allowing $H$ to have arbitrary degree. Define

$$
V=\pi_*\mathcal O_C(H),\qquad T=h\sigma,\qquad
D_j=\sum_{i'=0}^{j-1}\sigma^{i'}D,\quad 0\le j<\ell ,
$$

where $C$ is the curve. For $t\ge0$ let $S_t$ be the space of global endomorphisms of $V$ vanishing to order at least $t$ at infinity on the line. The auxiliary $H,h$ are unknown to the algorithm.

---

<a id="2_geometry/5_sections::lem::section_test"></a>`lem::section_test` << [2_geometry/1_cover::def::cover](1_cover.md#2_geometry/1_cover::def::cover), [def::short](#2_geometry/5_sections::def::short), [def::sections](#2_geometry/5_sections::def::sections)

**Lemma (Coefficient conditions).**
Every $k(X)$-linear endomorphism of $k(C)$ has a unique expression $\sum_{j=0}^{\ell-1} b_j T^j$, with $b_j\in k(C)$. It belongs to $S_t$ exactly when

$$
b_j\in L(D_j+(\ell-1)R-tI)
$$

and, writing $Y^{\ell-1}b_j=\sum_{v\ge0}u_{j,v}Y^v$ at the branch points, one has

$$
\sum_{j=0}^{\ell-1}u_{j,v}\gamma^j\zeta^{-jl}=0\bmod P
\qquad (0\le l\le\ell-2,\ 0\le v<\ell-1-l).
$$

Coefficients at the branch points are read together as elements of $k[X]/P$.

**Proof.**

1. **Free orbits.** Linear independence of distinct field automorphisms and the dimension over $k(X)$ give the expansion. Put $h_j=\prod_{r=0}^{j-1}\sigma^r h$. Then

   $$
   \operatorname{div}h_j+H-\sigma^j H=D_j.
   $$

   On a split unramified formal fiber the terms occupy distinct cyclic diagonals. Preserving the local lattices therefore gives exactly the individual inequalities away from the branch points, with $t$ extra zeros at infinity. Passing to geometric points detects regularity.

2. **Ramified fibers.** At a branch point $Q$ trivialize by $Y^{-H_Q}$. Then $T$ acts as $u\sigma$ with $u=\zeta^{H_Q}h$. Let $S$ be the power series root of $G$ in the base parameter $X-X(Q)$ with value $\gamma(X(Q))$. It exists since $\ell$ is invertible and the value is nonzero.

   The unit $u/S$ has norm and residue one. Hilbert 90 writes it as $v/(\sigma v)$. The residue forces $\ell\mid\operatorname{ord}_Q v$, so dividing by a power of the base parameter makes $v$ a unit. Conjugate by this unit to get $S\sigma$.

   On the local basis $1,Y,\ldots,Y^{\ell-1}$ the output on $Y^l$ is $Y^l\sum_j b_j S^j\zeta^{-jl}$. If these expressions are regular, Fourier inversion bounds all poles of $b_j$ by $\ell-1$. Since $S$ is constant modulo $Y^\ell$, the remaining regularity conditions are precisely the displayed sums. Conversely the pole bounds and these sums give regularity on every basis element. $\blacksquare$

---

<a id="2_geometry/5_sections::lem::rank_one"></a>`lem::rank_one` << [2_geometry/1_cover::def::cover](1_cover.md#2_geometry/1_cover::def::cover), [def::short](#2_geometry/5_sections::def::short), [def::sections](#2_geometry/5_sections::def::sections)

**Lemma (Extraction of a rank one operator).**
At the largest $t$ with $S_t\ne0$, its coefficient space and the known $G$ suffice to construct a rank one endomorphism by linear algebra over $k$.

**Proof.**

1. **Extreme degrees.** The sheaf $V$ is locally free of rank $\ell$, since it is torsion free on a smooth curve. It splits over $k$ as a sum of line bundles on the projective line. Indeed take the largest $d$ admitting a nonzero map $\mathcal O(d)\to V$. A rational frame and its dual, after clearing poles, give lower and upper bounds for such $d$. The image is saturated since saturation could only increase its degree. Split the quotient inductively. Twisting the sequence by $-d-1$ and using $H^1(\mathcal O(-1))=0$ shows each quotient degree $d_i\le d$. Then $H^1(\mathcal O(d-d_i))=0$ splits the extension.

   The largest $t$ is the difference of the largest and smallest summand degrees. In a splitting basis the sections form the entire rectangular block from the lowest degree to the highest, with constant entries after the twist. This includes all matrices if $t=0$. Taking the coefficient of $z^t$ at infinity is injective on $S_t$ and preserves generic rank.

2. **Computable matrix.** In the local bases $z^{-H_{\infty_j}}$ the operator $T$ is a cyclic shift with weights of order $-m$, by the divisor identity of [section_test](#2_geometry/5_sections::lem::section_test). The product of their leading coefficients is the constant term of $z^{\ell m}G$ since $T^\ell=G$. By a diagonal change of basis take all these leading coefficients to be one except the last, which equals this product. On the $j$th cyclic diagonal use the coefficients of $z^{jm+t}$ of $b_j$ times the corresponding shift weights. This gives the desired linear map up to a common basis change.

3. **Pullback.** After arbitrary basis changes the full rectangular block is still the space of all matrices with image in a fixed subspace and kernel containing another fixed subspace. Take a nonzero column and a nonzero row of a nonzero image matrix. Their outer product lies in this space and has rank one. Solve for its preimage by linear algebra. $\blacksquare$

---

<a id="2_geometry/5_sections::prop::preimage"></a>`prop::preimage` << [2_geometry/1_cover::def::cover](1_cover.md#2_geometry/1_cover::def::cover), [def::short](#2_geometry/5_sections::def::short), [def::sections](#2_geometry/5_sections::def::sections)

**Proposition (Recovery of the divisor).**
For the coefficients of the operator of [rank_one](#2_geometry/5_sections::lem::rank_one), form the pointwise minimum

$$
A=\min_{0\le j<\ell}\bigl(\operatorname{div}b_j+D_j+(\ell-1)R\bigr).
$$

Then $A$ is effective of degree at most $(\ell-1)s$, and $A-(\deg A)P_i$ represents a $\lambda$-preimage of $[D]$ over $k$.

**Proof.**

Separability makes the trace pairing perfect. Write the operator as $x\mapsto l\operatorname{Tr}_{k(C)/k(X)}(l'x)$ with $l,l'\ne0$. Comparing coefficients gives $b_jh_j=l\,\sigma^j l'$ for $h_j$ in [section_test](#2_geometry/5_sections::lem::section_test). In particular every $b_j$ is nonzero. The bounds follow from the section conditions and $\deg D_j=0$. Moreover,

$$
A=\operatorname{div}l+H+(\ell-1)R+\min_j\sigma^j(\operatorname{div}l'-H).
$$

The last term, $R$ and $P_i$ are invariant. Applying $\lambda$ gives the assertion on classes. $\blacksquare$
