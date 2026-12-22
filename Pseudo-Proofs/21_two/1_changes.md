---
namespace: 21_two/1_changes
imports:
  - ../6_four_points/2_rows.md
  - ../8_prime_indices/1_parameters.md
  - ../9_prime_parameters/5_exit.md
  - ../15_mixed/1_tracking.md
  - ../20_single/4_signs.md
---

# Two primes and their product

After [no_single](../20_single/4_signs.md#20_single/4_signs::prop::no_single), if any main prime parameters occur then each divides every main semiprime. There is at least one semiprime by [prime_exit](../9_prime_parameters/5_exit.md#9_prime_parameters/5_exit::prop::prime_exit). The list has gcd one, so the only remaining case with primes is the following.

<a id="21_two/1_changes::def::two_values"></a>`def::two_values` << [15_mixed/1_tracking::def::three_lists](../15_mixed/1_tracking.md#15_mixed/1_tracking::def::three_lists)

**Definition (Three values).**
The distinct main parameters are $r,s,N=rs$ for primes $r<s$. Put $R=\log_n r$, $S=\log_n s$ and $H=R+S$. We have $N=G$. At $F=C,D$ write $t_F=Nd_F$ and use $P=\log_n d_F$ for that set.

---

<a id="21_two/1_changes::lem::two_sizes"></a>`lem::two_sizes` << [def::two_values](#21_two/1_changes::def::two_values)

**Lemma (Bounds on the indices and the two primes).**
We have

$$
x>0.452,\quad y>0.459,\quad 0.468<z<0.541,\quad
0.221<R<S<0.279,\quad H>0.442 .
$$

At either set $0<P<0.32$.

**Proof.**

Use $4.1<L+9.5R$ by [main_lower](../8_prime_indices/1_parameters.md#8_prime_indices/1_parameters::lem::main_lower) with $L\le\min(1+x+y,4z)$ and $2R<H<x$. This gives $2.6<5.75x$, $3.1<6.75y$, $4.1<8.75z$ and $2.1<9.5R$. Also $S<x-R$. The quotient exceeds one since $t_F>n^{2/3}$, and comparison with $qr$ in [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows) gives $P\le1-Z-S<0.32$. $\blacksquare$

---

<a id="21_two/1_changes::lem::two_changes"></a>`lem::two_changes` << [def::two_values](#21_two/1_changes::def::two_values)

**Lemma (Changes on returns).**
The value of $N$ changes at most $O(\log^2 n)$ times, and either tracked row changes at most $O(\log^3 n)$ times.

**Proof.**

Compare $t_C$ with all degrees $cr,cs$ in the main cell. By [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows) the sum of all prime parameters, including repetitions, is at most

$$
\frac{n(r^2+s^2)}{ct_C}\le2n^{1/3-z+2S}=o(n^{0.442})
$$

by [two_sizes](#21_two/1_changes::lem::two_sizes). A prime parameter can only leave prime descendants on these returns, since each product exceeds $n^{0.442}$. Follow one such parameter, always taking a smallest descendant. It changes by halvings.

With its value $p$ fixed, let the other prime change from $v$ to $v'$. Some descendant of $v$ must equal $v'$ since $p\nmid v$. If $v/2<v'<v$, then $p\mid v-v'$. An old parameter $pv$ must have a descendant $pv'$ by the bound on the sum of primes. It has only one, leaving prime parameters of total $p(v-v')\ge p^2>n^{0.442}$, a contradiction. Thus changes of the other prime also halve its value.

While $N$ stays fixed, examine the descendants of a tracked row. Its degree is less than $qN$ by [two_sizes](#21_two/1_changes::lem::two_sizes). The total of the multiples of $q$ is divisible by $N$ since all nonmultiples in that partner cell are divisible by $N$. Thus the total is zero. Within a dyadic interval $[A,2A)$ the parent used by [chain_count](../6_four_points/2_rows.md#6_four_points/2_rows::lem::chain_count) stays fixed. Any split of the tracked row would give a nonmultiple descendant below $A$ on the next return. Thus each change descends at least one interval. $\blacksquare$
