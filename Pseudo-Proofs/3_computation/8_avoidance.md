---
namespace: 3_computation/8_avoidance
imports:
  - ../1_arithmetic/1_model.md
  - ../1_arithmetic/4_products.md
  - ../2_geometry/1_cover.md
  - 2_ideals.md
  - 5_projection.md
  - 6_support.md
---

# Moving divisors away from a family of points

Use the cover<sup>[cover](../2_geometry/1_cover.md#2_geometry/1_cover::def::cover)</sup>, the cost convention<sup>[cost](6_support.md#3_computation/6_support::def::cost)</sup> and $m=8s$. Here $\ell^2\le s$. For packing we can use $O(\ell s^2\log(2s))$ distinct scalars of $F$ under the grid hypothesis of [ideal_operations](2_ideals.md#3_computation/2_ideals::lem::ideal_operations), enlarging its fixed constant. Indeed $\ell\log(2s)=O(s)$.

<a id="3_computation/8_avoidance::lem::packing"></a>`lem::packing` << [3_computation/6_support::def::blocks](6_support.md#3_computation/6_support::def::blocks), [1_arithmetic/4_products::def::family](../1_arithmetic/4_products.md#1_arithmetic/4_products::def::family), [3_computation/6_support::def::cost](6_support.md#3_computation/6_support::def::cost)

**Lemma (Simultaneous evaluation).**
Point blocks may overlap. Some may carry a common split index. Let $N=O(\ell s^2\log(2s))$ be the total size, counting the degree of the index in each block that carries it. Evaluation of a polynomial of coefficient box size $B$ in a fixed number of variables at given elements of all blocks costs $(N+B,0)$. Norms of the results over individual blocks or over the entire product, and their characteristic polynomials, cost $(N,0)$. For these costs, coefficients in preceding variables contribute to $w$.

**Proof.**

Treat blocks with a common split index and those without an index as two separate batches. For a total norm descend each batch to the same base and multiply. Within each batch group the blocks by their two degrees rounded up to powers of two, giving logarithmically many groups up to a second logarithm.

For rounded degrees $r,b$ pad equations by replacing $g,J$ by $X^{r-\deg g}g$ and $Y^{b-\deg_Y J}J$, using standard representatives of the coefficients. Distinguish the blocks in the group by an extra variable with equation $\prod(T-c_i)$ for distinct scalars. Combine the two padded equations coefficientwise by CRT. If present, the common index precedes both equations. Over the preceding coefficient family the resulting tower has rank at most four times the group size and maps onto each original block.

Use [projection](5_projection.md#3_computation/5_projection::lem::projection) in each group, expanding all coefficients over the prime field. Project to the original blocks by evaluation and monic remainders. The cost is quasi-linear up to the allowed exponent since the input is read only once per group. Compute characteristic polynomials on the original blocks by [norm](5_projection.md#3_computation/5_projection::lem::norm). Form their products by product trees. Norms use the signed constant terms. $\blacksquare$

---

<a id="3_computation/8_avoidance::def::forbidden"></a>`def::forbidden` << [3_computation/6_support::def::blocks](6_support.md#3_computation/6_support::def::blocks), [2_geometry/1_cover::def::cover](../2_geometry/1_cover.md#2_geometry/1_cover::def::cover)

**Definition (Excluded points).**
Take a list $\mathcal S$ of point blocks of total size $N=O(\ell s^2\log(2s))$ over the working field, with or without a common split variable of degree $s$. Always exclude the branch points as well. Repetitions count in the size and do not affect avoidance.

---

<a id="3_computation/8_avoidance::lem::complement"></a>`lem::complement` << [2_geometry/1_cover::def::cover](../2_geometry/1_cover.md#2_geometry/1_cover::def::cover), [def::forbidden](#3_computation/8_avoidance::def::forbidden), [3_computation/2_ideals::def::ideal](2_ideals.md#3_computation/2_ideals::def::ideal), [3_computation/6_support::def::cost](6_support.md#3_computation/6_support::def::cost), [1_arithmetic/1_model::as::multiplication](../1_arithmetic/1_model.md#1_arithmetic/1_model::as::multiplication)

**Lemma (A complement avoiding prescribed points).**
Suppose $A$ is finite effective of degree $\ell h$, $m\le h=O(s^2)$, and avoids $R$. From its reduced ideal basis one can compute a polynomial $f$ of leading weighted term $X^{h+m}$ such that

$$
B=\operatorname{div}f+(h+m)I-A
$$

is finite effective of degree $\ell m$ and avoids the excluded points. Its reduced ideal is returned. The cost is $(\ell^4(h+s)+N,0)$.

**Proof.**

1. **Pencil.** Use [generators](2_ideals.md#3_computation/2_ideals::lem::generators) for $u,v$ and form

   $$
   f_C=(X^{m-2s}+C)u+v,\qquad
   L(C,X)=\Bigl(\prod_{j<\ell}\sigma^j f_C\Bigr)/G_A ,
   $$

   where $C$ is a scalar parameter and the norm is the product over the cover automorphisms. Each $f_C$ has leading weighted term $X^{h+m}$, so $L(C,X)$ is monic of degree $\ell m$ in $X$. At any finite point, after removing the prescribed order the residual value is a nonzero polynomial of degree at most one in $C$, since $u,v$ generate. The polynomial $L(C,X)$ has degree at most $\ell$ in $C$, and for every geometric $x$ the polynomial $L(C,x)$ is nonzero. Its vanishing at a parameter means that the residual divisor meets the fiber.

   Compute $L$ by interpolation at $\ell+1$ parameters using the conjugate products in [generators](2_ideals.md#3_computation/2_ideals::lem::generators). To exclude the full fibers over $P G_A$, take its norm as a polynomial in $C$ over $k[X]/(P G_A)$. To use [norm](5_projection.md#3_computation/5_projection::lem::norm) with a unit constant, assign full primary parts of this modulus to one of $\ell+1$ translates $C\mapsto C+c$ having unit constant there. Use the gcd and CRT procedure of [generators](2_ideals.md#3_computation/2_ideals::lem::generators). Undo the shifts of the norm polynomials by [projection](5_projection.md#3_computation/5_projection::lem::projection) before multiplying. The product is nonzero of degree at most $\ell(s+\ell h)$. Repeated horizontal factors only repeat its roots.

2. **The other excluded points.** Evaluate $G_A,u,v$ in the product for $\mathcal S$ by [packing](#3_computation/8_avoidance::lem::packing). There put $\theta=uG_A$. In the characteristic polynomial $T^a Q(T)$ of $\theta$ take $Q(0)\ne0$. Degree tests here are over the preceding family only. Because the product is reduced,

   $$
   e_0=Q(\theta)/Q(0)
   $$

   indicates $\theta=0$. When $G_A\ne0$ and $u=0$, the value $v$ is nonzero. When $G_A=0$ the first test already applies. Thus it suffices to exclude roots of the monic polynomial

   $$
   \operatorname{Norm}_{\mathcal S/k}
   \Bigl(C+(1-e_0)\bigl(X^{m-2s}+v/(e_0+(1-e_0)u)\bigr)\Bigr).
   $$

   This has degree $N$ and adds at most an unnecessary exclusion at zero. Use [packing](#3_computation/8_avoidance::lem::packing) and [norm](5_projection.md#3_computation/5_projection::lem::norm) for evaluation, inversion in the original blocks and the product. For an empty list take this polynomial to be one.

3. **Choice and recovery.** Test $\ell(s+\ell h)+N+1$ distinct scalars by multipoint evaluation. This exceeds the combined degree. It is $O(s^3)$ since $\ell^2\le s$, $h=O(s^2)$ and $N=O(\ell s^2\log(2s))$, so the grid fits in $F$. Select one giving a nonzero result or stop at any preceding disagreement.

   The ideal of $B$ is $(f)J_A^{-1}$, computed by [compression](2_ideals.md#3_computation/2_ideals::lem::compression) with scale $G_A$, multiplication and exact division. Here multiply each column separately by $f$ and divide by $G_A$. The basis stays reduced because the leading term of $f$ is $X^{h+m}$ and $G_A$ is monic. All weights shift by $h+m-\deg G_A$ with leading vectors unchanged. All grid operations, coefficient norms and transfers of coordinates fit $(\ell^4(h+s)+N,0)$ by [ideal_operations](2_ideals.md#3_computation/2_ideals::lem::ideal_operations) and the degree bounds above. $\blacksquare$
