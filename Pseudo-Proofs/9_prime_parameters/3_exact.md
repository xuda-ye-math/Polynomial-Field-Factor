---
namespace: 9_prime_parameters/3_exact
imports:
  - ../4_relations/6_entry.md
  - ../6_four_points/2_rows.md
  - ../8_prime_indices/1_parameters.md
  - 1_primes.md
  - 2_bounds.md
---

# Obtaining two exact rows

Keep track of returns for the same main cell, writing $C,D$ for its two ends. We first explain what happens if cutting a selected nonmultiple would exceed the budget.

<a id="9_prime_parameters/3_exact::lem::auxiliary_cut"></a>`lem::auxiliary_cut` << [9_prime_parameters/1_primes::def::prime_pair](1_primes.md#9_prime_parameters/1_primes::def::prime_pair), [9_prime_parameters/1_primes::def::left_exact](1_primes.md#9_prime_parameters/1_primes::def::left_exact), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (A row with a coprime cofactor).**
At end $F$ suppose a partner nonmultiple has degree $Nd$, with $t=\log_n d$ and $B_F>4.1$. When $F=D$ assume [left_exact](1_primes.md#9_prime_parameters/1_primes::def::left_exact). These states can be removed within the local budget.

**Proof.**

1. **A missing prime.** By [multiplier](1_primes.md#9_prime_parameters/1_primes::lem::multiplier) and [cut_bounds](2_bounds.md#9_prime_parameters/2_bounds::lem::cut_bounds),

   $$
   A\le n^{1-Z-S-t},\quad B\le n^{x-S},\quad A^2<s,\quad B^2<r .
   $$

   If in both partner cells every multiple $qw$ has $r\mid w$ or $s\mid w$, then

   $$
   ab=iN+c(Xr+Ys),\qquad ac=jN+b(X'r+Y's)
   $$

   with $i,j>0$ by [multiplier](1_primes.md#9_prime_parameters/1_primes::lem::multiplier). Multiplying and reducing modulo $s,r$ gives $XX'\equiv A^2\bmod s$ and $YY'\equiv B^2\bmod r$, so $XX'\ge A^2$, $YY'\ge B^2$. As in [partner_sums](../8_prime_indices/1_parameters.md#8_prime_indices/1_parameters::lem::partner_sums), this contradicts $a^2>(Xr+Ys)(X'r+Y's)$.

2. **Testing the cofactor.** Thus at some end $G$ there is a partner row of degree $q'w$ with $q'=n^{Z'}$ its index, $\gcd(w,N)=1$ and $w>1$ by [short_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::short_rows). Write $T'=\log_n|G|$ and $V=\log_n w$. For a partner nonmultiple $Nd'$ there, the gcd of the two degrees is at most $d'$. Hence

   $$
   V\le 1-Z'-U+\log_n d'\le1-Z'-U+b_G
   $$

   by [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows) and [multiplier](1_primes.md#9_prime_parameters/1_primes::lem::multiplier). By [opposite](2_bounds.md#9_prime_parameters/2_bounds::lem::opposite), $V<0.315<\gamma/2<Z'$. If $w$ is composite use the full chain on its smallest prime. The increment over $2(Z'+V)$ in the ordinary exponent is at most $4.25V$ since the whole prime power is in $w$. The second exponent is smaller. Counting each such split by the number of rows at the last such return, both exponents are bounded by

   $$
   1-\kappa+T'+2Z'+6.25V<1-\kappa+3.50<4 .
   $$

3. **A prime cofactor.** If $w$ is prime then $w\mid d'$ since the two degrees share a prime. Thus $V\le b_G$. Cut by [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors) at ordinary exponent $T'+2Z'+9.5V<4.09$ by [opposite](2_bounds.md#9_prime_parameters/2_bounds::lem::opposite). The second is at most $T'+2Z'+5V\le2+5(0.315)<4$.

   At every further return with the same main cell prime, continue along a smallest descendant of this row before imposing any further conditions. All descendants have degree divisible by $q'$. Indeed the sum of their nonmultiple degrees would be divisible by $q'$ and by the current $N$ by [multiplier](1_primes.md#9_prime_parameters/1_primes::lem::multiplier), whereas $N>n^{2H}>w$. Consequently the cofactor at least halves with each cut. The full chain on any prime of the new cofactor has at most the original costs. Reaching cofactor one is excluded by [short_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::short_rows). This gives a single logarithmic chain even when interrupted by other steps. $\blacksquare$

---

<a id="9_prime_parameters/3_exact::prop::exact_rows"></a>`prop::exact_rows` << [9_prime_parameters/1_primes::def::prime_pair](1_primes.md#9_prime_parameters/1_primes::def::prime_pair), [9_prime_parameters/1_primes::def::left_exact](1_primes.md#9_prime_parameters/1_primes::def::left_exact), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Proposition (Exact rows at the two ends).**
Up to exits and the loss of the prime cell, within the local budget one can obtain an exact row in each partner cell $C,C'$ and $D,D'$, and impose [left_exact](1_primes.md#9_prime_parameters/1_primes::def::left_exact). Among returns with these two rows and conditions, the pair $r,s$ changes only logarithmically often. The rows can be kept fixed while the pair is unchanged.

**Proof.**

1. **Following a nonmultiple.** Work first at $C$. If the partner cell has no exact row, follow one nonmultiple of degree $Nd$ by [chain_count](../6_four_points/2_rows.md#6_four_points/2_rows::lem::chain_count), preserving this history on returns without an exact row. Such a nonmultiple exists by the sum $ab$. Use the same rule at $D$ only after obtaining the conditions at $C$, with a separate history.

   Put $t=\log_n d>0$. By [multiplier](1_primes.md#9_prime_parameters/1_primes::lem::multiplier) and [cut_bounds](2_bounds.md#9_prime_parameters/2_bounds::lem::cut_bounds), $t<R$. Use the full chain on a prime of $d$. With $\delta=\max(0,1/2-Z)$ the two exponents including repetitions are at most

   $$
   T+\delta+2U+9.5t,\qquad T+\delta+2U+5t .
   $$

   If the first exceeds $4.1$, then $Z<1/2$ by [cut_bounds](2_bounds.md#9_prime_parameters/2_bounds::lem::cut_bounds), and [auxiliary_cut](#9_prime_parameters/3_exact::lem::auxiliary_cut) applies. Otherwise the second is below $4$ by subtraction for $t\ge0.03$, and for $t<0.03$ use $U+t\le1$ and $\delta<0.144$.

2. **Testing the left row.** If $C,C'$ contains an exact row, cut it with $r$ whenever $u+9.5R+2S\le4.1$. The second cost saves $4.5R$. When it cannot be cut, $U>\kappa$ by [short_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::short_rows). Also every partner multiple $cw$ shares a prime with $N$, so $ab=iN+c(Xr+Ys)$, with $Y>0$ by reduction modulo $r$. Hence $u\ge z+S$, proving all of [left_exact](1_primes.md#9_prime_parameters/1_primes::def::left_exact). Step 1 at $D$ is now justified.

3. **Counting changes.** Compare any two returns with a left exact row, using primes $r,s$ at the earlier and $r',s'$ at the later return. Each old parameter is a nonnegative integral sum of new ones. If $r'<r$, then $s'\le r$ since otherwise $r$ would be divisible by $r'$. The old prime $s$ is larger than either new one, so both occur in its sum. Thus $2r'<r'+s'\le s$ and $r's'<rs/2$.

   If $r'=r$, then $s'\le s$ by primality of $s$. The remaining possibility $s'>s/2$ forces $s'=s$. Indeed the old exact row has nonmultiple descendants of total divisible by $rs'$ and positive since $c\nmid rs$. Their sum can only be $rs'$. Hence $c\mid r(s-s')$, which gives equality since $s<c$.

   Thus the product never increases, and a change at least halves it. With unchanged product that left row has one descendant and stays fixed. The same argument holds for a right exact row, using $s<b$. Every cut in step 2 therefore forces a halving by the next return with a left exact row. This proves both the cost of that step and the assertion on changes. $\blacksquare$
