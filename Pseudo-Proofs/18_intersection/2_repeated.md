---
namespace: 18_intersection/2_repeated
imports:
  - ../15_mixed/3_factors.md
  - ../17_cubes/1_exact.md
  - 1_data.md
---

# Two lists with a repeated prime

Assume [intersection](1_data.md#18_intersection/1_data::def::intersection) and apply [full_test](1_data.md#18_intersection/1_data::lem::full_test) at $C$. The following two shapes each give a parameter with a sufficiently large quotient in $G$.

<a id="18_intersection/2_repeated::lem::fourth_list"></a>`lem::fourth_list` << [18_intersection/1_data::def::intersection](1_data.md#18_intersection/1_data::def::intersection), [18_intersection/1_data::def::transfer_data](1_data.md#18_intersection/1_data::def::transfer_data)

**Lemma (Four factors).**
If there is a main entry $p^3r$, the three conditions in [transfer_data](1_data.md#18_intersection/1_data::def::transfer_data) and the inequality for $\bar h$ all hold.

**Proof.**

1. **The entries.** By [main_shapes](../15_mixed/3_factors.md#15_mixed/3_factors::lem::main_shapes) and [factor_test](../15_mixed/3_factors.md#15_mixed/3_factors::lem::factor_test),

   $$
   0.1157<1.1/9.5<P<(0.5-\beta)/3<0.118,\qquad x>0.494 .
   $$

   Every entry containing $p$ has form $p^3s$ by [fourth_factor](../17_cubes/1_exact.md#17_cubes/1_exact::lem::fourth_factor). Take one missing $r$. Then $r,s$ have logarithms in $(\beta,0.153)$.

   Each entry missing $p$ contains $r,s$ by pairwise intersection. Two factors would be too small since $0.306<\sigma$. Four factors would require a tripled prime with logarithm below $0.118$, impossible with $r,s$. Thus every such entry is a triple. Choose one for $h_*$. Each $p^3v$ has $v\mid h_*$ since it meets $h_*$. In particular all prime factors of $G$ have logarithm above $0.1157$ and below $0.207$, since $0.5-2\beta<0.207$ bounds the third factor in a triple containing $r,s$.

2. **The row.** We have $p^3 h_*\mid G$, so $G$ has at least six factors. Take $\bar h=h_*$. The last inequality of [transfer_data](1_data.md#18_intersection/1_data::def::transfer_data) follows from $3x+6P>2.01$.

   Comparison with $ch_*$ gives

   $$
   U-\Lambda\le1-x-3P<0.159 .
   $$

   Thus $p$ has multiplicity at most four in $t_C$. By [full_test](1_data.md#18_intersection/1_data::lem::full_test), $2U+10.5P>3.1$, giving $U>0.930$. Any prime factor outside $G$ has $jl<0.159$ and $(6.5+j)l>1.1$, so $j=1$ and $l>\beta$. This proves all three conditions. $\blacksquare$

---

<a id="18_intersection/2_repeated::lem::three_entries"></a>`lem::three_entries` << [18_intersection/1_data::def::intersection](1_data.md#18_intersection/1_data::def::intersection), [18_intersection/1_data::def::transfer_data](1_data.md#18_intersection/1_data::def::transfer_data)

**Lemma (Two triples and their other prime factors).**
If $p^2r,p^2s,rs$ all occur, with $p,r,s$ distinct, then [transfer_data](1_data.md#18_intersection/1_data::def::transfer_data) holds including the inequality for $\bar h$.

**Proof.**

Let $T=R+S$. Then $T>\sigma$, $T\le2x-4P$, so $b_2(x)<P<(1-\sigma)/4<0.159$. Comparing $t_C$ with $crs$ gives

$$
U\le1-z+T\le1+x-4P,\qquad
U-3P-T\le1-x-3P<0.5-3\alpha<0.112 .
$$

For the penultimate inequality maximize $1-x-3b_2(x)$ at $x=1/2$.

Since $p^2rs\mid t_C$, the multiplicity of $p$ is at least two. It cannot equal two since $2U+8.5P\le2+2x+0.5P<3.1$, contrary to [full_test](1_data.md#18_intersection/1_data::lem::full_test). The quotient by $p^3rs$ has logarithm below $0.112$, hence is coprime to $p^3rs$. Any prime factor of a nontrivial quotient would violate [full_test](1_data.md#18_intersection/1_data::lem::full_test), since $7.5(0.112)<1.1$.

Thus $t_C=p^3rs$ and $U\le2x-P$. Applying [full_test](1_data.md#18_intersection/1_data::lem::full_test) on $p$ gives $4x+7.5P>3.1$, so $P>\beta$. Therefore

$$
x>2\beta+\sigma/2>0.4759,\qquad U>3\beta+\sigma>0.805,\qquad
R,S\le x-2P<0.207 .
$$

This proves the three conditions with $h_*=p^2r$. With $\bar h=rs$ we also have $3x+2\log_n(G/\bar h)\ge3x+4P>2.01$. $\blacksquare$
