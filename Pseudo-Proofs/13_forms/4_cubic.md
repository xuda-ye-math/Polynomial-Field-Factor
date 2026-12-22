---
namespace: 13_forms/4_cubic
imports:
  - ../11_small/3_transfer.md
  - ../12_large_rows/5_costs.md
  - 1_bounds.md
  - 2_linear.md
  - 3_quadratic.md
---

# A cubic in the first two cases

Assume case I or II of [windows](../12_large_rows/5_costs.md#12_large_rows/5_costs::def::windows). Use $P,W,I,m_1,m_2$ as in [not_zero](3_quadratic.md#13_forms/3_quadratic::lem::not_zero). Values always refer to the point $\mathbf v$ of [forms](2_linear.md#13_forms/2_linear::def::forms).

<a id="13_forms/4_cubic::lem::cubic"></a>`lem::cubic` << [12_large_rows/5_costs::def::windows](../12_large_rows/5_costs.md#12_large_rows/5_costs::def::windows), [13_forms/2_linear::def::forms](2_linear.md#13_forms/2_linear::def::forms), [13_forms/3_quadratic::def::count_form](3_quadratic.md#13_forms/3_quadratic::def::count_form)

**Lemma (Irreducibility from a prime value divisor).**
For the applicable row of this table, the integral cubic $Z_0$ is irreducible over the rationals.

| Condition | $Z_0$ | Value |
| --- | --- | --- |
| $m_1m_2\ne0$ | $m_1 W\alpha_a+m_2 P\lambda_a$ | $m_1 m_2 a$ |
| $m_1\ne0,\ m_2=0$ | $-I\alpha_a+P\lambda_a$ | $m_1 a$ |
| $m_1=0,\ m_2\ne0$ | $W\alpha_a-I\lambda_a$ | $m_2 a$ |

**Proof.**

The values follow from [linear_sizes](2_linear.md#13_forms/2_linear::lem::linear_sizes) and [not_zero](3_quadratic.md#13_forms/3_quadratic::lem::not_zero). For the weighted heights, use $\Delta^2bc\le n$ and $h_b ac,h_c ab<bc$ in [count_form](3_quadratic.md#13_forms/3_quadratic::def::count_form). Then

$$
\begin{aligned}
\|P\|&\ll n/r^2,\qquad \|W\|\ll n/s^2,\qquad \|I\|\ll n/(rs),\\
|m_1|&\ll n/(r^2s),\qquad |m_2|\ll n/(rs^2).
\end{aligned}
$$

The signed terms obey the same bounds since $a^2<bc$. With $\|\alpha_a\|\le a/r$ and $\|\lambda_a\|\le a/s$, this gives $\|Z_0\|\ll a n^{2-3U}$ in the first row. The last two rows also satisfy this since $r^2s,rs^2\le n$ by [transferred](../11_small/3_transfer.md#11_small/3_transfer::prop::transferred).

A factorization over the rationals into two positive degrees gives an integral one by Gauss's lemma. Both factors are homogeneous, by comparing lowest and highest degrees. One has a nonzero value divisible by $a$, hence norm at least $a$, and the other has norm at least $v_1$. By [heights](2_linear.md#13_forms/2_linear::lem::heights), $a v_1\ll a n^{2-3U}$, contrary to [form_bounds](1_bounds.md#13_forms/1_bounds::lem::form_bounds). $\blacksquare$

---

<a id="13_forms/4_cubic::prop::no_cubic"></a>`prop::no_cubic` << [12_large_rows/5_costs::def::windows](../12_large_rows/5_costs.md#12_large_rows/5_costs::def::windows), [13_forms/2_linear::def::forms](2_linear.md#13_forms/2_linear::def::forms), [13_forms/3_quadratic::def::count_form](3_quadratic.md#13_forms/3_quadratic::def::count_form)

**Proposition (A forced linear factor).**
Cases I and II cannot occur.

**Proof.**

With the two vectors $A,B$ in [not_zero](3_quadratic.md#13_forms/3_quadratic::lem::not_zero) put $B_0=m_2 A+m_1 B$. The integral quadratic

$$
Q_\Delta(B_0)=m_2^2P+m_1m_2 I+m_1^2 W
$$

vanishes at $\mathbf v$. By the bounds in [cubic](#13_forms/4_cubic::lem::cubic) its norm is $O(n^{3-4U})=o(v_1^2v_2)$ by [form_bounds](1_bounds.md#13_forms/1_bounds::lem::form_bounds). If nonzero, it has the factor $v_2\xi-v_1\eta$ of norm $2v_1v_2$ and a nonzero integral linear quotient of norm at least $v_1$. This contradicts [heights](2_linear.md#13_forms/2_linear::lem::heights).

Thus $Q_\Delta(B_0)$ vanishes identically. The two coefficient vectors of $B_0$ span a real space of dimension at most one by [cone](3_quadratic.md#13_forms/3_quadratic::lem::cone). They are integral, so there is a rational linear form $E_0$ dividing all four components of $B_0$. Take any nonzero linear form if both vectors vanish.

1. **Two nonzero coefficients.** If $m_1m_2\ne0$, modulo $E_0$ we have $m_2 A=-m_1 B$, hence $m_2^2 P=m_1^2 W$. The first row of [cubic](#13_forms/4_cubic::lem::cubic) gives

   $$
   m_2 Z_0\equiv m_1 W(m_2\alpha_a+m_1\lambda_a)\equiv0 .
   $$

2. **One nonzero coefficient.** If only $m_1\ne0$, then $E_0$ divides all components of $B$, hence both $\lambda_a$ and $I$. If only $m_2\ne0$, it divides $\alpha_a$ and $I$.

All three rows contradict irreducibility. $\blacksquare$
