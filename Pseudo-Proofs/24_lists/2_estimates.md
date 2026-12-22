---
namespace: 24_lists/2_estimates
imports:
  - ../4_relations/6_entry.md
  - ../9_prime_parameters/1_primes.md
  - ../18_intersection/4_complements.md
  - ../23_rows/1_shapes.md
  - 1_extra.md
---

# Bounds for two extra primes

Take [extras](1_extra.md#24_lists/1_extra::def::extras). When $t_F=Grs$ and $l>\beta$ we want the inequality $y+H+l>1$. In the few remaining cases the bounds below give an affordable cut. In each of the three tables expand $Df+A$ and divide the resulting constant by $D$.

<a id="24_lists/2_estimates::def::five_gaps"></a>`def::five_gaps` << [24_lists/1_extra::def::extras](1_extra.md#24_lists/1_extra::def::extras), [9_prime_parameters/1_primes::def::bounds](../9_prime_parameters/1_primes.md#9_prime_parameters/1_primes::def::bounds)

**Definition (Quantities for the tables).**
Use $p=P_1$, $t=P_3$, $j=U-\Lambda$. For either side with two extra primes of logarithms $\beta<l\le l'$ put

$$
\begin{aligned}
(g_0,\ldots,g_3)&=(y-x,H-2p,t-H+p,L+2H+7.5p-4.1),\\
(g_4,\ldots,g_7)&=(l-\beta,l'-l,u-U,1-z-t-j),\\
(g_8,g_9,g_{10})&=(1-y-t-l-l',x+z-V,1+u-U-2z),\\
(g_{11},g_{12})&=(u+2U+7.5p-4.1,u+2U+7.5j-4.1),\\
g_{13}&=1-y-H-l .
\end{aligned}
$$

Quantities independent of $l,l'$ are also used for small squares. The first eight are nonnegative in the stated range by [pair_cases](../23_rows/1_shapes.md#23_rows/1_shapes::lem::pair_cases). With $r,s$ on side $D$, $g_8,g_9,g_{10}$ are also nonnegative. We will specify when the last three are used.

---

<a id="24_lists/2_estimates::lem::five_c"></a>`lem::five_c` << [def::five_gaps](#24_lists/2_estimates::def::five_gaps), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (Two extra factors at the first source).**
If $t_C=Grs$, we may require $y+H+l>1$ unless it is a small square. In both cases $l'<P_1$ and we may require $g_{11}>0$.

**Proof.**

Outside a small square suppose $g_{13}\ge0$. Then

$$
7.5p>3.1-2y-2H\ge1.1+2l,\qquad p>0.185 .
$$

As $0.75H+l\le U/2\le z\le1-H/2-2l$, we have $l\le(1-1.25H)/3<0.182<p$. Thus $r$ occurs at most twice. With $j=l+l'$ the table<sup>[bounds](../9_prime_parameters/1_primes.md#9_prime_parameters/1_primes::def::bounds)</sup> gives the cost bound

| $f$ | $D$ | $A$ | Bound for $f$ |
| --- | --- | --- | --- |
| $u+2U+8.5l$ | $212$ | $703g_{0}+1016g_{1}+67g_{2}+262g_{3}+67g_{5}+229g_{6}+262g_{7}+1668g_{13}$ | $< 4.04$ |

so cut $t_C$ on $r$ by part 1 of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors), with second cost below $3+4(0.182)<4$.

Now $y+t+l+l'\le1$ and $y+H+l>1$ give $l'<H-t\le p$. For a small square use $l'\le\beta<p$. Hence $p_1$ occurs just once, and we can test it by part 1 of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors) at second cost below $3+3/4$. This gives $g_{11}>0$. All repetitions here and below use [complement_count](../18_intersection/4_complements.md#18_intersection/4_complements::lem::complement_count). $\blacksquare$

---

<a id="24_lists/2_estimates::lem::five_d"></a>`lem::five_d` << [def::five_gaps](#24_lists/2_estimates::def::five_gaps), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (Two extra factors at the second source).**
Suppose $t_D=Grs$. We can require $l'<P_1$, and also $l'<P_4$ if $t_C=Gp_4$. Either $y+H+l>1$ or $r=s$.

If $l>\beta$ and $y+H+l\le1$, we can further require

$$
l\le1/6,\qquad z<l+H,\qquad
(x+z)+(y+z)+y+P_3+8.5l<4 .
$$

**Proof.**

For a small square $l=l'\le\beta$ gives the result by [extra_bounds](1_extra.md#24_lists/1_extra::lem::extra_bounds). Assume henceforth $l>\beta$, so $V=H+t+l+l'$.

1. **Comparing the extra primes.** When $t_C=Gp_4$ and the first alternative of [four_cost](../23_rows/1_shapes.md#23_rows/1_shapes::lem::four_cost) holds, $j=P_4$ and $g_{11},g_{12}>0$. The following bound uses no assumption about $g_{13}$.

   | $f$ | $D$ | $A$ | Bound for $f$ |
   | --- | --- | --- | --- |
   | $l'-j$ | $3270$ | $1635g_{0}+2250g_{1}+2415g_{2}+3270g_{4}+2580g_{8}+690g_{9}+345g_{10}+278g_{11}+322g_{12}$ | $< 0$ |

   If only the second alternative holds, $P_4=p$ and $U\le x+H$. Then $g_{13}\ge0$ would give

   $$
   4.1<u+3U+3p\le5y+4.5H\le4.75-4.5\beta<4.1 .
   $$

   When $g_{13}<0$, we have $l'<H-t\le p$ as at $C$, which proves the remaining assertions in that case.

2. **When the desired inequality fails.** Now $g_{13}\ge0$ and $p>0.185$ as in [five_c](#24_lists/2_estimates::lem::five_c). We have $g_{11}>0$, either from step 1 or from [five_c](#24_lists/2_estimates::lem::five_c) when $t_C$ has five factors. Thus a single table applies to both cases.

   | $f$ | $D$ | $A$ | Bound for $f$ |
   | --- | --- | --- | --- |
   | $l$ | $54$ | $21g_{0}+40g_{1}+5g_{2}+7g_{3}+5g_{5}+5g_{9}+6g_{10}+3g_{11}+44g_{13}$ | $\le 1/6$ |
   | $z-l-H$ | $39$ | $23g_{0}+60g_{1}+85g_{4}+25g_{7}+7g_{10}+16g_{11}+46g_{13}$ | $< 0$ |
   | $x+z+2V+7.5l$ | $758$ | $3717g_{0}+3960g_{1}+525g_{3}+675g_{8}+841g_{9}+1062g_{10}+531g_{11}+5685g_{13}$ | $< 4.08$ |
   | $x+2y+2z+t+8.5l$ | $386$ | $1171g_{0}+1830g_{1}+167g_{3}+386g_{5}+345g_{7}+386g_{8}+297g_{10}+321g_{11}+2509g_{13}$ | $< 4$ |

   Hence $l<p$. If $r<s$, cut $t_D$ on $r$ by part 1 of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors) using the third row, with second cost below $3+3/6$. Thus $l'=l<p$, and the other rows give the retained bounds. $\blacksquare$
