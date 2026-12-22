---
namespace: 20_single/1_exact
imports:
  - ../4_relations/6_entry.md
  - ../6_four_points/2_rows.md
  - ../15_mixed/1_tracking.md
  - ../15_mixed/2_other_rows.md
  - ../15_mixed/3_factors.md
  - ../15_mixed/4_semiprimes.md
  - ../19_transfer/4_four.md
---

# A prime and a coprime semiprime

Use [no_triples](../19_transfer/4_four.md#19_transfer/4_four::prop::no_triples). We first consider states with a prime parameter coprime to a semiprime parameter. All tests in this section are made on returns with such a pair. The particular pair can change.

<a id="20_single/1_exact::def::single"></a>`def::single` << [15_mixed/1_tracking::def::three_lists](../15_mixed/1_tracking.md#15_mixed/1_tracking::def::three_lists), [15_mixed/4_semiprimes::def::semiprimes](../15_mixed/4_semiprimes.md#15_mixed/4_semiprimes::def::semiprimes)

**Definition (A coprime pair).**
Choose main parameters $p$ and $h=rs$ with $p,r,s$ prime, $r\le s$ and $p\nmid h$. Put

$$
N=ph,\quad P=\log_n p,\quad R=\log_n r,\quad S=\log_n s,\quad
H=R+S,\quad U=P+H,\quad \lambda=\min(P,R).
$$

In particular $N\mid G$, $H<x$ and $P>H_0$.

---

<a id="20_single/1_exact::lem::semiprime_margin"></a>`lem::semiprime_margin` << [def::single](#20_single/1_exact::def::single)

**Lemma (Two estimates for the quotient).**
We have

$$
z+H+R>1,\qquad 2.5z+7.5H>3.9 .
$$

**Proof.**

By [factor_test](../15_mixed/3_factors.md#15_mixed/3_factors::lem::factor_test),

$$
3z+H+7.5R>3.1\quad\text{or}\quad 4z+3.5H>3.1\ \ (r=s).
$$

The first left side is at most $3.1(z+H+R)$ since $2R\le H\le z$. In the second case $4z+6H>4$ for $H\ge0.36$. When $H<0.36<\sigma$, [semiprime_test](../15_mixed/4_semiprimes.md#15_mixed/4_semiprimes::prop::semiprime_test) gives $3z+4.5H>3.1$ for a square. This proves the first estimate.

For $H\le0.390$ we have $2z+5.75H>3.1$ or $3z+4.5H>3.1$ by [semiprime_test](../15_mixed/4_semiprimes.md#15_mixed/4_semiprimes::prop::semiprime_test). Thus

$$
2.5z+7.5H>\min\{(5/4)3.1+(5/16)\sigma_0,(5/6)3.1+(15/4)\sigma_0\}>3.9 .
$$

For larger $H$ use $3z+4.75H>3.1$ or $4z+3.5H>3.1$ from the start of the proof. The lower bound is now

$$
\min\{(5/6)3.1+(85/24)0.390,(5/8)3.1+(85/16)0.390\}>3.9 .
$$

$\blacksquare$

---

<a id="20_single/1_exact::prop::exact_single"></a>`prop::exact_single` << [def::single](#20_single/1_exact::def::single), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Proposition (The two tracked rows).**
We may require

$$
\begin{gathered}
t_C=t_D=G=N,\qquad U+\lambda\le U+R\le1 ,\\
u+\delta+2U+7.5\lambda>4.1,\qquad
5.5\lambda>\max(1.6-x,2.1-u-\delta),\\
x>32/75,\quad \lambda>0.2,\quad x+\lambda>0.64,\quad
x+2\lambda>1-\beta,\quad U>3.1/4.5 .
\end{gathered}
$$

**Proof.**

1. **Too large a product.** Suppose $U+R>1$. Then $P>S$ since $2H<1$. At $F=C,D$ of index $q$ compare any main or partner degree $qw$ with $t_F$ using [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows). Write $g=\gcd(N,w)$, $t_F=Nu_0$, $w=gv_0$ and $d_0=\gcd(u_0,v_0)$. Since $q\nmid t_F$, the comparison term is $(qN/g)(u_0/d_0)(v_0/d_0)$. Thus

   $$
   n\ge qN/\gcd(N,w),\qquad \gcd(N,w)\ge qN/n>h/r=s
   $$

   by $q>h$. Hence $p\mid w$ or $h\mid w$. But [two_moduli](../15_mixed/2_other_rows.md#15_mixed/2_other_rows::lem::two_moduli) gives $a^2\ge N\min(p,h)>n$, impossible.

2. **The first quotient.** Write $V=\log_n(t_C/N)$. Comparison with $cp$ gives $V\le1-z-H<0.2$ by [semiprime_test](../15_mixed/4_semiprimes.md#15_mixed/4_semiprimes::prop::semiprime_test), and $V<R$ by [semiprime_margin](#20_single/1_exact::lem::semiprime_margin). Since $V<P$, the quotient is prime to $N$. If it exceeds one, use part 1 of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors) on any of its primes, adding $\delta$ by [tracking](../15_mixed/1_tracking.md#15_mixed/1_tracking::lem::tracking). As $u+\delta\le z+0.5$ and $U+V\le u\le2z$, the ordinary total is at most

   $$
   u+\delta+2(U+V)+7.5V\le8-2.5z-7.5H<4.1 .
   $$

   The second total is at most $3+3(0.2)$. Hence $t_C=N=G$.

3. **A lower bound for the factors.** Cut $t_C$ on its least prime by part 2 of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors). Its multiplicity is at most two. Since $U+\lambda\le1$, the term with $3U$ is at most four including $u+\delta$. The second cost is smaller. Thus we can require $u+\delta+2U+7.5\lambda>4.1$. Substituting $U\le1-\lambda$ and $u+\delta\le x+0.5$ gives both bounds on $5.5\lambda$. Use $2\lambda\le H<x\le1/2$ to obtain the displayed bounds on $x,\lambda$ and their sums. Also $3\lambda\le U$ gives $4.5U>3.1$.

4. **The other quotient.** Comparing $t_D$ with $bp$ gives $\log_n(t_D/N)\le1-y-H<\beta$. As $y+U>1$ and $\beta<\lambda$, part 3 of [tracking](../15_mixed/1_tracking.md#15_mixed/1_tracking::lem::tracking) applies to any prime of the quotient. For multiplicity $j$ in it the full power has logarithm below $\beta$, and $(6.5+j)/j\le7.5$. This leaves $t_D=N$. $\blacksquare$
