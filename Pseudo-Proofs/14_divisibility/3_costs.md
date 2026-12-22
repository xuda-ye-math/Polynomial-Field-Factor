---
namespace: 14_divisibility/3_costs
imports:
  - ../9_prime_parameters/1_primes.md
  - 1_counts.md
  - 2_tests.md
---

# Costs on the nonmultiple

Use [preliminary](2_tests.md#14_divisibility/2_tests::lem::preliminary) before any cut here. Let $l$ be the logarithm to base $n$ of the least prime factor of $t$.

<a id="14_divisibility/3_costs::lem::mismatch_table"></a>`lem::mismatch_table` << [14_divisibility/1_counts::def::mismatch](1_counts.md#14_divisibility/1_counts::def::mismatch), [9_prime_parameters/1_primes::def::bounds](../9_prime_parameters/1_primes.md#9_prime_parameters/1_primes::def::bounds)

**Lemma (Six numerical bounds).**
With $B$ as in [last_rows](1_counts.md#14_divisibility/1_counts::lem::last_rows), the first three rows apply to every remaining mismatch. The last three also require

$$
2l\le U-P,\qquad B+2U+7.5l\ge4.1 .
$$

| $f$ | $D$ | $G$ | Bound for $f$ |
| --- | --- | --- | --- |
| $B+2U+3.75P$ | $136$ | $1066g_{1}+467g_{2}+607g_{3}+790g_{4}+270g_{6}+2g_{7}+140g_{9}$ | $< 4.076$ |
| $11/6-2x+4.375U$ | $136$ | $743g_{1}+144g_{2}+284g_{3}+280g_{4}+525g_{6}+70g_{7}+140g_{9}$ | $< 4.076$ |
| $-P$ | $16$ | $21g_{1}+4g_{3}+25g_{5}+15g_{6}+2g_{7}+8g_{8}+4g_{9}$ | $< -0.254$ |
| $-l$ | $6$ | $17g_{1}+4g_{3}+g_{5}+17g_{6}+4g_{8}+4g_{9}+12g_{10}+4g_{11}$ | $< -0.188$ |
| $U-P-l$ | $240$ | $325g_{1}+68g_{3}+89g_{5}+271g_{6}+18g_{7}+104g_{8}+68g_{9}+32g_{11}$ | $< 0.210$ |
| $4/3-\rho+2U+7.5l$ | $43$ | $321g_{1}+70g_{3}+275g_{6}+g_{7}+115g_{8}+70g_{9}+255g_{10}+25g_{11}$ | $< 4.063$ |

**Proof.**

Use [bounds](../9_prime_parameters/1_primes.md#9_prime_parameters/1_primes::def::bounds) with $G$ for the combination and the following quantities, which are nonnegative by [mismatch_bounds](1_counts.md#14_divisibility/1_counts::lem::mismatch_bounds) and [preliminary](2_tests.md#14_divisibility/2_tests::lem::preliminary), with the last two used only as stated.

$$
\begin{aligned}
(g_1,\ldots,g_5)&=(y-x,z-y,1-y-z,x-A,U-2/3),\\
(g_6,g_7)&=(1+x-y-U-2V,1+x-y-U-2\rho),\\
(g_8,g_9)&=(1-U-y+A-2V,L+2A+7.5V+\rho-4.1),\\
(g_{10},g_{11})&=(U-P-2l,B+2U+7.5l-4.1).
\end{aligned}
$$

Expansion gives the six bounds. $\blacksquare$
