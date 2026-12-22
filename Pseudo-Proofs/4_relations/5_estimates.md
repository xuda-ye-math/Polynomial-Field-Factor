---
namespace: 4_relations/5_estimates
imports:
  - 1_prime.md
  - 4_triples.md
---

# Size estimates

Whenever the endpoints of two edges are fixed, a third point can be counted by the color of either edge. These counts enter the argument both over the integers and modulo prime divisors of the row sizes.

<a id="4_relations/5_estimates::def::counts"></a>`def::counts` << [4_relations/4_triples::def::triples](4_triples.md#4_relations/4_triples::def::triples)

**Definition (Neighborhood counts).**
For nonidentity global colors $a,b,j$ let

$$
q_j(a,b)=|\{z\in Y_b(x):(y,z)\in E_j\}|,\qquad (x,y)\in E_a .
$$

Coherence makes the count constant. It is also the coefficient of $A_j$ in $A_a^\top A_b$, by counting triples over $E_a$ and over $E_j$, both of size $nk$. The diagonal coefficient is $k$ if $a=b$ and zero otherwise.

---

<a id="4_relations/5_estimates::lem::deviation"></a>`lem::deviation` << [def::counts](#4_relations/5_estimates::def::counts)

**Lemma (Uniform estimate).**
For all choices of these colors,

$$
|q_j(a,b)-k^2/n|\le\sqrt n.
$$

In particular if $m=2$ then $q_j(a,a)=(k-1)/2$ for both $j$.

**Proof.**

Project the columns of $A_b$ perpendicular to the constants. Multiplication on the left by $A_a^\top$ gives $A_a^\top A_b-(k^2/n)J$. By [mixing](1_prime.md#4_relations/1_prime::lem::mixing) its Frobenius norm is at most $\sqrt n\sqrt{nk}$. Each coefficient occurs $nk$ times. For $m=2$ the two internal counts are equal by transposition and their sum is $k-1$. $\blacksquare$

---

<a id="4_relations/5_estimates::lem::bessel"></a>`lem::bessel` << [4_relations/1_prime::def::scheme](1_prime.md#4_relations/1_prime::def::scheme)

**Lemma (Simultaneous bounds from disjoint rows).**
Let $V,V_1,\ldots,V_h$ be disjoint sets of odd sizes $s,t_1,\ldots,t_h$ in an oriented homogeneous configuration of odd prime size $n$. Suppose each color restricts to constant row and column sums on each $V\times V_i$. Put $g_i=\gcd(s,t_i)$. Then

$$
\sum_i \frac{s t_i}{g_i^2}\le
\begin{cases}
n & (m=2),\\
2(n-k) & \text{in general}.
\end{cases}
$$

For a single color the density on $V\times V_i$ is a multiple of $1/g_i$ and differs from $k/n$ by at most $\sqrt{n/(s t_i)}$ for a nonidentity color.

**Proof.**

The denominator divides both sizes by the two constant sums. The last assertion follows from [mixing](1_prime.md#4_relations/1_prime::lem::mixing). For every pair of transposed colors choose one representative $a$ and consider

$$
H=\sum_{\{a,a^*\}}\epsilon_a(A_a-A_a^\top),\qquad \epsilon_a=\pm1 .
$$

Each entry between the two disjoint sets is $1$ or $-1$. The positive proportion has denominator dividing the odd number $g_i$, so the absolute sum on the product is at least $st_i/g_i$. Put $z=\mathbf1_V-(s/n)\mathbf1$. Since $H$ kills constants, Bessel's inequality on the orthonormal indicators of the $V_i$ gives

$$
\sum_i\frac{s^2 t_i}{g_i^2}\le\|Hz\|^2.
$$

Average over independent signs. The mean on the right is bounded by $2\sum_a\|A_a z\|^2=2(n-k)\|z\|^2$ with the sum over all nonidentity colors by [mixing](1_prime.md#4_relations/1_prime::lem::mixing). When $m=2$, writing $A$ for one of the two matrices, $A+A^\top=J-I$ and $2A^\top A=(n-k)I+(k-1)J$. Hence $H^\top H=n I-J$. Use $\|z\|^2\le s$ and divide by $s$. $\blacksquare$

---

<a id="4_relations/5_estimates::lem::rows"></a>`lem::rows` << [4_relations/1_prime::def::configuration](1_prime.md#4_relations/1_prime::def::configuration), [4_relations/4_triples::def::triples](4_triples.md#4_relations/4_triples::def::triples)

**Lemma (Rows at one source).**
At any coherent refinement containing all global restrictions, disjoint rows with the same source satisfy the regularity hypothesis of [bessel](#4_relations/5_estimates::lem::bessel). This applies with $x$ fixed to rows $R(x,y)$, and with $(x,y)$ fixed to rows in a coherent refinement of several such sets.

**Proof.**

For rows of colors $R,T$ at a point $v$, fix $w$ in the first row. The number of points in the second row joined from $w$ by a prescribed global color is the entry at $(v,w)$ of the product of $T$ with the transpose of the restriction of that color. It is constant on $R$. Reverse the roles and transpose to obtain the other degree. $\blacksquare$

---

<a id="4_relations/5_estimates::lem::prime_valency"></a>`lem::prime_valency` << [4_relations/4_triples::def::triples](4_triples.md#4_relations/4_triples::def::triples), [4_relations/4_triples::def::matching](4_triples.md#4_relations/4_triples::def::matching), [def::counts](#4_relations/5_estimates::def::counts)

**Lemma (Small internal relation).**
Assume the conditions of [upkeep](4_triples.md#4_relations/4_triples::lem::upkeep) and [matching_blocks](4_triples.md#4_relations/4_triples::lem::matching_blocks) and suppose $k$ is prime. Let $t$ denote the common internal nonidentity valency in any fixed $Y_a(x)$. If $t>2\sqrt n$, then $t\le k^{3/4}$ and $t$ has at least three distinct prime factors.

**Proof.**

1. **Congruences.** The common $t$ exists by [prime_order](1_prime.md#4_relations/1_prime::prop::prime_order) and exceeds one by uniqueness of matchings. For any $b\ne a$ take disjoint unions of colors from $Y_a$ to $Y_b$ of degrees $u_i$. Their matrices $R_i$ have both sums $u_i$. Comparing diagonal and row sums in $R_i R_j^\top$ gives

   $$
   t\mid u_i(u_i-1),\qquad t\mid u_i u_j\quad(i\ne j).
   $$

   If $m=2$, then $t\mid(k-1)/2$ by [deviation](#4_relations/5_estimates::lem::deviation). For $(x,y)\in E_a$ there are $(k+1)/2$ completions with $(y,z),(z,x)\in E_a$. The corresponding triple colors occur in orbits of length three under rotation, with equal degrees within each orbit. The two congruences imply that each degree is divisible by $t$. This gives $t\mid(k+1)/2$, impossible.

2. **Large internal degree.** Suppose $m\ge4$ and $t>2\sqrt n$. The $q_j(a,a)$ are multiples of $t$, so [deviation](#4_relations/5_estimates::lem::deviation) makes them equal to $\lambda=(k-1)/m$. Consequently

   $$
   A_a A_a^\top=A_a^\top A_a=(k-\lambda)I+\lambda J.
   $$

   For $b\ne a$ set $D^b_j=q_j(a,b)-\lambda$. Then

   $$
   \sum_j D^b_j=1,\qquad
   \|D^b\|^2=k-2\lambda=1+(m-2)\lambda,\qquad
   \langle D^b,D^c\rangle=-\lambda\quad(b\ne c,\ c\ne a).
   $$

   Indeed the uncentered inner product is $\operatorname{tr}(A_b^\top A_a A_a^\top A_c)/(nk)$, equal to $(k-\lambda)\mathbf1_{b=c}+k\lambda$. Subtract $\lambda$ from each coordinate and use $k=m\lambda+1$.

3. **Support.** For any maximal prime power dividing $t$, each $D^b_j$ is zero or one modulo that power by step 1 and $t\mid\lambda$. Exactly one is one, by the product congruence and the sum. Every nonzero coordinate has absolute value at most $\sqrt k<t$ and hence needs such a power of its own. If $h$ coordinates are nonzero,

   $$
   t^{h-1}\le\prod_{D^b_j\ne0}|D^b_j|\le k^{h/2}.
   $$

   For $h\ge3$ we obtain $t\le k^{h/(2h-2)}\le k^{3/4}$ and at least $h$ distinct prime factors. The first two moments force $h\ge2$.

   If two different vectors have support size two, their nonzero entries are $u,1-u$ with the same $u\ge2$ and $2u(u-1)=(m-2)\lambda$. For $m=4$ this gives $k=(2u-1)^2$. For $m\ge6$ a negative inner product has magnitude at least $u(u-1)>\lambda$. Both are impossible. There are at least two vectors available. $\blacksquare$
