---
namespace: 8_prime_indices/2_many_colors
imports:
  - ../6_four_points/1_restarts.md
  - ../6_four_points/2_rows.md
  - 1_parameters.md
---

# At least four global colors

Assume $m\ge4$ and use [main_lower](1_parameters.md#8_prime_indices/1_parameters::lem::main_lower). Write $H=(4.1-x-2y-z)/9.5$. All main parameters are now primes of exponent greater than $H>0.256$. Call $C,C'$ the left sets and $D,D'$ the right sets.

<a id="8_prime_indices/2_many_colors::lem::two_primes"></a>`lem::two_primes` << [8_prime_indices/1_parameters::def::main](1_parameters.md#8_prime_indices/1_parameters::def::main)

**Lemma (The number of prime parameters).**
At each left set the two incident main cells have the same two distinct parameters $r<s$. This also holds at each right set if $z<0.496$. In the latter case all four cells share the same two primes.

**Proof.**

Take a row to the same-size partner whose degree $t$ is not divisible by the index $q$. It exists as the total degree is prime to $q$. By [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows) and [short_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::short_rows) each incident main parameter divides $t$. There are at least two different primes by the parameter sum.

If there are three distinct primes, use [sum_bound](1_parameters.md#8_prime_indices/1_parameters::lem::sum_bound) on a left set with the mixed target $D$. Each parameter there is a prime, so $t/g$ still contains at least two of the three primes. This gives

$$
4H<1+y-z+\log_n 2,
$$

which is impossible for large $n$. On a right set use $E$ as target. The parameters sum to $c$ and $z<0.496<2H$, so each contains at most one of the three. This gives the same contradiction with $1+x-y+\log_n 2$. Each cell must use both primes, so equality of the two lists propagates. $\blacksquare$

---

<a id="8_prime_indices/2_many_colors::lem::multiples"></a>`lem::multiples` << [8_prime_indices/1_parameters::def::main](1_parameters.md#8_prime_indices/1_parameters::def::main)

**Lemma (Divisibility within one size).**
On either left set let $r<s$ be its two main parameters, $S=\log_n s$. Every internal or partner row can be required to have degree divisible by $rs$, $cr$ or $cs$. The corresponding assertion with $b$ replacing $c$ holds at the right sets when $z<0.496$ and $z+S\le u$ for their common parameters.

**Proof.**

1. **Multiples of the index.** Write $T$ for the log size, $Z$ for the log index $q$ and set $K=(4.1-T-2Z)/9.5$. The left values are $(T,Z,K)=(x+y,z,H+(y-z)/9.5)$, the right ones $(x+z,y,H)$. In both cases

   $$
   0.235<K<Z,\qquad T-Z<0.5<2H .
   $$

   On the left use $u+2z<4-3u$ for the lower bound. On the right use $x+z-y\le z$.

   Nonmultiples of $q$ are divisible by $rs$ as in [two_primes](#8_prime_indices/2_many_colors::lem::two_primes). Compare successive returns with the hypotheses of this lemma restored. Any old row of size divisible by $q$ leaves only such rows. Indeed its nonmultiple descendants have total divisible by $q$ and by the new $rs$, while $qrs>n^T$. Thus the number of rows of degree divisible by $q$ never decreases and increases whenever one splits. Write these degrees as $qw$.

   In each cell cut the smallest such $w$ whenever $W=\log_n w\le K$. The case $w=1$ is excluded by comparison with a nonmultiple in the partner cell. For $w>1$ the full chain on a prime of $w$ costs $T+2Z+9.5K=4.1$ and $4.1-4.5K<3.05$. The minimum halves when cut.

2. **A prime cofactor.** Take a nonmultiple $t$ in the partner cell. Suppose $w$ is prime, different from $r,s$. Then $rsw\mid t$ by the common factor property. On the left use the target $D$ in [sum_bound](1_parameters.md#8_prime_indices/1_parameters::lem::sum_bound). Removing $g$ leaves primes with combined exponent at least $H+K$. Hence

   $$
   2(H+K)<1+y-z+\log_n2 ,
   $$

   impossible since $2(H+K)=4H+2(y-z)/9.5$. On the right use the target $E$ as in [two_primes](#8_prime_indices/2_many_colors::lem::two_primes), since $K=H$ and $z<2H$.

3. **A composite cofactor.** Suppose $w$ misses $r,s$. Write $t=rsd$ with $\log_n t=U$ and $\log_n r=R$. Comparing $t$ with $qw$ gives $\gcd(t,qw)\le d$, so

   $$
   W\le U+1-Z-2R-2S+\log_n2 .
   $$

   Use a main cell in [sum_bound](1_parameters.md#8_prime_indices/1_parameters::lem::sum_bound), whose parameters sum to $a$, to obtain $U\le1+2S-Z-x+\log_n2$. Thus

   $$
   W\le 2-2Z-x-2H+2\log_n2 .
   $$

   Use complementary levels on the smallest prime of $w$, which is below $q$ since $W/2<0.25<Z$. Thus all occurrences of that prime in $qw$ are in $w$. Repetitions at these returns cost at most $n^{T-Z-K}$ by step 1. Including the source, the two ordinary exponents are bounded by

   $$
   2T+Z+5.75W-K,\qquad 2T+2Z+4.5W-K.
   $$

   The second also pays for the Frobenius operations. In both cases

   $$
   T\le2x+y-H,\qquad Z\ge y,\qquad K=H-(Z-y)/9.5 .
   $$

   For $T$ use $x>H$ on the left, and $z+S\le u$ with $S>H$ on the right. Substitute the bound on $W$ first. The coefficients of $Z-y$ become negative. Up to $O(1/\log n)$ the resulting bounds are

   $$
   11.5-1.75x-8.5y-14.5H,\qquad
   9-0.5x-5y-12H .
   $$

   Use $H>(2.1+x)/9.5$. At fixed $u=x+y$ the two bounds increase with $x$, so take $x=y=u/2$. Both now decrease with $u$. At $u=82/115$ they are less than $4.097$ and $3.937$, respectively. Thus all offending composite cofactors can be cut within budget. $\blacksquare$

---

<a id="8_prime_indices/2_many_colors::prop::many_colors"></a>`prop::many_colors` << [8_prime_indices/1_parameters::def::main](1_parameters.md#8_prime_indices/1_parameters::def::main)

**Proposition (Exit for at least four colors).**
When $m\ge4$, each type I stage yields an exit within its local budget, apart from the permutation cost of [stage_cost](../6_four_points/1_restarts.md#6_four_points/1_restarts::lem::stage_cost).

**Proof.**

Apply [main_lower](1_parameters.md#8_prime_indices/1_parameters::lem::main_lower) and [two_primes](#8_prime_indices/2_many_colors::lem::two_primes) on the left. At $C$ use [multiples](#8_prime_indices/2_many_colors::lem::multiples) in the partner cell. Summing its rows gives $ab=i rs+c(Xr+Ys)$ with $i>0$ and $X,Y>0$ by reduction modulo $s,r$. In particular $z+S\le u$, so

$$
z\le\min(2-2u,u-H)\le (2-2H)/3<0.496 .
$$

Now [two_primes](#8_prime_indices/2_many_colors::lem::two_primes) and [multiples](#8_prime_indices/2_many_colors::lem::multiples) apply at both ends. These conditions are restored in the stated order after every split. Each cost in [multiples](#8_prime_indices/2_many_colors::lem::multiples) uses a monotone count or a smallest cofactor at returns to that step, even if another cell intervenes.

We have $rs>n^{2H}>a$ and $24ac/b\le24c<r^2$ for large $n$. This contradicts [partner_sums](1_parameters.md#8_prime_indices/1_parameters::lem::partner_sums). $\blacksquare$
