---
namespace: 10_signs/1_equations
imports:
  - ../5_sizes/6_counts.md
  - ../5_sizes/7_moments.md
  - ../6_four_points/3_directions.md
  - ../6_four_points/5_large_index.md
  - ../8_prime_indices/1_parameters.md
---

# Two classes with known direction sums

Assume three prime indices and two global colors. We use the signs of the direction sums for two classes at once. In the notation of [block_form](../6_four_points/3_directions.md#6_four_points/3_directions::def::block_form) we may reorder the primes while keeping $x<y<z$ for their ordered logarithms, and $u=x+y$.

<a id="10_signs/1_equations::def::signed_classes"></a>`def::signed_classes` << [6_four_points/3_directions::def::block_form](../6_four_points/3_directions.md#6_four_points/3_directions::def::block_form), [8_prime_indices/1_parameters::def::main](../8_prime_indices/1_parameters.md#8_prime_indices/1_parameters::def::main), [6_four_points/3_directions::def::direction](../6_four_points/3_directions.md#6_four_points/3_directions::def::direction)

**Definition (Hypotheses for the two classes).**
Order the primes $p,v,Q$ so that

$$
p<v,\qquad d_A=1,\quad d_B=\eta\in\{1,-1\},\quad d_C=-s<0 .
$$

Write $l=l_A$, $j=l_B$, $h=l_C$. Require $j=3$ when $\eta=-1$. For both classes $A,B$ require the direction sums between distinct sets of that class to be $\pm1$ modulo its index. Assume $x>0.38$ and $n^{2-2u}=o(n^x)$.

In particular $1=(v+\eta p)Q-spv$ by [unique](../5_sizes/6_counts.md#5_sizes/6_counts::lem::unique). By [parity](../5_sizes/7_moments.md#5_sizes/7_moments::lem::parity), $l\ge9$, $h\ge3s$ and, for $\eta=1$, $j\ge9$ and $l\equiv j\equiv1\bmod4$.

---

<a id="10_signs/1_equations::def::sign_data"></a>`def::sign_data` << [def::signed_classes](#10_signs/1_equations::def::signed_classes)

**Definition (Gaps for using minors).**
In addition to the conditions of [signed_classes](#10_signs/1_equations::def::signed_classes), suppose that for some fixed $\delta>0$,

$$
x>0.4,\qquad 3x+2u\ge3+\delta,\qquad x+3u\ge3+\delta,\qquad
4x+3y+2z\ge4+\delta .
$$

These inequalities already imply $2-2u-x\le2x-1-\delta\le-\delta$. The next block calculations will also apply when other information is available in place of these gaps.

---

<a id="10_signs/1_equations::def::pencil"></a>`def::pencil` << [def::signed_classes](#10_signs/1_equations::def::signed_classes)

**Definition (Block coefficients).**
Write $B_A=S_A+pD$ and $B_B=S_B+vE$ with $S_A,S_B$ skew and each off-diagonal entry equal to the unique sign in the corresponding residue class. Use $L,M,N,X,V,W$ of [square](../6_four_points/3_directions.md#6_four_points/3_directions::lem::square). Put $G_A=LL^\top$, $G_B=MM^\top$ and

$$
\begin{aligned}
T_A&=S_AD+DS_A,& T_B&=S_BE+ES_B,\\
K_A&=(j-\eta l)I+\eta G_A-VV^\top,&
K_B&=(l-\eta j)I+\eta G_B-WW^\top,\\
M_A&=(h+sl)I-sG_A,&
M_B&=(h+\eta sj)I-\eta sG_B,\\
J_A&=M_A-XX^\top,& J_B&=M_B-X^\top X,\\
T_X&=S_AX+XS_B,& Q_X&=LM^\top+VW^\top .
\end{aligned}
$$

Let $\mathcal L\subset\mathbb Q^4$ be the common kernel of the individual entries of the following three matrix expressions in $w,A,B,C$.

$$
\begin{aligned}
 w T_A+A D^2+B J_A+C K_A,\qquad
 w T_B+A J_B+B E^2+C K_B,\\
 w T_X+A DX+B XE-C Q_X .
\end{aligned}
$$

We also use $w,A,B,C$ for the coordinate forms restricted to $\mathcal L$.

---

<a id="10_signs/1_equations::lem::equations"></a>`lem::equations` << [def::pencil](#10_signs/1_equations::def::pencil)

**Lemma (The actual point and spectra).**
The vector $(1,p,v,Q)$ belongs to $\mathcal L$. The matrices $D,E$ are even integral and skew. We have

$$
S_A^2=G_A-(l+2)I,\qquad S_B^2=\eta G_B-(\eta j+2)I .
$$

On the column spaces of $L,M$ the respective spectra of these squares are $0,-3,-3$. On the orthogonal complements the matrices are scalar. Both $M_A,M_B$ are positive definite.

**Proof.**

All three counts are at most $n^{1-u}=o(n^x)$ by [few_sets](../6_four_points/5_large_index.md#6_four_points/5_large_index::lem::few_sets). Use [lifted](../6_four_points/3_directions.md#6_four_points/3_directions::lem::lifted). When $\eta=-1$, the same reduction of the $BB$ block uses $pQ\equiv-1\bmod v$ and $n\equiv2-j\bmod v$. It gives exactly the stated square by lifting bounded entries.

The nonzero spectra of $G_A,G_B$ are those of $P_A,P_B$ in [square](../6_four_points/3_directions.md#6_four_points/3_directions::lem::square), respectively $l+2,l-1,l-1$ and $j+2\eta,j-\eta,j-\eta$. These give the square spectra. The smallest eigenvalue of each of $M_A,M_B$ on the column spaces is $h-2s\ge s$. For $\eta=-1$ the second column space has dimension $j=3$, and all other complementary eigenvalues are positive.

For the first expression in [pencil](#10_signs/1_equations::def::pencil) use the $AA$ block of $\mathcal F^2+nI$ from [square](../6_four_points/3_directions.md#6_four_points/3_directions::lem::square). Substitute $S_A^2$ and $n=2+lvQ+jpQ+hpv$ and use $vQ-1=spv-\eta pQ$. After division by $p$ one gets the expression at $(1,p,v,Q)$. In the $BB$ block use $pQ-\eta=\eta(spv-vQ)$ and divide by $v$. In the $AB$ block divide by $\sqrt{pv}$. This gives the other two expressions. $\blacksquare$

---

<a id="10_signs/1_equations::lem::image_test"></a>`lem::image_test` << [def::pencil](#10_signs/1_equations::def::pencil)

**Lemma (Intertwining the two squares).**
Suppose $S_A^2 X=XS_B^2$.

1. When $l\ne j$, the image of $X$ lies in the column space of $L$, and the image of $X^\top$ in that of $M$.
2. When $\eta=-1$, $XX^\top\preceq M_A$ and $l\ge h$ cannot hold together.

**Proof.**

1. **Common spectrum.** Use [equations](#10_signs/1_equations::lem::equations). If $l\ne j$, the only common eigenvalues are $0,-3$.

2. **The three columns.** Here $j=3$, so $l\ne j$. Taking the trace on the column space of $L$ and using odd entries gives

   $$
   3l\le\|X\|_{\mathrm F}^2\le3(h+sl)-3sl=3h .
   $$

   Thus $l=h$ and every entry of $X$ is a sign. The compression of $M_A-XX^\top$ to those three dimensions vanishes by positivity and zero trace. Hence $X$ has rank three and $X^\top X$ has eigenvalues $l-2s,l+s,l+s$.

   All four sign rows of the form $(1,\pm1,\pm1)$ occur in $L$ by [parity](../5_sizes/7_moments.md#5_sizes/7_moments::lem::parity). If $Lw$ has entries $\pm1$, expanding the four equations $(w_1\pm w_2\pm w_3)^2=1$ gives $w_i w_j=0$ for $i\ne j$. Thus $X=L O$ with $O$ a signed permutation matrix by rank three. But $X^\top X$ then has spectrum $l+2,l-1,l-1$, a contradiction. $\blacksquare$
