---
namespace: 2_geometry/1_cover
imports:
  - ../1_arithmetic/3_reduction.md
---

# A cyclic cover of the line

Let $P$ be a split query<sup>[query](../1_arithmetic/3_reduction.md#1_arithmetic/3_reduction::def::query)</sup> of odd size $s$ with $p\nmid s$. This module uses the branch points and the lattice at infinity of [OpenAI](../references.md#references::ref::OpenAI). Indexing the roots is a convention for the proof.

<a id="2_geometry/1_cover::def::cover"></a>`def::cover` << [1_arithmetic/3_reduction::def::query](../1_arithmetic/3_reduction.md#1_arithmetic/3_reduction::def::query)

**Definition (Cover and actions).**
Take an odd prime $\ell\mid s$, put $a=v_\ell(s)$ and $K=F(\zeta)$ for a primitive $\ell$th root $\zeta$. Let $\pi$ be the map to the $X$-line on the smooth projective model of

$$
Y^\ell=P(X)=\prod_{i=1}^s(X-x_i).
$$

Write $P_i=(x_i,0)$ and let $\infty_j$ be the point with $Y/X^{s/\ell}=\zeta^j$ at infinity, $0\le j<\ell$. Put $R=\sum_iP_i$ and $I=\sum_j\infty_j$. On points $\sigma$ multiplies $Y$ by $\zeta$, on functions it substitutes $\zeta^{-1}Y$ for $Y$. Write

$$
\lambda=1-\sigma,\qquad \nu=\sum_{j=0}^{\ell-1}\sigma^j,\qquad
\eta=(\sigma-1)\infty_0.
$$

Group ring elements act additively on divisors and multiplicatively on nonzero functions. Thus $\lambda h=h/(\sigma h)$. Let $J$ denote the degree zero divisor class group over an algebraic closure, and let $\Lambda$ consist of the integral divisors of degree zero supported at infinity. Brackets denote divisor classes.

---

<a id="2_geometry/1_cover::lem::local"></a>`lem::local` << [def::cover](#2_geometry/1_cover::def::cover)

**Lemma (Local parameters and degrees).**
The cover is cyclic of degree $\ell$ with genus $(\ell-1)(s-2)/2$. The affine ring $\mathcal O=K[X,Y]/(Y^\ell-P)$ is Dedekind, also after any field extension. At $P_i$ the parameter is $Y$, at $\infty_j$ it is $z=1/X$, and at every other geometric point $Q$ it is $X-X(Q)$. One has

$$
\operatorname{div}Y=R-(s/\ell)I,\qquad
\operatorname{div}(X-x_i)=\ell P_i-I .
$$

**Proof.**

Eisenstein at a simple root gives geometric irreducibility. The affine equation is smooth since $\ell$ is invertible and $P$ has simple roots. At infinity the equation for $Yz^{s/\ell}$ has $\ell$ simple roots at $z=0$. These charts give the parameters and divisors. The only ramification is tame, of index $\ell$ at each $P_i$. Riemann–Hurwitz<sup>[Curves](../references.md#references::ref::Curves)</sup> gives $2g-2=-2\ell+s(\ell-1)$. $\blacksquare$

---

<a id="2_geometry/1_cover::lem::division"></a>`lem::division` << [def::cover](#2_geometry/1_cover::def::cover)

**Lemma (Actions on the two groups).**
The operator $\lambda$ is surjective on $J$ and injective on $\Lambda$. With

$$
B=\prod_{i=1}^{\ell-1}(1+\sigma+\cdots+\sigma^{i-1})
$$

one has $\lambda^{\ell-1} B=\ell-\nu$ in the integral group ring. On both groups $\nu=0$ and $B$ is a unit. In $\Lambda$ the element $s\eta$ is divisible by exactly $a(\ell-1)$ powers of $\lambda$.

**Proof.**

The group ring identity follows by evaluation at the complex $\ell$th roots of unity, including one. On divisors the orbit sum is pullback after pushforward, hence is trivial on degree zero classes since the base is a line. On $\Lambda$ it vanishes by degree. Both groups are thus modules over the cyclotomic ring with the abstract root of unity acting as $\sigma$. Each factor of $B$ is a unit there, since the numerator and denominator of $(1-\sigma^i)/(1-\sigma)$ have the same norm.

The group $\Lambda$ is free of rank one over this ring with generator $\eta$, as the successive differences of the infinity points generate it and both ranks over $\mathbb Z$ are $\ell-1$. Its quotient by $\lambda$ has order $\ell$. This gives the valuation statement. On the Jacobian<sup>[Abelian_varieties](../references.md#references::ref::Abelian_varieties)</sup> multiplication by $\ell$ is surjective since it has invertible differential and closed image of full dimension. The group ring identity gives surjectivity of $\lambda$. $\blacksquare$

---

<a id="2_geometry/1_cover::def::chain"></a>`def::chain` << [def::cover](#2_geometry/1_cover::def::cover)

**Definition (Successive preimages).**
A chain of length $d_0$ at $i$ consists of degree zero divisors $D_i(t)$ with

$$
[D_i(1)]=[P_i-\infty_0],\qquad
\lambda[D_i(t+1)]=[D_i(t)]\quad(1\le t<d_0).
$$

The initial class has image $[\eta]$ under $\lambda$.

---

<a id="2_geometry/1_cover::lem::rationality"></a>`lem::rationality` << [def::cover](#2_geometry/1_cover::def::cover), [def::chain](#2_geometry/1_cover::def::chain)

**Lemma (Field of definition).**
If $d_0\le1+c(\ell-1)$ for an integer $c\ge0$, every class in such a chain is rational over the degree $\ell^c$ extension of $K$ and has a divisor representative over it. Any choice of preimages can be continued up to this length.

**Proof.**

1. **Kernel.** If $\lambda[D]=0$, write $\lambda D=\operatorname{div}h$. The norm of $h$ is constant. Over the algebraic closure scale to norm one and use cyclic Hilbert 90 to write $h=v/(\sigma v)$. Then $D-\operatorname{div}v$ is invariant. Each free orbit is a pullback and the remaining points are the $P_i$. A divisor on the line is equivalent to its degree times infinity. This represents the class over $K$.

2. **Frobenius.** Write $\Pi$ for the $K$-Frobenius and $A=\Pi-1$. It commutes with $\lambda$ and maps $J[\lambda^j]$ into $J[\lambda^{j-1}]$ by the first step. If $x=[D_i(t)]$ then $Ax\in J[\lambda^{t-1}]$ since the initial class is rational. In the expansion of $\Pi^{\ell^c}x-x$, powers $A^j$ with $j\ge t$ vanish. We have $t\le1+c(\ell-1)\le\ell^c$ by the binomial theorem. For $1\le j<t$,

   $$
   v_\ell\binom{\ell^c}{j}\ge c-v_\ell(j),\qquad
   j+(\ell-1)\bigl(c-v_\ell(j)\bigr)\ge1+c(\ell-1).
   $$

   The first bound uses $j\binom{\ell^c}{j}=\ell^c\binom{\ell^c-1}{j-1}$ for $j\le\ell^c$. The second uses $j\ge\ell^{v_\ell(j)}\ge1+(\ell-1)v_\ell(j)$. Thus [division](#2_geometry/1_cover::lem::division) kills every term.

3. **Representatives.** For a class fixed by the Frobenius of a finite field $k$, take a divisor $D$ over a finite extension $k'/k$ and let $\tau$ generate its Galois group. A principal divisor defined over $k'$ has a function there. For instance, normalize a defining function by its first nonzero coefficient at $\infty_0$, so that it is fixed by the $k'$-Frobenius.

   Write $D-\tau D=\operatorname{div}h$. Its cyclic norm function is constant in $k^\times$. Scale $h$ to norm one by surjectivity of the norm on finite fields. Cyclic Hilbert 90 gives $h=v/(\tau v)$, and $D-\operatorname{div}v$ descends. Existence of the next geometric class follows from [division](#2_geometry/1_cover::lem::division). $\blacksquare$
