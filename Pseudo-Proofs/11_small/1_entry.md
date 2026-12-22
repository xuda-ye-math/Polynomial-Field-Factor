---
namespace: 11_small/1_entry
imports:
  - ../3_computation/10_splitting.md
  - ../4_relations/6_entry.md
  - ../6_four_points/2_rows.md
  - ../8_prime_indices/1_parameters.md
  - ../8_prime_indices/4_products.md
  - ../9_prime_parameters/5_exit.md
---

# A small nonmultiple between partners

Keep the six sets of [main](../8_prime_indices/1_parameters.md#8_prime_indices/1_parameters::def::main) with $m=2$ and restore [main_lower](../8_prime_indices/1_parameters.md#8_prime_indices/1_parameters::lem::main_lower) before using [prime_exit](../9_prime_parameters/5_exit.md#9_prime_parameters/5_exit::prop::prime_exit) whenever possible. We consider a return with a nonmultiple of degree at most $n^{2/3}$ between $C,C'$ or between $D,D'$. Write $F,F'$ for the chosen pair and $q_F$ for its index. Keep a history for each choice.

<a id="11_small/1_entry::lem::tracked"></a>`lem::tracked` << [8_prime_indices/1_parameters::def::main](../8_prime_indices/1_parameters.md#8_prime_indices/1_parameters::def::main), [8_prime_indices/4_products::def::product_row](../8_prime_indices/4_products.md#8_prime_indices/4_products::def::product_row), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (A fixed semiprime degree).**
Within the stage budget we may work with a fixed partner color $J$ of degree $N=rs$ satisfying [product_row](../8_prime_indices/4_products.md#8_prime_indices/4_products::def::product_row) and

$$
U\le2/3,\qquad x+z+2U+7.5R>4.1 .
$$

If $J$ splits, another such color can be sought. Only $O(\log n)$ successive choices are needed at either end.

**Proof.**

1. **Following the row.** Start with one such nonmultiple. In each dyadic interval retain the first selected row there as parent. After every change take the smallest nonmultiple among all descendants of that parent, replacing the parent when entering a lower interval. A nonmultiple exists because the degrees add. Its degree remains below the size bound. The lower bound $n^\kappa$ and the exclusion of prime powers apply by [short_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::short_rows).

   For a current degree having at least four prime factors use [power_cost](../6_four_points/2_rows.md#6_four_points/2_rows::lem::power_cost). With three factors and smallest one of exponent $l\le0.218$ use part 2 of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors), with $i=1$ since the multiplicity is at most two. After cutting the selected row there is a nonmultiple descendant and at least one other piece. On a restored return each piece has degree above $n^\kappa$. The new minimum thus decreases by at least $n^\kappa$. Thus the ordinary exponent is at most

   $$
   1+2/3-\kappa+
   \max\{4.125(2/3),4/3+7.5(0.218),2+3(0.218)\}<4.1 .
   $$

   The second exponent is bounded by $1+2/3-\kappa+3.5(2/3)<4$.

2. **Three larger factors.** In a dyadic interval $[B_0,2B_0)$ consider the last such call before leaving the interval. All other descendants within the first parent of the interval at this call have degrees divisible by $q_F$. Indeed two nonmultiples within the parent would take the current minimum below $B_0$.

   Each other descendant shares a prime with the last selected row by [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows), and that prime differs from $q_F$ since the selected row is a nonmultiple. Thus the descendant has degree above $q_F n^{0.218}$. Every earlier cut in this interval accounts for another such descendant. Thus the count is $O(1+n^{2/3-\gamma/2-0.218})$. By [local_bounds](../3_computation/10_splitting.md#3_computation/10_splitting::lem::local_bounds) even the larger exponent is at most

   $$
   1+2/3-\gamma/2-0.218+4.5(2/3)<4.1 .
   $$

   The second cost is bounded as in step 1.

3. **Two factors.** For a semiprime $N=rs$ with $r<s$, both primes are below $a$. Indeed $N>n^\kappa>a$. The main parameters from $F$ share a prime with $N$, since $q_F\nmid N$, and their gcd is one. Both primes must occur and all parameters are smaller than $a$.

   A selected semiprime row is the only descendant of the current parent. Every other descendant would be a multiple of $q_F$ and would share a prime with $rs$. Its degree would be at least $q_F r>rs$, impossible in this dyadic interval. Thus after a semiprime row splits we cannot select another semiprime row until we leave the interval.

   Finally try the full chain with $r$ whenever $x+z+2U+7.5R\le4.1$. This covers either source width. The second exponent is at most $1+3.5(2/3)<4$. The remaining choices give the claimed $J$. $\blacksquare$

---

<a id="11_small/1_entry::def::extra"></a>`def::extra` << [8_prime_indices/1_parameters::def::main](../8_prime_indices/1_parameters.md#8_prime_indices/1_parameters::def::main), [8_prime_indices/4_products::def::product_row](../8_prime_indices/4_products.md#8_prime_indices/4_products::def::product_row)

**Definition (Additional prime).**
Keep $J$ fixed. The main parameters are $p v$ with $p=r$ or $s$. Put $p_*=N/p$, $P=\log_n p$, $Q=\log_n p_*$. For $v>1$ write $t=\log_n v$. Call $v$ an extra prime when it is prime and

$$
x+L+P+9.5t>4.1 .
$$

The conditions used for such a parameter are

$$
\begin{gathered}
\kappa\le U\le2/3,\qquad R\le S\le x,\qquad x+z+2U+7.5R\ge4.1,\\
P+t\le x,\quad Q+t\le1-y,\qquad x+L+P+9.5t\ge4.1 .
\end{gathered}
$$

---

<a id="11_small/1_entry::lem::extra_only"></a>`lem::extra_only` << [def::extra](#11_small/1_entry::def::extra), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (What remains with a fixed row).**
We may require each main parameter to be $r,s$ or to have an extra prime. Every main cell has some extra prime. Otherwise there is an exit or $J$ changes.

**Proof.**

By [tracked](#11_small/1_entry::lem::tracked), $7.5R>4.1-1-4/3$, so $R>0.235$. By [tail](../8_prime_indices/4_products.md#8_prime_indices/4_products::lem::tail) each factor $v$ satisfies $\log_n v<0.231<R$ and the displayed bounds on $P+t,Q+t$ if $v>1$. Use the cuts in [tail](../8_prime_indices/4_products.md#8_prime_indices/4_products::lem::tail) and then [prime_exit](../9_prime_parameters/5_exit.md#9_prime_parameters/5_exit::prop::prime_exit). A parameter equal to $r$ or $s$ cannot split while $J$ persists by preservation of the two kinds. The number of choices of $J$ is covered by [tracked](#11_small/1_entry::lem::tracked). $\blacksquare$
