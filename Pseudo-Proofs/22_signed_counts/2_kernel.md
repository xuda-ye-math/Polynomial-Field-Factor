---
namespace: 22_signed_counts/2_kernel
imports:
  - ../6_four_points/3_directions.md
  - ../8_prime_indices/1_parameters.md
  - ../10_signs/1_equations.md
  - ../10_signs/2_columns.md
  - ../10_signs/3_plane.md
  - ../10_signs/4_obstruction.md
  - 1_lift.md
---

# The count vectors in the block equations

In the case of two positive coefficients, each product gives a vector in the kernel of the block equations. This supplies the two inputs of [signed_end](../10_signs/4_obstruction.md#10_signs/4_obstruction::lem::signed_end) without the gap estimates in [sign_data](../10_signs/1_equations.md#10_signs/1_equations::def::sign_data).

<a id="22_signed_counts/2_kernel::lem::kernel_points"></a>`lem::kernel_points` << [22_signed_counts/1_lift::def::common_lists](1_lift.md#22_signed_counts/1_lift::def::common_lists), [10_signs/1_equations::def::signed_classes](../10_signs/1_equations.md#10_signs/1_equations::def::signed_classes), [10_signs/1_equations::def::pencil](../10_signs/1_equations.md#10_signs/1_equations::def::pencil)

**Lemma (Four coordinates for each count).**
Assume $H+\Lambda>1+\epsilon_0$ for a fixed $\epsilon_0>0$. Assume also [signed_classes](../10_signs/1_equations.md#10_signs/1_equations::def::signed_classes) with $\eta=1$. Reorder $a,b,c$ as $p,v,Q$ there, and correspondingly reorder $A_i,B_i,C_i$ as $a_i,b_i,c_i$. With $w_i$ of [counts_lift](1_lift.md#22_signed_counts/1_lift::lem::counts_lift), put

$$
v_i=(w_i,a_i,b_i,c_i).
$$

Then $v_i\in\mathcal L$ and $w_i^2=(a_i+b_i)c_i-s a_i b_i$.

**Proof.**

The quadratic identity follows from [counts_lift](1_lift.md#22_signed_counts/1_lift::lem::counts_lift). Also $v_i\equiv w_i(1,p,v,Q)\bmod p_i$ since $w_i h_i\equiv1$. So each equation of [pencil](../10_signs/1_equations.md#10_signs/1_equations::def::pencil) holds modulo $p_i$ by [equations](../10_signs/1_equations.md#10_signs/1_equations::lem::equations).

By [column_sizes](../10_signs/2_columns.md#10_signs/2_columns::lem::column_sizes), the absolute value of any entry of the system evaluated at $v_i$ is

$$
O\Bigl(\frac{n}{p\sqrt{vQ}}\frac{a}{h_i}
+\frac n{p^2}\frac p{h_i}+\frac n{pv}\frac v{h_i}
+\frac n{pQ}\frac Q{h_i}\Bigr)
=O\Bigl(\frac n{p h_i}\Bigr)=o(p_i)
$$

since $p\ge a>n^H$ and $p_i h_i=G$. This gives all equations over the integers. $\blacksquare$

---

<a id="22_signed_counts/2_kernel::lem::count_plane"></a>`lem::count_plane` << [22_signed_counts/1_lift::def::common_lists](1_lift.md#22_signed_counts/1_lift::def::common_lists), [10_signs/1_equations::def::signed_classes](../10_signs/1_equations.md#10_signs/1_equations::def::signed_classes), [10_signs/1_equations::def::pencil](../10_signs/1_equations.md#10_signs/1_equations::def::pencil)

**Lemma (Independence and the plane identity).**
Under the assumptions of [kernel_points](#22_signed_counts/2_kernel::lem::kernel_points), the four coordinates are pairwise independent on $\mathcal L$. In dimension two the identities of [plane](../10_signs/3_plane.md#10_signs/3_plane::lem::plane) hold for nonzero $\rho,\sigma$ of the same sign.

**Proof.**

For any two coordinates, projection of $(1,p,v,Q)$ and any $v_i$ gives two nonproportional vectors. Indeed distinct primes are coprime, and $0<a_i<p$, $0<b_i<v$, $0<c_i<Q$. This also works for a pair containing the first coordinate since $w_i$ is integral.

In dimension two use $A,B$ as coordinates. Some two of the $v_i$ have nonproportional projections on $A,B$. Otherwise their positive linear combination $\sum h_i v_i=(1,p,v,Q)$ would have this same ratio. Thus the binary quadratic $(A+B)C-sAB-w^2$ vanishes on three distinct lines by [kernel_points](#22_signed_counts/2_kernel::lem::kernel_points), [equations](../10_signs/1_equations.md#10_signs/1_equations::lem::equations) and [signed_classes](../10_signs/1_equations.md#10_signs/1_equations::def::signed_classes). It vanishes identically.

Write $w=\rho A-\sigma B$. Pairwise independence gives $\rho\sigma\ne0$, and $w_i$ must have both signs since $\sum h_i w_i=1$ and $h_i>1$. As $a_i,b_i>0$, $\rho,\sigma$ have the same sign. Comparing the three coefficients gives $C=\rho^2 A+\sigma^2 B$, $s=(\rho+\sigma)^2$. $\blacksquare$

---

<a id="22_signed_counts/2_kernel::prop::static_counts"></a>`prop::static_counts` << [22_signed_counts/1_lift::def::common_lists](1_lift.md#22_signed_counts/1_lift::def::common_lists), [6_four_points/3_directions::def::direction](../6_four_points/3_directions.md#6_four_points/3_directions::def::direction)

**Proposition (A bound for equal lists).**
Assume [common_lists](1_lift.md#22_signed_counts/1_lift::def::common_lists). Suppose $x>0.38$, $u>0.84$, and at each designated source $C,D,E$ all internal nonmultiples are divisible by $G$. For every fixed $\epsilon_0>0$ and sufficiently large $n$,

$$
H+\Lambda\le1+\epsilon_0 .
$$

**Proof.**

Otherwise [counts_lift](1_lift.md#22_signed_counts/1_lift::lem::counts_lift) and [counts_negative](1_lift.md#22_signed_counts/1_lift::lem::counts_negative) force two positive indices. Since $qG\ge aG>n$, all their tests pass by [positive_test](../6_four_points/3_directions.md#6_four_points/3_directions::lem::positive_test) and the choice in [main](../8_prime_indices/1_parameters.md#8_prime_indices/1_parameters::def::main). Order those two indices increasingly and use $\eta=1$. We have $2-2u-x<2-2(0.84)-0.38<0$, so [signed_classes](../10_signs/1_equations.md#10_signs/1_equations::def::signed_classes) holds. By [count_plane](#22_signed_counts/2_kernel::lem::count_plane) we can apply [signed_end](../10_signs/4_obstruction.md#10_signs/4_obstruction::lem::signed_end), a contradiction. $\blacksquare$
