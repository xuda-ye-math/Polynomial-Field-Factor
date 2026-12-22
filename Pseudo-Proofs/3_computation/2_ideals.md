---
namespace: 3_computation/2_ideals
imports:
  - ../1_arithmetic/1_model.md
  - ../2_geometry/1_cover.md
  - 1_matrices.md
---

# Finite ideals

Work over the field $k$ of the cyclic cover<sup>[cover](../2_geometry/1_cover.md#2_geometry/1_cover::def::cover)</sup>. Assume $q>C d^3$ for a sufficiently large absolute constant $C$. The grids used here have length $O(\ell s^2)$, with $s\le d$. We count a length $h$ polynomial operation at quasi-linear cost by [arithmetic](../1_arithmetic/1_model.md#1_arithmetic/1_model::lem::arithmetic).

<a id="3_computation/2_ideals::def::ideal"></a>`def::ideal` << [2_geometry/1_cover::def::cover](../2_geometry/1_cover.md#2_geometry/1_cover::def::cover), [3_computation/1_matrices::def::shifted](1_matrices.md#3_computation/1_matrices::def::shifted)

**Definition (Ideal basis).**
For a finite effective divisor $A$ let $J_A$ be the integral ideal of functions vanishing to the indicated orders in the affine ring $\mathcal O$ over $k$. Write $G_A$ for the monic polynomial of $\pi_*A$. Store the columns of a $k[X]$-basis $U$ in coordinates $1,Y,\ldots,Y^{\ell-1}$. Use the pole weight

$$
|f|=\max_{j<\ell}\bigl(\deg f_j+j s/\ell\bigr),
\qquad f=\sum_{j<\ell} f_j(X)Y^j .
$$

Thus the shift on row $j$ is $js/\ell$. Conjugation only scales rows.

---

<a id="3_computation/2_ideals::lem::weight"></a>`lem::weight` << [2_geometry/1_cover::def::cover](../2_geometry/1_cover.md#2_geometry/1_cover::def::cover), [def::ideal](#3_computation/2_ideals::def::ideal)

**Lemma (Size of a reduced basis).**
The monic associate of $\det U$ is $G_A$, and $G_A\mathcal O\subseteq J_A$. A reduced basis has column weights satisfying

$$
\frac{\deg A}{\ell}\le\delta_j\le\frac{\deg A}{\ell}+\frac{3s}{2}.
$$

**Proof.**

The local length of the quotient at a finite point of the line is the sum of the orders above it weighted by residue degrees. Smith normal form gives the determinant, and the adjugate gives the inclusion. The largest pole order at infinity is the weight, since the leading values on the $\ell$ branches are an invertible Fourier transform of the leading vector. Counting zeros gives the lower bound.

The determinant of the leading matrix is nonzero. Hence $\sum_j\delta_j=\deg A+\sum_{j<\ell} js/\ell$. A shortest column has weight at most the average. Multiplying it by $1,Y,\ldots,Y^{\ell-1}$ gives $\ell$ independent columns of weights at most the average plus $(\ell-1)s/\ell$. Predictability<sup>[shifted](1_matrices.md#3_computation/1_matrices::def::shifted)</sup> forces the same upper bound on each basis column. $\blacksquare$

---

<a id="3_computation/2_ideals::lem::compression"></a>`lem::compression` << [def::ideal](#3_computation/2_ideals::def::ideal), [1_arithmetic/1_model::as::multiplication](../1_arithmetic/1_model.md#1_arithmetic/1_model::as::multiplication)

**Lemma (Compression and inversion).**
Let $H\ge s$ bound the length of a known nonzero polynomial $G$ whose multiples $G\mathcal O$ are in a given ideal. Suppose $O(\ell)$ columns of length $O(H)$ generate the ideal modulo $G$ as a $k[X]$-module. One can obtain a reduced basis in $\widetilde O_\omega(\ell^\omega H)$ operations. With the same cost one can compute a basis of $GJ_A^{-1}$ from a reduced basis of $J_A$ when $G\mathcal O\subseteq J_A$.

**Proof.**

For columns $U$ generating a module $L$ together with $G k[X]^\ell$, take the solutions of $U^\top x=0\bmod G$. If $V$ is any full basis of $L$, the solutions form $G V^{-\top}k[X]^\ell$. Dualizing twice returns $L$. Use [congruence](1_matrices.md#3_computation/1_matrices::lem::congruence) first with zero shift and then with the pole shift. Before the second call one can reduce modulo $G$ since both duals contain $G k[X]^\ell$.

For inversion pair affine elements by the coefficient of $Y^{\ell-1}$ in their product. The matrix is the reversing permutation. If this coefficient for $fJ_A$ is integral, all coefficients are integral by testing also the multiples of each element by the powers of $Y$. Thus the first dual, with reversed rows, gives $GJ_A^{-1}$. Use the correspondingly reversed shift. $\blacksquare$

---

<a id="3_computation/2_ideals::lem::ideal_operations"></a>`lem::ideal_operations` << [2_geometry/1_cover::def::cover](../2_geometry/1_cover.md#2_geometry/1_cover::def::cover), [def::ideal](#3_computation/2_ideals::def::ideal), [1_arithmetic/1_model::as::multiplication](../1_arithmetic/1_model.md#1_arithmetic/1_model::as::multiplication)

**Lemma (Products, sums and determinants).**
For $H=O(\ell s^2)$ with $H\ge s$, assume that the inputs have entries of length $O(H)$. Two ideals with known scalar moduli of length $O(H)$ admit sum and product in $\widetilde O_\omega(\ell^{\omega+1}H)$ operations. If the second ideal has two given generators over $\mathcal O$ of length $O(H)$, the product costs $\widetilde O_\omega(\ell^\omega H)$. Computing $G_A$ from a basis with $\deg A=O(H)$ also fits this smaller cost.

**Proof.**

Use a modulus of the first ideal for a sum and the product of moduli for a product. Concatenate columns for sums. For products take the $\ell^2$ column products and use [compression](#3_computation/2_ideals::lem::compression) in batches of $\ell$, retaining the common scalar modulus. In the two-generator case multiply all columns by just those two elements. The affine products use bivariate convolution followed by $Y^\ell=P(X)$, of cost $\widetilde O(\ell H)$ each. The modulus is contained in the final ideal, so adjoining it from the start does not change the result.

For the determinant evaluate the entries at more points than the degree bound on $\det U$, compute scalar determinants by [elimination](../1_arithmetic/1_model.md#1_arithmetic/1_model::lem::elimination) and interpolate. The bound on the determinant follows from [weight](#3_computation/2_ideals::lem::weight) regardless of the degrees of intermediate minors. When only the entry lengths are known, a degree bound $O(\ell H)$ costs the extra factor $\ell$ if the grid fits. All operations use only field arithmetic and zero tests. $\blacksquare$

---

<a id="3_computation/2_ideals::lem::generators"></a>`lem::generators` << [2_geometry/1_cover::def::cover](../2_geometry/1_cover.md#2_geometry/1_cover::def::cover), [def::ideal](#3_computation/2_ideals::def::ideal), [1_arithmetic/1_model::as::multiplication](../1_arithmetic/1_model.md#1_arithmetic/1_model::as::multiplication)

**Lemma (Two generators with small weights).**
Let $\deg A=\ell h$ with $h=O(s^2)$ a nonnegative integer. Given the reduced basis of $J_A$, one can find two generators $u,v$ over $\mathcal O$ such that the leading weighted term of $u$ is $X^{h+2s}$ and $|v|<h+3s$. The cost is $\widetilde O_\omega(\ell^4(h+s))$ operations.

**Proof.**

1. **A first element.** Let $U_j$ be the reduced columns. With $t=h+2s$, align their leading terms by multiplying column $j$ by $X^{t-\delta_j}$. This is possible by [weight](#3_computation/2_ideals::lem::weight). Invert their leading matrix to obtain $u$ with leading term $X^t$.

2. **Simultaneous local generators.** For $\ell^2+1$ distinct scalars $c$ use

   $$
   W_c=X^s u+\sum_{j<\ell} c^{j+1}U_j,\qquad
   H_c=\operatorname{Norm}_{k(C)/k(X)}(W_c)/G_A .
   $$

   At a geometric finite point, after the prescribed zero is removed the residual value is a nonzero polynomial in $c$ of degree at most $\ell$. Some column has minimal order there. Over each $X$ there are at most $\ell$ points. Thus some choice has minimal orders throughout that fiber, exactly the condition $H_c(X)\ne0$.

   Let $G$ be the norm of $u$. Partition its complete primary factors among the choices that work there. For the unassigned modulus $D$, the gcd with $H_c^{\deg G}\bmod D$ retains precisely the factors where $c$ fails. Use the Chinese remainder theorem to combine the assigned values into $c_*(X)$ modulo $G$.

   In the formula for $W_c$ replace $c^{j+1}$ by $c_*^{j+1}\bmod G$ and call the result $w$. At any assigned fiber $X=x$ the change lies locally in $(X-x)J_A$, so the minimal orders are retained. Away from the zeros of $u$ that element already suffices. Hence $(u,w)=J_A$.

3. **Shortening.** Write $w/u=\sum_j a_j(X)Y^j$. Subtract $u\sum_j [a_j]_+Y^j$ from $w$, where $[\,\cdot\,]_+$ takes the polynomial part at infinity. The resulting $v$ still generates with $u$ and has weight below $t+s$ by the strictly negative degrees of the remainders.

   A norm of a polynomial of weight $O(h+s)$ costs $\widetilde O(\ell^2(h+s))$ by a balanced product of conjugates. At a product of $j$ factors there are $\ell$ coordinates of length $O(j(h+s))$. Use this also to compute $w/u$ by the other conjugates and division by $G$. The $\ell^2+1$ norms dominate the gcds, construction of $G_A$ by [ideal_operations](#3_computation/2_ideals::lem::ideal_operations), residue computations and shortening. $\blacksquare$
