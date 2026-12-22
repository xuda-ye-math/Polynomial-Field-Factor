---
namespace: 3_computation/4_division
imports:
  - ../1_arithmetic/1_model.md
  - ../2_geometry/1_cover.md
  - ../2_geometry/5_sections.md
  - 1_matrices.md
  - 2_ideals.md
  - 3_divisors.md
---

# Cost of one class division

Use a short divisor<sup>[short](../2_geometry/5_sections.md#2_geometry/5_sections::def::short)</sup> and the data of [sections](../2_geometry/5_sections.md#2_geometry/5_sections::def::sections). All costs here count scalar operations and tests over the working field. The root $\gamma$ is supplied. Assume the grid size in [ideal_operations](2_ideals.md#3_computation/2_ideals::lem::ideal_operations).

<a id="3_computation/4_division::lem::section_matrix"></a>`lem::section_matrix` << [2_geometry/1_cover::def::cover](../2_geometry/1_cover.md#2_geometry/1_cover::def::cover), [3_computation/2_ideals::def::ideal](2_ideals.md#3_computation/2_ideals::def::ideal), [2_geometry/5_sections::def::short](../2_geometry/5_sections.md#2_geometry/5_sections::def::short), [2_geometry/5_sections::def::sections](../2_geometry/5_sections.md#2_geometry/5_sections::def::sections), [3_computation/1_matrices::def::shifted](1_matrices.md#3_computation/1_matrices::def::shifted), [1_arithmetic/1_model::as::multiplication](../1_arithmetic/1_model.md#1_arithmetic/1_model::as::multiplication)

**Lemma (The coupled system).**
The coefficient test<sup>[section_test](../2_geometry/5_sections.md#2_geometry/5_sections::lem::section_test)</sup> reduces to a single system with $\ell^2$ columns and $\ell(\ell-1)/2$ rows modulo $P$, with shift span $O(s)$. Forming it takes $\widetilde O_\omega(\ell^{2\omega}s)$ operations.

**Proof.**

1. **Individual ideals.** Put

   $$
   B_j=\sum_{i=j}^{\ell-1}\sigma^i E,\qquad D_j+B_j=\pi^*(\pi_*E)-jmI.
   $$

   By [local](../2_geometry/1_cover.md#2_geometry/1_cover::lem::local) the individual conditions in [section_test](../2_geometry/5_sections.md#2_geometry/5_sections::lem::section_test) are exactly

   $$
   b_j=\frac{c_j}{G_0Y^{\ell-1}},\qquad
   c_j\in J_{B_j},\qquad
   |c_j|\le(\ell-j)m+s-s/\ell-t .
   $$

   Compute two generators for $J_E$ by [generators](2_ideals.md#3_computation/2_ideals::lem::generators). Starting at $B_\ell=0$ multiply successively by the conjugate ideals using those generators. Every intermediate ideal contains $G_0\mathcal O$. Thus we can use $G_0$ as the modulus again after each step, even when a product is formed with modulus $G_0^2$. As $m=8s$, its reduced basis has weight $O(\ell s)$ by [weight](2_ideals.md#3_computation/2_ideals::lem::weight), even though its determinant can be longer. By [ideal_operations](2_ideals.md#3_computation/2_ideals::lem::ideal_operations) the total is $\widetilde O_\omega(\ell^4s+\ell^{\omega+2}s)$.

2. **Coupling.** For a reduced basis $U_j$ write $c_j=U_j f_j$. The column weights $\delta_{jh}$ lie between $(\ell-j)m$ and $(\ell-j)m+3s/2$. Thus the coordinate bounds are

   $$
   \deg f_{jh}\le d_{jh}-t,\qquad d_{jh}=(\ell-j)m+s-s/\ell-\delta_{jh},\qquad |d_{jh}|=O(s).
   $$

   At a branch point $X-x_i$ has order $\ell$ in $Y$, so the required low coefficients are just coordinates of $c_j/G_0$ modulo $P$. The matrix in rows $(l,v)$ and columns $(j,h)$ has entries

   $$
   \zeta^{-jl}\gamma^j(U_j)_{v,h}/G_0\bmod P,\qquad 0\le v<\ell-1-l.
   $$

   Reduce the $\ell^3$ long entries before copying them. This costs $\widetilde O(\ell^4 s)$ including assembly, within the bound for $\omega>2$. $\blacksquare$

---

<a id="3_computation/4_division::prop::class_cost"></a>`prop::class_cost` << [2_geometry/1_cover::def::cover](../2_geometry/1_cover.md#2_geometry/1_cover::def::cover), [2_geometry/5_sections::def::sections](../2_geometry/5_sections.md#2_geometry/5_sections::def::sections), [3_computation/2_ideals::def::ideal](2_ideals.md#3_computation/2_ideals::def::ideal), [2_geometry/5_sections::def::short](../2_geometry/5_sections.md#2_geometry/5_sections::def::short), [1_arithmetic/1_model::as::multiplication](../1_arithmetic/1_model.md#1_arithmetic/1_model::as::multiplication)

**Proposition (One preimage).**
Given the root $\gamma$, obtaining and normalizing a $\lambda$-preimage costs $\widetilde O_\omega(\ell^{2\omega}s)$ operations and tests.

**Proof.**

1. **Maximal vanishing.** Apply [congruence](1_matrices.md#3_computation/1_matrices::lem::congruence) to the matrix of [section_matrix](#3_computation/4_division::lem::section_matrix) with shift $-d_{jh}$. Take $t$ to be the negative of the least shifted degree. It is nonnegative because the identity occurs at $t=0$. Columns of degree $-t$ form a scalar basis of the extreme space by predictability. There are at most $\ell^2$ of them. This costs $\widetilde O_\omega(\ell^{2\omega}s)$.

   Compute the infinity matrices of [rank_one](../2_geometry/5_sections.md#2_geometry/5_sections::lem::rank_one) from the leading vectors of these columns and those of the $U_j$. For a given column and $j$, take the coefficient at degree $d_{jh}-t$ in each $f_{jh}$ and apply the leading matrix of $U_j$. Evaluate the resulting leading vector at the $\ell$ branches and divide by the known denominator leads. These steps cost $O(\ell^2)$ per $j$ and column. The $O(\ell^5)$ total fits since $s\ge\ell$. Pull back the outer product by [elimination](../1_arithmetic/1_model.md#1_arithmetic/1_model::lem::elimination). Form the full $c_j$ only for this operator, using $\widetilde O(\ell^4 s)$ operations.

2. **Minimum.** In [preimage](../2_geometry/5_sections.md#2_geometry/5_sections::prop::preimage) the finite ideal of the $j$th divisor is $(c_j)J_{B_j}^{-1}$. Compute the inverse scaled by $G_0$ as in [compression](2_ideals.md#3_computation/2_ideals::lem::compression), multiply by $c_j$ and divide exactly by $G_0$. Each of these effective divisors has degree $(\ell-1)s$ including infinity. Sum the ideals to take the finite minimum, retaining the first monic determinant as common modulus. Each addition compresses $2\ell$ columns by [compression](2_ideals.md#3_computation/2_ideals::lem::compression) in $\widetilde O_\omega(\ell^{\omega+1}s)$ operations.

   The infinity coefficients are obtained by the expansions of [Riemann_Roch](3_divisors.md#3_computation/3_divisors::lem::Riemann_Roch). From the prescribed lower order at a branch of infinity at most $(\ell-1)s+1$ terms are needed since the remaining order is bounded by the total degree.

   Compute the powers $W(z)^l$ once and multiply each reversed $Y$ coordinate by its power. For each coefficient use simultaneous polynomial evaluation on all $\ell$ roots of unity. This costs $\widetilde O(\ell^2 s)$ per $j$ and $\widetilde O(\ell^3 s)$ overall. The ideal operations alone cost $\widetilde O_\omega(\ell^{\omega+2}s)$.

3. **Reduction.** Compute the degree of the finite minimum by subtracting $s(\ell-1)/2$ from the sum of the final column weights. Add the sum of the minima at infinity. Subtract the multiple of $P_i$ specified by [preimage](../2_geometry/5_sections.md#2_geometry/5_sections::prop::preimage), using the diagonal basis in [short_operations](3_divisors.md#3_computation/3_divisors::lem::short_operations). The new signed divisor, including this subtraction, has length $O(\ell s)$. Apply [Riemann_Roch](3_divisors.md#3_computation/3_divisors::lem::Riemann_Roch). Since $\omega+2\le 2\omega$ this is within the asserted cost. $\blacksquare$
