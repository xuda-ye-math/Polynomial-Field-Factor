---
namespace: 2_geometry/2_labels
imports:
  - 1_cover.md
---

# Labels at the branch points

Use the cyclic cover<sup>[cover](1_cover.md#2_geometry/1_cover::def::cover)</sup> and chains<sup>[chain](1_cover.md#2_geometry/1_cover::def::chain)</sup> over a finite extension $k$ of $K$. Write $m=a(\ell-1)$, where $a=v_\ell(s)$.

<a id="2_geometry/2_labels::def::lattice"></a>`def::lattice` << [2_geometry/1_cover::def::cover](1_cover.md#2_geometry/1_cover::def::cover)

**Definition (Infinity divisors).**
For $0\le t\le m$ let $W_t$ be the unique element of $\Lambda$ with $\lambda^t W_t=s\eta$. By [division](1_cover.md#2_geometry/1_cover::lem::division),

$$
W_m=(s/\ell^a)B^a\eta,\qquad W_{t-1}=\lambda W_t\quad(1\le t\le m),\qquad W_m\notin\lambda\Lambda.
$$

---

<a id="2_geometry/2_labels::lem::labels"></a>`lem::labels` << [2_geometry/1_cover::def::cover](1_cover.md#2_geometry/1_cover::def::cover)

**Lemma (Branch labels).**
Suppose $D$ has degree zero, $W\in\Lambda$, and $\lambda D-W=\operatorname{div}h$. Each $h(P_i)$ is nonzero and all have the same $\ell$th power. Choose a common root $c$ of that power, write $h(P_i)=c\zeta^{j_i}$ and form the labels

$$
D_{P_i}-j_i\bmod\ell.
$$

If the labels are all equal then $[D]=[V]$ for an infinity divisor $V\in\Lambda$ satisfying $\lambda V=W$.

**Proof.**

The branch points are fixed, so the orders of $h$ there are zero. Its norm is constant by applying $\nu$ and hence equals $h(P_i)^\ell$ at every branch point. By Hilbert 90, $h/c=v/(\sigma v)$. Since $Y$ is the parameter there and $\sigma Y=\zeta^{-1}Y$, one has $j_i\equiv\operatorname{ord}_{P_i}v\bmod\ell$.

The image of the difference operator on all integral infinity divisors is $\Lambda$, by summing successive coordinates. Choose $V_0$ with $\lambda V_0=W$, allowing arbitrary degree. The divisor $D-\operatorname{div}v-V_0$ is invariant. Subtract a common multiple of $R$ given by the common label. All remaining branch coefficients are multiples of $\ell$ and every free orbit is a pullback. The resulting divisor is thus a pullback from the line, equivalent to a multiple of $I$. Since $R\sim(s/\ell)I$ by [local](1_cover.md#2_geometry/1_cover::lem::local), we may add a multiple of $I$ to $V_0$ to obtain the desired degree zero $V$. $\blacksquare$

---

<a id="2_geometry/2_labels::lem::total"></a>`lem::total` << [2_geometry/1_cover::def::cover](1_cover.md#2_geometry/1_cover::def::cover), [2_geometry/1_cover::def::chain](1_cover.md#2_geometry/1_cover::def::chain), [def::lattice](#2_geometry/2_labels::def::lattice)

**Lemma (Tests on the sum).**
Put $d_t=\sum_i[D_i(t)]$. At each successive step $1\le t\le m+1$ for which the chains are given and all earlier tests have failed to split, either the branch labels give a proper split or $t\le m$ and $d_t=[W_t]$. In particular chains of length $m+1$ suffice for a proper split.

**Proof.**

One has $\lambda d_1=[s\eta]$. When the preceding tests have not split, the chain equations give $\lambda d_t=[W_{t-1}]$. Apply [labels](#2_geometry/2_labels::lem::labels) to a representative of $d_t$ and to $W_{t-1}$. The required principal function exists over $k$ by the normalization in [rationality](1_cover.md#2_geometry/1_cover::lem::rationality). For $t\le m$ the only possible $V$ is $W_t$. At $t=m+1$ there is no such $V$. $\blacksquare$

---

<a id="2_geometry/2_labels::lem::principal"></a>`lem::principal` << [2_geometry/1_cover::def::cover](1_cover.md#2_geometry/1_cover::def::cover), [2_geometry/1_cover::def::chain](1_cover.md#2_geometry/1_cover::def::chain), [def::lattice](#2_geometry/2_labels::def::lattice)

**Lemma (Principal differences).**
When the tests through level $t\le m$ have not split, every $sD_i(t)-\sum_jD_j(t)$ is principal.

**Proof.**

On $J$, $s=(s/\ell^a)B^a\lambda^m$. Since $\lambda^t[D_i(t)]=[\eta]$, one has

$$
s[D_i(t)]=(s/\ell^a)B^a\lambda^{m-t}[\eta]=[W_t].
$$

Use [total](#2_geometry/2_labels::lem::total) for the sum. $\blacksquare$
