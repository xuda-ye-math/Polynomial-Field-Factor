---
namespace: 22_signed_counts/1_lift
imports:
  - ../5_sizes/6_counts.md
  - ../6_four_points/3_directions.md
  - ../8_prime_indices/3_counts.md
  - ../10_signs/1_equations.md
  - ../13_forms/3_quadratic.md
  - ../15_mixed/1_tracking.md
  - ../18_intersection/4_complements.md
  - ../21_two/4_counts.md
---

# Three lists with the same products

Use [only_semiprimes](../21_two/4_counts.md#21_two/4_counts::prop::only_semiprimes). Before analyzing the tracked rows we prove a test for the case where all three lists consist of the same products of two primes. Here one equation involving a signed count supplies additional vectors for the linear system of [pencil](../10_signs/1_equations.md#10_signs/1_equations::def::pencil).

<a id="22_signed_counts/1_lift::def::common_lists"></a>`def::common_lists` << [18_intersection/4_complements::def::complements](../18_intersection/4_complements.md#18_intersection/4_complements::def::complements), [6_four_points/3_directions::def::direction](../6_four_points/3_directions.md#6_four_points/3_directions::def::direction)

**Definition (Counts and signed counts).**
Take $d=3$ in [complements](../18_intersection/4_complements.md#18_intersection/4_complements::def::complements). Suppose each of the three lists consists of the $h_i=G/p_i$, all present, with the following convention. An actual parameter $h_i d'$ between $D,E$ may be counted as $d'$ occurrences of $h_i$, all with its actual orientation. Let the counts be $A_i,B_i,C_i$ in the order of [three_lists](../15_mixed/1_tracking.md#15_mixed/1_tracking::def::three_lists). Thus

$$
a=\sum A_i h_i,\quad b=\sum B_i h_i,\quad c=\sum C_i h_i.
$$

Put $H=\min_i\log_n h_i=P_1+P_2$. Write $A_i^\pm$ for the number of colors of parameter $h_i$ directed from $C$ to $D$ minus the number in the reverse direction. Put

$$
\Delta=\sum A_i^\pm h_i,\qquad
f(X,Y,Z)=d_aYZ+d_bXZ+d_cXY .
$$

We have $f(a,b,c)=1$ by [unique](../5_sizes/6_counts.md#5_sizes/6_counts::lem::unique). The integer $\Delta$ is odd since it is congruent to $a$ modulo two. Moreover $bc\,\Delta^2\le n$ by [square](../6_four_points/3_directions.md#6_four_points/3_directions::lem::square), since an entry of the normalized matrix is $\sqrt{bc}\,\Delta$ up to sign.

---

<a id="22_signed_counts/1_lift::lem::counts_lift"></a>`lem::counts_lift` << [def::common_lists](#22_signed_counts/1_lift::def::common_lists)

**Lemma (A quadratic identity for each product).**
If $H+\Lambda>1+\epsilon_0$ for a fixed $\epsilon_0>0$, there are nonzero integers $w_i$ such that

$$
\sum w_i h_i=1,\quad |w_i|\le a/h_i,\qquad
f(A_i,B_i,C_i)=w_i^2 .
$$

**Proof.**

Reduce the count equation modulo $p_i$. Since $h_j$ vanishes there for $j\ne i$, we obtain

$$
\Delta^2 f(A_i,B_i,C_i)\equiv(A_i^\pm)^2\bmod p_i .
$$

Each $|d_q|T_q$ is at most $2bc$ since all positive coefficients are one and there are at most two. The sum of the absolute values on the two sides is therefore at most

$$
\frac{6bc\,\Delta^2+a^2}{h_i^2}\le7n/h_i^2<p_i
$$

for large $n$ by $p_i h_i^2=G h_i$. The congruence is an equality, so the rational number $w_i=A_i^\pm/\Delta$ has integral square and is an integer. It satisfies the first two assertions and $w_i h_i\equiv1\bmod p_i$, in particular $w_i\ne0$. $\blacksquare$

---

<a id="22_signed_counts/1_lift::lem::counts_negative"></a>`lem::counts_negative` << [def::common_lists](#22_signed_counts/1_lift::def::common_lists)

**Lemma (A single positive coefficient).**
With the conclusion of [counts_lift](#22_signed_counts/1_lift::lem::counts_lift) we cannot have just one positive coefficient.

**Proof.**

By [negative_choice](../8_prime_indices/3_counts.md#8_prime_indices/3_counts::lem::negative_choice) this would give $d_a=1$, $d_b,d_c<0$. Then $f=Q$ in [count_form](../13_forms/3_quadratic.md#13_forms/3_quadratic::def::count_form). The positive vectors $h_i(A_i,B_i,C_i)$ sum to $(a,b,c)$ and their $Q$-values are $h_i^2w_i^2>0$. Applying [cone](../13_forms/3_quadratic.md#13_forms/3_quadratic::lem::cone) twice yields

$$
1=\sqrt{Q(a,b,c)}\ge\sum_i h_i|w_i|>1 .
$$

$\blacksquare$
