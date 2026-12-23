---
namespace: references
---

# References

The links below identify the external results and the sources of the constructions. Bounds for the present input model are derived in the proof.

<a id="references::ref::Harvey_van_der_Hoeven"></a>`ref::Harvey_van_der_Hoeven`

David Harvey and Joris van der Hoeven, [Integer multiplication in time $O(n\log n)$](https://annals.math.princeton.edu/2021/193-2/p04), *Annals of Mathematics* 193 (2021), 563–617. The main result in §1 (Th. 1.1) gives the quasi-linear bit bound used here.

---

<a id="references::ref::Modern_Computer_Arithmetic"></a>`ref::Modern_Computer_Arithmetic`

Richard P. Brent and Paul Zimmermann, [Modern Computer Arithmetic](https://doi.org/10.1017/CBO9780511921698), Cambridge University Press, 2010. Sections 1.6.3 and 2.5 give fast gcd and modular inversion.

---

<a id="references::ref::Modern_Computer_Algebra"></a>`ref::Modern_Computer_Algebra`

Joachim von zur Gathen and Jürgen Gerhard, [Modern Computer Algebra](https://doi.org/10.1017/CBO9781139856065), third edition, Cambridge University Press, 2013. Chapters 9–11 cover fast arithmetic, evaluation, interpolation and Euclidean algorithms.

---

<a id="references::ref::Kedlaya_Umans"></a>`ref::Kedlaya_Umans`

Kiran S. Kedlaya and Christopher Umans, [Fast polynomial factorization and modular composition](https://doi.org/10.1137/08073408X), *SIAM Journal on Computing* 40 (2011). We use the ideas of digit expansion and reduction of multivariate evaluation to small grids. See §4 of the [authors' version](https://users.cms.caltech.edu/~umans/papers/KU08-final.pdf).

---

<a id="references::ref::OpenAI"></a>`ref::OpenAI`

OpenAI, [Deterministic Polynomial Factorization over Prime Fields](https://github.com/openai/math/tree/main/preprints/Deterministic-Polynomial-Factorization-over-Prime-Fields-October-4-2026), preprint, 4 October 2026. See §§2, 4 and 8–9 for the tournament, cyclic cover and lattice at infinity that motivate the constructions here. The prime-field running time is not an input to the proof.

---

<a id="references::ref::Tang"></a>`ref::Tang`

Qiyue Tang, [Deterministic Polynomial-Time Factorization over Finite Fields](https://hexagonmath.org/2611.00135v3), Hexagon preprint 2611.00135v3, 2026. The [polynomial-time bound](https://hexagonmath.org/pdf/2611.00135v3#page=2) (Th. 1.1 and Remark 1.2) uses a prime-field algorithm and a zero-free half-plane for Dedekind zeta functions. The [reduction by absolute Frobenius](https://hexagonmath.org/pdf/2611.00135v3#page=4) (Prop. 3.1) gives split squarefree polynomials over the prime field.

---

<a id="references::ref::Grenie_Molteni"></a>`ref::Grenie_Molteni`

Loïc Grenié and Giuseppe Molteni, [Conditional upper bound for the $k$-th prime ideal with given Artin symbol](https://arxiv.org/html/1906.01994v2), main theorem in §1, with $k=0$. The base field is $\mathbb Q$ here. In the proof the zeta function used for the zero estimates is that of the top field.

---

<a id="references::ref::Curves"></a>`ref::Curves`

The Stacks Project Authors, [Algebraic Curves](https://stacks.math.columbia.edu/download/curves.pdf), §53.5 on [Riemann–Roch and duality](https://stacks.math.columbia.edu/tag/0B5B) and §53.12 on [Riemann–Hurwitz](https://stacks.math.columbia.edu/tag/0C1B). We use the tame ramification formula and the vanishing of the first cohomology of a line bundle of degree greater than $2g-2$.

---

<a id="references::ref::Abelian_varieties"></a>`ref::Abelian_varieties`

J. S. Milne, [Abelian Varieties](https://www.jmilne.org/math/CourseNotes/AV110.pdf), §6 (Th. 6.2) on multiplication by an integer, and [Jacobian Varieties](https://www.jmilne.org/math/xnotes/JVs.pdf), §1 (Th. 1.1) on the variety of divisor classes of degree zero.

---

<a id="references::ref::Hanaki_Uno"></a>`ref::Hanaki_Uno`

Akihide Hanaki and Katsuhiro Uno, [Algebraic structure of association schemes of prime order](https://doi.org/10.1007/s10801-006-6923-7), *Journal of Algebraic Combinatorics* 23 (2006), 189–195, §3 (Th. 3.3). The prime-order structure used here is proved in the text.
