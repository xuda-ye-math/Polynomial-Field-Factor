---
namespace: 1_arithmetic/2_substitution
imports:
  - 1_model.md
---

# Substitution and Frobenius

Fix a positive $\delta$. All bounds in this module allow constants depending on $\delta$, the number of variables and the height of the tower<sup>[tower](1_model.md#1_arithmetic/1_model::def::tower)</sup>.

<a id="1_arithmetic/2_substitution::lem::grid"></a>`lem::grid` << [1_arithmetic/1_model::def::time](1_model.md#1_arithmetic/1_model::def::time)

**Lemma (Interpolation field).**
For $L\ge2$ one can supply $L$ distinct elements of a field over $\mathbb F_p$ of degree $O(\log L)$, in a power basis, in $\widetilde O(LM)$ bits.

**Proof.**

If $p\ge L$, take consecutive residues. Otherwise $M=O(\log L)$. In odd characteristic find a nonsquare by enumerating the prime field. In a field of order $1\bmod 4$ the square root of a nonsquare generates a quadratic extension and has nonsquare norm, hence is again a nonsquare. If $p\equiv3\bmod4$, first adjoin $i$ with $i^2=-1$. Some $c+i$ has nonsquare norm $c^2+1$, since $(v-c)(v+c)=1$ has only $p-1$ solutions. Test all $c$.

In characteristic two find an element $a$ of trace one by testing a basis. The trace polynomial has degree less than the field size and is nonzero. Adjoin a root of $X^2+X+a$, which has no root in the current field. In either characteristic double the degree until the field has at least $L$ elements. After each doubling pass to the power basis of the new root. It generates the whole field since every proper subfield lies in the preceding field. Linear dependence of its powers gives its equation. All degrees are logarithmic, so ordinary linear algebra and enumeration of $L$ coefficient vectors fit the bound. $\blacksquare$

---

<a id="1_arithmetic/2_substitution::lem::substitution"></a>`lem::substitution` << [1_arithmetic/1_model::def::tower](1_model.md#1_arithmetic/1_model::def::tower), [1_arithmetic/1_model::def::time](1_model.md#1_arithmetic/1_model::def::time)

**Lemma (Evaluation at algebra elements).**
Let $W$ bound both the coefficient box volume of a dense polynomial over $\mathbb F_p$ in a fixed number of variables and the absolute dimension of a target tower. Evaluation at given tower elements costs

$$
\widetilde O_\delta(W^{1+\delta}M)\quad\text{bits}.
$$

**Proof.**

1. **Digits.** Use the reduction to small grids of [Kedlaya_Umans](../references.md#references::ref::Kedlaya_Umans). Take $W\ge2$. Let $k$ bound both the number of input variables and the tower height. Choose a fixed integer $t>(k+4)/\delta$ and put $B=\lceil W^{1/t}\rceil$. For each input length $m$ replace an exponent by its $\lceil\log_B m\rceil$ digits. The resulting polynomial $A$ has individual degrees below $B$ in $s\le t+k$ variables. Its box has size at most $WB^k$. A constant requires no substitution. Compute the required powers of the arguments by squaring.

2. **A single interpolation.** Write $n_i$ for the tower degrees. Regard the reduced arguments as polynomials in the tower variables. Before quotient reduction their substitution in $A$ has degrees less than $sBn_i$ in those variables. Encode by mixed radices $sBn_i$, so the result is a univariate polynomial of length at most

   $$
   L=\prod_i(sBn_i)=O_{k,t}(WB^k).
   $$

   At $L$ points from [grid](#1_arithmetic/2_substitution::lem::grid) evaluate the encoded arguments, evaluate $A$ at the resulting tuples, and interpolate. The coefficients of the result lie in the prime field. Decode and reduce from the top of the tower, first reducing each coefficient in the lower algebra. By [arithmetic](1_model.md#1_arithmetic/1_model::lem::arithmetic) the univariate operations and the reductions cost $\widetilde O(LM)$. A tower of height zero needs only one scalar evaluation.

3. **Integer evaluation.** Lift coefficients and coordinates to nonnegative integers. For an auxiliary interpolation field use polynomials in its power basis variable of degree $O(\log L)$. A formal output has degree $O_{k,t}(B\log L)$ in that variable. Its coefficient bit lengths are at most

   $$
   (sB+1)M+s\log_2 B+O_{k,t}\bigl(B\log\log(4L)\bigr),
   $$

   by expanding at most $B^s$ products. Encode the variable by a power of two with a slot larger than this bound. The integer outputs have at most $\widetilde O_{k,t}(B^2 M)$ bits. Decoding and reduction recover the field values. For prime field coordinates the same bound applies directly.

4. **Two reductions.** Take consecutive primes whose product exceeds the output bound in magnitude. The prime number theorem and a sieve give at most $\widetilde O_{k,t}(B^2 M)$ primes of size at most $\widetilde O_{k,t}(B^2 M)$. Reduce all inputs by remainder trees. In each resulting problem the coordinates and coefficients have $O_{k,t}(\log(2WM))$ bits. Taking nonnegative representatives again, the new integer outputs have $\widetilde O_{k,t}(B)$ bits. Thus a second reduction uses $\widetilde O_{k,t}(B)$ primes of size $\widetilde O_{k,t}(B)$.

   For each second prime $a$, evaluate on the whole grid $\mathbb F_a^s$. Apply Horner's rule on one axis at a time. Each such pass costs at most $O(sB\max(a,B)^s)$ field operations, since the other axes have length at most $\max(a,B)$. Retrieve the requested entries by their coordinates. As $s$ is fixed, this costs $\widetilde O_{k,t}(WB^{k+1})$ bits per grid, including the lookups.

   The inputs and requested values total $O_{k,t}(WB^k)$ entries. They occupy $\widetilde O_{k,t}(WB^{k+2}M)$ bits after the first reduction. The second uses at most $\widetilde O_{k,t}(WB^{k+3}M)$ bits over all first primes. Reduction and reconstruction by product trees cost quasi-linear time in these lengths. The total is

   $$
   \widetilde O_{k,t}(WB^{k+4}M)=\widetilde O_\delta(W^{1+\delta}M).
   $$

   The second reduction keeps the power of $M$ outside the grid size equal to one. $\blacksquare$

---

<a id="1_arithmetic/2_substitution::lem::Frobenius"></a>`lem::Frobenius` << [1_arithmetic/1_model::def::tower](1_model.md#1_arithmetic/1_model::def::tower), [1_arithmetic/1_model::def::time](1_model.md#1_arithmetic/1_model::def::time)

**Lemma (Iterated Frobenius).**
For $j\ge0$, raising one element to $p^j$ in absolute dimension $w$ costs

$$
\widetilde O_\delta\bigl(w^{1+\delta}M^2\log(2+j)\bigr)\quad\text{bits}.
$$

**Proof.**

Compute the $p$th powers of the tower generators by binary powering. The Frobenius endomorphism is determined by these images even in a nonreduced ring. Compose images by [substitution](#1_arithmetic/2_substitution::lem::substitution), doubling the iterate and accumulating the requested binary powers. Apply the resulting map to the given element. The case $j=0$ is the identity. $\blacksquare$

---

<a id="1_arithmetic/2_substitution::lem::sums"></a>`lem::sums` << [1_arithmetic/1_model::def::tower](1_model.md#1_arithmetic/1_model::def::tower), [1_arithmetic/1_model::def::time](1_model.md#1_arithmetic/1_model::def::time)

**Lemma (Sums of powers).**
For integers $v\ge1$ and $a\ge0$, put $Q=p^v$ and

$$
S_a(Q)=\sum_{i<a} Q^i,\qquad H_a(Q)=\frac{S_a(Q)-a}{Q-1}=\sum_{i<a} S_i(Q),
$$

where sums start at zero. At $Q=1$ use the polynomial given by the last sum. One can compute $x^{S_a(Q)}$, $x^{H_a(Q)}$ and $\sum_{i<a}x^{Q^i}$ within $\widetilde O_\delta(w^{1+\delta}M^2)$ bits for polynomially bounded $a,v$.

**Proof.**

Use [Frobenius](#1_arithmetic/2_substitution::lem::Frobenius) with the identities

$$
S_{a+c}=S_a+Q^a S_c,\qquad H_{a+c}=H_a+cS_a+Q^a H_c.
$$

Starting at $S_0=H_0=0$, $S_1=1$, $H_1=0$, double and append one digit as needed. For the additive sum replace products by sums in the first identity. Power zero means the multiplicative identity even at zero. $\blacksquare$
