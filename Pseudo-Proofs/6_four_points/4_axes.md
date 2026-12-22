---
namespace: 6_four_points/4_axes
imports:
  - ../4_relations/4_triples.md
  - ../5_sizes/7_moments.md
  - 3_directions.md
---

# A sum over two positions

Use the three classes of [block_form](3_directions.md#6_four_points/3_directions::def::block_form). The same tournament acts independently on the first and the third coordinates of an ordered triple. This commutation imposes a restriction on the block $V$ of [square](3_directions.md#6_four_points/3_directions::lem::square).

<a id="6_four_points/4_axes::lem::axes"></a>`lem::axes` << [6_four_points/3_directions::def::block_form](3_directions.md#6_four_points/3_directions::def::block_form)

**Lemma (Two coordinate sums).**
Suppose $d_A=1$ and $B_C N=-NT$. Put $Y=V N$. It is impossible to have all of the conditions

$$
Y=L K,\qquad K\text{ an invertible }3\times3\text{ matrix},\qquad
TK=-KT,\qquad 4l_A\|Y\|^2<v ,
$$

where the norm is the Euclidean operator norm.

**Proof.**

1. **Three parameters.** Put $D=\operatorname{diag}(1,-1,1)$. The equation with $T$ gives

   $$
   K=D\begin{pmatrix}a&b&c\\b&c&a\\c&a&b\end{pmatrix}D .
   $$

   Indeed these matrices anticommute with $T$. The solution space has dimension three, since $K$ commutes with $T^2$, is scalar on the kernel and anticommutes with a quarter-turn on the perpendicular plane.

   By [parity](../5_sizes/7_moments.md#5_sizes/7_moments::lem::parity) and $d_A=1$ the matrix $L$ has all four sign rows and $l_A\ge9$. Each entry of $Y=VN$ is odd since $l_C$ is odd. Subtracting two rows of $Y$ whose rows in $L$ differ only in position two shows that $a,b,c$ are integers. For columns $j,j'$,

   $$
   Y_{ij}-Y_{ij'}\equiv\sum_h(N_{hj}-N_{hj'})\pmod4
   $$

   since every $V_{ih}$ is odd. Taking the same difference of two rows shows the entries in row two of $K$ have the same parity. Thus all entries of $K$ are odd, since $Y$ is odd.

2. **Commutation.** On functions of ordered triples $(x,y,z)$ in the original point set use

   $$
   (H_x f)(x,y,z)=\sum_u H_{xu}f(u,y,z),\qquad
   (H_z f)(x,y,z)=\sum_u H_{zu}f(x,y,u).
   $$

   The two skew operators commute. For the real inner product over all triples, including repetitions,

   $$
   \langle H_x f,H_z g\rangle=\langle H_x g,H_z f\rangle .
   $$

   Let $f_0$ indicate triples of distinct points in class $C$. This condition is permutation invariant by [triples](../4_relations/4_triples.md#4_relations/4_triples::def::triples). With $\alpha=(H_{xy},H_{yz},H_{zx})$ put $f_1=\alpha_1 f_0$ and $f_2=\alpha_2 f_0$.

3. **Evaluating the sums.** For distinct points regard $x$ or $z$ as the third point over the other two in forward order. Its sign vector is respectively

   $$
   u_x=\begin{cases}(1,-\alpha_1,\alpha_3)^\top&\alpha_2=1,\\
                     (1,\alpha_3,-\alpha_1)^\top&\alpha_2=-1,\end{cases}
   \quad
   u_z=\begin{cases}(1,-\alpha_3,\alpha_2)^\top&\alpha_1=1,\\
                     (1,\alpha_2,-\alpha_3)^\top&\alpha_1=-1.\end{cases}
   $$

   Number the coordinates $0,1,2$, with unit vectors $e_j$. Let $i(+1)=1$, $i(-1)=2$. The input on the $C$ sets is $N v_x(j)$ or $N v_z(j)$ with the following columns.

   | $j$ | $v_x(j)$ | $v_z(j)$ |
   | --- | --- | --- |
   | $0$ | $e_0$ | $e_0$ |
   | $1$ | $-e_{i(\alpha_2)}$ | $\alpha_1 e_0$ |
   | $2$ | $\alpha_2 e_0$ | $e_{3-i(\alpha_1)}$ |

   In class $A$ the outputs are $p u_x^\top K v_x(j)$ and $p u_z^\top K v_z(j)$ by the direction sums in [square](3_directions.md#6_four_points/3_directions::lem::square). In class $C$ replace $pK$ by $-T$. In class $B$ the outputs are $v$ times integer entries obtained from $WN$. The two relevant row labels are determined by the triple color and permutations.

4. **Eight signs.** For $J=A,C$ the number of triples of sign pattern $\alpha$ is $nk T_J$ times

   $$
   w_J(\alpha)=(l_J-d_J)/4+d_J\mathbf1_{\alpha_1=\alpha_2=\alpha_3}
   $$

   where $T_J$ denotes the size of a set of class $J$. This follows from [parity](../5_sizes/7_moments.md#5_sizes/7_moments::lem::parity). For a matrix $P$ define

   $$
   U_J(P;j,j')=\sum_{\alpha\in\{\pm1\}^3}
        w_J(\alpha)(u_x^\top P v_x(j))(u_z^\top P v_z(j')).
   $$

   Among repeated triples only $x=z\ne y$ can contribute. Then $\alpha_1=s=-\alpha_2$ and the repeated point is endpoint $i(s)$ in both orderings. The outputs are $pv$ times the entries in that position of $P_C v_x(j)$ and $P_C v_z(j')$ respectively. The corresponding sum after removing $nk(pv)^2$ is

   $$
   E(j,j')=\sum_{s=\pm1}
      (e_{i(s)}^\top P_C v_x(j))(e_{i(s)}^\top P_C v_z(j')).
   $$

   Substituting $\alpha_3=\pm1$ for each of the four pairs $(\alpha_1,\alpha_2)$ in the preceding table gives the following values. The last column is $G_A(j,j')=U_A(K;j,j')-U_A(K;j',j)$.

   | $(j,j')$ | $U_C(T;j,j')=U_C(T;j',j)$ | $E(j,j')=E(j',j)$ | $G_A(j,j')$ |
   | --- | --- | --- | --- |
   | $(0,1)$ | $0$ | $0$ | $(l_A-1)a(c-b)$ |
   | $(1,2)$ | $-2(l_C-d_C)$ | $-2d_C^2$ | $2(l_A-1)(a-b)(a-c)$ |

5. **Rank.** Subtract the two inner products for $f_j,f_{j'}$. Class $C$ and the repeated points cancel separately. Divide by $nk\,pvQ$. The factors of the remaining terms are $(vQ)p^2/(pvQ)=p$ and $(pQ)v^2/(pvQ)=v$. Consequently

   $$
   pG_A(j,j')+vG_B(j,j')=0
   $$

   for integers $G_B(j,j')$ by step 3 and the common triple color sizes. Each of the two terms in the difference defining $G_A$ sums over $2l_A$ row labels, with the two orientations of the fixed edge counted. Each product is bounded by $\|Y\|^2$. Thus $|G_A|\le4l_A\|Y\|^2<v$. Coprimality forces both displayed differences to be zero. Since $a$ is odd the first gives $b=c$, and the second gives $a=b=c$. This contradicts invertibility. $\blacksquare$
