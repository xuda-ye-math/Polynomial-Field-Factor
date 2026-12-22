---
namespace: 25_third/1_exception
imports:
  - ../6_four_points/2_rows.md
  - ../14_divisibility/4_exit.md
  - ../23_rows/1_shapes.md
  - ../23_rows/2_tests.md
  - ../23_rows/4_coprime.md
  - ../24_lists/3_weights.md
  - ../24_lists/4_local.md
---

# Divisibility at the third source

Use [third_list](../24_lists/4_local.md#24_lists/4_local::prop::third_list). The remaining test at $E$ concerns the entries from $C$ to $E$. When $G$ has three factors we also test all three internal cells. We first handle a nonmultiple with only two factors.

<a id="25_third/1_exception::def::last_cells"></a>`def::last_cells` << [23_rows/1_shapes::def::all_pairs](../23_rows/1_shapes.md#23_rows/1_shapes::def::all_pairs)

**Definition (The cells to examine).**
At a source of index $q=n^Z$ examine nonmultiples of degree $t=n^B$ in the following cells, omitting the diagonal. The last column is the least common multiple of the list used at the source.

| When | Source and target | List | $K$ |
| --- | --- | --- | --- |
| Always | $E,E'$ | $C,E$ | $G_b$ |
| $G$ has three factors | $E,E$ | $C,E$ | $G_b$ |
| $G$ has three factors | $C,C$ and $D,D$ | $C,D$ | $G$ |

If $t_C$ has four factors, let $p$ be the least prime logarithm in $t_C$. When $t_C$ has five, let $p=P_1$. Every entry used here has two prime factors, both of logarithm at least $p>\beta$.

---

<a id="25_third/1_exception::lem::missing_entry"></a>`lem::missing_entry` << [def::last_cells](#25_third/1_exception::def::last_cells)

**Lemma (Comparing with an entry).**
Each $t$ has $B>\kappa$ and contains at least two different primes of $K$. Whenever $K\nmid t$, choose an entry $rs\nmid t$ with $r=\gcd(t,rs)$. Then $r,s$ are prime, possibly equal. Put $R=\log_n r$, $S=\log_n s$. We have

$$
B-R\le1-Z-S .
$$

**Proof.**

All entries divide $t_C$ by [third_list](../24_lists/4_local.md#24_lists/4_local::prop::third_list) and [divides](../14_divisibility/4_exit.md#14_divisibility/4_exit::prop::divides). With five factors at $C$ all entries are main values by [list_shapes](../24_lists/3_weights.md#24_lists/3_weights::lem::list_shapes) and the gcd condition. Thus the definition of $p$ works. Each examined degree shares a prime with each entry by [short_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::short_rows) and [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows). Use the gcd of the list. In the indicated comparison $(t/r)qs\le n$, proving the bound. $\blacksquare$

---

<a id="25_third/1_exception::def::exception"></a>`def::exception` << [def::last_cells](#25_third/1_exception::def::last_cells)

**Definition (A degree with two primes).**
Suppose an examined $t$ has only two factors. Write $t=fg$ with different primes and put $A=\log_n f$, $J=\log_n g$.

---

<a id="25_third/1_exception::lem::exception_source"></a>`lem::exception_source` << [def::exception](#25_third/1_exception::def::exception)

**Lemma (A common divisor of all partner nonmultiples at $E$).**
In this case

$$
G=G_b=t_C,\qquad U>0.8907 ,
$$

and $fg$ divides all nonmultiples between $E,E'$.

**Proof.**

1. **The list.** By [missing_entry](#25_third/1_exception::lem::missing_entry), $fg\mid K$. A list of three pairwise products is impossible, since then $fg$ itself is an entry at most $b<\sqrt n$. Hence we are at $E$ with $K=G_b=t_C$ of four factors by [third_list](../24_lists/4_local.md#24_lists/4_local::prop::third_list).

   If $G$ has three factors then one of $f,g$ is the extra prime $p_4$ outside $G$, since two main primes have product below $a$. Thus $U\ge B+H$, giving $z+B\le1$ by [pair_cases](../23_rows/1_shapes.md#23_rows/1_shapes::lem::pair_cases). But the same lemma gives

   $$
   4.1<L+2H+7.5P_1\le4(1-\kappa)+5.75H,\qquad H>0.392 .
   $$

   Then $U>\kappa+0.392>2-2\kappa>2z$, impossible. Hence $G=t_C$ and $t$ occurs in the partner cell.

2. **The size.** We have $U\ge B+2p$. Use [row_tests](../23_rows/2_tests.md#23_rows/2_tests::lem::row_tests). In the first alternative of [four_cost](../23_rows/1_shapes.md#23_rows/1_shapes::lem::four_cost), take $p\le(U-\kappa)/2$. In the second $2p>\sigma_0$, since the square is a main parameter by [coprime_four](../23_rows/4_coprime.md#23_rows/4_coprime::lem::coprime_four). Thus

   $$
   U>\min\{(3.1+3.75\kappa)/5.75,\kappa+\sigma_0\}=2356/2645>0.8907 .
   $$

3. **Other nonmultiples.** If another nonmultiple $t'$ misses $fg$, exchange $f,g$ so that $f\nmid t'$. As $t,t'$ share a prime, $g\mid t'$. Take an entry $fr$ of the list at $E$. Then $r\ne f,g$ since it must meet $t'$ and $fg>b$. Thus $r\mid t'$.

   Since $\gcd(t',afr)=r$ and $gr\mid t'$, comparison with $afr$ gives $afg\le af(t'/r)\le n$ and

   $$
   \kappa<\log_n t'\le1-x+y-2A\le1.5-B-A-p .
   $$

   Indeed $J+p\le x$ since $g$ occurs in a main parameter. Now $x\le1-B$ gives $A\ge2B-1+p$, whence $p<1.25-2\kappa$. This excludes a repeated least prime as $2(1.25-2\kappa)<\sigma_0$.

   Since $G$ is a product of two coprime main parameters, $U\le2x$. Only the first alternative of [four_cost](../23_rows/1_shapes.md#23_rows/1_shapes::lem::four_cost) is left, giving the contradiction

   $$
   4.1<u+\delta+2U+7.5p
   \le0.5+5(1-\kappa)+7.5(1.25-2\kappa)=4.1-7/920 .
   $$

   $\blacksquare$
