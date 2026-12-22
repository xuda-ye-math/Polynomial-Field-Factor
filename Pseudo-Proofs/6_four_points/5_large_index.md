---
namespace: 6_four_points/5_large_index
imports:
  - ../4_relations/5_estimates.md
  - ../5_sizes/1_rules.md
  - ../5_sizes/6_counts.md
  - 3_directions.md
  - 4_axes.md
---

# A large third index

Take the blocks of [square](3_directions.md#6_four_points/3_directions::lem::square). When the last index is large enough, two of the block equations separate into smaller integer equations. Use the Euclidean operator norm.

<a id="6_four_points/5_large_index::lem::few_sets"></a>`lem::few_sets` << [6_four_points/3_directions::def::block_form](3_directions.md#6_four_points/3_directions::def::block_form)

**Lemma (The number of sets of one index).**
For distinct classes $i,j,k$ with indices $p_i,p_j,p_k$ one has $l_i p_i p_j\le n$. Thus all three counts are at most $n$ divided by the product of the two largest indices.

**Proof.**

Compare one set of class $j$ with all sets of class $i$ at the triple level in [repeated](../5_sizes/1_rules.md#5_sizes/1_rules::lem::repeated), using the bound $n$ from [bessel](../4_relations/5_estimates.md#4_relations/5_estimates::lem::bessel) for two colors. Each term is $T_i T_j/p_k^2=p_i p_j$. For the last assertion use also $l_i T_i\le n$. $\blacksquare$

---

<a id="6_four_points/5_large_index::def::wide"></a>`def::wide` << [6_four_points/3_directions::def::block_form](3_directions.md#6_four_points/3_directions::def::block_form)

**Definition (Size conditions).**
Take the first two indices $p,v$ prime and $d_A=1$. Put $x=\log_n p$, $y=\log_n v$, $z=\log_n Q$ and $\psi=\max(1-x-z,1-y-z)$. Assume

$$
x,y>0.38,\qquad 0\le\psi\le0.032,\qquad z\ge0.51+2\psi .
$$

In particular $z<0.62$ and $x+y-z>0.14$. All three counts are at most $n^\psi$ by [few_sets](#6_four_points/5_large_index::lem::few_sets).

---

<a id="6_four_points/5_large_index::lem::column_rank"></a>`lem::column_rank` << [def::wide](#6_four_points/5_large_index::def::wide)

**Lemma (A three-dimensional image).**
Under [wide](#6_four_points/5_large_index::def::wide), put $Y=VN$ and $Z=WN$. Then

$$
B_C N=-NT,\qquad Y^\top Y=P_C P_B .
$$

In particular $Y$ has column rank three.

**Proof.**

1. **Bounds.** By [square](3_directions.md#6_four_points/3_directions::lem::square) the whole operator has norm $\sqrt n$. By [wide](#6_four_points/5_large_index::def::wide) and the number of sign rows,

   $$
   \|L\|,\|M\|,\|N\|,\|V\|,\|W\|=O(n^{\psi/2}),\quad
   \|X\|\le n^{(1-x-y)/2},\quad \|Y\|,\|Z\|=O(n^\psi).
   $$

   In the block from the three singletons to $C$, divide the square equation by $\sqrt{pv}$ to obtain

   $$
   T N^\top+N^\top B_C=-Q(L^\top V+M^\top W).
   $$

   The left side has norm $O(n^{(1+\psi)/2})=o(Q)$ and integer entries. Thus it vanishes, proving the first assertion.

2. **Column products.** Multiply the $CC$ block of the square on the right by $N$. Using $B_C^2 N=NT^2$ gives

   $$
   Q(p V^\top Y+v W^\top Z)=N(nI+T^2-pvP_C).
   $$

   By $n=2+l_A vQ+l_B pQ+l_C pv$ and $(v+d_B p)Q=1-d_C pv$ from [unique](../5_sizes/6_counts.md#5_sizes/6_counts::lem::unique), the right side is $QN(pP_B+vP_A)$. Thus

   $$
   p(V^\top Y-NP_B)+v(W^\top Z-NP_A)=0 .
   $$

   The two parentheses have integer entries of magnitude $O(n^{3\psi/2})=o(\min(p,v))$. Coprimality forces each to vanish. Multiply the first by $N^\top$ to get the identity. The two Gram matrices are positive definite by [square](3_directions.md#6_four_points/3_directions::lem::square) and commute since both are linear combinations of $I,R$. $\blacksquare$

---

<a id="6_four_points/5_large_index::prop::wide_test"></a>`prop::wide_test` << [def::wide](#6_four_points/5_large_index::def::wide), [6_four_points/3_directions::def::direction](3_directions.md#6_four_points/3_directions::def::direction)

**Proposition (Obstruction from the first class).**
Under [wide](#6_four_points/5_large_index::def::wide) the direction test at $p$ must fail.

**Proof.**

1. **Reducing the cross block.** If the test passes, $l_A=O(n^\psi)=o(p)$, so use [lifted](3_directions.md#6_four_points/3_directions::lem::lifted) to write $B_A=S_A+pD_A$. Divide the $AC$ block equation by $\sqrt{pQ}$ and multiply by $N$. By [column_rank](#6_four_points/5_large_index::lem::column_rank),

   $$
   S_A Y-YT+pD_A Y+v(XZ-LP_C)=0 .
   $$

   Put $\delta=v+d_B p$. By [unique](../5_sizes/6_counts.md#5_sizes/6_counts::lem::unique), $|\delta|=|1-d_C pv|/Q$. Hence

   $$
   |\delta|\ge(pv-1)/Q>n^{0.139},\qquad |\delta|/p\le3n/Q^2 ,
   $$

   using $0<|d_C|\le l_C\le n/(vQ)$ by [few_sets](#6_four_points/5_large_index::lem::few_sets). The norm of $S_A Y-YT$ is $O(n^{2\psi})=o(|\delta|)$.

   Moreover

   $$
   \frac{|\delta|}{p}\|XZ-LP_C\|
     =O\bigl(n^{1-2z+(1-x-y)/2+\psi}\bigr)
     =O\bigl(n^{1/2-z+2\psi}\bigr)=o(1).
   $$

   For the middle bound use $x,y\ge1-z-\psi$ and the norm estimates of [column_rank](#6_four_points/5_large_index::lem::column_rank). In particular $\psi\le1-x-y$ here since $z\ge\max(x,y)$, so $\|LP_C\|=O(n^{3\psi/2})$ also fits. For the last use [wide](#6_four_points/5_large_index::def::wide). Thus after replacing $v$ by $\delta$ modulo $p$, the two terms outside $pD_AY$ have sum of norm $o(p)$. This sum is entrywise divisible by $p$, so it vanishes. Since the first has norm smaller than $|\delta|$, both vanish. In particular $S_A Y=YT$.

2. **The column space.** The square $S_A^2$ is $-(l_A+2)I$ perpendicular to the columns of $L$ by [lifted](3_directions.md#6_four_points/3_directions::lem::lifted). But $S_A^2Y=YT^2$, and $T^2$ has eigenvalues $0,-3$. As $l_A\ge9$, the columns of $Y$ lie in the span of $L$.

   By [column_rank](#6_four_points/5_large_index::lem::column_rank), $Y=LK$ with $K$ invertible. Then $S_A L=-LT$ gives $TK=-KT$. Finally $4l_A\|Y\|^2=O(n^{3\psi})<v$. This contradicts [axes](4_axes.md#6_four_points/4_axes::lem::axes). $\blacksquare$
