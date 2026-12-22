---
namespace: 25_third/5_thresholds
imports:
  - ../4_relations/6_entry.md
  - ../6_four_points/2_rows.md
  - ../19_transfer/2_thresholds.md
  - ../23_rows/4_coprime.md
  - ../24_lists/1_extra.md
  - 1_exception.md
  - 3_count.md
  - 4_failures.md
---

# Three tests at fixed thresholds

The bound for one cut must also hold for later descendants. The tests below use only the number of factors of $K$ and the size of its least prime to choose the threshold. They can continue after the parameters have changed.

<a id="25_third/5_thresholds::prop::third_divides"></a>`prop::third_divides` << [25_third/1_exception::def::last_cells](1_exception.md#25_third/1_exception::def::last_cells), [4_relations/6_entry::def::budget](../4_relations/6_entry.md#4_relations/6_entry::def::budget)

**Proposition (Divisibility at the third source).**
We can require $K\mid t$ throughout [last_cells](1_exception.md#25_third/1_exception::def::last_cells). Thus $G_b$ divides every partner nonmultiple at $E$. When $G$ has three factors the internal nonmultiples at $C,D,E$ are divisible by $G,G,G_b$ respectively.

**Proof.**

Restore [no_exception](3_count.md#25_third/3_count::prop::no_exception). Use [many_chains](../19_transfer/2_thresholds.md#19_transfer/2_thresholds::lem::many_chains) with three separate histories per cell. At the first failure in a class of returns, start cutting nonmultiples with $B$ at most the specified threshold. At later returns of this class continue the test below the same threshold, including equality. Let $k$ be as in [failure_sizes](4_failures.md#25_third/4_failures::lem::failure_sizes).

| Class | Threshold |
| --- | --- |
| $K$ has four factors | $0.731$ |
| $K$ has three factors and $k>0.2$ | $0.654$ |
| $K$ has three factors and $k\le0.2$ | $0.707$ |

Every failure is included by [failure_sizes](4_failures.md#25_third/4_failures::lem::failure_sizes). Even if the current $K$ divides a descendant, the following bounds cover its cut. The charge for source and repetitions is at most $T_0=1.5-x<1.12$ since $Z\ge x$. Every degree has at least three factors and is not a prime power.

1. **Three factors.** Use part 2 of [factors](../4_relations/6_entry.md#4_relations/6_entry::lem::factors) on the least prime with logarithm $l$. Its multiplicity is at most two. The term with $3B$ costs at most $1.12+4(0.731)<4.1$, using $3l\le B$. The other term is below $4.08$ at a failure by [failure_sizes](4_failures.md#25_third/4_failures::lem::failure_sizes). If $K\mid t$, only the last two classes occur. The ordinary bounds for the other term in these classes are

   $$
   1.12+4.5(0.654)<4.1,\qquad 1.12+2(0.707)+7.5(0.2)<4.1
   $$

   since $l\le k$.

2. **At least four factors.** For $B\le0.707$ apply [power_cost](../6_four_points/2_rows.md#6_four_points/2_rows::lem::power_cost) with total $1.12+4.125(0.707)<4.1$. For $B>0.707$ only the first class occurs and $K=t_C$ since $K\mid t_C$ and $t_C$ has four factors whenever $K$ does. By [coprime_four](../23_rows/4_coprime.md#23_rows/4_coprime::lem::coprime_four) or [extra_bounds](../24_lists/1_extra.md#24_lists/1_extra::lem::extra_bounds) we have $B\le0.731<U$. Thus we have a failure of the second kind in [failure_sizes](4_failures.md#25_third/4_failures::lem::failure_sizes). Then $d>1$. Cut on a prime of $d$ with full multiplicity at ordinary total at most

   $$
   1.12+2(0.731)+7.5(0.0704)<4.1 .
   $$

All second costs are at most $1.12+3(0.731)<4$. The thresholds stay fixed on their respective subsequences, which proves the total bound. $\blacksquare$
