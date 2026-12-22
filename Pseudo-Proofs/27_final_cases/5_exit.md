---
namespace: 27_final_cases/5_exit
imports:
  - ../4_relations/6_entry.md
  - ../6_four_points/2_rows.md
  - ../8_prime_indices/3_counts.md
  - ../10_signs/1_equations.md
  - ../10_signs/4_obstruction.md
  - ../19_transfer/3_total.md
  - ../26_moduli/4_equal.md
  - 1_minima.md
  - 2_prime.md
  - 3_partner.md
  - 4_gaps.md
---

# The last negative index

The positive direction tests already pass. In the case of a single positive index we obtain the second set of signs from the side with an extra cofactor.

<a id="27_final_cases/5_exit::lem::minimum_divides"></a>`lem::minimum_divides` << [27_final_cases/1_minima::def::slack](1_minima.md#27_final_cases/1_minima::def::slack)

**Lemma (A common divisor from the extra cofactor).**
At a side with an extra cofactor we can require $m_F$ to divide every nonmatching nonmultiple from $F$ to every target of its index $q$.

**Proof.**

Write the degree as $t'=n^B$. It exceeds $\sqrt n$ by [short_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::short_rows) and shares a prime with every main parameter by [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows). Thus $t'$ contains two distinct primes of $G$.

1. **A missing main prime.** If $G\nmid t'$, write $a_1\le a_2$ for the logarithms of the two present primes and $a_3$ for that of the missing prime. Compare with the main value on the first and third of these primes. Thus by [last_main](1_minima.md#27_final_cases/1_minima::lem::last_main) and [last_sizes](2_prime.md#27_final_cases/2_prime::lem::last_sizes)

   $$
   B\le1-y+a_1-a_3\le1-y+r-p<0.621 ,
   $$

   since $a_1\le r$ and $r-p=H-2p$. The quotient by the two present primes has logarithm

   $$
   0<B-a_1-a_2\le1-y-a_2-a_3\le1-y-H<0.179 .
   $$

   Indeed $a_1+a_2\le K<0.462$ and

   $$
   y+H>\max(0.4333+2p,1.55-3.75p)>0.821 ,
   $$

   using $2y+2H+7.5p>3.1$ and the intersection of the two lines. This quotient has logarithm below $p$ since $y+3p>1$. Cut on any of its prime factors by part 1 of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors). The source times the number of targets is at most $n$, and there are at most $\sqrt n$ nonmatching rows per cell. Each cut increases the number of colors in that cell, which has at most one matching. This count therefore covers all qualifying returns. Both totals are at most $1.5+2(0.621)+7.5(0.179)<4.1$, with the second below four using $3$ in place of $7.5$.

2. **The extra prime.** Now $G\mid t'$. If $m_F=Gv_F\nmid t'$, the extra cofactor $w=v_Fp_i$ from [last_cofactors](3_partner.md#27_final_cases/3_partner::lem::last_cofactors) satisfies $\gcd(t',w)=p_i$. Indeed $w\nmid G$ and if $v_F$ is a main prime then $w$ is its square. Comparing with $qw$ gives $qGv_F/p_i\le n$, contradicting $M_F+y-t>1$. $\blacksquare$

---

<a id="27_final_cases/5_exit::prop::final_exit"></a>`prop::final_exit` << [27_final_cases/1_minima::def::slack](1_minima.md#27_final_cases/1_minima::def::slack)

**Proposition (Exclusion of the equal lists).**
After [equal_lists](../26_moduli/4_equal.md#26_moduli/4_equal::prop::equal_lists) a split or an exit from the stage follows within the local budget.

**Proof.**

Restore [last_main](1_minima.md#27_final_cases/1_minima::lem::last_main), [minimum_tests](1_minima.md#27_final_cases/1_minima::lem::minimum_tests), [last_prime](2_prime.md#27_final_cases/2_prime::lem::last_prime), [last_cofactors](3_partner.md#27_final_cases/3_partner::lem::last_cofactors) and [extra_side](3_partner.md#27_final_cases/3_partner::lem::extra_side). The fixed gaps in [final_gaps](4_gaps.md#27_final_cases/4_gaps::lem::final_gaps) and $x>0.4$ by [last_sizes](2_prime.md#27_final_cases/2_prime::lem::last_sizes) give the size conditions of [sign_data](../10_signs/1_equations.md#10_signs/1_equations::def::sign_data). The local notation $p,r,t$ in [slack](1_minima.md#27_final_cases/1_minima::def::slack) is no longer needed.

1. **Two positive indices.** Their direction tests pass by [last_sizes](2_prime.md#27_final_cases/2_prime::lem::last_sizes). Order them increasingly for the first two indices of [sign_data](../10_signs/1_equations.md#10_signs/1_equations::def::sign_data) with $\eta=1$. This contradicts [sign_obstruction](../10_signs/4_obstruction.md#10_signs/4_obstruction::prop::sign_obstruction).

2. **One positive index.** This must be $a$ by [negative_choice](../8_prime_indices/3_counts.md#8_prime_indices/3_counts::lem::negative_choice). Take a side with an extra cofactor and use [minimum_divides](#27_final_cases/5_exit::lem::minimum_divides) there. For its index $q$ write $d_q=-j$. In [negative_total](../19_transfer/3_total.md#19_transfer/3_total::lem::negative_total) with divisor $m_F$, all targets together give $I\le n/m_F$. Hence by $j<q/a$ and [last_sizes](2_prime.md#27_final_cases/2_prime::lem::last_sizes),

   $$
   jI^2/q\le n^{2-x-2M_F}\le n^{-291\xi}=o(1).
   $$

   Thus $j=1$, $l_q=3$, and all off-diagonal direction sums in this class are signs modulo $q$. Take $a,q$ as the first two indices of [sign_data](../10_signs/1_equations.md#10_signs/1_equations::def::sign_data) with $\eta=-1$. Again [sign_obstruction](../10_signs/4_obstruction.md#10_signs/4_obstruction::prop::sign_obstruction) gives a contradiction.

The strict refinements at every test persist. Each test uses the indicated bound on its own subsequence of returns. The extra ordinary exponent $100\xi$ in [slack](1_minima.md#27_final_cases/1_minima::def::slack) can be made arbitrarily small. $\blacksquare$
