---
namespace: 26_moduli/3_triples
imports:
  - ../4_relations/6_entry.md
  - ../6_four_points/2_rows.md
  - ../15_mixed/2_other_rows.md
  - ../18_intersection/4_complements.md
  - ../23_rows/1_shapes.md
  - ../23_rows/2_tests.md
  - ../24_lists/1_extra.md
  - ../24_lists/2_estimates.md
  - ../24_lists/4_local.md
  - ../25_third/5_thresholds.md
  - 1_bound.md
---

# A triple of primes on the last side

It remains to test entries $rsp_i$ between $D,E$ when $t_D=Grs$. Their weight is one. We will follow a smallest partner nonmultiple at $E$ if the extra product is missing there.

<a id="26_moduli/3_triples::lem::missing_extra"></a>`lem::missing_extra` << [26_moduli/1_bound::def::moduli](1_bound.md#26_moduli/1_bound::def::moduli)

**Lemma (One missing copy).**
Suppose $rsp_i$ occurs between $D,E$ and $t=n^B$ is a partner nonmultiple at $E$ with $rs\nmid t$. Then $G_b$ has three factors and

$$
\gcd(rs,G G_b)=1 .
$$

Write $rs=vv_*$ with $\gcd(t,rs)=v$ prime, and put $R=\log_n v$, $R_*=\log_n v_*$. Then

$$
\begin{gathered}
B\le1-x+P_i+R-R_*\le1-P_2+R-R_*,\\
B<\Gamma+R+R_*,\qquad B-\Gamma-R<1-2\sigma-R_* .
\end{gathered}
$$

**Proof.**

1. **What cancels.** Coprimality follows from [five_d](../24_lists/2_estimates.md#24_lists/2_estimates::lem::five_d), since $G_b$ divides $G$ or $Gp_4$. Put $g=\gcd(t,rsp_i)$. We have $G_b\mid t$ and $(t/g)a(rsp_i/g)\le n$ by [third_divides](../25_third/5_thresholds.md#25_third/5_thresholds::prop::third_divides) and [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows). If $G_b$ has four factors it equals $t_C$, so

   $$
   \log_n(a t/g)\ge x+U-P_i\ge U+P_2>1
   $$

   by [third_size](1_bound.md#26_moduli/1_bound::lem::third_size) and its proof.

   Suppose neither extra factor occurs in $t$. For $G_b=G$ we have $\log_n(a t/g)\ge x+H$. Otherwise $G_b$ contains $p_4$ outside $G$ and two main primes, giving $\log_n(a t/g)\ge J$ as in [extra_bounds](../24_lists/1_extra.md#24_lists/1_extra::lem::extra_bounds). Both $x+H+2\alpha$ and $J+2\alpha$ exceed one, using $x>21/55$, $H>\sigma$. Thus $t$ contains one copy of the extra factors. This includes $r=s$.

2. **The degree bound.** Use $g\le vp_i$ in the comparison to obtain the first line. By [third_size](1_bound.md#26_moduli/1_bound::lem::third_size), $\Gamma+P_2>2\sigma$, giving the last inequality. We also have

   $$
   \Gamma+P_2+2R_*>1.0003 .
   $$

   For $R_*>0.135$ use $2\sigma+0.27>1.0003$. Otherwise we have a small square and $V>(3.1-8.5R_*)/2$ by [row_tests](../23_rows/2_tests.md#23_rows/2_tests::lem::row_tests). Thus $\Lambda=V-2R_*>0.706$ and $P_1\ge\Lambda-0.5>0.206$. Now $\Gamma>2(0.206)+16/95$ since any replacement prime $p_4$ has $P_4>16/95$. Use $R_*>\alpha$ to conclude. Substitution in the first line gives $B<\Gamma+R+R_*$. $\blacksquare$

---

<a id="26_moduli/3_triples::prop::no_extra_entry"></a>`prop::no_extra_entry` << [26_moduli/1_bound::def::moduli](1_bound.md#26_moduli/1_bound::def::moduli), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Proposition (No three-factor entry on the last side).**
Within the local budget we can exclude $rsp_i$ between $D,E$.

**Proof.**

Suppose such an entry occurs. Use

$$
H_b=Grs,\qquad H_c=\operatorname{lcm}(G,G_b)
$$

by [local_list](../24_lists/4_local.md#24_lists/4_local::lem::local_list). If every partner nonmultiple at $E$ is divisible by $rs$, take $H_a=G_brs$ since $rs$ is coprime to $GG_b$ by [five_d](../24_lists/2_estimates.md#24_lists/2_estimates::lem::five_d). This gives $B_*=t_DG_b$, impossible by [third_size](1_bound.md#26_moduli/1_bound::lem::third_size). Thus [missing_extra](#26_moduli/3_triples::lem::missing_extra) applies. In particular the smallest partner nonmultiple $t=n^B$ at $E$ must miss $rs$, since any degree containing it is at least $G_brs$.

1. **Small powers.** If $l\le\beta$ we have $r=s$, $B\le1-P_2<0.818$. Cut the single copy of $r$ in $t$ by part 1 of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors), at ordinary total at most $1+2(0.818)+7.5\beta<4.1$ and second total below four.

   Otherwise, by $y+P_3+R+R_*\le1$ and [extra_bounds](../24_lists/1_extra.md#24_lists/1_extra::lem::extra_bounds),

   $$
   B\le2-u-2R_*<2-164/195-2\beta<0.866 .
   $$

   Write $t=G_b v d_0$. We have $\log_n d_0<1-2\sigma-\beta<0.123$. All prime logarithms in $G_bv$ exceed $\alpha>0.123$, so $\gcd(d_0,G_bv)=1$. If $d_0>1$ use a prime of $d_0$ with its full multiplicity. The two costs are at most $1+2(0.866)+7.5(0.123)<4$.

2. **Four distinct primes.** If $d_0=1$ use [four_cost](../23_rows/1_shapes.md#23_rows/1_shapes::lem::four_cost) with $T_0=y+z$. Unless a cut is available, $B+p>1+\log_n4$ where $p$ is the least prime logarithm of $t$. Here $p\le R<P_1$ by [five_d](../24_lists/2_estimates.md#24_lists/2_estimates::lem::five_d), so $B>1-P_2$. The first bound in [missing_extra](#26_moduli/3_triples::lem::missing_extra) forces $R>R_*$. Thus $v=s$ and all partner nonmultiples at $E$ contain $s$, since any missing it has logarithm at most $1-P_2$ and would be smaller.

   Take $H_a=G_b s$. This gives $B_*=G G_b s=Gt$. Applying [common_moduli](../15_mixed/2_other_rows.md#15_mixed/2_other_rows::lem::common_moduli) with $h_3$ now gives $3n\ge tp_3>4n$, a contradiction.

3. **Repetitions.** Fix $G,t_C,t_D$ using [complement_count](../18_intersection/4_complements.md#18_intersection/4_complements::lem::complement_count) and compare the returns with the same $G_b$, of which there are boundedly many choices since $G_b\mid t_C$. Every active cut uses $B<0.866$. We have $\gcd(a,G_b)=1$ since $G_b\mid t$ and $a\nmid t$. The multiple descendants of the old minimum have total divisible by $aG_b$ since all partner nonmultiples are divisible by $G_b$ on both returns. As $x+\Gamma>2.5\sigma>0.866$, this total is zero. Thus every active cut at least halves the minimum, as required for the stated costs. $\blacksquare$
