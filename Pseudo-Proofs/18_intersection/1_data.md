---
namespace: 18_intersection/1_data
imports:
  - ../4_relations/6_entry.md
  - ../15_mixed/1_tracking.md
  - ../15_mixed/3_factors.md
  - ../15_mixed/4_semiprimes.md
  - ../16_coprime/1_pair.md
  - ../17_cubes/4_intersection.md
---

# Intersecting lists containing a triple

We now assume the case of [intersecting](../17_cubes/4_intersection.md#17_cubes/4_intersection::prop::intersecting) with at least three factors in some main parameter. As in [three_lists](../15_mixed/1_tracking.md#15_mixed/1_tracking::def::three_lists), $G$ is the least common multiple of the main parameters, and $t_C,t_D$ are the two tracked partner degrees. All factor counts include multiplicities.

<a id="18_intersection/1_data::def::intersection"></a>`def::intersection` << [15_mixed/1_tracking::def::three_lists](../15_mixed/1_tracking.md#15_mixed/1_tracking::def::three_lists), [15_mixed/3_factors::def::thresholds](../15_mixed/3_factors.md#15_mixed/3_factors::def::thresholds), [15_mixed/4_semiprimes::def::semiprimes](../15_mixed/4_semiprimes.md#15_mixed/4_semiprimes::def::semiprimes)

**Definition (An intersecting list).**
The entries meet pairwise and have gcd one. A parameter has two, three or four factors, and at least one parameter has three or more. Each parameter has at least two distinct prime divisors. Each semiprime has logarithm greater than $\sigma=42/115$. The only possible four-factor parameter is $p^3r$ with distinct primes. We call a parameter with three factors a **triple** in this calculation.

Write

$$
b_1(x)=\frac{2.6-3x}{7.5},\qquad b_2(x)=\frac{2.6-3x}{8.5}.
$$

If a prime occurs with multiplicity one or two in an entry then its logarithm exceeds $b_1(x)\ge\beta$ or $b_2(x)\ge\alpha$, respectively, by [factor_test](../15_mixed/3_factors.md#15_mixed/3_factors::lem::factor_test). Every triple has logarithm above $0.4309$, since as in [exact_pair](../16_coprime/1_pair.md#16_coprime/1_pair::lem::exact_pair) the least of its increments $(6.5+j)l$ is at most $(255/94)H$, and $(1+255/94)H>1.6$.

---

<a id="18_intersection/1_data::def::transfer_data"></a>`def::transfer_data` << [def::intersection](#18_intersection/1_data::def::intersection)

**Definition (Conditions at the first tracked row).**
Put $U=U_C$. We will obtain the following conditions.

1. We have $x>0.472$. The list contains a triple $h_*$, and $G$ has at least four factors.
2. The tracked degree $t_C$ has at least five factors and $U>0.805$. For every prime $\ell\mid t_C$ with $l=\log_n\ell$,

   $$
   l>0.1157,\qquad x+U-l>1 .
   $$

3. If $t_C$ has just five factors, either any two distinct primes in $t_C$ have product at most $a$, or every prime $\ell$ in it has multiplicity $j\le2$ and satisfies

   $$
   2U+(6.5+j)l>3.1 .
   $$

We will normally also obtain a main parameter $\bar h$ for which

$$
3x+2\log_n(G/\bar h)>2.01 .
$$

In the exception the main list has exactly four distinct parameter values, all triples, with multiplicities allowed.

---

<a id="18_intersection/1_data::lem::full_test"></a>`lem::full_test` << [def::intersection](#18_intersection/1_data::def::intersection), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Lemma (A test on any prime).**
At $C$ we can impose $2U_C+(6.5+j)l>3.1$ for every $\ell^j\parallel t_C$. We can use the same test at $D$ on any class of returns where the tracked row at $D$ changes only a power of $\log n$ times.

**Proof.**

Use part 1 of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors). Width and repetitions together have exponent at most one by [tracking](../15_mixed/1_tracking.md#15_mixed/1_tracking::lem::tracking) or the stated condition. For $l\ge0.04$ the second cost saves at least $4.5(0.04)$ from the first. If $l<0.04$, then $\ell$ does not divide $G$ by [main_shapes](../15_mixed/3_factors.md#15_mixed/3_factors::lem::main_shapes). Thus $jl\le1-\Lambda$, and the second cost is at most $3+0.08+1-\Lambda<4$ since $\Lambda>H_0\ge2.1/9.5$. $\blacksquare$
