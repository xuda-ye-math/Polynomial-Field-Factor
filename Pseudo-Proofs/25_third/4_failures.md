---
namespace: 25_third/4_failures
imports:
  - ../15_mixed/3_factors.md
  - ../15_mixed/4_semiprimes.md
  - ../23_rows/1_shapes.md
  - ../23_rows/2_tests.md
  - ../24_lists/4_local.md
  - 1_exception.md
  - 3_count.md
---

# Bounds for a failure of divisibility

Assume [no_exception](3_count.md#25_third/3_count::prop::no_exception). We now estimate the size and least prime of a degree missing one of the required factors. We will use these estimates in a test with a fixed threshold even when the lists change.

<a id="25_third/4_failures::lem::least_size"></a>`lem::least_size` << [25_third/1_exception::def::last_cells](1_exception.md#25_third/1_exception::def::last_cells)

**Lemma (Size of the least prime).**
In the notation of [last_cells](1_exception.md#25_third/1_exception::def::last_cells) we have $x+2p>0.76$.

**Proof.**

If a prime of logarithm $p$ occurs singly in a main entry, then $3x+7.5p>2.6$ by [factor_test](../15_mixed/3_factors.md#15_mixed/3_factors::lem::factor_test). The same holds if it lies outside $G$. Indeed in this case $t_C$ has four factors with this prime occurring just once. Use [row_tests](../23_rows/2_tests.md#23_rows/2_tests::lem::row_tests) and the first alternative of [four_cost](../23_rows/1_shapes.md#23_rows/1_shapes::lem::four_cost) with $T_0\le x+0.5$, $U\le x+0.5$.

Otherwise its square is a main entry. By [semiprime_test](../15_mixed/4_semiprimes.md#15_mixed/4_semiprimes::prop::semiprime_test) we have

$$
2p>\min\{0.390,(2.6-x)/5.75,(2.1-x)/4.5\}.
$$

After adding $x$ the three bounds, and also $x+2(2.6-3x)/7.5$, are increasing and exceed $0.76$ at $x=21/55$. $\blacksquare$

---

<a id="25_third/4_failures::lem::failure_sizes"></a>`lem::failure_sizes` << [25_third/1_exception::def::last_cells](1_exception.md#25_third/1_exception::def::last_cells)

**Lemma (Two kinds of failure).**
Take $t=n^B$ with $K\nmid t$, and let $l$ be the logarithm of its least prime. Write $k$ for the logarithm of the least prime of $K$. Put $T_0=1.5-x$.

1. If some missed entry $rs$ as in [missing_entry](1_exception.md#25_third/1_exception::lem::missing_entry) has $r\mid G$, then $B\le1-p-k\le1-2p<0.707$. When $k>0.2$ we have $B<0.654$.
2. Otherwise take any missed entry $rs$ with $r=\gcd(t,rs)$. Then $r=p_4$, $s\mid G$, $K=t_C$ has four factors, $B<0.731$ and

   $$
   t=(G/s)p_4 d,\qquad 0\le\log_n d<0.0704
   $$

   with $G$ of three factors and $d$ prime to $t_C$.

In either case, for $t$ of exactly three factors,

$$
T_0+2B+7.5l<4.08 .
$$

**Proof.**

1. **A shared main prime.** In the first case $R\le x-p$ since $r$ occurs in a main entry. Use $S\ge k$ and [missing_entry](1_exception.md#25_third/1_exception::lem::missing_entry). For three factors $2l\le B-R\le1-x-p$, so by [least_size](#25_third/4_failures::lem::least_size)

   $$
   T_0+2B+7.5l\le7.25-4.75x-7.75p
   <7.25-0.875(0.38)-3.875(0.76)<4 .
   $$

2. **A shared prime outside $G$.** In the second case take a missed entry $rs$. By [third_list](../24_lists/4_local.md#24_lists/4_local::prop::third_list) this is possible only at $E$ with $t_C=Gp_4$, $r=p_4$ outside $G$ and $s\mid G$ missing from $t$. Some entry omits $r$ by the gcd condition. It divides $t$ by the case assumption and thus must be $G/s$.

   Consequently $K=t_C$ and $(G/s)r\mid t$. Substitute $t=(G/s)rd$ in $(t/r)as\le n$ to get $aGd\le n$. Thus

   $$
   \log_n d\le1-x-\Lambda<1-21/55-1.5\sigma<0.0704<\beta .
   $$

   By [factor_test](../15_mixed/3_factors.md#15_mixed/3_factors::lem::factor_test) on $p_1$ we have $7.5P_1>2.6-3x$. Since $R+S\le y$,

   $$
   B\le1.5-x-2P_1<1.5-x-2(2.6-3x)/7.5<0.731 .
   $$

   **Three factors in the second case.** Now $d=1$ and $l\le P_2$ since $G/s$ is present. We have

   $$
   2P_2\le P_2+P_3\le\min(x,1-x-P_1)
   $$

   by $aG\le n$. With $P=(2.6-3x)/7.5$ we get

   $$
   T_0+2B+7.5l\le4.5-3x-4P+3.75\min(x,1-x-P)\le391/96 .
   $$

   The first affine expression increases, the second decreases, and they meet at $x=49/120$. $\blacksquare$
