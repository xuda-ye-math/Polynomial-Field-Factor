---
namespace: 10_signs/3_plane
imports:
  - 1_equations.md
  - 2_columns.md
---

# The case of a plane

The first lemma uses [sign_data](1_equations.md#10_signs/1_equations::def::sign_data) to lift the quadratic count equation from the actual point to an identity. The second takes this identity as input under the weaker conditions of [signed_classes](1_equations.md#10_signs/1_equations::def::signed_classes).

<a id="10_signs/3_plane::lem::plane"></a>`lem::plane` << [10_signs/1_equations::def::sign_data](1_equations.md#10_signs/1_equations::def::sign_data), [10_signs/1_equations::def::pencil](1_equations.md#10_signs/1_equations::def::pencil), [10_signs/2_columns::def::scales](2_columns.md#10_signs/2_columns::def::scales)

**Lemma (Square identity).**
Assume the gaps of [sign_data](1_equations.md#10_signs/1_equations::def::sign_data). If $\dim\mathcal L=2$, then $\eta=1$, and for some nonzero rational numbers $\rho,\sigma$ of the same sign,

$$
C=\rho^2 A+\sigma^2 B,\qquad w=\rho A-\sigma B,\qquad
s=(\rho+\sigma)^2 .
$$

**Proof.**

1. **Minors.** Take the equation of [small_equation](2_columns.md#10_signs/2_columns::lem::small_equation) and an independent equation. Since $A,B$ are independent by [columns](2_columns.md#10_signs/2_columns::lem::columns), the minor on $C,w$ is nonzero. With its absolute value $d$ as denominator, write

   $$
   C=(a_1 A+b_1 B)/d,\qquad w=(a_2 A-b_2 B)/d .
   $$

   All four numerators are nonzero by pairwise independence. In the notation of [scales](2_columns.md#10_signs/2_columns::def::scales), the general bounds give $d,|b_1|,|b_2|\ll H^2$ and $|a_1|,|a_2|\ll M_0 H$. By [small_equation](2_columns.md#10_signs/2_columns::lem::small_equation) and Cramer's rule,

   $$
   |db_1-b_2^2|\ll R^2 T_1 S\le n^{4-3x-3y-2z}=o(n^x).
   $$

   Indeed $(pv)^2(pQ)(vQ)=pv(pvQ)^2$ and $pv\ge n^u$. All first and second minors are $o(n^x)$ by [columns](2_columns.md#10_signs/2_columns::lem::columns).

2. **Two reductions.** The integral quadratic form

   $$
   d(B+\eta A)(a_1 A+b_1 B)-sd^2 AB-(a_2 A-b_2 B)^2
   $$

   vanishes at $(p,v)$ by [sign_data](1_equations.md#10_signs/1_equations::def::sign_data). Modulo $p$ this gives $db_1=b_2^2$ by the preceding bound. Since $a_2p=d+b_2v$ and $d<p$, it follows that $d\mid a_2^2$. Reducing modulo $v$ now gives $v\mid\eta a_1-a_2^2/d$. We have

   $$
   a_2^2/d\le 2d/p^2+2|b_1|v^2/p^2=o(v)
   $$

   because $v\le c\le n/b=n^{1-y}$ in every ordering of the three primes. Here $bc$ is a set size and $p\ge n^x$. Thus $H^2v/p^2\ll n^{3-x-3u}=o(1)$. Thus the second pure coefficient vanishes too, and so must the mixed coefficient.

3. **Signs.** Put $\rho=a_2/d$, $\sigma=b_2/d$. The coefficient identities give

   $$
   a_1/d=\eta\rho^2,\qquad b_1/d=\sigma^2,\qquad
   s=\eta(\rho^2+\sigma^2)+2\rho\sigma .
   $$

   Positivity of $s$ excludes $\eta=-1$. Since $a_2 p-b_2 v=d<\min(p,v)$ the two rational numbers have the same sign. $\blacksquare$

---

<a id="10_signs/3_plane::lem::plane_counts"></a>`lem::plane_counts` << [10_signs/1_equations::def::pencil](1_equations.md#10_signs/1_equations::def::pencil)

**Lemma (Consequences on a plane).**
Suppose $\dim\mathcal L=2$, $\eta=1$ and the identities of [plane](#10_signs/3_plane::lem::plane) hold on $\mathcal L$ for nonzero $\rho,\sigma$ of the same sign. Then $l=j$, $h=3$, $s=1$ and $D=E=0$.

**Proof.**

1. **Column lengths.** In the first two expressions of [pencil](1_equations.md#10_signs/1_equations::def::pencil) substitute the identities and take the coefficients of $A$ and of $B$, respectively. Thus

   $$
   D^2+\rho T_A+\rho^2 K_A=0,\qquad
   E^2-\sigma T_B+\sigma^2 K_B=0 .
   $$

   Put $D_1=S_A+D/\rho$ and $E_1=S_B-E/\sigma$. Completing the squares by [equations](1_equations.md#10_signs/1_equations::lem::equations) gives

   $$
   D_1D_1^\top+VV^\top=(j+2)I,\qquad
   E_1E_1^\top+WW^\top=(l+2)I .
   $$

   Since every entry of $V,W$ is odd, their squared column lengths give $l\le j+2$ and $j\le l+2$. As $l,j\equiv1\bmod4$, equality $l=j$ follows. All entries of $V,W$ are signs since one entry of magnitude at least three adds at least eight.

2. **A singular Gram matrix.** Now $(l+2)I-V^\top V$ is positive semidefinite and singular. Indeed $D_1$ is skew of odd order, so $VV^\top$ has eigenvalue $l+2$. The diagonal of the singular matrix is two and the off-diagonal entries are odd, hence $\pm1$. Regard it as a Gram matrix.

   If $h\ge4$, no three vectors can have negative product of their three pairwise inner products. Otherwise changing signs gives inner products all $-1$. Their sum then has squared norm zero, yet its inner product with a fourth vector is odd. With all products positive, make the first row positive by changes of sign. Every off-diagonal entry is then one and the matrix is positive definite, impossible.

3. **Even entries.** Thus $3s\le h\le3$. We get $s=1$ and $|\rho|,|\sigma|<1$ by $s=(\rho+\sigma)^2$. Each row of $D_1$ has squared length $l-1$. Each off-diagonal entry has magnitude at least one, with equality only if the corresponding even entry of $D$ is zero. Thus $D=0$ and likewise $E=0$. $\blacksquare$
