---
namespace: 9_prime_parameters/5_exit
imports:
  - ../4_relations/6_entry.md
  - ../5_sizes/6_counts.md
  - ../6_four_points/1_restarts.md
  - ../6_four_points/2_rows.md
  - ../6_four_points/3_directions.md
  - ../6_four_points/5_large_index.md
  - ../6_four_points/6_decisions.md
  - ../8_prime_indices/1_parameters.md
  - ../8_prime_indices/3_counts.md
  - ../8_prime_indices/4_products.md
  - 1_primes.md
  - 3_exact.md
  - 4_after.md
---

# From the two rows to an exit

Use the conditions of [exact_rows](3_exact.md#9_prime_parameters/3_exact::prop::exact_rows). Work between changes of the pair $r,s$, continuing all counts on returns with these conditions. In particular $U>\kappa$, and $N>a$.

<a id="9_prime_parameters/5_exit::lem::first_sign"></a>`lem::first_sign` << [9_prime_parameters/1_primes::def::prime_pair](1_primes.md#9_prime_parameters/1_primes::def::prime_pair), [9_prime_parameters/1_primes::def::left_exact](1_primes.md#9_prime_parameters/1_primes::def::left_exact)

**Lemma (The smallest index).**
With the two exact rows one has $d_a=1$ and $2y+S>1.007$.

**Proof.**

Indeed $u+11.5S\ge4.1$ and $2y\ge u>\gamma$, so $2y+S>\gamma+(4.1-\gamma)/11.5>1.007$. At either end with $d_q=1$ the internal nonmultiples, if any, are multiples of $N$ by [multiplier](1_primes.md#9_prime_parameters/1_primes::lem::multiplier). With a main parameter $r$, [positive_test](../6_four_points/3_directions.md#6_four_points/3_directions::lem::positive_test) gives $q^2 N\le nr$, contrary to $2y+S>1$. Thus every internal nondiagonal degree is divisible by $q$.

For the exact row with adjacency matrix $J$, the product $JJ^\top$ has diagonal $N$ and row sum $N^2$. By coherence, $N^2\equiv N\bmod q$. This gives $N\equiv1\bmod q$ since $s<a$. We cannot have $d_b=d_c=1$ since $1<N<bc$. Now use [negative_choice](../8_prime_indices/3_counts.md#8_prime_indices/3_counts::lem::negative_choice), $d_a\ne0$ from [unique](../5_sizes/6_counts.md#5_sizes/6_counts::lem::unique) and $d_a\le1$ from [signs](../5_sizes/6_counts.md#5_sizes/6_counts::lem::signs). $\blacksquare$

---

<a id="9_prime_parameters/5_exit::lem::four_equal"></a>`lem::four_equal` << [9_prime_parameters/1_primes::def::prime_pair](1_primes.md#9_prime_parameters/1_primes::def::prime_pair), [9_prime_parameters/1_primes::def::left_exact](1_primes.md#9_prime_parameters/1_primes::def::left_exact), [8_prime_indices/4_products::def::product_row](../8_prime_indices/4_products.md#8_prime_indices/4_products::def::product_row), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (Other main cells).**
Within the local budget one may impose the same two primes in all four main cells at once.

**Proof.**

1. **Additional factors.** By [tail](../8_prime_indices/4_products.md#8_prime_indices/4_products::lem::tail) each parameter is $pt$ for $p\in\{r,s\}$. Put $V=\log_n t$ and $P=\log_n p$, with $P_*$ the logarithm of the other prime. Comparing with the exact row at the left gives $P_*+V\le1-z$, and $P+V\le x\le1-z$. Hence

   $$
   R+V\le x,\qquad S+V\le1-z,\qquad
   9.5R\ge4.1-u-2S\ge2.1+2V .
   $$

   Since $V<0.231$, this gives $V<R$. Apply [tail](../8_prime_indices/4_products.md#8_prime_indices/4_products::lem::tail). If a parameter still has $t>1$, then $t$ is prime and $x+L+P+9.5V>4.1$. This gives the last hypothesis of [after_bounds](4_after.md#9_prime_parameters/4_after::lem::after_bounds) by $P\le x-V$. Also $V>1.1/8.5$ since $2x+L\le3$.

2. **An occurrence in the partner cell.** Take either partner cell $C,C'$ or $D,D'$. Suppose one of its nonmultiples $Nd$ has $t\mid d$. Use [multiplier](1_primes.md#9_prime_parameters/1_primes::lem::multiplier), transposing that cell if necessary, to obtain

   $$
   V\le\log_n d\le\min(1-y-x+S-R,1-y-2S+R+\eta).
   $$

   Using $\log_n d$ for the real variable in the last part of [after_bounds](4_after.md#9_prime_parameters/4_after::lem::after_bounds) gives $y+U>1.02$ and $d/t<n^{0.017}$. If $d>t$, the smallest prime of $d/t$ has its full power there. Cut with this prime by [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors), counting $n^{1-\kappa}$ repetitions by [short_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::short_rows). Both exponents are less than $3+7.5(0.017)+1-\kappa<4$.

   If $d=t$, cut $Nt$ with $t$. The number of nonmultiples never decreases and each such cut increases it. Indeed on returns with $r,s$ fixed, every nonmultiple is divisible by $N$. In splitting an old nonmultiple the sum of the multiple degrees is divisible by $qN>n$, so none occur. The same comparison precludes nonmultiples inside any old multiple. By [multiplier](1_primes.md#9_prime_parameters/1_primes::lem::multiplier) the count is at most $n^{1-y-S}$. Therefore the ordinary exponent is at most

   $$
   x+z+2U+9.5V+1-y-S<4.01
   $$

   by [after_bounds](4_after.md#9_prime_parameters/4_after::lem::after_bounds), and the second is smaller by $4.5V$. The inequality $y+U>1.02$ only depends on the fixed primes and indices. Thus the count remains valid when the additional factor changes.

3. **The remaining case.** Now $t$ divides none of the partner coefficients $d$ on either side. By [first_sign](#9_prime_parameters/5_exit::lem::first_sign) and [negative_choice](../8_prime_indices/3_counts.md#8_prime_indices/3_counts::lem::negative_choice), one of the ends has $d_q=-j\le-3$. At this end let $F$ be the source in the original prime cell and use [coefficients](../8_prime_indices/3_counts.md#8_prime_indices/3_counts::def::coefficients) with $N=rs$, valid for all targets by [multiplier](1_primes.md#9_prime_parameters/1_primes::lem::multiplier).

   In the partner cell the coefficients are the same at either source by transposition. From the actual endpoint of the parameter $pt$ compare its row with all the partner nonmultiples. The gcd with each is exactly $p$, so

   $$
   i\le n^{1-Z-P_*-V}\le n^{1-Z-R-V}.
   $$

   The congruences of [negative_row](../8_prime_indices/3_counts.md#8_prime_indices/3_counts::lem::negative_row) give $i_J=(1+j e_J)i$ as integers. Indeed $i_J\le n/(qs)=o(q)$ by [first_sign](#9_prime_parameters/5_exit::lem::first_sign) and [multiplier](1_primes.md#9_prime_parameters/1_primes::lem::multiplier), and $ji/q<2i/a=o(1)$ by [negative_choice](../8_prime_indices/3_counts.md#8_prime_indices/3_counts::lem::negative_choice) and [after_bounds](4_after.md#9_prime_parameters/4_after::lem::after_bounds).

   Put $D_0=ji\le2n^{1-x-R-V}$. The maximum in [negative_row](../8_prime_indices/3_counts.md#8_prime_indices/3_counts::lem::negative_row) is bounded using $e_JD_0+i_J\le3D_0$. Its criterion holds since

   $$
   j l_q D_0^2/q=O(n^{3-4x-y-2R-2V})=o(1)
   $$

   by $l_q\le n^{1-x-y}$ and [after_bounds](4_after.md#9_prime_parameters/4_after::lem::after_bounds). This is a contradiction. $\blacksquare$

---

<a id="9_prime_parameters/5_exit::prop::prime_exit"></a>`prop::prime_exit` << [9_prime_parameters/1_primes::def::prime_pair](1_primes.md#9_prime_parameters/1_primes::def::prime_pair), [9_prime_parameters/1_primes::def::left_exact](1_primes.md#9_prime_parameters/1_primes::def::left_exact), [6_four_points/1_restarts::def::stage](../6_four_points/1_restarts.md#6_four_points/1_restarts::def::stage)

**Proposition (Exit in the presence of a prime cell).**
Within the local budget one can remove every state in which all the parameters of any one main cell are prime, apart from the separate permutation costs.

**Proof.**

1. **Rank estimates.** Use [prime_list](1_primes.md#9_prime_parameters/1_primes::lem::prime_list), [exact_rows](3_exact.md#9_prime_parameters/3_exact::prop::exact_rows) and [four_equal](#9_prime_parameters/5_exit::lem::four_equal). The partner exact rows at all four sources make each internal or partner multiple $qw$ divisible by $qr$ or $qs$, by [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows). Each nonmultiple is divisible by $N$ by comparison with the two prime parameters. Thus [partner_sums](../8_prime_indices/1_parameters.md#8_prime_indices/1_parameters::lem::partner_sums) applies. At least one of the strict inequalities $XX'<A^2$, $YY'<B^2$ in its notation must hold by the final product inequality there.

   In the first case $s\le A^2-XX'\le24s(ac/b)/r^2$ by congruence. Also $A\le n/(cs)$ by [multiplier](1_primes.md#9_prime_parameters/1_primes::lem::multiplier) applied to the left exact row. In the second case $r\le24(ac/b)/s$. Using $24\le n^\eta$, the alternatives imply, respectively,

   $$
   \begin{gathered}
   x+z-y-2R+\eta\ge0,\quad 2-2z-3S\ge0,\\
   x+z-y-U+\eta\ge0 .
   \end{gathered}
   $$

   Since $U\ge2R$, [final_bounds](4_after.md#9_prime_parameters/4_after::lem::final_bounds) applies to both alternatives.

2. **Passing the test at $a$.** Take the initially designated $E$. By [first_sign](#9_prime_parameters/5_exit::lem::first_sign), $d_a=1$. Every parameter from $C$ to $E$ has the form $pt$ as in [four_equal](#9_prime_parameters/5_exit::lem::four_equal), since $b<N$ and the exact row forces a common prime. Both kinds occur. Again $P_*+\log_n t\le1-z$. Any internal nonmultiple of degree $w$ at $E$ missing $p$ has gcd at most $t$ with $apt$. Thus

   $$
   \log_n w\le1-x-P+\log_n t\le2-x-z-U<0.45
   $$

   by [final_bounds](4_after.md#9_prime_parameters/4_after::lem::final_bounds), contrary to [short_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::short_rows). Hence all such nonmultiples are divisible by $N$.

   Among parameters $rt$ cut the smallest if $t>1$. Use the end $E$ and the full chain on a prime of $t$. Here $\log_n t\le1-z-S<R$ by $z>0.54$ and $U>\kappa$. Both exponents are at most

   $$
   y+z+2x+2R+9.5(1-z-S)<3.97
   $$

   by [final_bounds](4_after.md#9_prime_parameters/4_after::lem::final_bounds). A parameter belonging to $r$ leaves only parameters belonging to $r$ as in [tail](../8_prime_indices/4_products.md#8_prime_indices/4_products::lem::tail), now using $N>b$. Thus a minimum at least halves on every cut. When $t=1$, [positive_test](../6_four_points/3_directions.md#6_four_points/3_directions::lem::positive_test) would give $a^2N\le nr$ if any internal nonmultiple existed. But $2x+S>2(0.423)+\kappa/2>1$. By the initial choice of $E$ all tests at $a$ therefore pass.

3. **Contradiction and order of work.** Take $p=a,v=b,Q=c$ in [wide](../6_four_points/5_large_index.md#6_four_points/5_large_index::def::wide). Indeed $\psi=1-x-z<0.014$, $x>0.423$ and $z>0.54>0.51+2\psi$. The result of step 2 contradicts [wide_test](../6_four_points/5_large_index.md#6_four_points/5_large_index::prop::wide_test).

   After every cut first restore the stage tests and [main_lower](../8_prime_indices/1_parameters.md#8_prime_indices/1_parameters::lem::main_lower). Whenever one cell has only prime parameters, work with that choice, keeping the histories of the four choices separately. Use [exact_rows](3_exact.md#9_prime_parameters/3_exact::prop::exact_rows) before [four_equal](#9_prime_parameters/5_exit::lem::four_equal) and step 2. Use [decisions](../6_four_points/6_decisions.md#6_four_points/6_decisions::lem::decisions) to select the cuts. All costs allow intervening refinements. Each cut is a strict refinement or an exit. $\blacksquare$
