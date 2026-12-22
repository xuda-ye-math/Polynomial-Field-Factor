---
namespace: 3_computation/7_sum
imports:
  - ../1_arithmetic/1_model.md
  - ../1_arithmetic/4_products.md
  - ../2_geometry/1_cover.md
  - ../2_geometry/5_sections.md
  - 2_ideals.md
  - 3_divisors.md
  - 5_projection.md
  - 6_support.md
---

# Adding divisors across unknown roots

Assume $q>C d^3$ as in [ideal_operations](2_ideals.md#3_computation/2_ideals::lem::ideal_operations) and use the cost convention<sup>[cost](6_support.md#3_computation/6_support::def::cost)</sup>. Use $m=8s$ for the short representatives. Let $T$ be a split root variable of degree $s$ over the working field $k$. It is included in the following sizes, separately from any preceding family.

<a id="3_computation/7_sum::lem::integer_bits"></a>`lem::integer_bits` << [1_arithmetic/1_model::def::tower](../1_arithmetic/1_model.md#1_arithmetic/1_model::def::tower), [1_arithmetic/1_model::def::time](../1_arithmetic/1_model.md#1_arithmetic/1_model::def::time), [3_computation/5_projection::def::top](5_projection.md#3_computation/5_projection::def::top)

**Lemma (Bits of a lifted element).**
Let $H\ge1$ be polynomially bounded and choose the least positive $v$ with $p^v>H$. In a lifted monic tower of rank $N$ which is separable modulo $p$, suppose the value of $z$ at every lifted geometric point is an integer in $[0,H]$. Its binary bit indicators modulo $p$ cost

$$
\widetilde O_\delta\bigl((N+H)^{1+\delta}M\bigr)\quad\text{bits}.
$$

**Proof.**

If $p>H$, interpolate the bit functions on the distinct integers from zero to $H$ and use [projection](5_projection.md#3_computation/5_projection::lem::projection). Otherwise first recover the ordinary low base $p$ digit. In the tower lift the simple root $z\bmod p$ of $\prod_{j=0}^{p-1}(X-j)$ by Newton iteration. Its derivative is $-1$ modulo $p$. The lift is the actual low digit in each component by uniqueness. Subtract and divide coordinates by $p$, losing one digit of precision. Repeat.

Each recovered digit modulo $p$ gives its binary indicators by interpolation on the $p$ residues. Combine the bits using binary addition and multiplication by the known place values $p^j$. Boolean gates on indicators use $uv$ and $1-u$. All digit and bit lengths are logarithmic in $2H$. Polynomial lengths are $O(H)$ and each evaluation and unit inverse uses [projection](5_projection.md#3_computation/5_projection::lem::projection) and [norm](5_projection.md#3_computation/5_projection::lem::norm). $\blacksquare$

---

<a id="3_computation/7_sum::prop::ideal_sum"></a>`prop::ideal_sum` << [2_geometry/1_cover::def::cover](../2_geometry/1_cover.md#2_geometry/1_cover::def::cover), [2_geometry/5_sections::def::short](../2_geometry/5_sections.md#2_geometry/5_sections::def::short), [3_computation/2_ideals::def::ideal](2_ideals.md#3_computation/2_ideals::def::ideal), [3_computation/6_support::def::cost](6_support.md#3_computation/6_support::def::cost), [1_arithmetic/1_model::as::multiplication](../1_arithmetic/1_model.md#1_arithmetic/1_model::as::multiplication)

**Proposition (A product over the split variable).**
Suppose $A_i$ are the finite parts of short representatives indexed by $T=x_i$. One can either return a proper split of the index variable or an earlier variable, or compute the reduced basis of $J_{\sum_i A_i}$ at cost

$$
(\ell^4s^2,\ell s^2).
$$

The normalized representative of $\sum_i(A_i-mI)$ costs at most $(\ell^{\omega+2}s^2,\ell s^2)$, and its correction can be evaluated on the branch locus.

**Proof.**

1. **Two horizontal algebras.** Write $D=\ell m$, $H=sD$ and $A=k[T]/P(T)$. Within $A$ use [support](6_support.md#3_computation/6_support::lem::support) for the indicators on the squarefree horizontal part $R_i=\operatorname{rad} G_{A_i}$. Use [tests](../1_arithmetic/4_products.md#1_arithmetic/4_products::lem::tests) at every scalar decision over $A$. In the absence of an interruption all degrees, in particular that of $R_i$, agree across this variable. Let

   $$
   G=\operatorname{rad}\operatorname{Norm}_{A/k}(R_i).
   $$

   This polynomial covers every horizontal coordinate exactly once by [norm](5_projection.md#3_computation/5_projection::lem::norm) and [radical](6_support.md#3_computation/6_support::lem::radical). Its degree is at most $H$. All polynomial norms and radical computations have rank or length $O(H)$ over $k$, including the index variable where present. The combined cost so far is $(\ell^3 H,H)$.

2. **Compatible lifts.** Lift $k,A,R_i,G,P$ over $\mathbb Z/p^v\mathbb Z$ with $p^v>H$ as in [integer_bits](#3_computation/7_sum::lem::integer_bits). Use tildes to denote lifts. In the two towers

   $$
   \mathcal D=(\widetilde k[X]/\widetilde G)[Y]/(Y^\ell-\widetilde P(X)),\qquad
   \mathcal L=(\widetilde A[U]/\widetilde R_i)[V]/(V^\ell-\widetilde P(U))
   $$

   all residual equations are separable. In the horizontal part of $\mathcal L$ lift $U\bmod p$ to a root $\xi$ of $\widetilde G$, and in $\mathcal L$ lift $V\bmod p$ to a root $\eta_0$ of $Y^\ell-\widetilde P(\xi)$. This defines a homomorphism $\phi$ from $\mathcal D$ to $\mathcal L$. Newton iteration works since the derivatives are units. Lift each multiplicity indicator as a root of $Z^2-Z$ and form the binary weighted sum $W$ in $\mathcal L$.

   After extending to a common splitting field modulo $p$ and lifting its equation, the towers split by simple-root lifting and CRT. Then $\phi$ reads each common point at every one of its occurrences. This argument uses only the uniqueness of each lift. No splitting field is constructed.

3. **Trace.** Let $z$ on the common points be the sum of the integer multiplicities over all occurrences. For $f\in\mathcal D$ one has

   $$
   \operatorname{Tr}_{\mathcal L/\widetilde k}\bigl(W\phi(f)\bigr)
    =\operatorname{Tr}_{\mathcal D/\widetilde k}(zf)
   $$

   by the point description. Compose on the left with the coefficient map<sup>[top](5_projection.md#3_computation/5_projection::def::top)</sup> of $\widetilde k$. Its coordinates on the standard basis of $\mathcal D$ follow by one [projection](5_projection.md#3_computation/5_projection::lem::projection), using also the generators of $\widetilde k$. By [duality](5_projection.md#3_computation/5_projection::lem::duality) the right side after composition pairs $f$ with $z\widetilde G'(X)\ell Y^{\ell-1}$. Invert that pairing and divide by the unit factors. This constructs $z$ in $\mathcal D$ itself. Both towers have absolute rank at most $w\ell H$. The calculations and [integer_bits](#3_computation/7_sum::lem::integer_bits) fit $(\ell H,0)$.

4. **Reconstruction.** Take the reduced polynomial representative $I_b$ of the indicator of bit $b$. Let $G_b$ contain just the horizontal coordinates with some selected point. Compute it by dividing $G$ by its common gcd with every $Y$ coordinate of $I_b$. Then $2^b\deg G_b\le H$. Only the values of $I_b$ above $G_b$ matter. The ideal with generators $G_b,1-I_b$ has order one at each selected point and zero everywhere else, since the fibers are unramified and $G_b$ is squarefree. Thus

   $$
   J_{\sum_i A_i}=\prod_b\bigl(G_b^{2^b},\ (1-I_b)^{2^b}\bmod G_b^{2^b}\bigr).
   $$

   Powers of the two generators separately suffice since the pointwise minimum of their orders scales by the exponent. Compute the second generator by squaring with the displayed modulus. Omit unit ideals. Each intermediate ideal has degree at most $H$. Multiply by these pairs using [ideal_operations](2_ideals.md#3_computation/2_ideals::lem::ideal_operations) with the product of scalar moduli, whose degree is at most $H$ since each horizontal occurrence of a bit costs at least that much total multiplicity. The cost is $(\ell^\omega H,0)$ up to logarithms.

   Finally use [Riemann_Roch](3_divisors.md#3_computation/3_divisors::lem::Riemann_Roch) for the divisor of length $O(H)$. It has no branch point in its support. $\blacksquare$
