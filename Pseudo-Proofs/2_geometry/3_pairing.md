---
namespace: 2_geometry/3_pairing
imports:
  - ../1_arithmetic/5_powers.md
  - 1_cover.md
---

# The pairing at complementary levels

Use the cover<sup>[cover](1_cover.md#2_geometry/1_cover::def::cover)</sup> over a finite extension $k$ of $K$. Put $n=\ell-1$ and recall $B(1)=(\ell-1)!$ with $B$ from [division](1_cover.md#2_geometry/1_cover::lem::division). We pair levels whose sum is $an+1$.

<a id="2_geometry/3_pairing::def::evaluation"></a>`def::evaluation` << [2_geometry/1_cover::def::cover](1_cover.md#2_geometry/1_cover::def::cover), [1_arithmetic/5_powers::def::primary](../1_arithmetic/5_powers.md#1_arithmetic/5_powers::def::primary)

**Definition (Evaluation).**
For a rational function $f\ne0$ let $f[Q]$ be its first nonzero Laurent coefficient in the parameter of [local](1_cover.md#2_geometry/1_cover::lem::local). For a divisor $D$ put $f[D]=\prod_Q f[Q]^{D_Q}$ over geometric points. This value belongs to $k^\times$ for data over $k$. Write $\rho$ for projection of $k^\times$ onto its $\ell$-primary subgroup, written additively. This projection is the identity on that subgroup and kills the prime-to-$\ell$ part. It commutes with finite field extensions. Write $\beta=\rho(\zeta)$.

---

<a id="2_geometry/3_pairing::lem::reciprocity"></a>`lem::reciprocity` << [2_geometry/1_cover::def::cover](1_cover.md#2_geometry/1_cover::def::cover), [def::evaluation](#2_geometry/3_pairing::def::evaluation)

**Lemma (Reciprocity up to signs).**
For nonzero functions $f,g$ one has

$$
\rho\bigl(f[\operatorname{div}g]\bigr)=\rho\bigl(g[\operatorname{div}f]\bigr).
$$

**Proof.**

Work over a splitting field and ignore signs, which have trivial projection. Constants give the assertion by degree. For nonconstant $f$ use the finite map with coordinate $T=f$ and put $N(T)=\operatorname{Norm}(g)$. Its divisor is the pushforward of $\operatorname{div}g$.

At a point above zero write $T=c u^e+\cdots$, $g=d u^m+\cdots$ with local parameter $u$. The local contribution to the leading coefficient of $N$ is $d^e c^{-m}$ up to sign. Indeed the norm of a unit has residue its residue to power $e$, and the norm of $u$ has leading term $\pm T/c$ by the constant coefficient of the degree $e$ Weierstrass polynomial for $T(u)-T$. The statement also holds for negative $m$ by division. At infinity apply the rule to $1/T$.

Factoring $N(T)$ into powers of linear factors shows that its first coefficient at zero divided by its first coefficient at infinity is, up to sign, $\prod_{f(Q)\ne0,\infty} f(Q)^{\operatorname{ord}_Q g}$. The two local rules express the same ratio as $g[\operatorname{div}f]$ divided by the factors of $f[\operatorname{div}g]$ over zero and infinity. This proves the formula. $\blacksquare$

---

<a id="2_geometry/3_pairing::def::bracket"></a>`def::bracket` << [2_geometry/1_cover::def::cover](1_cover.md#2_geometry/1_cover::def::cover), [def::evaluation](#2_geometry/3_pairing::def::evaluation)

**Definition (Pairing of torsion classes).**
When $m$ kills the degree zero classes represented by $D,E$, take $\operatorname{div}f=mD$ and $\operatorname{div}g=mE$ and set

$$
\langle D,E\rangle_m=\rho(f[E])-\rho(g[D]).
$$

---

<a id="2_geometry/3_pairing::lem::pairing_rules"></a>`lem::pairing_rules` << [2_geometry/1_cover::def::cover](1_cover.md#2_geometry/1_cover::def::cover), [def::evaluation](#2_geometry/3_pairing::def::evaluation), [def::bracket](#2_geometry/3_pairing::def::bracket)

**Lemma (Pairing identities).**
The pairing depends only on the classes and is biadditive. It is invariant under applying $\sigma$ to both arguments. For $m=uv$ killing both classes, if $u$ kills $[D]$ then

$$
\langle D,E\rangle_m=\langle D,vE\rangle_u.
$$

The corresponding identity holds with the roles reversed. If $u$ kills both, $\langle D,E\rangle_m=v\langle D,E\rangle_u$.

**Proof.**

Constants disappear on degree zero divisors. Replacing $D$ by $D+\operatorname{div}h$ replaces $f$ by $fh^m$, and [reciprocity](#2_geometry/3_pairing::lem::reciprocity) cancels the change. The second argument follows by skew symmetry. Products of defining functions give biadditivity. Under a change of parameter the two local correction exponents are equal to $m D_Q E_Q$. This proves invariance under $\sigma$. For the identity choose $f$ to be the $v$th power of a function with divisor $uD$ and keep $g$. Biadditivity gives the last assertion. $\blacksquare$

---

<a id="2_geometry/3_pairing::lem::branch_pairing"></a>`lem::branch_pairing` << [2_geometry/1_cover::def::cover](1_cover.md#2_geometry/1_cover::def::cover), [2_geometry/1_cover::def::chain](1_cover.md#2_geometry/1_cover::def::chain), [def::evaluation](#2_geometry/3_pairing::def::evaluation), [def::bracket](#2_geometry/3_pairing::def::bracket)

**Lemma (A branch difference).**
Let $D_i(n)$ come from chains of length $n$ and write $Z=D_i(n)-D_h(n)$. Then

$$
\langle Z,P_j-P_{j'}\rangle_\ell
 =-B(1)\beta\bigl(\delta_{ij}-\delta_{hj}-\delta_{ij'}+\delta_{hj'}\bigr),
$$

where $\delta_{ij}$ is the Kronecker delta.

**Proof.**

Choose a representative $Z$ away from all branch points. Such a representative follows by Riemann–Roch<sup>[Curves](../references.md#references::ref::Curves)</sup>, allowing a sufficiently large common pole at infinity and prescribing a nonvanishing leading term at each branch. Since $\lambda^{n-1}[Z]=[P_i-P_h]$, write

$$
\lambda^{n-1} Z=P_i-P_h+\operatorname{div}v.
$$

Thus $\operatorname{ord}_{P_j}v=-\delta_{ij}+\delta_{hj}$, and $\lambda v$ takes the value $\zeta^{-\delta_{ij}+\delta_{hj}}$ there. Choose on the line a function $G$ with divisor $\pi_* Z$. The pullback of this divisor is $\nu Z$. By [division](1_cover.md#2_geometry/1_cover::lem::division), functions for the two arguments are

$$
f=G\cdot B(\lambda v),\qquad g=(X-x_j)/(X-x_{j'}).
$$

Indeed $\lambda(P_i-P_h)=0$, and $\operatorname{div} f=\nu Z+B\lambda^n Z=\ell Z$. By factoring $G$ on the line, $G(x_j)/G(x_{j'})=g[Z]$. These factors cancel. At the branch points $B$ multiplies exponents by $B(1)$, giving the formula. $\blacksquare$
