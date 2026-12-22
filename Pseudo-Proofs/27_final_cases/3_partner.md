---
namespace: 27_final_cases/3_partner
imports:
  - ../6_four_points/2_rows.md
  - ../15_mixed/2_other_rows.md
  - ../19_transfer/4_four.md
  - ../26_moduli/4_equal.md
  - 1_minima.md
  - 2_prime.md
---

# An extra parameter in a partner cell

Apply [last_prime](2_prime.md#27_final_cases/2_prime::lem::last_prime). We will need a lower bound for the width at a side with an extra cofactor in the partner cell. The actual minimum supplies the necessary comparisons.

<a id="27_final_cases/3_partner::lem::last_cofactors"></a>`lem::last_cofactors` << [27_final_cases/1_minima::def::slack](1_minima.md#27_final_cases/1_minima::def::slack)

**Lemma (The two forms of cofactor).**
At $F=C,D$ consider each degree $qw$ in its partner cell, with $q=c,b$ respectively. We may require $w\mid m_F$ and

$$
w=h_i\qquad\text{or}\qquad w=v_Fp_i,\quad w\nmid G .
$$

Call the latter an extra cofactor. We also have $M_F+y-t>1$.

**Proof.**

1. **Cutting the quotient.** Use [other_rows](../15_mixed/2_other_rows.md#15_mixed/2_other_rows::lem::other_rows) with $m_F$ as the nonmultiple and $J=T-Z$ there. Its comparison and its count for cutting $qw$ need only $qG>n$, independently of how this nonmultiple is selected. Thus the bound on the quotient and number of rows has exponent

   $$
   V_0=(1+T-2Z-M_F)/2 .
   $$

   At $C$ use $T\le2Z$ to obtain $V_0<0.1$. For $D$ we first obtain the following bound from [minimum_tests](1_minima.md#27_final_cases/1_minima::lem::minimum_tests) at $C$.

   $$
   W<1+2K-(\theta-2y-7.5p)/2\le3+2\xi-\theta/2+y-2.25p .
   $$

   Thus at $D$, using $T\le W$ and [last_sizes](2_prime.md#27_final_cases/2_prime::lem::last_sizes),

   $$
   V_0<(1-\theta/2+1.5T+3.75p-2y)/2
   \le(5.5+3\xi-1.25\theta+0.375p-0.5y)/2<0.117 .
   $$

   All prime logarithms in $qm_F$ exceed $0.165$. Thus the divisibility test of [other_rows](../15_mixed/2_other_rows.md#15_mixed/2_other_rows::lem::other_rows) applies.

2. **Counting the factors.** Use $K\le1+\xi-H-p$ and $t\le1+\xi-2H$ in the estimate $M_F>\theta-1-2K-7.5p$. By [last_main](1_minima.md#27_final_cases/1_minima::lem::last_main),

   $$
   \begin{aligned}
   M_F+y-t
   &>\theta-4-3\xi+4H-5.5p+(\theta-1-2H-7.5p)/2\\
   &\ge1.5\theta-4.5-3\xi-3.25p>1 .
   \end{aligned}
   $$

   Here $2y>\theta-1-2H-7.5p$ and $H\ge2p$. Both $w$ and $m_F/w$ have logarithms at most $1-Z$ by [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows). This is below both $\Lambda$ and $M_F-t$. These are the smallest candidates for a product of three factors in logarithms. Thus $w$ and $m_F/w$ each have two factors, giving precisely the asserted possibilities. $\blacksquare$

---

<a id="27_final_cases/3_partner::lem::extra_side"></a>`lem::extra_side` << [27_final_cases/1_minima::def::slack](1_minima.md#27_final_cases/1_minima::def::slack)

**Lemma (At least one extra cofactor).**
There is a side with an extra cofactor. Every such side satisfies

$$
T-Z\ge M_F-K .
$$

If $C$ has no extra cofactor, then $u-z\ge K$.

**Proof.**

If neither side has an extra cofactor, use [product_counts](../19_transfer/4_four.md#19_transfer/4_four::lem::product_counts) with $m_C,m_D$. The size condition follows from [last_sizes](2_prime.md#27_final_cases/2_prime::lem::last_sizes) and the weight condition from [minimum_cost](../26_moduli/4_equal.md#26_moduli/4_equal::lem::minimum_cost). On a side with an extra cofactor use $T-Z\ge R_F+p=M_F-K$ since $qv_F p_i\le n^T$.

If $C$ has no extra cofactor let $Y_i$ count the rows of degree $ch_i$ to its partner. From $ab=eG+c\sum Y_i h_i$ reduce modulo $p_i$ to get $A_i B_i\equiv C_i Y_i$. As in [product_counts](../19_transfer/4_four.md#19_transfer/4_four::lem::product_counts), $B_i,Y_i\le nh_i/(c m_C)$ while $A_i,C_i\le c/h_i$. Thus both sides are at most $n/m_C<p_i$. The resulting equality gives $Y_i>0$ for all $i$. Now $ch_1\le ab$ gives the last assertion. $\blacksquare$
