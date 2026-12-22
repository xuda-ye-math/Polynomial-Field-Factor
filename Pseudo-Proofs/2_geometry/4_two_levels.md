---
namespace: 2_geometry/4_two_levels
imports:
  - ../1_arithmetic/5_powers.md
  - 1_cover.md
  - 2_labels.md
  - 3_pairing.md
---

# Two levels suffice

Use the cover<sup>[cover](1_cover.md#2_geometry/1_cover::def::cover)</sup> and write $n=\ell-1$, $b=s/\ell^a$, $c=\lceil a/2\rceil$. All computations in this module take place over the degree $\ell^c$ extension of $K$.

<a id="2_geometry/4_two_levels::def::levels"></a>`def::levels` << [2_geometry/1_cover::def::cover](1_cover.md#2_geometry/1_cover::def::cover), [2_geometry/1_cover::def::chain](1_cover.md#2_geometry/1_cover::def::chain)

**Definition (Complementary levels).**
Use

$$
u=cn,\qquad v=(a-c)n+1 .
$$

Take chains to the larger of $u,v$. If the sum tests<sup>[total](2_labels.md#2_geometry/2_labels::lem::total)</sup> have not split, write $D_i=D_i(u)$ and $E_j=D_j(v)$, allowing any representatives of these classes. By [principal](2_labels.md#2_geometry/2_labels::lem::principal) functions exist with

$$
\operatorname{div}f_i=sD_i-\sum_h D_h,\qquad
\operatorname{div}g_j=sE_j-\sum_h E_h.
$$

---

<a id="2_geometry/4_two_levels::lem::rectangle"></a>`lem::rectangle` << [2_geometry/1_cover::def::cover](1_cover.md#2_geometry/1_cover::def::cover), [def::levels](#2_geometry/4_two_levels::def::levels), [2_geometry/3_pairing::def::evaluation](3_pairing.md#2_geometry/3_pairing::def::evaluation), [2_geometry/3_pairing::def::bracket](3_pairing.md#2_geometry/3_pairing::def::bracket)

**Lemma (Rectangular differences).**
Put $A_{ij}=\rho(f_i[E_j])$, $C_{ij}=\rho(g_j[D_i])$, and $Z=A-C$. There are elements $r_i,t_j$ of the primary group with

$$
Z_{ij}=\gamma\delta_{ij}+r_i+t_j,\qquad
\gamma=-b\,B(1)^a\beta
$$

of which $\gamma$ has order $\ell$.

**Proof.**

Put $D=D_i-D_h$ and $E=E_j-E_{j'}$. The alternating sum $Z_{ij}-Z_{hj}-Z_{ij'}+Z_{hj'}$ equals $\langle D,E\rangle_s$ by using $f_i/f_h$ and $g_j/g_{j'}$. The classes are killed by $\lambda^u$ and $\lambda^v$, hence by $\ell^c$ and $\ell^{a-c+1}$ respectively. By [pairing_rules](3_pairing.md#2_geometry/3_pairing::lem::pairing_rules),

$$
\langle D,E\rangle_s
 = b\langle \ell^{c-1}D,\ell^{a-c}E\rangle_\ell
 = b\langle B^{c-1}(D_i(n)-D_h(n)), B^{a-c}(P_j-P_{j'})\rangle_\ell .
$$

The second equality uses [division](1_cover.md#2_geometry/1_cover::lem::division) and the chain equations. Under the pairing the adjoint of $\sigma$ is $\sigma^{-1}$. Move $B^{c-1}$ to the second argument by adjunction. That argument is fixed by $\sigma$. The coefficient becomes $bB(1)^{a-1}$. Apply [branch_pairing](3_pairing.md#2_geometry/3_pairing::lem::branch_pairing). Since $\ell\nmid bB(1)$, the claimed $\gamma$ has order $\ell$. All rectangular differences of $Z-\gamma\mathrm{Id}$ vanish. Fixing one row and one column gives the asserted form. $\blacksquare$

---

<a id="2_geometry/4_two_levels::prop::two_levels"></a>`prop::two_levels` << [2_geometry/1_cover::def::cover](1_cover.md#2_geometry/1_cover::def::cover), [def::levels](#2_geometry/4_two_levels::def::levels), [2_geometry/3_pairing::def::evaluation](3_pairing.md#2_geometry/3_pairing::def::evaluation), [1_arithmetic/5_powers::def::primary](../1_arithmetic/5_powers.md#1_arithmetic/5_powers::def::primary)

**Proposition (Splitting with a shorter chain).**
A proper split follows from the sum tests, the diagonal of $Z$ and the integer row and column counts for $A,C$ in [rectangle](#2_geometry/4_two_levels::lem::rectangle). Count each value at each position in the base $\ell$ expansion of the least nonnegative exponent relative to a common generator of the primary group. The chosen field suffices even for $s=\ell^2$.

**Proof.**

1. **Degrees.** Both $u$ and $v$ are at most $1+cn$ and at most $an$. Use [rationality](1_cover.md#2_geometry/1_cover::lem::rationality) and [total](2_labels.md#2_geometry/2_labels::lem::total). When $a=2$, the levels are $n$ and $n+1$ and the extension degree over $K$ is $\ell$.

2. **Sums.** Compare these counts among rows and among columns. If none varies, the common row count equals the common column count by counting all entries. Thus in each matrix all row and column sums agree in the group. The products $\prod_i f_i$ and $\prod_j g_j$ are constants by their divisors. Consequently the column sums of $A$ and row sums of $C$ are zero. All row and column sums of both matrices therefore vanish.

   Apply [reciprocity](3_pairing.md#2_geometry/3_pairing::lem::reciprocity) to $f_i,g_j$. It gives

   $$
   s A_{ij}-\sum_l A_{il}=s C_{ij}-\sum_h C_{hj},\qquad sZ_{ij}=0.
   $$

3. **Diagonal.** If the diagonal is constant, [rectangle](#2_geometry/4_two_levels::lem::rectangle) gives $r_i+t_i=C_0$ independent of $i$. Since $s\gamma=0$, one has $sC_0=0$. Now

   $$
   Z_{ij}+Z_{ji}=2\gamma\delta_{ij}+2C_0.
   $$

   Summing in $j$ gives $0=2\gamma$, impossible at an odd prime. Thus some unary test is nonconstant and selects a proper subset of roots. $\blacksquare$
