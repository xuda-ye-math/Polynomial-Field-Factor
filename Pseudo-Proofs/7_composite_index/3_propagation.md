---
namespace: 7_composite_index/3_propagation
imports:
  - ../4_relations/6_entry.md
  - ../5_sizes/2_paths.md
  - ../5_sizes/7_moments.md
  - ../6_four_points/1_restarts.md
  - ../6_four_points/2_rows.md
  - ../6_four_points/3_directions.md
  - 1_parameters.md
  - 2_internal.md
---

# Propagation along an internal edge

Keep a failed test, the cell of [special_cell](1_parameters.md#7_composite_index/1_parameters::def::special_cell) and the three primes of [common_three](2_internal.md#7_composite_index/2_internal::lem::common_three). All estimates on the mixed parameters are restored as needed. In particular $1-x-\Lambda<0.007$. The symbols $r_i,\Gamma$ refer to the current return.

<a id="7_composite_index/3_propagation::lem::other_sets"></a>`lem::other_sets` << [7_composite_index/1_parameters::def::special_cell](1_parameters.md#7_composite_index/1_parameters::def::special_cell)

**Lemma (Every source of class A).**
For each set $F'$ of class $A$, all parameters $h'$ from $F'$ to $C_0$ can be required to exceed $p$ within the local budget.

**Proof.**

1. **An equal-size cell.** For $F'=F$ this follows from $H>K>0.4$. If there is a matching from $F$ to $F'$, composition with it takes the colors from $F'$ to $C_0$ bijectively to the colors from $F$ to $C_0$. Indeed a color becomes a union of colors by coherence and the inverse map has the same property.

   Otherwise some row from $F$ to $F'$ has size $u$ prime to $p$ since $vQ\equiv1\bmod p$. Every such $u$ meets each $h_i$ by [special_cell](1_parameters.md#7_composite_index/1_parameters::def::special_cell), [short_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::short_rows) and [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows), so it contains at least two $r_j$. If it misses $r_i$, compare with a parameter $r_i r_j$ containing one of these others to get

   $$
   \log_n u\le 1-x+\log_n r_j-\log_n r_i<0.621 .
   $$

   Two factors alone give size below $n^{0.414}$, hence every such $u$ has at least three factors, including two different primes. Cut all nonmultiples up to $n^{0.621}$ by [chain_count](../6_four_points/2_rows.md#6_four_points/2_rows::lem::chain_count). The number of target sets times the common source width is at most $n$, so $1.107+4.5(0.621)<4.1$ and $1.107+3(0.621)<4$ suffice. Keep one parent per target and threshold. The test is for the entire fixed size range even when $\Gamma$ changes. If a matching appears use the first paragraph. Thus $\Gamma\mid u$ for every remaining nonmultiple.

2. **Small parameters.** When some $h'\le p$, take a smallest one in this cell. If composite, its smallest prime has all occurrences in $h'$. Apply part 2 of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors) to $ph'$. Summing the widths of $F'$ costs at most $n$. With $H'=\log_n h'$ the ordinary exponent is at most

   $$
   1+\max\{2x+5.75H',3x+4.5H'\}\le1+7.75x<4.1 .
   $$

   Its second exponent is at most $1+2x+3.5H'<4$. Parameter one is excluded by [short_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::short_rows). A prime $w=p$ is excluded by comparing the degree $p^2$ with the reverse of a nonmultiple in step 1. For a prime $w<p$, the full chain suffices through $W=\log_n w\le(3.1-2x)/9.5$, costing $1+2x+9.5W$ and $1+2x+5W$. The smallest parameter halves at each of these cuts.

3. **A larger prime.** Suppose

   $$
   (3.1-2x)/9.5<W\le x,\qquad h'=w .
   $$

   Then $W>0.242$. Comparing $pw$ with the reverse of a nonmultiple $u$ of step 1 gives $w\mid u$. By [common_three](2_internal.md#7_composite_index/2_internal::lem::common_three), $w$ is distinct from all $r_i$. Thus $u=\Gamma w m_0$ and $p\Gamma m_0\le n$ by the same comparison, giving $m_0<n^{0.007}$.

   If $m_0>1$ split by one of its primes. Its full power is confined to $m_0$. Even counting $O(\sqrt n)$ nonmatching colors per cell by [short_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::short_rows), the larger exponent is at most $1.5+2+7.5(0.007)<4$. Hence we may take a row from $F$ to $F'$ of size $\Gamma w$.

   By [positive_test](../6_four_points/3_directions.md#6_four_points/3_directions::lem::positive_test) there is an internal nonmultiple $\Gamma d_0$ at $F$ with $w\nmid d_0$, since $p\Gamma w>n$. Take a fixed target set of class $B$. Write the degrees from $F$ to it as $pu_j$, with $\sum_j u_j=Q$. If $w\mid u_j$ set $a=\gcd(\Gamma,u_j)$. Comparing with the internal row gives

   $$
   n\ge\frac{p\Gamma}{a}
         \frac{d_0(u_j/a)}{\gcd(d_0,u_j/a)^2}
      \ge\frac{p\Gamma w}{a}.
   $$

   Hence $\log_n a\ge x+\Lambda+W-1>0.235$, so $a$ contains at least two $r_i$. Then $u_j\ge w\min_i h_i>n^{0.642}>Q$.

   Thus $w$ divides no $u_j$. Also $u_j\le Q<\Gamma$, so $\gcd(\Gamma w,pu_j)\le n^{H_*}$. Apply [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows) to the row $\Gamma w$ and all $pu_j$. This gives $n\ge\Gamma w pQ/n^{2H_*}$, whereas

   $$
   \begin{aligned}
   \Lambda+W+x+z-2H_* &> W+4K-3+4x+z\\
    &>\frac{3.1-2x}{9.5}+4\frac{3.1-2x}{5.75}
      -3+4x+\frac{4.1-2x}{5.75}>1.001 .
   \end{aligned}
   $$

   Here [ranges](1_parameters.md#7_composite_index/1_parameters::lem::ranges) bounds $z$ from below. The affine expression increases with $x$ and at $0.393$ equals $54716/54625$. This contradiction completes the proof. $\blacksquare$

---

<a id="7_composite_index/3_propagation::prop::special_signs"></a>`prop::special_signs` << [7_composite_index/1_parameters::def::special](1_parameters.md#7_composite_index/1_parameters::def::special), [6_four_points/3_directions::def::direction](../6_four_points/3_directions.md#6_four_points/3_directions::def::direction)

**Proposition (Passing the test).**
In type II one obtains an exit or the direction test at $p$ passes for all sets of class $A$.

**Proof.**

Suppose it fails. Apply [other_sets](#7_composite_index/3_propagation::lem::other_sets) after [ranges](1_parameters.md#7_composite_index/1_parameters::lem::ranges), [shapes](1_parameters.md#7_composite_index/1_parameters::lem::shapes), [internal_lower](2_internal.md#7_composite_index/2_internal::lem::internal_lower), [prime_parameter](2_internal.md#7_composite_index/2_internal::lem::prime_parameter) and [common_three](2_internal.md#7_composite_index/2_internal::lem::common_three). In the forward fiber of $X_0$ use the internal triple color $C_0$, of valency $pv$. Let $D(Y)$ be the union of all sets of class $A$ over $(X_0,Y)$.

Take $Z\in C_0(X_0,Y)$ and $Z'\in D(Y)$. In the stage, the row from $Z$ to the set of $Z'$ has size $Qh'>pQ$. By [stage_cost](../6_four_points/1_restarts.md#6_four_points/1_restarts::lem::stage_cost) this whole row lies in one triple color over $(X_0,Z)$. Its size exceeds $pQ$, and $pv<pQ$. It must therefore be of class $A$. It follows that $D(Y)\subseteq D(Z)$, and equality holds by equal sizes.

The internal relation $C_0$ connects the fiber by [connected](../5_sizes/2_paths.md#5_sizes/2_paths::lem::connected). Thus $D(Y)$ is independent of $Y$ throughout the forward fiber. It omits $Y$ itself, so it misses this whole fiber. Yet by [parity](../5_sizes/7_moments.md#5_sizes/7_moments::lem::parity) class $A$ occurs in transitive positions with $X_0\to Z'$. This contradiction proves the result. $\blacksquare$
