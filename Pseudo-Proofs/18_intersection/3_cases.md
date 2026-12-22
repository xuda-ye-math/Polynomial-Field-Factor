---
namespace: 18_intersection/3_cases
imports:
  - ../4_relations/6_entry.md
  - ../6_four_points/2_rows.md
  - ../15_mixed/1_tracking.md
  - 1_data.md
  - 2_repeated.md
---

# The remaining intersecting lists

Assume [intersection](1_data.md#18_intersection/1_data::def::intersection), with neither the entry in [fourth_list](2_repeated.md#18_intersection/2_repeated::lem::fourth_list) nor the three entries of [three_entries](2_repeated.md#18_intersection/2_repeated::lem::three_entries). All parameters now have either two or three factors.

<a id="18_intersection/3_cases::lem::three_cases"></a>`lem::three_cases` << [18_intersection/1_data::def::intersection](1_data.md#18_intersection/1_data::def::intersection)

**Lemma (Counting factors of the least common multiple).**
We have $x>26/55>0.472$. There are three cases.

1. **At least five factors of $G$.** There is a triple $h_*$ with $\log_n(G/h_*)>2b_1(x)$.
2. **Four factors of $G$ and a semiprime $h'$.** Every factor of $G$ has logarithm above $b_1(x)$. For any triple $h_*$, $G=h_*s$ with $s$ a prime not dividing $h_*$. The semiprime contains $s$ and one prime of $h_*$.
3. **Four factors of $G$ and no semiprime.** The factors are distinct primes and all four triple divisors occur.

**Proof.**

A triple of distinct primes has all three logarithms above $b_1(x)$. Otherwise all supports are two-element sets. A pairwise intersecting family of pairs with empty total intersection consists of the three edges of a triangle. Indeed two edges sharing a vertex force the third edge to avoid that vertex, and no other pair meets all three.

If some prime $p$ in that triangle never occurs singly, the entries on its two edges are $p^2r,p^2s$. The opposite edge cannot carry $rs$ by assumption, so it carries $r^2s$ or $rs^2$. Both primes occur singly elsewhere. Thus in every case there is a triple with all logarithms above $b_1(x)$. It gives $x>3b_1(x)$ and hence $x>26/55$.

1. **At least five factors.** If $P\le b_1(x)$ for some prime $p$ of $G$, take $h_*=p^2r$. An entry with three distinct primes avoids $p$, contains $r$, and contributes two further factors with logarithms above $b_1(x)$. If no such entry exists, the opposite edge of the triangle gives two such further factors beyond $h_*$ by the preceding triangle argument. This proves case 1 when there is such a $p$, and rules it out in the four-factor cases. If all logarithms exceed $b_1(x)$, the bound in case 1 holds for any triple.

2. **Four factors with a semiprime.** In the remaining cases all prime logarithms exceed $b_1(x)\ge\beta$. Any two-factor divisor of a triple $h_*$ has logarithm below $0.5-\beta<\sigma$, so cannot be a semiprime entry. If $G=h_*$, all entries would equal $h_*$, contrary to the gcd condition. Thus $G$ has at least four factors. With four, any semiprime entry must contain the prime $G/h_*$, which is new since the semiprime is squarefree.

3. **Four triple divisors.** Any repeated prime in $G$ would occur in all triple divisors. With four distinct primes, omitting one of the four triple divisors would also leave a common prime. $\blacksquare$

---

<a id="18_intersection/3_cases::lem::first_two"></a>`lem::first_two` << [18_intersection/1_data::def::intersection](1_data.md#18_intersection/1_data::def::intersection), [18_intersection/1_data::def::transfer_data](1_data.md#18_intersection/1_data::def::transfer_data)

**Lemma (Meeting the conditions in cases one and two).**
The first two cases in [three_cases](#18_intersection/3_cases::lem::three_cases) give [transfer_data](1_data.md#18_intersection/1_data::def::transfer_data) including the inequality for $\bar h$.

**Proof.**

Use $\bar h=h_*$ in case 1 and $\bar h=h'$ in case 2. In both,

$$
3x+2\log_n(G/\bar h)>3x+4b_1(x)>2.01
$$

by $x>26/55$. Apply [full_test](1_data.md#18_intersection/1_data::lem::full_test) throughout.

1. **At least five factors.** Here $\Lambda>0.4309+2\beta>0.724$. Thus $U-\Lambda<0.276$. An outside prime of multiplicity $j$ in $t_C$ has $(6.5+j)l>1.1$ and $jl<0.276$, giving $j\le2$ and $l>\alpha$. An inside prime occurs at most twice in $G$, and $0.276<3\alpha$, so its multiplicity in $t_C$ is at most four.

   With at least six factors take the smallest in [full_test](1_data.md#18_intersection/1_data::lem::full_test) to get $U>3.1/(2+10.5/6)>0.826$. With only five we have $t_C=G$. The least factor of $h_*$ has logarithm at most $1/6$ and multiplicity at most two. Thus $U>(3.1-8.5/6)/2>0.841$.

   For $\ell\mid h_*$ we have $U-l>2\alpha+2\beta$. For other primes $\ell\mid t_C$, $U-l>0.4309+\alpha$ since $G/h_*$ contains at least two factors. These give the remaining bound $x+U-l>1$.

2. **Four factors with a semiprime.** Write $t_C=Gv$, $V=\log_n v$. Compare with $ch'$ in [mixed_rows](../6_four_points/2_rows.md#6_four_points/2_rows::lem::mixed_rows) to get

   $$
   V\le1-z-\log_n(G/h')<1-x-2b_1(x)<0.213 .
   $$

   For composite $v$ the least prime has logarithm below $\beta$, hence occurs only in $v$. Its increment is at most $4.25V<1.1$, contradicting [full_test](1_data.md#18_intersection/1_data::lem::full_test). A prime $v$ must have $V>\beta$ by the same test since every factor of $G$ has logarithm above $\beta$.

   If $v=1$, then $\Lambda<2x-\beta$ by the overlap of $h_*,h'$. Cut $t_C$ on the least prime of $h_*$ by part 2 of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors), of multiplicity at most two. Including [tracking](../15_mixed/1_tracking.md#15_mixed/1_tracking::lem::tracking), the ordinary bound is

   $$
   1+\max\{2(0.854)+7.5/6,3(0.854)+3/6\}<4.1 .
   $$

   The second bound is at most $1+2(0.854)+3/6<4$.

   Thus $t_C$ has exactly five factors and $U>\sigma+3\beta>0.805$, $U-l>4\beta$. A factor of multiplicity three requires $h_*=p^2r$, $G=p^2rs$, $v=p$. An entry missing $p$ must be $rs$. An entry missing $r$ is $ps$ since $p^2s$ is excluded by the assumption on [three_entries](2_repeated.md#18_intersection/2_repeated::lem::three_entries). Thus all three pairwise products are below $a$. In the other cases all multiplicities are at most two. $\blacksquare$
