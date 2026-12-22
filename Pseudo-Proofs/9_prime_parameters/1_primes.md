---
namespace: 9_prime_parameters/1_primes
imports:
  - ../4_relations/6_entry.md
  - ../5_sizes/7_moments.md
  - ../6_four_points/2_rows.md
  - ../6_four_points/3_directions.md
  - ../8_prime_indices/1_parameters.md
---

# A main cell with prime parameters

Use [main](../8_prime_indices/1_parameters.md#8_prime_indices/1_parameters::def::main) with two global colors and [main_lower](../8_prime_indices/1_parameters.md#8_prime_indices/1_parameters::lem::main_lower) throughout. A return in this chapter is a state in which one particular main cell has only prime parameters. We may exchange the partners within each pair and refer to this cell as $C,D$. There are four choices. Other cuts between returns preserve the earlier refinements.

<a id="9_prime_parameters/1_primes::lem::prime_list"></a>`lem::prime_list` << [8_prime_indices/1_parameters::def::main](../8_prime_indices/1_parameters.md#8_prime_indices/1_parameters::def::main), [5_sizes/7_moments::def::two](../5_sizes/7_moments.md#5_sizes/7_moments::def::two)

**Lemma (Two different values).**
The prime parameters in $C,D$ take exactly two values.

**Proof.**

The sum $a$ rules out a single value. In the cell $C,C'$ choose a nonmultiple of degree $t$, which exists since $c\nmid ab$. By [short_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::short_rows) and [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows) every prime parameter divides $t$.

If at least three distinct values occur, take the smallest two $h_1<h_2$ and the largest $h_3$. Comparing with the smallest and then with all gives

$$
tc/h_1\le n,\qquad tca/h_3^2\le n .
$$

Multiply and use $t\ge h_1h_2h_3$ to get $h_1 h_2^2 c^2 a\le n^2$. Also $(t/h_3)^2\le nt/(ca)\le nb/c$. Since each $h_i>n^H$,

$$
3H+2z+x\le2,\qquad 4H\le1+y-z .
$$

Add $53$ times the first inequality and $41$ times the second, both written with the variable terms on the left. Using $9.5H=4.1-x-2y-z$ gives $19x+4y+113(z-y)\le7.6$. This contradicts $9.5x+2y>4.1$ from [main_lower](../8_prime_indices/1_parameters.md#8_prime_indices/1_parameters::lem::main_lower). $\blacksquare$

---

<a id="9_prime_parameters/1_primes::def::prime_pair"></a>`def::prime_pair` << [8_prime_indices/1_parameters::def::main](../8_prime_indices/1_parameters.md#8_prime_indices/1_parameters::def::main), [5_sizes/7_moments::def::two](../5_sizes/7_moments.md#5_sizes/7_moments::def::two)

**Definition (Pair and two ends).**
Write $r<s$ for the two primes, $N=rs$, $R=\log_n r$, $S=\log_n s$, $U=R+S$. Let $A,B$ be their multiplicities, so $a=Ar+Bs$. For $F=C,D$ let $q$ be its index and put

$$
(T,Z)=(\log_n|F|,\log_n q)=
\begin{cases}
(x+y,z)&F=C,\\
(x+z,y)&F=D .
\end{cases}
$$

A partner row of size $N$ will be called exact. Put $\eta=0.0001$ and

$$
b_F=\min(T-U,\ 1-Z-S,\ 1-Z-x+S-R,\ 1-Z-2S+R+\eta).
$$

---

<a id="9_prime_parameters/1_primes::lem::multiplier"></a>`lem::multiplier` << [def::prime_pair](#9_prime_parameters/1_primes::def::prime_pair)

**Lemma (A bound for each nonmultiple).**
From $F$ to any set of that index, every nonmatching nonmultiple has degree $Nd$ with

$$
qd(A s+B r)\le n,\qquad \log_n d\le b_F .
$$

Moreover the sum of all such $d$ at that source is at most $n/(qs)$.

**Proof.**

Use [short_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::short_rows) also for the additional targets. Each indicated degree shares a prime with $qr$ and with $qs$, hence is divisible by $N$. Compare it with all the main rows towards the opposite member of the prime cell by [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows). This gives the first inequality. Comparing one row of degree $qr$ with all the indicated rows gives the sum bound.

The first three terms in the minimum follow from $Nd\le n^T$, $A\ge1$ and $A s+B r\ge ar/s$. For the last, take the signed sum of parameters, which has the form $A'r+B's$ with $|A'|\le A,|B'|\le B$. Its multiple by $\sqrt{bc}$ is a block entry in [square](../6_four_points/3_directions.md#6_four_points/3_directions::lem::square). Since $a$ is odd and $y+z>\gamma$,

$$
0<|A'r+B's|\le n^{(1-y-z)/2}<r/2 .
$$

Thus both coefficients are nonzero and $A>s/(2r)$. Use $2\le n^\eta$ for large $n$. $\blacksquare$

---

<a id="9_prime_parameters/1_primes::def::left_exact"></a>`def::left_exact` << [def::prime_pair](#9_prime_parameters/1_primes::def::prime_pair)

**Definition (Conditions after the first exact row).**
We will use the three inequalities

$$
u\ge z+S,\qquad U\ge\kappa,\qquad u+9.5 R+2S\ge4.1.
$$

They only concern the left end $C$.

---

<a id="9_prime_parameters/1_primes::def::bounds"></a>`def::bounds` << [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Definition (Arithmetic tables).**
A table giving an expression $f$, a positive integer $D$ and a sum $A$ of nonnegative terms proves the indicated bound for $f$ by expanding $Df+A$. All variables cancel, leaving a constant to compare with $D$ times the asserted bound. The letters $D,A$ in a table header are local to the calculation.
