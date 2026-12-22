---
namespace: 13_forms/3_quadratic
imports:
  - ../5_sizes/6_counts.md
  - ../5_sizes/7_moments.md
  - ../8_prime_indices/1_parameters.md
  - ../8_prime_indices/3_counts.md
  - ../12_large_rows/3_choice.md
  - 2_linear.md
---

# The quadratic form of the count equation

We use the sign pattern in [second_range](../12_large_rows/3_choice.md#12_large_rows/3_choice::lem::second_range). The first fact below will also be useful when no extra primes are present.

<a id="13_forms/3_quadratic::def::count_form"></a>`def::count_form` << [8_prime_indices/1_parameters::def::main](../8_prime_indices/1_parameters.md#8_prime_indices/1_parameters::def::main), [5_sizes/7_moments::def::two](../5_sizes/7_moments.md#5_sizes/7_moments::def::two)

**Definition (Quadratic forms).**
When $d_a=1$, $d_b=-h_b<0$ and $d_c=-h_c<0$, put

$$
Q(A,B,C)=BC-h_bAC-h_cAB .
$$

Then $Q(a,b,c)=1$ by [unique](../5_sizes/6_counts.md#5_sizes/6_counts::lem::unique), and $h_b<b/a$, $h_c<c/a$ by [negative_choice](../8_prime_indices/3_counts.md#8_prime_indices/3_counts::lem::negative_choice). For a nonzero integer $\delta$ put

$$
Q_\delta(A,B,C,H)=\delta^2 Q(A,B,C)-H^2 .
$$

---

<a id="13_forms/3_quadratic::lem::cone"></a>`lem::cone` << [def::count_form](#13_forms/3_quadratic::def::count_form)

**Lemma (A reverse triangle inequality).**
If $Y,Y'$ have positive coordinates with $Q(Y),Q(Y')>0$, then

$$
\sqrt{Q(Y+Y')}\ge\sqrt{Q(Y)}+\sqrt{Q(Y')} .
$$

A real subspace on which $Q_\delta$ vanishes has dimension at most one.

**Proof.**

Write $Q=(B-h_b A)(C-h_c A)-h_bh_c A^2$. For the indicated vectors both factors in the product are positive, since $Q>0$ implies each of $BC>h_bAC$ and $BC>h_cAB$. Taking the half sum and half difference of the factors writes $Q$ as $t_0^2-\|w_0\|_2^2$ with $t_0>0$ there. Apply Cauchy–Schwarz to the Euclidean vectors

$$
(w_0,\sqrt{Q(Y)}),\qquad (w'_0,\sqrt{Q(Y')})
$$

of lengths $t_0,t'_0$ and expand the square of the desired inequality. For $Q_\delta$ there is still only one positive square, and projection onto this coordinate is injective on the subspace. $\blacksquare$

---

<a id="13_forms/3_quadratic::lem::not_zero"></a>`lem::not_zero` << [13_forms/2_linear::def::forms](2_linear.md#13_forms/2_linear::def::forms), [def::count_form](#13_forms/3_quadratic::def::count_form)

**Lemma (Two quadratic values).**
For the linear forms of [forms](2_linear.md#13_forms/2_linear::def::forms) put

$$
A=(\alpha,L_1),\qquad B=(\lambda,H_1),\qquad
P=Q_\Delta(A),\quad W=Q_\Delta(B),\quad I=Q_\Delta(A+B)-P-W .
$$

At $\mathbf v$ there are integers $m_1,m_2$, not both zero, such that

$$
P=m_1s,\qquad W=m_2r,\qquad I=-m_1r-m_2s .
$$

**Proof.**

By [linear_sizes](2_linear.md#13_forms/2_linear::lem::linear_sizes), $Q_\Delta(rA+sB)=0$ at $\mathbf v$. Reduce $r^2P+rsI+s^2W=0$ modulo $s,r$ to get the three equalities. If $P=W=0$, then $Q(\alpha),Q(\lambda)$ at that point are positive integers because $L_1,H_1$ are nonzero there. By [cone](#13_forms/3_quadratic::lem::cone),

$$
1=\sqrt{Q(a,b,c)}\ge r\sqrt{Q(\alpha)}+s\sqrt{Q(\lambda)}\ge r+s ,
$$

a contradiction. $\blacksquare$
