---
namespace: 13_forms/5_determinant
imports:
  - ../6_four_points/3_directions.md
  - ../8_prime_indices/3_counts.md
  - ../12_large_rows/2_sizes.md
  - ../12_large_rows/3_choice.md
  - ../12_large_rows/5_costs.md
  - 1_bounds.md
  - 2_linear.md
  - 3_quadratic.md
---

# A second pair of signed forms in case III

Assume case III of [windows](../12_large_rows/5_costs.md#12_large_rows/5_costs::def::windows) throughout this module. For the source $X$ of [second_range](../12_large_rows/3_choice.md#12_large_rows/3_choice::lem::second_range), write $|X|=aq_1$, with $\{q,q_1\}=\{b,c\}$. Thus $q=n^Z$, $q_1=n^{T-x}$. Keep $h_q=-d_q\ge3$, $h_{q_1}=-d_{q_1}>0$ as in [count_form](3_quadratic.md#13_forms/3_quadratic::def::count_form).

<a id="13_forms/5_determinant::def::small_coeff"></a>`def::small_coeff` << [13_forms/2_linear::def::forms](2_linear.md#13_forms/2_linear::def::forms), [12_large_rows/3_choice::def::start](../12_large_rows/3_choice.md#12_large_rows/3_choice::def::start), [13_forms/3_quadratic::def::count_form](3_quadratic.md#13_forms/3_quadratic::def::count_form)

**Definition (Bounds used in case III).**
Put

$$
A_*=1-Z-S-t,\quad B_*=T-U-t-w,\quad
D_*=U-x+A_*+B_* .
$$

By [form_bounds](1_bounds.md#13_forms/1_bounds::lem::form_bounds) and $Z\le z\le1-x$,

$$
Z-x,\ g,\ A_*,\ B_*<0.016,\qquad D_*<0.098 .
$$

Here $A_*\le f$ and $B_*\le1-U-t-w$. A representation $rL_0+sH_0$ by forms will always mean its value at $\mathbf v$.

---

<a id="13_forms/5_determinant::lem::second_forms"></a>`lem::second_forms` << [def::small_coeff](#13_forms/5_determinant::def::small_coeff), [6_four_points/3_directions::def::direction](../6_four_points/3_directions.md#6_four_points/3_directions::def::direction)

**Lemma (An integer with controlled height).**
There are integral linear forms $L_0,H_0$ giving an integer $D=rL_0+sH_0$ with

$$
\begin{aligned}
n^{U-Z}&\ll |D|\ll n^{D_*},\\
\operatorname{ht} L_0&\ll n^{T-x+B_*-R-t},\qquad
\operatorname{ht} H_0\ll n^{T-x+B_*-S-t}.
\end{aligned}
$$

**Proof.**

1. **Two sums.** For any other set $Y$ of index $q$, let $\epsilon_Y$ be its matching contribution to $\beta_{XY}$, including its sign, or zero if absent. Separate the degrees in the partner cell and the signed sums to all these sets as

   $$
   \begin{aligned}
   aq_1&=N(A_0+B_0V)+qZ_0,\\
   \beta_{XY}-\epsilon_Y&=N(a_Y+b_YV)+qZ_Y .
   \end{aligned}
   $$

   The first coefficients count the small rows with their coefficients and signs as appropriate. The second count the large ones after division by $NV$. Thus $A_0,B_0>0$ by [second_range](../12_large_rows/3_choice.md#12_large_rows/3_choice::lem::second_range), and

   $$
   A_0,\ |a_Y|\le n^{A_*},\qquad B_0,\ |b_Y|\le n^{B_*}.
   $$

   For the first bounds use the sum in [large_list](../12_large_rows/2_sizes.md#12_large_rows/2_sizes::lem::large_list) with a parameter belonging to $r$. For the second use the cell size.

   The remaining $Z_0,Z_Y$ are sums of cofactors of $q$, with signs in $Z_Y$. Each is $r$ times a linear form plus $s$ times another by [two_sources](2_linear.md#13_forms/2_linear::lem::two_sources). Their respective heights are at most $n^{T-Z-R-t},n^{T-Z-S-t}$, by the same cell size bound before cancellations.

2. **Nonproportional coefficients.** By the count equation,

   $$
   J_0=q_1-h_{q_1} a-h_qZ_0,\qquad 1=qJ_0-h_qN(A_0+B_0V).
   $$

   Some $Y$ has $c_Y=B_0a_Y-A_0 b_Y\ne0$. Otherwise

   $$
   h_q B_0\beta_{XY}\equiv h_q B_0\epsilon_Y-b_Y\bmod q
   $$

   for all such $Y$. Use [diagonal_sign](../8_prime_indices/3_counts.md#8_prime_indices/3_counts::lem::diagonal_sign) with denominator $h_qB_0$, between $1$ and $O(n^{0.032})$ since $h_q<q/a$. Every numerator is $O(n^{0.032})$. Both sides of its congruence are $o(q)$ since $l_q\le n^{1-T}$ and

   $$
   0.016+1-T+2(0.032)<Z
   $$

   by $T>2(0.4922)$ and $Z>0.4922$. Equality contradicts $h_q\ge3$.

3. **Elimination.** Choose such a $Y$ and set

   $$
   \begin{aligned}
   D&=h_q B_0 Z_Y+b_Y J_0,\\
   qD&=h_qB_0(\beta_{XY}-\epsilon_Y)+b_Y-h_q N c_Y .
   \end{aligned}
   $$

   The second line follows by substitution. The first two terms there are $o(N)$ since $|\beta_{XY}|\le\sqrt n$ by [square](../6_four_points/3_directions.md#6_four_points/3_directions::lem::square) and $0.032+1/2<\kappa$. Since $1\le |c_Y|\le2n^{A_*+B_*}$, the bounds for $D$ follow.

   Substitute the forms of step 1 and those for $q_1,a$ of [linear_sizes](2_linear.md#13_forms/2_linear::lem::linear_sizes) into the first line, using $h_q<q/a$, $h_{q_1}<q_1/a$. This gives exactly the asserted height bounds. $\blacksquare$
