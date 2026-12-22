---
namespace: 1_arithmetic/8_tournaments
imports:
  - 1_model.md
  - 2_substitution.md
  - 3_reduction.md
  - 4_products.md
  - 5_powers.md
  - 6_fields.md
---

# Tournaments and balanced recursion

Assume that the common field data of [field_table](6_fields.md#1_arithmetic/6_fields::lem::field_table) are available. All root sets are finite subsets of $F$.

<a id="1_arithmetic/8_tournaments::def::tournament"></a>`def::tournament` << [1_arithmetic/3_reduction::def::query](3_reduction.md#1_arithmetic/3_reduction::def::query)

**Definition (Tournament).**
A tournament chooses one of the two directions on every pair of distinct roots. A score is the number of outgoing edges. A regular tournament has all scores equal, necessarily to $(n-1)/2$ on $n$ vertices.

---

<a id="1_arithmetic/8_tournaments::lem::orientation"></a>`lem::orientation` << [1_arithmetic/1_model::def::input](1_model.md#1_arithmetic/1_model::def::input), [1_arithmetic/4_products::def::family](4_products.md#1_arithmetic/4_products::def::family), [def::tournament](#1_arithmetic/8_tournaments::def::tournament), [1_arithmetic/5_powers::def::primary](5_powers.md#1_arithmetic/5_powers::def::primary), [1_arithmetic/1_model::def::time](1_model.md#1_arithmetic/1_model::def::time)

**Lemma (Orienting pairs).**
For a split query of size $n$ one can construct a tournament and either certify regularity or find a proper split. In a family of $h$ copies of $F$ the cost is

$$
\widetilde O_\delta\bigl((ehn^2)^{1+\delta}M^2\bigr)\quad\text{bits},
$$

allowing also a split of a preceding variable.

**Proof.**

For a query polynomial $P$ take first a root $x$ modulo $P$, then another root $y$ modulo $P(Y)/(Y-x)$. In odd characteristic apply [choices](5_powers.md#1_arithmetic/5_powers::lem::choices) for two to the unit $x-y$. Negation multiplies its cofactor power by $-1$ since the cofactor is odd. This toggles exactly the highest digit in the cyclic group of order $2^s$. Choose the direction according to that digit.

In characteristic two take the absolute trace of $cx/(x+y)$ with $c$ from [trace_one](4_products.md#1_arithmetic/4_products::lem::trace_one), computed by [sums](2_substitution.md#1_arithmetic/2_substitution::lem::sums). The two values on reversal sum to one. Count the selected neighbors by [masks](4_products.md#1_arithmetic/4_products::lem::masks). A divergent test gives a split. Otherwise every component has the same degree, which is the regular score by counting pairs. The cases $n\le1$ are immediate. $\blacksquare$

---

<a id="1_arithmetic/8_tournaments::lem::balance"></a>`lem::balance` << [1_arithmetic/1_model::def::input](1_model.md#1_arithmetic/1_model::def::input), [1_arithmetic/3_reduction::def::query](3_reduction.md#1_arithmetic/3_reduction::def::query), [def::tournament](#1_arithmetic/8_tournaments::def::tournament), [1_arithmetic/1_model::def::time](1_model.md#1_arithmetic/1_model::def::time)

**Lemma (One proper split at a regular node).**
Suppose a proper split at each regular node of size $n>1$ costs at most $f(n)$ bits, where $f$ is nonnegative and $f(n)/n^2$ is nondecreasing for positive integers $n$. After preparation of the primary data, a query of size $N$ costs

$$
2f(N)+\widetilde O_\delta\bigl(N(eN^2)^{1+\delta}M^2\bigr)\quad\text{bits}.
$$

**Proof.**

Apply [orientation](#1_arithmetic/8_tournaments::lem::orientation). An early split during this test gives disjoint children with no balance requirement. At a regular node write the proper split as $UV$ with $\deg U\le\deg V$. Finish $U$ recursively and take one returned root $a$. Specialize the stored polynomial for the outgoing neighbors of $a$ and take its gcd with $V$, giving $D$. The three children are

$$
U,\quad D,\quad V/D .
$$

Each has degree at most $(n-1)/2$ by regularity. All three are nonconstant since $\deg V\ge(n+1)/2$. The specialization and gcd fit the orientation cost.

If the children have sizes $n_i$, their sum is $n$. Since $f(t)/t^2$ is nondecreasing,

$$
\sum_i f(n_i)\le \frac{\max_i n_i}{n}f(n).
$$

Induction bounds the total charge for proper splits at regular nodes by $2f(N)$. At an early split use $\max_i n_i\le n$. At a regular node use $\max_i n_i\le n/2$ and add $f(n)$. There are at most $N-1$ internal nodes at which to charge orientation. $\blacksquare$
