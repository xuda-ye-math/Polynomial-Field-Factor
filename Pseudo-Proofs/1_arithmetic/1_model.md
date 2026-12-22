---
namespace: 1_arithmetic/1_model
---

# Input and bit costs

All algorithms are deterministic. A field is supplied by a defining polynomial.

<a id="1_arithmetic/1_model::def::input"></a>`def::input`

**Definition (Dense input).**
Let $p$ be a prime given in binary and put $M=\lceil\log_2 p\rceil$. Let $b\in\mathbb F_p[Z]$ be given, monic and irreducible of degree $e\ge1$. Write

$$
F=\mathbb F_p[Z]/(b),\qquad q=p^e.
$$

The input $g\in F[X]$ is nonzero. Polynomials are dense and field elements use the power basis. Put

$$
d=\max(2,\deg g),\qquad r=\max\bigl(2,\#\{\text{distinct monic irreducible factors of }g\}\bigr).
$$

The output consists of the leading coefficient, each distinct monic irreducible factor and its multiplicity. The factor list of a constant is empty.

---

<a id="1_arithmetic/1_model::def::time"></a>`def::time` << [def::input](#1_arithmetic/1_model::def::input)

**Definition (Bit complexity).**
Time is the worst-case cost on a deterministic machine with finite control, a fixed number of stacks and a random-access store of bits initially zero. A stack step costs one. The address is a stack of bits. A read or write of one bit at an address of length $a$ costs $1+a$. Input and output use separate stacks. We include the cost of writing the output.

A tilde suppresses fixed powers of $\log(2deM)$, or of the corresponding local size parameters. Constants and logarithmic powers may depend on fixed positive exponent allowances. All arrays below have polynomial length for fixed allowances. Index arithmetic, producing an address and accessing one bit thus cost at most a polylogarithmic factor. A stack of return addresses implements recursion with the same overhead per call.

---

<a id="1_arithmetic/1_model::as::RH"></a>`as::RH` << [def::input](#1_arithmetic/1_model::def::input)

**Assumption (Dedekind zeta functions).**
Assume the Riemann hypothesis for the Dedekind zeta functions of the fields

$$
\mathbb Q(\zeta_\ell,p^{1/\ell})\qquad
(\ell\le r\text{ an odd prime},\ \ell\ne p)
$$

used by the algorithm, where $\zeta_\ell$ is a primitive $\ell$th root of unity. For odd $p$ assume it also for $\mathbb Q(i,\sqrt p)$.

---

<a id="1_arithmetic/1_model::as::multiplication"></a>`as::multiplication` << [def::time](#1_arithmetic/1_model::def::time)

**Assumption (Matrix multiplication).**
Fix $\omega>\frac94$ with $\omega\le3$. Assume a uniform constructive bilinear algorithm for square matrix multiplication of size $v$. Count all products and scalar linear combinations in $\widetilde O_\omega(v^\omega)$ scalar operations. The same formulas over $\mathbb F_p$ must apply to its commutative algebras by scalar extension.

One fixed program for the chosen $\omega$ generates the formulas from $p,v$, including all wire indices and constants, in $\widetilde O_\omega(v^\omega M)$ bit operations. At $\omega=3$ the ordinary triple sum suffices. Its three index loops also generate the formulas within the stated bound.

---

<a id="1_arithmetic/1_model::def::tower"></a>`def::tower` << [def::input](#1_arithmetic/1_model::def::input)

**Definition (Monic tower).**
Adjoin successively a fixed number of variables, each modulo a monic polynomial of positive degree over the preceding algebra, starting at $\mathbb F_p$. The standard monomials with each exponent below the corresponding degree form a basis. Write $w$ for its size, the absolute dimension. There is no separability assumption.

---

<a id="1_arithmetic/1_model::lem::arithmetic"></a>`lem::arithmetic` << [def::time](#1_arithmetic/1_model::def::time), [def::tower](#1_arithmetic/1_model::def::tower)

**Lemma (Arithmetic in a tower).**
Multiplication, monic reduction of a product and unit inversion in a field presented by a monic tower cost $\widetilde O(wM)$ bits. Multiplication and monic reduction have the same bound with nilpotents. In either case a polynomial product or division by a monic polynomial costs $\widetilde O(hwM)$ bits for input lengths at most $h$. Over a field so presented the same estimate holds for division, extended gcd, evaluation at $h$ points and interpolation at $h$ distinct points.

**Proof.**

1. **Products.** Before reduction, each variable has fewer than twice as many coefficients as in the input. Pack the coefficient box by mixed radices, with room for the product degrees. For integer lifting use slots of $2M+O(\log(2hw))$ bits. Fast integer multiplication<sup>[Harvey_van_der_Hoeven](../references.md#references::ref::Harvey_van_der_Hoeven)</sup> and unpacking cost $\widetilde O(hwM)$. Reduce the coefficients of the last variable in the preceding algebra before dividing by its monic equation. The reversed monic divisor has constant term one. Power series inversion by precision doubling therefore gives quasi-linear division at any length. Induction over the fixed number of levels proves the claim.

2. **Inverses.** At the bottom use the fast integer extended gcd algorithm<sup>[Modern_Computer_Arithmetic](../references.md#references::ref::Modern_Computer_Arithmetic)</sup>. At a field level use polynomial extended gcd.

   For the field algorithms, the half-gcd recursion, product trees and remainder trees give the stated length dependence<sup>[Modern_Computer_Algebra](../references.md#references::ref::Modern_Computer_Algebra)</sup>. $\blacksquare$

---

<a id="1_arithmetic/1_model::lem::elimination"></a>`lem::elimination` << [as::multiplication](#1_arithmetic/1_model::as::multiplication)

**Lemma (Linear systems).**
Under [multiplication](#1_arithmetic/1_model::as::multiplication), work over a field of characteristic $p$. Greedy independent columns in a prescribed order, supporting rows, the inverse of the resulting square minor, a kernel basis and the determinant in the square case cost $\widetilde O_\omega(v^\omega)$ field operations and zero tests in dimensions at most $v$.

**Proof.**

Process half the columns first. Use the chosen minor to eliminate their span from the remaining columns, then recurse on the residual rows. The next minor is a Schur complement. The block inverse formula and the product formula for the determinant, with the row and column signs, supply the updated data.

At width $u$ the products cost $\widetilde O_\omega(vu^{\omega-1})$ by blocking rows. The cost at depth $j$ is $\widetilde O_\omega(v^\omega 2^{-j(\omega-2)})$ up to rounding. Sum over $j$ using $\omega>2$. Each remaining column has a unique expression in the selected columns, found from the supporting rows. The corresponding relations form a kernel basis. $\blacksquare$
