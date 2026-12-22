---
namespace: 13_forms/6_quartic
imports:
  - ../6_four_points/1_restarts.md
  - ../8_prime_indices/1_parameters.md
  - ../8_prime_indices/4_products.md
  - ../9_prime_parameters/5_exit.md
  - ../11_small/1_entry.md
  - ../11_small/3_transfer.md
  - ../11_small/6_simple.md
  - ../12_large_rows/2_sizes.md
  - ../12_large_rows/3_choice.md
  - ../12_large_rows/4_support.md
  - ../12_large_rows/5_costs.md
  - 1_bounds.md
  - 2_linear.md
  - 3_quadratic.md
  - 4_cubic.md
  - 5_determinant.md
---

# Lifting a quartic identity

Still in case III, take $L_1,H_1$ from [forms](2_linear.md#13_forms/2_linear::def::forms) and $L_0,H_0,D$ from [second_forms](5_determinant.md#13_forms/5_determinant::lem::second_forms). Here $D,\Delta$ are integers. We use the small coefficients twice, first on a quartic and then on its linear factors.

<a id="13_forms/6_quartic::def::determinant"></a>`def::determinant` << [13_forms/5_determinant::def::small_coeff](5_determinant.md#13_forms/5_determinant::def::small_coeff)

**Definition (The two linear factors).**
Set

$$
M=L_1 H_0-H_1 L_0,\quad m_0=M(\mathbf v),\qquad
\Phi=\Delta H_0-DH_1,\quad\Psi=D L_1-\Delta L_0 .
$$

Thus

$$
\Phi(\mathbf v)=m_0r,\qquad\Psi(\mathbf v)=m_0s,\qquad
\Phi L_1+\Psi H_1=\Delta M .
$$

---

<a id="13_forms/6_quartic::lem::two_factors"></a>`lem::two_factors` << [def::determinant](#13_forms/6_quartic::def::determinant)

**Lemma (Independence).**
We have $m_0\ne0$. The forms $\Phi,\Psi$ are not proportional and

$$
\operatorname{ht}\Phi\ll n^{D_*+x-S-t},\qquad
\operatorname{ht}\Psi\ll n^{D_*+x-R-t}.
$$

Both exponents are less than $0.102$.

**Proof.**

Use [form_bounds](1_bounds.md#13_forms/1_bounds::lem::form_bounds) with $T+Z=x+y+z$ to get

$$
T-x+B_*-R-t+g/2-(U-Z)
\le1+B_*-R-t-U<0 .
$$

There is a fixed gap since $1+0.016-0.267-0.221-\kappa<-0.011$. Thus [linear_sizes](2_linear.md#13_forms/2_linear::lem::linear_sizes) and [second_forms](5_determinant.md#13_forms/5_determinant::lem::second_forms) give $\operatorname{ht}(\Delta L_0)=o(|D|)$ and likewise for $\Delta H_0$. The nonzero integral form $L_1$ shows that $\Psi$ is nonzero. The stated heights follow, since $x\ge S+t$ and

$$
D_*+x-R-t=U+A_*+B_*-R-t<0.558+0.032-0.267-0.221=0.102 .
$$

If $m_0=0$, then $\Psi$ vanishes at $\mathbf v$, which requires height at least $v_2$ by [heights](2_linear.md#13_forms/2_linear::lem::heights). So both values are nonzero. Proportionality would require some nonzero pair of corresponding coefficients in ratio $r/s$, impossible since both heights are less than $r$. $\blacksquare$

---

<a id="13_forms/6_quartic::lem::quartic"></a>`lem::quartic` << [def::determinant](#13_forms/6_quartic::def::determinant), [13_forms/2_linear::def::forms](2_linear.md#13_forms/2_linear::def::forms), [13_forms/3_quadratic::def::count_form](3_quadratic.md#13_forms/3_quadratic::def::count_form)

**Lemma (Lifting from one point).**
For the vector of quadratic forms $Z_1=\Phi\alpha+\Psi\lambda$ one has the identity $Q(Z_1)=M^2$.

**Proof.**

By [linear_sizes](2_linear.md#13_forms/2_linear::lem::linear_sizes) and [two_factors](#13_forms/6_quartic::lem::two_factors), the component for $d=a,b,c$ has height at most a constant times

$$
d n^{D_*+x-U-2t}=d n^{A_*+B_*-2t}.
$$

Thus $\operatorname{ht} Q(Z_1)\ll n^{1+2(A_*+B_*)-4t}$ since $h_bac,h_cab\le bc\le n$. Also

$$
\operatorname{ht} M\ll n^{T+B_*-U-2t}=n^{2B_*+w-t}
$$

by [second_forms](5_determinant.md#13_forms/5_determinant::lem::second_forms). Both $Q(Z_1)$ and $M^2$ have height $o(v_1)$, since

$$
1+2(0.032)<5(0.221),\qquad
2(0.032+0.231-0.221)<0.221
$$

by [tail](../8_prime_indices/4_products.md#8_prime_indices/4_products::lem::tail) and [form_bounds](1_bounds.md#13_forms/1_bounds::lem::form_bounds). At $\mathbf v$, $Z_1=m_0(a,b,c)$, so the quartic difference vanishes there. By [heights](2_linear.md#13_forms/2_linear::lem::heights), a nonzero difference would have height at least a constant times $v_2$. $\blacksquare$

---

<a id="13_forms/6_quartic::prop::no_quartic"></a>`prop::no_quartic` << [12_large_rows/5_costs::def::windows](../12_large_rows/5_costs.md#12_large_rows/5_costs::def::windows), [def::determinant](#13_forms/6_quartic::def::determinant)

**Proposition (The two divisibilities).**
Case III cannot occur.

**Proof.**

Multiply [quartic](#13_forms/6_quartic::lem::quartic) by $\Delta^2$ and use the last identity of [determinant](#13_forms/6_quartic::def::determinant). Reduce modulo $\Psi$ and modulo $\Phi$, cancelling the other linear form by [two_factors](#13_forms/6_quartic::lem::two_factors). Over the rationals,

$$
\Psi\mid\Delta^2 Q(\alpha)-L_1^2=P,\qquad
\Phi\mid\Delta^2 Q(\lambda)-H_1^2=W
$$

in the notation of [not_zero](3_quadratic.md#13_forms/3_quadratic::lem::not_zero).

If $P$ is nonzero, its height is $O(n^{1-2R-2t})$ by [linear_sizes](2_linear.md#13_forms/2_linear::lem::linear_sizes) and $\Delta^2 bc\le n$. The content of $\Psi$ is smaller than $s$ by [two_factors](#13_forms/6_quartic::lem::two_factors). Its primitive part thus has a nonzero value divisible by $s$ at $\mathbf v$, giving height at least $s/(2v_2)$. By Gauss's lemma and [heights](2_linear.md#13_forms/2_linear::lem::heights) this gives $\operatorname{ht}P\gg n^{S-w}$. But

$$
1-2R-2t+w-S<1-3(0.267)-2(0.221)+0.231<0 .
$$

The same bound with $R,S$ interchanged applies to $W$ and the primitive part of $\Phi$, using the prime $r$. Thus both quadratics vanish, contradicting [not_zero](3_quadratic.md#13_forms/3_quadratic::lem::not_zero). $\blacksquare$

---

<a id="13_forms/6_quartic::prop::small_exit"></a>`prop::small_exit` << [8_prime_indices/1_parameters::def::main](../8_prime_indices/1_parameters.md#8_prime_indices/1_parameters::def::main), [6_four_points/1_restarts::def::stage](../6_four_points/1_restarts.md#6_four_points/1_restarts::def::stage)

**Proposition (A small partner degree suffices).**
When $m=2$, if a nonmultiple of degree at most $n^{2/3}$ occurs between $C,C'$ or $D,D'$, we can exit within the local budget.

**Proof.**

Restore [main_lower](../8_prime_indices/1_parameters.md#8_prime_indices/1_parameters::lem::main_lower) and use [prime_exit](../9_prime_parameters/5_exit.md#9_prime_parameters/5_exit::prop::prime_exit) whenever a main cell has only prime parameters. The initial nonmultiple leaves a nonmultiple descendant within the same size bound. Apply [tracked](../11_small/1_entry.md#11_small/1_entry::lem::tracked), [extra_only](../11_small/1_entry.md#11_small/1_entry::lem::extra_only), [transferred](../11_small/3_transfer.md#11_small/3_transfer::prop::transferred) and [simple_exit](../11_small/6_simple.md#11_small/6_simple::prop::simple_exit). Apply [large_list](../12_large_rows/2_sizes.md#12_large_rows/2_sizes::lem::large_list). For $x+U\le1.0001$ choose the starting set by [first_range](../12_large_rows/3_choice.md#12_large_rows/3_choice::lem::first_range) and charge each call by [early_path](../12_large_rows/5_costs.md#12_large_rows/5_costs::lem::early_path). For $x+U>1.0001$ use [second_range](../12_large_rows/3_choice.md#12_large_rows/3_choice::lem::second_range) and [late_path](../12_large_rows/5_costs.md#12_large_rows/5_costs::lem::late_path), since [no_cubic](4_cubic.md#13_forms/4_cubic::prop::no_cubic) and [no_quartic](#13_forms/6_quartic::prop::no_quartic) exclude all three cases. In either range follow the path by [next_target](../12_large_rows/4_support.md#12_large_rows/4_support::lem::next_target) and [follow_target](../12_large_rows/4_support.md#12_large_rows/4_support::lem::follow_target). The history bounds apply per fixed $J$ and [tracked](../11_small/1_entry.md#11_small/1_entry::lem::tracked) bounds its changes. Thus the calls must end in an exit. $\blacksquare$
