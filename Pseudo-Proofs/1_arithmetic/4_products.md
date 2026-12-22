---
namespace: 1_arithmetic/4_products
imports:
  - 1_model.md
  - 2_substitution.md
  - 3_reduction.md
---

# Computation with unknown roots

A calculation with roots of a split polynomial<sup>[query](3_reduction.md#1_arithmetic/3_reduction::def::query)</sup> has one component for each root. The coefficients of a polynomial in the next variable may already depend on earlier roots.

<a id="1_arithmetic/4_products::def::family"></a>`def::family` << [1_arithmetic/1_model::def::tower](1_model.md#1_arithmetic/1_model::def::tower), [1_arithmetic/1_model::def::input](1_model.md#1_arithmetic/1_model::def::input)

**Definition (Family of split algebras).**
Start with a field $K$ given by a monic tower over $F$. Adjoin a fixed number of variables successively. Each defining polynomial is monic, has the same positive degree in every preceding component and splits into distinct linear factors over $K$ there. Each variable ranges over its roots over the preceding tuple. The product of the degrees of these variables is the width. Each component is $K$.

---

<a id="1_arithmetic/4_products::lem::tests"></a>`lem::tests` << [def::family](#1_arithmetic/4_products::def::family), [1_arithmetic/1_model::def::time](1_model.md#1_arithmetic/1_model::def::time)

**Lemma (Synchronous field operations).**
A field calculation whose branches use zero tests can be run over a family until completion or the first disagreement in any zero test, including tests internal to gcd and inversion. For absolute dimension $w$ each scalar operation or test costs $\widetilde O(wM)$ bits. An interruption returns a proper split of a defining polynomial over the shorter family.

**Proof.**

Products use [arithmetic](1_model.md#1_arithmetic/1_model::lem::arithmetic). At the last variable take the monic gcd of the tested element with the defining polynomial. Execute the field gcd algorithm over the shorter family, stopping on any disagreement there. A full gcd means zero everywhere, a constant gcd gives an inverse by the extended algorithm, and an intermediate degree gives a proper split. All surviving branches have the same leading positions and the same degree bounds. At a field level the unit tests are ordinary field tests. By induction each level costs its degree times the shorter cost up to logarithms. The height is bounded.

An identically zero element may also be recognized by its array of coefficients. $\blacksquare$

---

<a id="1_arithmetic/4_products::lem::masks"></a>`lem::masks` << [def::family](#1_arithmetic/4_products::def::family), [1_arithmetic/1_model::def::time](1_model.md#1_arithmetic/1_model::def::time)

**Lemma (Splitting the last coordinate).**
Let $A$ represent the preceding variables and let $P\in A[T]$ define the last variable, of degree $n$. A test $v=0$ modulo $P$ can return its indicator, viewed as an idempotent modulo $P$, and its integer count in each preceding component. A split of a preceding variable is an allowed outcome at any internal test, even for equal final counts. Unequal counts force such a split. The cost is $\widetilde O(wM)$ bits with $w$ the full dimension. The same applies to computing the product over the last coordinate of any given values, allowing a split in a preceding variable.

**Proof.**

Use [tests](#1_arithmetic/4_products::lem::tests) for scalar operations over $A$. Compute $D=\gcd(P,v)$, the count being $\deg D$. Solve the two congruences for the indicator, equal to one modulo $D$ and zero modulo $P/D$. Conversely the selected factor of an indicator $E$ is $\gcd(P,1-E)$. The product of values is the resultant of the monic $P$ and the element, found by the fast Euclidean algorithm with leading factors and signs<sup>[Modern_Computer_Algebra](../references.md#references::ref::Modern_Computer_Algebra)</sup>. $\blacksquare$

---

<a id="1_arithmetic/4_products::lem::trace_one"></a>`lem::trace_one` << [1_arithmetic/1_model::def::input](1_model.md#1_arithmetic/1_model::def::input)

**Lemma (A scalar of trace one).**
The element $c=Z^{e-1}/b'(Z)$ of $F$ has absolute trace one.

**Proof.**

Lagrange interpolation of $T^{e-1}$ at the roots of $b$ gives the assertion on comparing leading coefficients. The roots are the Frobenius conjugates of $Z$. $\blacksquare$

---

<a id="1_arithmetic/4_products::lem::characteristic"></a>`lem::characteristic` << [def::family](#1_arithmetic/4_products::def::family), [1_arithmetic/3_reduction::def::query](3_reduction.md#1_arithmetic/3_reduction::def::query), [1_arithmetic/1_model::def::time](1_model.md#1_arithmetic/1_model::def::time)

**Lemma (Size divisible by the characteristic).**
For a query of size $n$ with $p\mid n$ one can find a proper split, also over a preceding family of copies of $F$, within

$$
\widetilde O_\delta\bigl(w^{1+\delta}M^2+n w M\bigr)\quad\text{bits},
$$

where $w$ includes the query variable. A split of a preceding variable is an allowed outcome.

**Proof.**

With $P$ the query polynomial, form $cT^{n-1}/P'(T)$ modulo $P$, with $c$ from [trace_one](#1_arithmetic/4_products::lem::trace_one). The sum over the roots equals $c$ by the same interpolation identity. Apply the absolute trace coordinatewise by [sums](2_substitution.md#1_arithmetic/2_substitution::lem::sums). These prime field values sum to one and therefore cannot all agree, since $p\mid n$. Test the $p\le n$ residues by [masks](#1_arithmetic/4_products::lem::masks). $\blacksquare$

---

<a id="1_arithmetic/4_products::lem::extension"></a>`lem::extension` << [def::family](#1_arithmetic/4_products::def::family)

**Lemma (Constant extension).**
One may extend $K$ by an explicitly given field extension in a family. A monic factor selected over this field of a polynomial originally split over $K$ has coefficients in the original algebra, provided it is selected separately in each original component.

**Proof.**

Extending the field commutes with finite products. In each component a monic factor is the product over a subset of the old linear factors. Its coefficients lie in $K$. In the standard monomial basis, read the constant coordinate of the added field variables. $\blacksquare$
