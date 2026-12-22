---
namespace: 1_arithmetic/5_powers
imports:
  - 1_model.md
  - 2_substitution.md
  - 4_products.md
---

# Roots of promised powers

Let $K$ have order $p^h$ in a monic tower, and let the other variables form a family<sup>[family](4_products.md#1_arithmetic/4_products::def::family)</sup> of copies of $K$. Let $w$ be the full absolute dimension. The required value at a coordinate will depend only on the input there and on common field data.

<a id="1_arithmetic/5_powers::def::primary"></a>`def::primary` << [1_arithmetic/1_model::def::tower](1_model.md#1_arithmetic/1_model::def::tower)

**Definition (Primary data).**
For a prime $\ell\mid p^h-1$, set

$$
s=v_\ell(p^h-1),\qquad T=(p^h-1)/\ell^s.
$$

The data consist of the field, $\ell$, and an element $u$ of order $\ell^s$. We call $x^T$ the cofactor power. On $K^\times$ this homomorphism has image $\langle u\rangle$ and is an automorphism on that subgroup.

---

<a id="1_arithmetic/5_powers::lem::cofactor"></a>`lem::cofactor` << [def::primary](#1_arithmetic/5_powers::def::primary), [1_arithmetic/4_products::def::family](4_products.md#1_arithmetic/4_products::def::family), [1_arithmetic/1_model::def::time](1_model.md#1_arithmetic/1_model::def::time)

**Lemma (Exponents).**
Given a unit $x$ in the family, compute $T\bmod\ell$ and the powers $x^T$ and $x^{\lfloor T/\ell\rfloor}$ in $\widetilde O_\delta(\ell w^{1+\delta}M^2)$ bits. The generator is unnecessary for these computations.

**Proof.**

1. **Factor the exponent.** For odd $\ell$ take $f$ to be the order of $p$ modulo $\ell$. For $\ell=2$ use $f=2$ if $h$ is even and $f=1$ otherwise. Write $h=f\ell^a b$ with $\ell\nmid b$, $Q=p^f$ and $s_0=v_\ell(Q-1)$.

   Then $s=s_0+a$. Indeed, a power prime to $\ell$ preserves the valuation of $Q-1$, and the $\ell$th power increases it by one by binomial expansion. In the even prime case where this step occurs, $Q\equiv1\bmod4$. With the sums of [sums](2_substitution.md#1_arithmetic/2_substitution::lem::sums),

   $$
   T=\frac{Q-1}{\ell^{s_0}}
     \prod_{i=0}^{a-1}\frac{S_\ell(Q^{\ell^i})}{\ell}
      \cdot S_b(Q^{\ell^a}).
   $$

   The first factor has $O(\ell M)$ bits. Obtain $s_0$ by binary search with fast integer arithmetic. The construction also gives $s=O(\ell M+\log h)$.

2. **Individual quotients.** For $X=Q^{\ell^i}$ write $J=(X-1)/\ell=((Q-1)/\ell)S_{\ell^i}(Q)$. The last factor has quotient $\lfloor b/\ell\rfloor+JH_b(X)$ and remainder $b\bmod\ell$ at $i=a$. An intermediate factor is $1+JH_\ell(X)$. For odd $\ell$ its remainder is one and its quotient is

   $$
   J\Bigl(\frac{\ell-1}{2}+J\frac{H_\ell(X)-H_\ell(1)}{X-1}\Bigr).
   $$

   Indeed $H_\ell(1)=\ell(\ell-1)/2$. The divided difference has $O(\ell)$ coefficients of size $O(\ell^2)$, obtained by suffix sums. Evaluate it as an exponent by Horner's rule, using [Frobenius](2_substitution.md#1_arithmetic/2_substitution::lem::Frobenius) for multiplication of the exponent by $X$. For $\ell=2$ the intermediate quotient is $(X-1)/4=((Q-1)/4)S_{2^i}(Q)$ and the remainder is one.

3. **Products.** Write $A=\ell A'+a_0$ and $B=\ell B'+b_0$ with least nonnegative remainders. Then

   $$
   \lfloor AB/\ell\rfloor=B A'+a_0B'+\lfloor a_0b_0/\ell\rfloor.
   $$

   Append one new factor $B$ at a time. Use the preceding quotient power only once, as the input to powering by $B$. All other powers here use the new factor or small integers. There are logarithmically many factors and their powers have the asserted cost by [sums](2_substitution.md#1_arithmetic/2_substitution::lem::sums) and binary powering. $\blacksquare$

---

<a id="1_arithmetic/5_powers::lem::choices"></a>`lem::choices` << [def::primary](#1_arithmetic/5_powers::def::primary), [1_arithmetic/4_products::def::family](4_products.md#1_arithmetic/4_products::def::family), [1_arithmetic/1_model::def::time](1_model.md#1_arithmetic/1_model::def::time)

**Lemma (Coordinatewise choices).**
Given primary data and a unit $x$, the following operations can be performed without branching on individual coordinates. One can compute all base $\ell$ digits of the least nonnegative exponent of $x^T$ relative to $u$, each encoded as a power of $\eta=u^{\ell^{s-1}}$. If $x$ is an $\ell$th power at every coordinate, one can return an $\ell$th root. The bit cost is

$$
\widetilde O_\delta\bigl(\ell\max(w,\ell h)^{1+\delta}M^2\bigr).
$$

**Proof.**

1. **Digit extraction.** By [cofactor](#1_arithmetic/5_powers::lem::cofactor) start with $y=x^T$. In an order $\ell^a$ subgroup with generator $v=u^{\ell^{s-a}}$, use the current $y=v^j$ with $0\le j<\ell^a$ in each component. At $a=1$ keep $y=\eta^j$.

   Otherwise put $b=\lfloor a/2\rfloor$. Raising $y,v$ to $\ell^{a-b}$ retains the low $b$ digits. After extracting them, remove their power of $v$ from $y$. This gives the high digits relative to $v^{\ell^b}$. The order at each leaf is $\ell$ and its generator is always $\eta$.

2. **Use a digit.** To obtain $c^i$ from a digit $\eta^i$, where $c\in K^\times$ is common to all components, interpolate a polynomial of degree below $\ell$ mapping $\eta^i$ to $c^i$ for $0\le i<\ell$. This costs $\widetilde O(\ell hM)$ by [arithmetic](1_model.md#1_arithmetic/1_model::lem::arithmetic). Expand the coefficients in the tower basis. Use [substitution](2_substitution.md#1_arithmetic/2_substitution::lem::substitution) with box volume $\ell h$ to evaluate at the encoded digit over all coordinates. This needs no coordinate tests. Scan the digits from low to high, raising $c$ to $\ell$ between successive uses. For the removal in the first step start with $c=v^{-1}$.

   At any depth the sum of digit lengths is at most $s$. The integer powers used in dividing a length $a$ interval cost $O(a\log(2\ell))$ multiplications. The depth is logarithmic, so the bound follows from $s=O(\ell M+\log h)$.

3. **Root.** Choose $1\le b<\ell$ with $1+bT\equiv0\bmod\ell$. In $x^T=u^j$ the promise gives $\ell\mid j$. Return

   $$
   x^{(1+bT)/\ell}\,u^{-bj/\ell}.
   $$

   Form the first power using [cofactor](#1_arithmetic/5_powers::lem::cofactor) and the small remainder. For the second, omit the lowest digit and use the second step with $c=u^{-b}$. Raising the result to $\ell$ gives $x$. $\blacksquare$
