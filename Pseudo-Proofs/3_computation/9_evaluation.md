---
namespace: 3_computation/9_evaluation
imports:
  - ../1_arithmetic/1_model.md
  - ../1_arithmetic/4_products.md
  - ../1_arithmetic/5_powers.md
  - ../2_geometry/1_cover.md
  - ../2_geometry/2_labels.md
  - ../2_geometry/4_two_levels.md
  - ../2_geometry/5_sections.md
  - 2_ideals.md
  - 5_projection.md
  - 6_support.md
  - 7_sum.md
  - 8_avoidance.md
---

# Evaluating the two matrices

Assume $\ell^2\le s$ and use the levels<sup>[levels](../2_geometry/4_two_levels.md#2_geometry/4_two_levels::def::levels)</sup> over the field supplied by [rationality](../2_geometry/1_cover.md#2_geometry/1_cover::lem::rationality). Assume the working field has the primary data of [primary](../1_arithmetic/5_powers.md#1_arithmetic/5_powers::def::primary) at $\ell$, and the base field contains enough distinct elements for the scalar grids in [ideal_sum](7_sum.md#3_computation/7_sum::prop::ideal_sum) and [complement](8_avoidance.md#3_computation/8_avoidance::lem::complement).

We use the cost convention<sup>[cost](6_support.md#3_computation/6_support::def::cost)</sup>, with neither of the two indexing roots included in $w$. All finite parts of the input representatives are short<sup>[short](../2_geometry/5_sections.md#2_geometry/5_sections::def::short)</sup>. Any disagreement in an individual root index or a preceding variable returns the corresponding proper split.

<a id="3_computation/9_evaluation::lem::functions"></a>`lem::functions` << [2_geometry/5_sections::def::short](../2_geometry/5_sections.md#2_geometry/5_sections::def::short), [3_computation/8_avoidance::def::forbidden](8_avoidance.md#3_computation/8_avoidance::def::forbidden), [2_geometry/4_two_levels::def::levels](../2_geometry/4_two_levels.md#2_geometry/4_two_levels::def::levels), [3_computation/6_support::def::cost](6_support.md#3_computation/6_support::def::cost), [1_arithmetic/1_model::as::multiplication](../1_arithmetic/1_model.md#1_arithmetic/1_model::as::multiplication)

**Lemma (Principal functions as products).**
Let $D_i=A_i-mI$ with all $A_i$ avoiding the excluded set $\mathcal S$ as well as $R$. Suppose $s[D_i]=[\sum_j D_j]$ for every $i$. One can represent functions with divisor $sD_i-\sum_jD_j$ as products of integer powers of polynomials. Per $i$ there are $O(\log(2s))$ factors of weight $O(s)$, besides a common pair of weight $O(s^2)$. All exponents have $O(\log(2s))$ bits. Each polynomial has the same pole order at every infinity point and no finite zeros in the excluded set or at branch points. The cost, including $i$, is

$$
(\ell^4 s^2+\ell s^3,\ell s^2).
$$

**Proof.**

1. **Two complements.** For an effective $A$ of degree $\ell h$ as in [complement](8_avoidance.md#3_computation/8_avoidance::lem::complement), apply that lemma twice, obtaining polynomials $\alpha,\beta$ and residuals $B,C$. Then

   $$
   \operatorname{div}(\alpha/\beta)=A-C-(h-m)I .
   $$

   Both $B,C$ avoid the excluded points. If $A$ does too, then the finite zeros $A+B$ and $B+C$ of the two polynomials also avoid them.

2. **Multiplication and sum.** Compute a representative $C_i-mI$ of $s[D_i]$ by binary doubling and addition. Each addition uses the product ideal for the two finite parts followed by two complements with $h=2m$. Accumulate the correcting ratios, squaring a product by doubling its stored exponents. This gives $l_i$ with divisor $sD_i-(C_i-mI)$, with logarithmically many factors and exponents of magnitude at most $s$.

   Compute the single ideal of $\sum_i A_i$ by [ideal_sum](7_sum.md#3_computation/7_sum::prop::ideal_sum). Use two complements with initial $h=sm$ to obtain $C-mI$ and a common ratio $l$ with divisor $\sum_i D_i-(C-mI)$. Only this ratio uses a polynomial of weight potentially larger than $O(s)$.

3. **Identification.** Use a complement $\gamma$ of $C$ with residual $C^*$. The ideal of $C_i+C^*$ has a nonzero element $h_i$ of weight at most $2m$, since $C_i\sim C$ and $C+C^*\sim 2mI$. This is a rational equivalence over the working field by [rationality](../2_geometry/1_cover.md#2_geometry/1_cover::lem::rationality). Take a shortest column of its reduced basis by [weight](2_ideals.md#3_computation/2_ideals::lem::weight). Degree forces the exact divisor $C_i+C^*-2mI$. Then

   $$
   f_i=l_i h_i/(\gamma l)
   $$

   has the required divisor. All four kinds of factors have the asserted avoidance and pole properties.

   For each short ideal product above, including $J_{C_i+C^*}$, first apply [generators](2_ideals.md#3_computation/2_ideals::lem::generators) to one factor. Its degree is $\ell m$, so the two generators cost $(\ell^4s,0)$. With a scalar modulus of length $O(\ell s)$ the two-generator product costs $(\ell^{\omega+1}s,0)$ by [ideal_operations](2_ideals.md#3_computation/2_ideals::lem::ideal_operations). Here $\omega+1\le4$, including the cubic algorithm.

   Thus each short operation costs at most $(\ell^4 s+N,0)$ by [complement](8_avoidance.md#3_computation/8_avoidance::lem::complement) and [ideal_operations](2_ideals.md#3_computation/2_ideals::lem::ideal_operations), where $N$ is the size of $\mathcal S$. Multiply by $s$ for the variable $i$ and allow a logarithmic number of steps. The common reduction adds $(\ell^4s^2+N,0)$ beyond [ideal_sum](7_sum.md#3_computation/7_sum::prop::ideal_sum). Since $N=O(\ell s^2\log(2s))$, these costs suffice. $\blacksquare$

---

<a id="3_computation/9_evaluation::prop::evaluation_cost"></a>`prop::evaluation_cost` << [2_geometry/4_two_levels::def::levels](../2_geometry/4_two_levels.md#2_geometry/4_two_levels::def::levels), [2_geometry/5_sections::def::short](../2_geometry/5_sections.md#2_geometry/5_sections::def::short), [3_computation/6_support::def::blocks](6_support.md#3_computation/6_support::def::blocks), [3_computation/6_support::def::cost](6_support.md#3_computation/6_support::def::cost), [1_arithmetic/5_powers::def::primary](../1_arithmetic/5_powers.md#1_arithmetic/5_powers::def::primary), [1_arithmetic/1_model::as::multiplication](../1_arithmetic/1_model.md#1_arithmetic/1_model::as::multiplication)

**Proposition (Cross evaluation and counts).**
The matrix tests in [two_levels](../2_geometry/4_two_levels.md#2_geometry/4_two_levels::prop::two_levels) after the sum tests cost

$$
(\ell^4s^2+\ell s^3,\ell s^2).
$$

**Proof.**

1. **Disjoint finite supports.** Apply [functions](#3_computation/9_evaluation::lem::functions) first to the $D_i$ with empty list, using [principal](../2_geometry/2_labels.md#2_geometry/2_labels::lem::principal). Form a list of all finite zeros of all its polynomial factors and of the finite parts $A_i$ themselves. Read the list by [support](6_support.md#3_computation/6_support::lem::support), including each common polynomial only once. Degrees are $O(\ell s)$ for an individual short factor and $O(\ell s^2)$ for a common factor by their infinity orders. Pack common factors separately from indexed factors, without giving a common factor an index. The total size is $O(\ell s^2\log(2s))$.

   Move each finite part of the second family by two complements against this list. The original part may meet the list. Discard the two correcting polynomials for this move and use the new representatives $E_j=B_j-mI$ throughout. The class identities are unchanged. Now apply [functions](#3_computation/9_evaluation::lem::functions) to obtain $g_j$ with the list enforced. Every first polynomial is nonzero on every $B_j$, and every second polynomial is nonzero on every $A_i$. Also preprocess the $B_j$ by [support](6_support.md#3_computation/6_support::lem::support). The costs so far fit the bound, since the total of the degrees processed for support is $\widetilde O(\ell s^2)$.

2. **Evaluation.** Use the blocks with their multiplicities and [packing](8_avoidance.md#3_computation/8_avoidance::lem::packing). For a polynomial of the first family read all $B_j$ at once. An individual short input has coefficient box size $O(\ell s)$, and the target including $j$ has size $O(\ell s^2)$. Keep $i$ in the coefficient ring, paying its width $s$. A common long polynomial has box size $O(\ell s^2)$ and needs no $i$ variable.

   Take norms within each block, leaving $j$ in the base, raise to the block multiplicities and multiply. Include the inverse $m$th powers of all infinity leading values. Every infinity branch attains the weight, so these are obtained by evaluating the highest terms at the roots of unity.

   Combine the nonzero results with their stored exponents to get $f_i[E_j]$. For $g_j[D_i]$ reverse the roles of $i,j$ and of the supports. These operations take $(\ell s^3,0)$ up to logarithms. All inversions of units in the product use [norm](5_projection.md#3_computation/5_projection::lem::norm). No joint choice of pivots on the two indexing variables is needed.

3. **Counts.** Apply the cofactor power and retain every encoded digit as in [choices](../1_arithmetic/5_powers.md#1_arithmetic/5_powers::lem::choices). The two root variables here are independent copies, each modulo the full $P$, including equal roots. Interchanging them permutes the standard basis. The cofactor acts on the projected group by an automorphism, so this amounts to using a different common generator.

   A digit has at most $\ell$ distinct values. For each row compute the characteristic polynomial of the digit over the column variable by [norm](5_projection.md#3_computation/5_projection::lem::norm). Its root multiplicities are the exact integer counts. Test that each coefficient is constant on the row variable, and interchange variables for the column tests.

   Constancy of all coefficients is equality to their constant coordinates in the standard row basis. This is an array test. If it fails, some multiplicity varies. Only for this first failed digit, try all $\ell$ possible values using [masks](../1_arithmetic/4_products.md#1_arithmetic/4_products::lem::masks) over the last variable. A varying count forces a proper split of the row variable or an earlier interruption. This one search costs $(\ell s^2,0)$.

   There are $O(\ell M+\log(2w))$ digits, each of cost $(s^2,0)$ apart from that final search. Together the comparisons fit $(0,\ell s^2)$ since the factor $M$ in the digit count is covered by the second cost. For the diagonal, substitute the row variable for the column variable, take the cofactor power of the quotient of the two evaluations, and test its digits for constancy by the same array test. At a varying digit try all $\ell$ values by gcd. The extraction itself costs $(0,\ell s^2)$ by [choices](../1_arithmetic/5_powers.md#1_arithmetic/5_powers::lem::choices), since $s\ge\ell$. This proves the bound. $\blacksquare$
