---
namespace: 11_small/3_transfer
imports:
  - ../4_relations/6_entry.md
  - ../5_sizes/2_paths.md
  - ../6_four_points/2_rows.md
  - ../8_prime_indices/1_parameters.md
  - ../8_prime_indices/4_products.md
  - 1_entry.md
  - 2_bounds.md
---

# Transferring the product

In this module $F,F'$ support the fixed partner color $J$ of degree $N$. Assume [extra_only](1_entry.md#11_small/1_entry::lem::extra_only). We apply [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows) to each of the original six sets.

<a id="11_small/3_transfer::prop::transferred"></a>`prop::transferred` << [11_small/1_entry::def::extra](1_entry.md#11_small/1_entry::def::extra), [8_prime_indices/1_parameters::def::main](../8_prime_indices/1_parameters.md#8_prime_indices/1_parameters::def::main)

**Proposition (A common divisor).**
In every internal and partner cell of the six sets each nonmultiple has degree divisible by $N$. Moreover

$$
U+S\le1 ,
$$

so the bounds of [gaps](2_bounds.md#11_small/2_bounds::lem::gaps) apply. The bipartite graph of $J$ on $F,F'$ is connected.

**Proof.**

1. **The first two pairs.** At each of the four sets $C,C',D,D'$ both kinds of main parameter occur by [tail](../8_prime_indices/4_products.md#8_prime_indices/4_products::lem::tail). If a nonmultiple of degree $w$ misses $p\in\{r,s\}$, compare it with a main row of degree $q p v$ where $q$ is the index of the source and $v$ may be one. Their gcd is at most $v$. By [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows),

   $$
   n\ge w q p/v\ge w q p^2/a .
   $$

   This is impossible since $q\ge b>a$ and $\kappa+2R>1$ by $R>0.235$.

2. **The third pair.** Take any cell between $C$ and $E$ or $E'$. Its parameters sum to $b<N$. Since $c\nmid ab$, the partner cell at $C$ has a nonmultiple. Each parameter $h$ meets $N$, since comparison of $ch$ with a partner nonmultiple $Nd$ would otherwise give $cN\le n$ by $\gcd(ch,Nd)^2\le hd$. This contradicts [transfer_bounds](2_bounds.md#11_small/2_bounds::lem::transfer_bounds). Thus both kinds $pv'$ occur. On the third side the preceding comparison gives

   $$
   n\ge w a p^2/b
   $$

   for a nonmultiple missing $p$. Hence $s$ must divide $w$ by [transfer_bounds](2_bounds.md#11_small/2_bounds::lem::transfer_bounds).

   If $r$ is missing we have $\kappa+x+2R-y\le1$ and hence $aN>n$. With a parameter $rv'$ we have $v'<s$. Put $g=\gcd(w,arv')$. Then $g\mid v'$ and $sg\mid w$. Thus $warv'/g^2\ge asr>n$, again impossible.

3. **The inequality.** Apply [ratio](../8_prime_indices/4_products.md#8_prime_indices/4_products::lem::ratio) with the common divisor just proved.

4. **Connectivity.** As in [connected](../5_sizes/2_paths.md#5_sizes/2_paths::lem::connected), in a component of $J$ each side has the same size, say $B$. The even-walk relation is an equivalence relation which is a union of colors, so $B$ divides $|F|$. If proper, $B\le c$.

   The odd-walk relation to the other side is also a union of colors. Every multiple of $q_F$ there shares a prime with $N$, so has degree at least $q_F r>c$, since $y>0.410$, $z<0.590$ and $R>0.235$. The remaining degrees are divisible by $N$, so $N\mid B$. This contradicts $\gcd(N,|F|)=1$. $\blacksquare$

---

<a id="11_small/3_transfer::def::simple_parameter"></a>`def::simple_parameter` << [11_small/2_bounds::def::remaining](2_bounds.md#11_small/2_bounds::def::remaining)

**Definition (A single prime as parameter).**
Call the parameters $r$ and $s$ simple. At each return with the same $J$, either a simple parameter is available in one of the four main cells, or every parameter there is $pv$ with an extra prime $v$. In the latter case we use a preliminary test.

---

<a id="11_small/3_transfer::lem::first_simple"></a>`lem::first_simple` << [def::simple_parameter](#11_small/3_transfer::def::simple_parameter), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (First single prime).**
Within the local budget, in the absence of a simple parameter we may assume every main parameter satisfies

$$
L+2P+9.5t>4.1 .
$$

**Proof.**

If the test fails, cut $bpv$ on the side of size $ac$ by [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors). The second exponent is $L+2P+5t\le 3+3t<4$ since $P+t\le x$. Continue along a smallest descendant until obtaining a simple parameter or losing $J$. By [tail](../8_prime_indices/4_products.md#8_prime_indices/4_products::lem::tail) the kind stays fixed and the additional factor at least halves. The full-chain cost for a composite descendant factor no larger than $v$ fits the same bound. It remains smaller than $r$. A simple parameter, once obtained, persists with $J$, so this test requires one chain per $J$. $\blacksquare$
