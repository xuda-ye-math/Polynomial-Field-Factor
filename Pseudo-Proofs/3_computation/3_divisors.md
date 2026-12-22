---
namespace: 3_computation/3_divisors
imports:
  - ../1_arithmetic/1_model.md
  - ../2_geometry/1_cover.md
  - ../2_geometry/5_sections.md
  - 1_matrices.md
  - 2_ideals.md
---

# Divisor arithmetic

Use the ideal representation<sup>[ideal](2_ideals.md#3_computation/2_ideals::def::ideal)</sup>. The scalar grid assumption of [ideal_operations](2_ideals.md#3_computation/2_ideals::lem::ideal_operations) is in force. At infinity use $z=1/X$, and put $m=8s$ as in [short](../2_geometry/5_sections.md#2_geometry/5_sections::def::short).

<a id="3_computation/3_divisors::def::size"></a>`def::size` << [2_geometry/1_cover::def::cover](../2_geometry/1_cover.md#2_geometry/1_cover::def::cover), [3_computation/2_ideals::def::ideal](2_ideals.md#3_computation/2_ideals::def::ideal)

**Definition (Divisor length).**
Write a divisor as $A-B+\sum_j d_j\infty_j$ with $A,B$ finite effective, allowing common support. A length bound $H$ means

$$
s+\deg A+\deg B+\sum_j|d_j|\le H .
$$

Use reduced ideal bases for $A,B$. We allow $H=O(\ell s^2)$.

---

<a id="3_computation/3_divisors::lem::branch_section"></a>`lem::branch_section` << [2_geometry/1_cover::def::cover](../2_geometry/1_cover.md#2_geometry/1_cover::def::cover), [3_computation/2_ideals::def::ideal](2_ideals.md#3_computation/2_ideals::def::ideal), [def::size](#3_computation/3_divisors::def::size), [1_arithmetic/1_model::as::multiplication](../1_arithmetic/1_model.md#1_arithmetic/1_model::as::multiplication)

**Lemma (A local generator on the branch locus).**
Let $J$ be an integral ideal containing $G\mathcal O$ with $\deg G=O(H)$, and $U$ a reduced basis. One can find $C_0\in J$ of weight $O(H)$ which generates $J$ locally at every branch point. All elements in $C_0+YJ$ have this property. The cost is $\widetilde O_\omega(\ell^{\omega+1} H)$ operations.

**Proof.**

1. **Local test.** The quotient $J/PJ$ at a root of $P$ is free of rank one over $k[Y]/Y^\ell$, since an invertible ideal is locally free. Thus an element generates locally precisely when its product by $Y^{\ell-1}$ is nonzero there. Compute the matrix $M_Y$ of multiplication by $Y^{\ell-1}$ in basis $U$. Modulo $P$ the matrix always has a nonzero column at each root. By successive gcds with all entries of one column, allocate to it the roots where it is nonzero and still unassigned. Combine the chosen unit vectors by CRT into a vector $v$ of degree below $s$. Then $C_0=Uv$ works.

2. **Matrix cost.** Since $\deg J$ as a divisor is at most $\ell\deg G$, [weight](2_ideals.md#3_computation/2_ideals::lem::weight) bounds the weights by $O(H)$. Predictability<sup>[shifted](1_matrices.md#3_computation/1_matrices::def::shifted)</sup> bounds the entries of $M_Y$ by the same length. The determinant of $U$ can vanish only on roots of $G$. Choose enough scalar points away from $G$ by evaluating it on a grid with $\deg G$ extra points, increasing the absolute grid constant if needed. A disagreement in a preceding root variable is an allowed interruption.

   At these points solve $U M_Y=Y^{\ell-1} U$, with the right side taken in the affine coordinates before evaluation. Interpolation by [arithmetic](../1_arithmetic/1_model.md#1_arithmetic/1_model::lem::arithmetic) and elimination<sup>[elimination](../1_arithmetic/1_model.md#1_arithmetic/1_model::lem::elimination)</sup> cost $\widetilde O_\omega(\ell^\omega H)$. The gcds and CRT fit the stated bound. $\blacksquare$

---

<a id="3_computation/3_divisors::lem::Riemann_Roch"></a>`lem::Riemann_Roch` << [2_geometry/1_cover::def::cover](../2_geometry/1_cover.md#2_geometry/1_cover::def::cover), [def::size](#3_computation/3_divisors::def::size), [3_computation/1_matrices::def::shifted](1_matrices.md#3_computation/1_matrices::def::shifted), [2_geometry/5_sections::def::short](../2_geometry/5_sections.md#2_geometry/5_sections::def::short), [1_arithmetic/1_model::as::multiplication](../1_arithmetic/1_model.md#1_arithmetic/1_model::as::multiplication)

**Lemma (One section).**
Given a degree zero divisor $Z$ of length $H$, one can find a function $f$ with $\operatorname{div}f=-Z$ if one exists, or replace $Z$ by a short equivalent divisor and retain the correcting function. The cost is $\widetilde O_\omega(\ell^{\omega+1}H)$ operations. When both finite inputs avoid the branch points, the values of the correcting function there are available at the same cost.

**Proof.**

1. **Finite conditions.** Use the notation of [size](#3_computation/3_divisors::def::size), adding $mI$ in the second problem. Retain the original $H$, since each individual infinity coefficient is still $O(H)$. Call the resulting infinity coefficients $d_j$. A function $f=C/G_A$ belongs to the requested space exactly when

   $$
   C\in J=(G_A)J_A^{-1}J_B,\qquad
   \operatorname{ord}_{\infty_j} C\ge -t_j,\qquad t_j=\deg G_A+d_j .
   $$

   Every function in the space occurs this way since the pullback of $\pi_*A$ dominates $A$. Use [compression](2_ideals.md#3_computation/2_ideals::lem::compression) and [ideal_operations](2_ideals.md#3_computation/2_ideals::lem::ideal_operations) to compute a reduced basis $U$ of $J$, with modulus $G_A G_B$. For principalization take $C=Uu$. For normalization use [branch_section](#3_computation/3_divisors::lem::branch_section) and take $C=C_0+YUu$.

2. **Infinity conditions.** In the principal case put $L=\max_j t_j$. If $L<0$ there is no nonzero polynomial numerator. In the normalization case use $L=\max(\max_j t_j,|C_0|)$ and require the coefficient at order $-t_j$ to be one. These prescriptions and $C\equiv C_0\bmod YJ$ are possible by [moving](../2_geometry/5_sections.md#2_geometry/5_sections::lem::moving). Indeed the latter congruence specifies one nonzero residual value at each branch point in a local generator of $J$. Surjectivity there allows any such values. The denominator is monic at infinity.

   Let $V=U$ or $YU$ as appropriate, with column weights $\delta_i$. In the second case all weights increase by $s/\ell$ and the leading matrix is cyclically permuted, so the degrees remain predictable. Bound $\deg u_i\le L-\delta_i$ and write

   $$
   \widehat u_i(z)=z^{L-\delta_i}u_i(1/z),\qquad
   \widehat V_{ji}(z)=z^{\delta_i} V_i\bigl(1/z,\zeta^j z^{-s/\ell}W(z)\bigr),\qquad
   W(z)^\ell=z^sP(1/z),\quad W(0)=1.
   $$

   Omit negative bounds. The sum $\sum_i \widehat V_{ji}\widehat u_i$ is $z^L$ times the variable part of $C$ at $\infty_j$. Require vanishing of $z^L C$ below degree $L-t_j$, and in the normalization case prescribe its coefficient there. These are the congruences of [bounded](1_matrices.md#3_computation/1_matrices::lem::bounded) with order $O(H)$ after inserting the known part. In the principal case take a nonzero solution. Then $\operatorname{div}(C/G_A)+Z$ is effective of degree zero, hence zero.

3. **Cost and output.** Lift $W$ by Newton iteration since $\ell$ is invertible. Even forming each series by summing $\ell$ coordinate products costs only $\widetilde O(\ell^3 H)$ in total. In the normalization case the new finite ideal is

   $$
   (C)J_A\,(G_B J_B^{-1})/(G_A G_B).
   $$

   Multiply the two integral ideals, multiply every basis column by $C$ and divide its coordinates exactly by $G_A G_B$. The output degree is $\ell m$. Compute the monic determinant and compress with this modulus at cost $\widetilde O_\omega(\ell^\omega(H+\ell m))$, within the bound because $H\ge s$. If $A,B$ avoid the branch points, evaluate $f$ there by the constant $Y$ coordinate of $C$ divided by $G_A$ modulo $P$. The ideal operations and the bounded system fit the asserted cost. $\blacksquare$

---

<a id="3_computation/3_divisors::lem::short_operations"></a>`lem::short_operations` << [2_geometry/1_cover::def::cover](../2_geometry/1_cover.md#2_geometry/1_cover::def::cover), [3_computation/2_ideals::def::ideal](2_ideals.md#3_computation/2_ideals::def::ideal), [2_geometry/5_sections::def::short](../2_geometry/5_sections.md#2_geometry/5_sections::def::short), [def::size](#3_computation/3_divisors::def::size), [1_arithmetic/1_model::as::multiplication](../1_arithmetic/1_model.md#1_arithmetic/1_model::as::multiplication)

**Lemma (Short operations).**
Adding, subtracting or conjugating short classes and reducing the result costs $\widetilde O_\omega(\ell^{\omega+2}s)$ operations. Corrections for these operations can be evaluated at all branches. The same cost suffices to start a chain at $P_i-\infty_0$.

**Proof.**

All input lengths for these operations, including the added $mI$, are $O(\ell s)$. Use products, conjugations and [Riemann_Roch](#3_computation/3_divisors::lem::Riemann_Roch). For a branch point of multiplicity $h$ on either side, a basis is given in row $j$ by

$$
Y^j(X-x_i)^{\max(0,\lceil(h-j)/\ell\rceil)},\qquad 0\le j<\ell ,
$$

since the orders in different rows are distinct modulo $\ell$. The starting operation needs only the new representative. $\blacksquare$
