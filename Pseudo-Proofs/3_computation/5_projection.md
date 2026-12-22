---
namespace: 3_computation/5_projection
imports:
  - ../1_arithmetic/1_model.md
  - ../1_arithmetic/2_substitution.md
---

# Power projection and norms

The base of a monic tower<sup>[tower](../1_arithmetic/1_model.md#1_arithmetic/1_model::def::tower)</sup> in this module may be $R=\mathbb Z/p^v\mathbb Z$, for $v$ bounded by a fixed power of $\log(2deM)$. Lift a tower by lifting coefficients and retaining monicity and degrees. Ranks are absolute over $R$ unless a relative base is specified.

<a id="3_computation/5_projection::def::top"></a>`def::top` << [1_arithmetic/1_model::def::tower](../1_arithmetic/1_model.md#1_arithmetic/1_model::def::tower)

**Definition (Coefficient pairing).**
For a monic quotient $A[X]/f$ of degree $b$, let $\tau$ take the coefficient of $X^{b-1}$ in the standard representative. For a tower, compose the successive coefficient maps. Pair two elements by applying this map to their product.

---

<a id="3_computation/5_projection::lem::duality"></a>`lem::duality` << [1_arithmetic/1_model::def::tower](../1_arithmetic/1_model.md#1_arithmetic/1_model::def::tower), [def::top](#3_computation/5_projection::def::top), [1_arithmetic/1_model::def::time](../1_arithmetic/1_model.md#1_arithmetic/1_model::def::time)

**Lemma (Dual coordinates).**
The coefficient pairing is perfect. Conversion between an element and its functional in monomial coordinates costs $\widetilde O(wM)$ bits at rank $w$. At one level

$$
\operatorname{Tr}_{A[X]/f\,/A}(z)=\tau(f'z).
$$

**Proof.**

For $0\le i<b$, $\tau(X^i z)=[X^{-1-i}]\,(z/f)$ because division by $f$ changes only the polynomial part of the quotient. Multiply this list of negative powers by $f$ and take the polynomial part to recover $z$. Use fast products and reciprocal series for either direction. Apply the inverse first in lower coordinates, then at the last level. This gives the cost by the same constant-height calculation as [arithmetic](../1_arithmetic/1_model.md#1_arithmetic/1_model::lem::arithmetic).

For the trace identity take a universal monic polynomial over $\mathbb Z$ with independent coefficients. Over a splitting field of its fraction field interpolation gives $\tau(f'z)$ as the sum of values at the distinct roots. Both sides are integral polynomial expressions in the coefficients of $f,z$, so specialization proves the identity even with multiple roots. $\blacksquare$

---

<a id="3_computation/5_projection::lem::projection"></a>`lem::projection` << [1_arithmetic/1_model::def::tower](../1_arithmetic/1_model.md#1_arithmetic/1_model::def::tower), [def::top](#3_computation/5_projection::def::top), [1_arithmetic/1_model::def::time](../1_arithmetic/1_model.md#1_arithmetic/1_model::def::time)

**Lemma (Transposed substitution).**
Let $N$ bound both the rank of a target tower and the size of an exponent box in a fixed number of variables, starting at zero in each coordinate. Given tower elements $y_j$ and a linear functional $L$ to $R$ in monomial coordinates, compute all

$$
L\Bigl(\prod_j y_j^{i_j}\Bigr)
$$

in the box in $\widetilde O_\delta(N^{1+\delta}M)$ bits. Forward substitution has the same bound. For a functional linear over a bottom subtower and valued in that subtower, count the box size times its absolute rank, given the scalar coordinates of the functional followed by the bottom coefficient map.

**Proof.**

1. **Precomputation and linear maps.** Use the same digit expansion, mixed radices and interpolation length as in [substitution](../1_arithmetic/2_substitution.md#1_arithmetic/2_substitution::lem::substitution). All powers of the arguments and values of their encodings are fixed independently of the polynomial being evaluated. For interpolation if $p$ is small lift the temporary field equation of [grid](../1_arithmetic/2_substitution.md#1_arithmetic/2_substitution::lem::grid). Differences of points remain units and their inverses lift by doubling. Extend $L$ linearly to this temporary ring.

   Pull the functional back first through the monic reductions and then through interpolation. These maps are built from addition, truncation, rearrangements and convolution by fixed arrays, including the precomputed reciprocal series in division. Transpose each step in reverse order. The transpose of a convolution is a convolution with reversed indices followed by restriction. For tower coefficients this can also be done in the coefficient pairing of [duality](#3_computation/5_projection::lem::duality), where multiplication by a fixed element is self-adjoint. The same quasi-linear costs apply.

2. **Integer calculation.** What remains, with the notation $B,s$ of [substitution](../1_arithmetic/2_substitution.md#1_arithmetic/2_substitution::lem::substitution), is the array

   $$
   \sum_{\nu} a_\nu\prod_{j=1}^s x_{\nu j}^{i_j},\qquad 0\le i_j<B ,
   $$

   with weights from the transposed interpolation. Compute these sums directly, lifting to integers. The slot bound for nonnegative representatives uses $vM$ in place of $M$ and $\log_2(2L_0)$ extra bits for the sum of $L_0$ terms, where $L_0$ is the interpolation length. Include the temporary generator in the packing as before. The two prime reductions thus have the same sizes up to logarithms.

   At a second prime, add weights at equal grid points and apply on each axis the transpose of its univariate evaluation matrix. Direct multiplication along the axes has the same operation count as the forward evaluation there. Reconstruct the integer sums before reducing to $R$. This transposes the required linear map without assuming that extraction of integer digits is linear. For forward evaluation use the forward grids.

3. **Bottom coordinates.** For a subtower $A$ list its generators also among the $y_j$, with exponents covering the standard basis of $A$. The values of the composite functional give the coefficient pairing of each desired result against all basis elements of $A$. Invert by [duality](#3_computation/5_projection::lem::duality). $\blacksquare$

---

<a id="3_computation/5_projection::lem::norm"></a>`lem::norm` << [1_arithmetic/1_model::def::tower](../1_arithmetic/1_model.md#1_arithmetic/1_model::def::tower), [def::top](#3_computation/5_projection::def::top), [1_arithmetic/1_model::def::time](../1_arithmetic/1_model.md#1_arithmetic/1_model::def::time)

**Lemma (Characteristic polynomials).**
In a tower of absolute rank $w$ over $\mathbb F_p$, compute the characteristic polynomial and norm of an element relative to a bottom subtower in $\widetilde O_\delta(w^{1+\delta}M)$ bits. The inverse of a unit costs the same. For a monic polynomial of degree $b$ over the top algebra, its coefficient norm, meaning the determinant of multiplication on the coefficient extension with the polynomial variable fixed, costs $\widetilde O_\delta((w(b+1))^{1+\delta}M)$ bits. A polynomial with unit constant term and given degree bound $b$ is also allowed.

**Proof.**

1. **Traces.** Write $A$ for the bottom algebra and $h$ for the relative rank. Set $d_0=\lceil\log_2(h+1)\rceil$ and lift to $v=1+d_0^2$ digits. Let $U$ be the multiplication matrix of a lifted element $x$, used only for the proof. Use [projection](#3_computation/5_projection::lem::projection) for the relative traces of $x^j$, $1\le j\le h$. The functional is obtained by [duality](#3_computation/5_projection::lem::duality) at each level and transitivity of trace, with one multiplication by $x$ for the shift by one. The box times the bottom rank has size $w$. For $\Psi(z)=\det(1-zU)$ the determinant derivative identity gives

   $$
   z\Psi'/\Psi=-\sum_{j\ge1}\operatorname{Tr}(U^j)z^j .
   $$

2. **Small characteristic.** Start at precision one in $z$ with $V=1$. If $V$ agrees with $\Psi$ below degree $m$, then $\Psi/V=1+O(z^m)$. For $E=z\Psi'/\Psi-zV'/V$ one therefore has

   $$
   \Psi/V\equiv 1+\sum_{j=m}^{\min(2m-1,h)}\frac{[z^j]E}{j}z^j
                  \pmod {z^{\min(2m,h+1)}} .
   $$

   To interpret the quotients take any compatible monic lifts over the $p$-adic integers. In the exact calculation the numerators are divisible by $j$ in the free coefficient module. Using an approximation modulo $p^b$, divide coordinates first by the $p$-part of $j$ and then by the unit part, retaining at least $b-d_0$ digits. Multiply the correction by $V$ and truncate. At most $d_0$ doublings leave at least one digit. All series operations are quasi-linear up to logarithms. Reverse the answer modulo $p$ to obtain the characteristic polynomial.

3. **Consequences.** The norm is the signed constant term. For a unit take the characteristic polynomial over $\mathbb F_p$ and apply Cayley–Hamilton and [projection](#3_computation/5_projection::lem::projection) in the forward direction. Unit inversion on a lifted tower then follows by Newton doubling.

   For a monic polynomial $G(T)$ of positive degree, take the relative characteristic polynomial of $T$ in the tower with the extra equation $G(T)=0$. This is its coefficient norm, by the companion matrix on each geometric factor for universal separable equations and then by polynomial specialization as in [duality](#3_computation/5_projection::lem::duality). A monic constant has norm one. When $G(0)$ is a unit apply this to $T^bG(1/T)/G(0)$, reverse at length $bh+1$ and multiply by the norm of $G(0)$. $\blacksquare$
