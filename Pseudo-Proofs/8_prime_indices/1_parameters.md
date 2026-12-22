---
namespace: 8_prime_indices/1_parameters
imports:
  - ../4_relations/6_entry.md
  - ../5_sizes/5_classification.md
  - ../5_sizes/6_counts.md
  - ../5_sizes/7_moments.md
  - ../6_four_points/1_restarts.md
  - ../6_four_points/2_rows.md
  - ../6_four_points/3_directions.md
---

# Three prime indices

Only type I of [alternatives](../5_sizes/7_moments.md#5_sizes/7_moments::prop::alternatives) is considered here. The names of the individual sets will follow their sizes. Each exponent in a stage includes the width of the source set, but excludes the fixed edge of width $nk$.

<a id="8_prime_indices/1_parameters::def::main"></a>`def::main` << [6_four_points/1_restarts::def::stage](../6_four_points/1_restarts.md#6_four_points/1_restarts::def::stage), [6_four_points/2_rows::def::cells](../6_four_points/2_rows.md#6_four_points/2_rows::def::cells)

**Definition (Six designated sets).**
Order the primes $a<b<c$ and put

$$
x=\log_n a,\qquad y=\log_n b,\qquad z=\log_n c,\qquad
u=x+y,\quad L=x+2y+z .
$$

Write $C,C'$ for partners of size $ab$, $D,D'$ for partners of size $ac$ and $E,E'$ for partners of size $bc$. Their indices are $c,b,a$ respectively. Use [stage_cost](../6_four_points/1_restarts.md#6_four_points/1_restarts::lem::stage_cost) and [short_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::short_rows). The four cells from $C,C'$ to $D,D'$ have degrees $ch,bh$ in the two directions. We call these the main cells. In each one the parameters sum to $a$ and have gcd one by [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows).

When $m=2$, call $q$ positive if $d_q=1$ and negative if $d_q<0$. Perform [direction](../6_four_points/3_directions.md#6_four_points/3_directions::def::direction) at each positive index before choosing the sets. In case of failure designate an offending set as the first of its index. Make this choice separately for every positive index. Within each such index one offending set suffices. Showing that every designated first set at a positive index has all internal rows divisible by that index suffices for all tests to pass by [positive_test](../6_four_points/3_directions.md#6_four_points/3_directions::lem::positive_test).

---

<a id="8_prime_indices/1_parameters::lem::main_lower"></a>`lem::main_lower` << [def::main](#8_prime_indices/1_parameters::def::main), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (Initial bounds).**
One can exit or impose

$$
u>\gamma,\quad y+z\le1,\quad 2u+7.5x>4.1,\qquad
\log_n h>H=\frac{4.1-L}{9.5}
$$

in all four main cells. If $m\ge4$ then

$$
2u+z<2,\quad u<0.8,\quad 1/3<x<0.4,\quad
y>0.356,\quad z<0.574,\quad
0.256<H<0.282 .
$$

In this case all the main parameters can be required to be prime.

**Proof.**

The size bounds follow from [families](../5_sizes/5_classification.md#5_sizes/5_classification::def::families). Cut a set of size $ab$ directly with $a$ by [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors) if $2u+7.5x\le4.1$, at second exponent at most $2+3x<4$. For the mixed cuts use the side of size $ac$, of row degree $bh$. We have $h<a<b$ and $h=1$ is excluded since $b\le\sqrt n$. For $h\le n^H$ the full chain for a prime of $h$ has ordinary exponent at most $L+9.5H=4.1$. Its second exponent is at most $L+5H\le2+5(4.1-2)/9.5<3.11$ since $L\le2$. In each cell always cut a smallest parameter. It at least halves, paying for repetitions.

For $m\ge4$, [alternatives](../5_sizes/7_moments.md#5_sizes/7_moments::prop::alternatives) gives $2u+z<2$. Since $z\ge u/2$ we have $u<0.8$, so $x>1/3$. The other bounds follow from $y\ge u/2$, $2\gamma<2u\le L<2-x$. Now cut all composite parameters. Charge $n^{x-H}$ repetitions by the number of colors in each cell at a return. Each such cut strictly increases that number. Part 2 of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors) on the cofactor $h$ gives the two ordinary bounds

$$
x-H+x+z+2y+5.75x\le 2+2.875u-H,\qquad
x-H+x+z+3y+4.5x\le 2+2.75u-H ,
$$

both below $4.05$ by $x\le u/2$. The second exponent is at most $2+2u-H<3.35$. $\blacksquare$

---

<a id="8_prime_indices/1_parameters::lem::sum_bound"></a>`lem::sum_bound` << [def::main](#8_prime_indices/1_parameters::def::main)

**Lemma (Counting with a mixed cell).**
At a designated source of size $n^T$ and index $q=n^Z$ take a nonmultiple of size $t$. For any mixed cell there with parameter sum $n^J$ put $g=\max_h\gcd(t,h)$. Then

$$
tq n^J/g^2\le2n,\qquad
2\log_n(t/g)\le1+T-Z-J+\log_n2 .
$$

For $m=2$ omit the factors of two on the right of the first inequality and in the logarithm on the right of the second.

**Proof.**

Sum [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows) against the rows $qh$. Their gcd with $t$ divides $h$ and is at most $g$. Multiply the first estimate by $t/(qn^J)$ and use $t\le n^T$ for the second. $\blacksquare$

---

<a id="8_prime_indices/1_parameters::lem::partner_sums"></a>`lem::partner_sums` << [def::main](#8_prime_indices/1_parameters::def::main)

**Lemma (Two common prime parameters).**
Suppose all four main cells have exactly the same two distinct prime parameters $r<s$, both less than $a$, with $rs>a$. Suppose also that in each internal and partner cell of $C,C',D,D'$ every nondiagonal degree at the source of index $q$ is divisible by $rs$, $qr$ or $qs$. Then

$$
\begin{aligned}
a &= A r+B s,\\
ab &= i\,rs+c(Xr+Ys),\\
ac &= j\,rs+b(X'r+Y's)
\end{aligned}
$$

for positive integers, where $A,B$ are the multiplicities in every main cell. Writing $D_0=ac/b$, we have

$$
\begin{gathered}
XX'\equiv A^2\bmod s,\qquad YY'\equiv B^2\bmod r,\\
A^2-XX'\le24sD_0/r^2,\qquad B^2-YY'\le24D_0/s .
\end{gathered}
$$

In particular $24D_0<r^2$ is impossible.

**Proof.**

1. **Integers.** The first representation is unique by reduction modulo $r,s$. In the partner cells sum the degrees, assigning a multiple of $rs$ to the first term. Each has a nonmultiple since $q$ does not divide the set size. Thus $i,j>0$, and reduction modulo $r,s$ shows that $X,Y,X',Y'$ are positive. Multiply the last two identities and reduce modulo $s$ and $r$ to get the congruences.

2. **Rank vectors.** For each of the four sets $F$ take vectors $U_F,V_F$ such that $\langle U_F,U_G\rangle$ counts the colors between them with degree prime to $s$, including diagonals, and $\langle V_F,V_G\rangle$ counts those prime to $r$. These are the rank vectors of the quotient in [trace_rank](../5_sizes/6_counts.md#5_sizes/6_counts::lem::trace_rank), applied to the union of four sets. Indeed the trace diagonal entry there is the size of the relation. All four set sizes are prime to both moduli, so the same proof works with unequal sizes and all four idempotents.

   Put $W_F=(\sqrt r\,U_F,\sqrt s\,V_F)$. For any left set $F=C,C'$ and right set $G=D,D'$ the inner products for $U,V,W$ are respectively $A,B,a$. An internal color contributing a weight $r$ or $s$ outside the diagonal has degree at least $qr$ or $qs$, respectively, and cannot contribute both. Hence

   $$
   \|W_F\|^2\le ab/c+r+s,\qquad
   \|W_G\|^2\le ac/b+r+s,\qquad
   \|W_F-(b/c)W_G\|^2\le(r+s)(1+(b/c)^2).
   $$

3. **Averages.** Compare $C,C'$ with a common $G$, and $D,D'$ with a common $F$. This gives

   $$
   \|W_C-W_{C'}\|^2\le4(r+s)(1+(b/c)^2),\quad
   \|W_D-W_{D'}\|^2\le4(r+s)(1+(c/b)^2).
   $$

   The squared norm of an average of two vectors equals their inner product plus one quarter of the squared distance. Now $\langle U_C,U_{C'}\rangle\le X$ and similarly on the other side. Apply Cauchy–Schwarz to the two averages in each space to get

   $$
   A^2\le(X+4s/r)(X'+4(s/r)(c/b)^2),\qquad
   B^2\le(Y+4)(Y'+4(c/b)^2).
   $$

   Use $Xr,Ys\le ab/c$, $X'r,Y's\le D_0$ and $s(c/b)^2\le D_0$ since $Y\ge1$. Expansion gives the claimed errors.

   If $24D_0<r^2$, the errors are smaller than the two moduli. The congruences give $XX'\ge A^2$, $YY'\ge B^2$. But

   $$
   a^2>(Xr+Ys)(X'r+Y's)
        \ge(r\sqrt{XX'}+s\sqrt{YY'})^2\ge a^2
   $$

   by $i,j>0$, a contradiction. $\blacksquare$
