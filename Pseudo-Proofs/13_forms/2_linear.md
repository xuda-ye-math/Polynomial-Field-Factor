---
namespace: 13_forms/2_linear
imports:
  - ../6_four_points/2_rows.md
  - ../6_four_points/3_directions.md
  - ../8_prime_indices/3_counts.md
  - ../11_small/3_transfer.md
  - ../12_large_rows/1_bounds.md
  - ../12_large_rows/2_sizes.md
  - ../12_large_rows/5_costs.md
  - 1_bounds.md
---

# Three linear representations

Assume one of the cases in [windows](../12_large_rows/5_costs.md#12_large_rows/5_costs::def::windows). Consider $C,D,E$ and the three cells from them to their partners. In this module say a source has a large row if in its partner cell some nonmultiple has degree divisible by $NV$. This is consistent with [large_list](../12_large_rows/2_sizes.md#12_large_rows/2_sizes::lem::large_list) at $C,D$.

<a id="13_forms/2_linear::lem::two_sources"></a>`lem::two_sources` << [12_large_rows/5_costs::def::windows](../12_large_rows/5_costs.md#12_large_rows/5_costs::def::windows)

**Lemma (Two sources with large rows).**
At least two of $C,D,E$ have a large row. Every parameter in each of the three mixed cells among $C,D,E$ has the form

$$
p v_i e,\qquad p\in\{r,s\},\quad i\in\{1,2\},\quad e\in\mathbb Z_{>0},\quad e\le n^f .
$$

At a source with a large row, the same form holds for the cofactor of its index in any row whose degree is divisible by the index.

**Proof.**

For a large row, repeat [multiple](../12_large_rows/2_sizes.md#12_large_rows/2_sizes::lem::multiple) with the local index $q_0\ge a$. The same argument applies against any row of degree $q_0 h$. Indeed $q_0 N>n$ by the present range and $q_0rV>n$ by [large_bounds](../12_large_rows/1_bounds.md#12_large_rows/1_bounds::lem::large_bounds). Then $e\le n/(arv_1)=n^f<v_1$ by [form_bounds](1_bounds.md#13_forms/1_bounds::lem::form_bounds), so both factors are specified uniquely.

The set $X$ has a large row. Suppose neither of the two others does. In the mixed cell from $X$ to each such $F$, both extra primes must occur since the sum is prime and exceeds both. Group the nonmultiples $Nd$ from $F$ to $F'$ by a missing $v_i$, using [transferred](../11_small/3_transfer.md#11_small/3_transfer::prop::transferred). When both are missing choose either group. Write $q_F$ for the index of $F$ and $p_*=N/p$. In each group compare with a reverse mixed row $q_F p v_i e$ containing the missing prime. The gcd is at most $pe$ and [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows) gives

$$
\sum d\le n e/(q_F p_* v_i)\le n^{2f} .
$$

Write the two sizes with these groups as $A b_0,A c_0$, the size at $X$ as $b_0c_0$, and the sums of the nonmultiples as $Ni,Nj,Nh$ in this order. Thus $i,j\le2n^{2f}$, $Nh\le b_0c_0$. By [three_sums](../8_prime_indices/3_counts.md#8_prime_indices/3_counts::lem::three_sums),

$$
1\le\frac{ij}A+\frac{c_0 i+b_0j}{N}
\le4n^{4f-x}+4n^{z+2f-U},
$$

contrary to [form_bounds](1_bounds.md#13_forms/1_bounds::lem::form_bounds). Each mixed cell therefore has an endpoint with a large row. $\blacksquare$

---

<a id="13_forms/2_linear::def::forms"></a>`def::forms` << [12_large_rows/5_costs::def::windows](../12_large_rows/5_costs.md#12_large_rows/5_costs::def::windows)

**Definition (Linear forms in two variables).**
Use variables $\xi,\eta$, with $\mathbf v=(v_1,v_2)$ their point of evaluation. Write $\operatorname{ht} F$ for the maximum absolute coefficient of a form, and

$$
\|F\|=\sum_{ij}|F_{ij}|v_1^iv_2^j .
$$

Form two vectors $\alpha,\lambda$ of three integral linear forms from the parameters of [two_sources](#13_forms/2_linear::lem::two_sources). In the cell of parameter sum $d$ for $d=a,b,c$, collect each $rv_i e$ in $\alpha_d$ and each $sv_i e$ in $\lambda_d$ by recording $e$ times the corresponding variable. In the cell of sum $a$, also record these contributions with their direction signs, obtaining $L_1,H_1$ respectively. Write $\Delta$ for the signed sum of the parameters themselves.

---

<a id="13_forms/2_linear::lem::linear_sizes"></a>`lem::linear_sizes` << [def::forms](#13_forms/2_linear::def::forms)

**Lemma (Coefficients and values).**
At $\mathbf v$,

$$
(a,b,c)=r\alpha+s\lambda,\qquad \Delta=rL_1+sH_1,\qquad 0<|\Delta|\le n^{g/2}<r .
$$

All six unsigned values are positive and both signed values are nonzero. For $d=a,b,c$ we have

$$
\|\alpha_d\|\le d/r,\qquad \operatorname{ht}\alpha_d\le d/(rv_1).
$$

The same bounds hold for $L_1$ with $d=a$, and for $\lambda_d,H_1$ with $s$ replacing $r$.

**Proof.**

Both $r,s$ occur in each representation since the sum is a prime larger than both. This gives the positivity and the coefficient estimates. By [square](../6_four_points/3_directions.md#6_four_points/3_directions::lem::square) the mixed entry between $C$ and $D$ is $\sqrt{bc}\,\Delta$ with $\Delta$ odd, so $bc\Delta^2\le n$. Use $g\le 1-2x<2R$ by [large_bounds](../12_large_rows/1_bounds.md#12_large_rows/1_bounds::lem::large_bounds). Neither signed value can vanish, since then $\Delta$ would be a multiple of $r$ or $s$. $\blacksquare$

---

<a id="13_forms/2_linear::lem::heights"></a>`lem::heights` << [def::forms](#13_forms/2_linear::def::forms)

**Lemma (Heights of products).**
For either height above, the height of a product of two nonzero forms of bounded degrees is bounded above and below by constant multiples of the product of their heights. A nonzero integral form vanishing at $\mathbf v$ is divisible in $\mathbb Z[\xi,\eta]$ by $v_2\xi-v_1\eta$.

**Proof.**

For the weighted height first scale the variables by $v_1,v_2$. Normalize each of the two coefficient vectors to norm one. On this compact set the norm of the product is continuous and never zero. For divisibility use homogeneity, the rational root and Gauss's lemma, since the two primes are distinct. $\blacksquare$
