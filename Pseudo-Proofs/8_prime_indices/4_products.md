---
namespace: 8_prime_indices/4_products
imports:
  - ../4_relations/6_entry.md
  - ../6_four_points/2_rows.md
  - 1_parameters.md
---

# A product of two primes in a partner cell

In [main](1_parameters.md#8_prime_indices/1_parameters::def::main) take $m=2$. We record two ways of taking advantage of a row with degree a product of two primes. In this and the following modules a local prime letter is independent of the field characteristic.

<a id="8_prime_indices/4_products::def::product_row"></a>`def::product_row` << [8_prime_indices/1_parameters::def::main](1_parameters.md#8_prime_indices/1_parameters::def::main)

**Definition (A fixed row).**
A row of degree $N=rs$ between partners of index $q=b$ or $c$ will be fixed during some of the cuts. Assume $r<s$ are primes smaller than $a$, and $U=\log_n N>\kappa$. Put $R=\log_n r$, $S=\log_n s$. A main parameter of the form $pt$, where $p=r$ or $s$, is said to belong to $p$. Write $P=\log_n p$ and $P_*$ for the logarithm of the other prime.

---

<a id="8_prime_indices/4_products::lem::tail"></a>`lem::tail` << [def::product_row](#8_prime_indices/4_products::def::product_row), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (Splitting on an extra factor).**
At any return with such a row, in each of the four main cells every parameter belongs to just one of $r,s$ and both kinds occur. Write $V=\log_n t$. Then

$$
P+V\le x,\qquad P_*+V\le1-y,\qquad
V\le (1-U)/2<0.231 .
$$

While the same row is fixed, consider cuts at returns with $0<V<R$. All composite $t$ and all prime $t$ with

$$
x+L+P+9.5V\le4.1
$$

can be removed within the local budget. If the caller makes $O(\log n)$ successive choices of the fixed row the same local budget suffices.

**Proof.**

1. **Kinds.** Use the fixed row in either direction. At that source [short_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::short_rows) and [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows) give a common prime with every corresponding main degree. Since $N>a$, a parameter cannot contain both primes and has gcd $p$ with $N$. The mixed row estimate gives $q n^{P_*}t\le n$. Add the resulting bound on $V$ to $P+V\le x$. Both kinds occur by the parameter sum. In any refinement while the row stays fixed, a parameter belonging to $p$ leaves only parameters belonging to $p$. Otherwise the other kind would have total divisible by $N>a$.

2. **Counts.** Across such returns at most $n^{x-P}$ cuts can take place on parameters of this kind in a cell, by preservation of the two kinds and their total. For squares $t$ in $[B,2B)$ there are only $O(\sqrt B)$ possible values. Cuts at any one value are disjoint since the parameters decrease strictly on refinement. Thus one may use $O(n^{x-P}/\sqrt B)$ cuts for squares in this interval.

3. **Costs.** Split $bpt$ on the side of size $ac$. The smallest prime in $t$ is below $p$ and $b$. In part 1 of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors), if its logarithm is $l$ and its multiplicity $j$, then $(6.5+j)l\le7.5V$ and $(2+j)l\le3V$. Including the count in step 2, the ordinary exponent is at most $x+L+P+9.5V$ and the second is at most

   $$
   x+L+P+5V\le3+4V<4 .
   $$

   For a nonsquare composite, $(6.5+j)l\le3.75V$. Indeed for $j=1$ use $l\le V/2$, for $j=2$ use $l\le V/3$, and for $j\ge3$ use $l\le V/j$. For a square the bound is $4.25V$, with a saving of $V/2$ in the count up to a constant factor in the size. Grouping by dyadic intervals, both cases have ordinary exponent at most

   $$
   x+L+P+5.75V\le 3+4.75(0.231)<4.1 .
   $$

   $\blacksquare$

---

<a id="8_prime_indices/4_products::lem::ratio"></a>`lem::ratio` << [def::product_row](#8_prime_indices/4_products::def::product_row)

**Lemma (Three representations).**
Suppose that in each of the three partner cells every nonmultiple has degree divisible by $N$ from [product_row](#8_prime_indices/4_products::def::product_row). Then $U+S\le1$.

**Proof.**

1. **Writing the sums.** Suppose $Ns>n$. Since $s<a$ and $ac\le n$, we have $N>c$ and $qN\ge aN>sN>n$ for every index $q$.

   At any designated source of index $q$ a nonmultiple of degree $Nd$ exists in the partner cell. Every degree $qh$ there or in a mixed cell has $r$ or $s$ dividing $h$. Otherwise $\gcd(qh,Nd)^2\le hd$ and [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows) gives $qN\le n$. Each mixed parameter is at most $c<N$, so exactly one of $r,s$ divides it. Thus we may write

   $$
   j=A_j r+B_j s\quad(j=a,b,c),\qquad
   ab=iN+c(Xr+Ys),\qquad ac=i'N+b(X'r+Y's).
   $$

   Use the cells between the unprimed sets for the three representations. Transpose the fixed row if necessary so that its source is unprimed. Both coefficients are positive in each since the sum is prime. We have $i,i'>0$.

2. **Two bounds.** For $j=b,c$, $B_aB_j/r\le ac/(Ns)<1$. We claim $A_a A_j<s$ as well.

   If the fixed row starts at $C$, compare it with all main degrees $ch$ at $C$ for which $r\mid h$. Each contributes $cs(h/r)$ to the sum in [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows), giving $cs A_a\le n$. Since $A_j\le c/r$ this suffices.

   If it starts at $D$, use both mixed cells there to get $bs A_a,bs A_c\le n$. Use $A_b\le b/r$ for $A_a A_b$, and $A_a\le a/r$ for $A_a A_c$.

3. **Incompatible ratios.** Reduce the representation of $ab$ modulo $s,r$ respectively. Thus $X A_c\equiv A_a A_b\bmod s$ and $Y B_c\equiv B_a B_b\bmod r$. Both left sides are at least their respective right sides by step 2. Substitute in $ab-c(Xr+Ys)=iN$ to obtain

   $$
   0<i\le-\frac{(A_aB_c-A_cB_a)(A_bB_c-A_cB_b)}{A_c B_c}.
   $$

   Consequently $A_c/B_c$ lies strictly between the other two ratios. The representation of $ac$ gives the same conclusion for $A_b/B_b$, a contradiction. $\blacksquare$
