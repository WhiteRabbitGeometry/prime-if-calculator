# The Matryoshka Projection Theorem

**Benjamin Jason Ortlip and WhiteRabbitGeometry**  
Research argument, release v1.0.0; 22 December 2026.

This document provides the proof for the December 2026 release. It is a mathematical argument for examination, not an external referee report. The key ingredient is the classical theorem on positive solutions of Pell's equation.

## Definitions

For each prime ℓ and positive integer n, write vℓ(n) for its ℓ-adic valuation. For an integer m ≥ 2 define the mth-power-free kernel

$$K_m(n)=\prod_{\ell\ \mathrm{prime}}\ell^{v_\ell(n)\bmod m}.$$

All but finitely many factors are 1. Equivalently, n = AᵐKₘ(n), where A = ∏ℓ ℓ^⌊vℓ(n)/m⌋.

**Lemma 1 (Kernel equality).** For positive integers u and v, Kₘ(u) = Kₘ(v) if and only if vℓ(u) − vℓ(v) is divisible by m for every prime ℓ. Equivalently, u/v is a positive rational mth power.

**Proof.** Unique prime factorization identifies equality of the two products with equality of the exponent remainders. The characterization of rational mth powers follows by clearing denominators, or by unique factorization of a positive rational. ∎

In particular, when m is even, kernel equality implies equality of the squarefree parts.

## The theorem

Let P be the set of positive primes. Define Φₘ(p) = Kₘ(p²−1).

**Theorem.**

1. For every even m ≥ 6, Φₘ is injective on P.
2. For m = 4, the only unordered pair of distinct primes with equal images is {2, 7}.
3. Six is the least integer m ≥ 2 such that Φₘ is injective on P.

The third assertion does not say that every m greater than six works: the proof covers even m.

### Lemma 2 (Same squarefree part implies a common Pell family)

Suppose p < q are distinct primes with Φₘ(p) = Φₘ(q), for even m ≥ 4. Write

$$p^2-1=da^2,\qquad q^2-1=db^2,$$

where d is their common squarefree part, and a,b are positive integers. By Lemma 1 the squarefree parts do agree. Also d > 1: for an integer n ≥ 2,

$$(n-1)^2<n^2-1<n^2,$$

so n²−1 cannot be a square.

Thus (p,a) and (q,b) solve the same positive Pell equation x²−dy² = 1. Let (x₁,y₁) denote its fundamental positive solution. Classical Pell theory gives all positive solutions as

$$x_n+y_n\sqrt d=(x_1+y_1\sqrt d)^n,\qquad n\ge 1.$$

In particular, the x-coordinates are strictly increasing. ∎

### Lemma 3 (Prime coordinates occur only at powers of two)

If xₙ is prime, then n is a power of two, including 2⁰ = 1.

**Proof.** Otherwise write n = tr, where r > 1 is odd. Expand

$$x_n+y_n\sqrt d=(x_t+y_t\sqrt d)^r.$$

The rational part contains terms with even exponent of √d. For an even index j, 0 ≤ j ≤ r−1, its term contains the factor xₜ^(r−j), with r−j ≥ 1. Consequently xₜ divides xₙ. Since 1 < xₜ < xₙ, this contradicts primality. ∎

By Lemmas 2 and 3, p = x_{2^i}, q = x_{2^j}, for integers 0 ≤ i < j.

### Lemma 4 (Doubling ratio)

Squaring a Pell solution and using xₜ²−dyₜ²=1 gives

$$x_{2t}=2x_t^2-1,\qquad y_{2t}=2x_ty_t.$$

Iterating the latter identity from i to j gives

$$\frac{q^2-1}{p^2-1}=\left(\frac{y_{2^j}}{y_{2^i}}\right)^2
=\left(2^{j-i}\prod_{h=i}^{j-1}x_{2^h}\right)^2.$$

This ratio is an integer. ∎

### Proof of the theorem, cases

**Case A: p is odd.** The product in Lemma 4 contains p as its first x-coordinate. The next coordinate is 2p²−1 ≡ −1 (mod p). Each subsequent coordinate is 1 modulo p, by the same recurrence. Since p does not divide 2, and since p itself is prime, the valuation of the inner product at p is precisely 1. After squaring, the valuation of the ratio at p is precisely 2.

But kernel equality by Lemma 1 requires that every valuation of the ratio be divisible by m. For even m ≥ 4, 2 is not divisible by m, a contradiction.

**Case B: p = 2.** We have p²−1 = 3, hence d = 3 and the fundamental positive Pell solution is (2,1). The first two doubling coordinates are 2 and 7. If q = 7, the ratio is

$$(7^2-1)/(2^2-1)=48/3=16=2^4.$$

Among even m ≥ 4, kernel equality holds precisely for m = 4.

If q > 7, its doubling index is at least 2. The product in Lemma 4 contains the factor 7 exactly once in valuation: subsequent doubling coordinates are −1 and then 1 modulo 7, and the factor 2 is coprime to 7. The ratio's valuation at 7 is therefore 2, contradicting kernel equality for every even m ≥ 4.

These cases exhaust all possible pairs of distinct primes. Therefore no collision occurs for even m ≥ 6, and {2,7} is exactly the m = 4 exception. ∎

### Sharpness

The following are explicit prime collisions for every smaller integer m ≥ 2:

| m | p | q | Common kernel | Ratio (q²−1)/(p²−1) |
|---:|---:|---:|---:|---:|
| 2 | 2 | 7 | 3 | 2⁴ |
| 3 | 2 | 5 | 3 | 2³ |
| 4 | 2 | 7 | 3 | 2⁴ |
| 5 | 74,731 | 1,164,941 | 5,584,722,360 | 3⁵ |

For m = 5, the two square-minus-one values are 5,584,722,360 and 1,357,087,533,480; their ratio is 243. Trial division through the integer square roots establishes that both inputs are prime. The included tests reproduce the collisions independently.

Together with injectivity at m = 6, these witnesses establish that six is the smallest modulus with injectivity on the prime domain.

## Corollaries

### Complementary projections

For every prime ℓ, its exponent modulo 6 is uniquely determined by the residues a modulo 2 and b modulo 3:

$$v_\ell(n)\bmod6=(3a+4b)\bmod6.$$

Consequently the ordered pair (K₂(n), K₃(n)) is equivalent to K₆(n) by unique prime factorization and the Chinese remainder theorem. Neither projection is sufficient on the prime domain by itself, as demonstrated by the m = 2 and m = 3 collisions.

### Bounded reconstruction on the image (without factoring F)

Given a canonical F = Kₘ(p²−1), there is a positive integer A satisfying

$$p^2=FA^m+1.$$

For p ≤ B, every possible A lies in the finite range

$$1\le A\le \left\lfloor ((B^2-1)/F)^{1/m}\right\rfloor.$$

Enumerating this range and checking exact squares, then independently testing their roots for primality, finds the prime if it exists in the given bound. No factorization of F is needed. By the theorem, there is at most one prime solution for canonical F and even m ≥ 6. A noncanonical F may admit a prime equation solution without being the actual kernel; verify power-freeness or the forward projection if F was not trusted.

For m=6 and B=2⁶⁴−1, the universal candidate ceiling is 2,642,245. The optional residue wheel eliminates multipliers that cannot produce a square modulo selected small primes. The algorithm's worst-case search is still exponential in input bit length; we have not proved efficient blind factor recovery. See the included inverse experiment for reproducible checks.

### Pell reconstruction on the image

Given a valid F = PIF(p), compute its squarefree part d. Obtain the fundamental positive Pell solution for d, and test the doubling sequence x₁, x₂, x₄, … for prime coordinates with matching fingerprint. This process eventually finds the unique prime for a valid F, assuming exact arithmetic and unbounded resources. No practical runtime bound is asserted; for an invalid F it may not terminate.

### Ancestry in a Pell family

For odd primes r < q with the same squarefree part of r²−1 and q²−1, the doubling-ratio argument gives vᵣ(q²−1) = 2, because q²−1 is the product of r²−1 and a ratio with valuation 2 at r, and r does not divide r²−1. Thus vᵣ(PIF(q)) = 2. Conversely, an odd prime r with r² dividing PIF(q) and matching squarefree part must precede q, since r² divides q²−1.

## What the theorem does not prove

Injectivity is a statement about distinct primes, not a test of whether an arbitrary integer is prime. The map can collide between a composite and a prime (4 and 31). Injectivity alone does not imply efficient computation or inversion; the separate bounded lift argument above is not a polynomial-time guarantee.

No claim follows about cryptographic security, efficient integer factorization, the distribution of primes, or the physical existence of higher-dimensional optical objects. The illumination and 4D models are documented separately.

## References and provenance

- Keith Conrad, *Pell's Equation, I*, section 5, especially theorem 5.3: https://kconrad.math.uconn.edu/blurbs/ugradnumthy/pelleqn1.pdf
- Benjamin Jason Ortlip and WhiteRabbitGeometry, *Prime Identity Fingerprint*, v1.0.0, 22 December 2026 (included PDF).
- Troika, *Squaring the Circle*, 2013, visual inspiration rather than mathematical authority: https://troika.uk.com/work/works/squaring-the-circle/

Benjamin Jason Ortlip and WhiteRabbitGeometry are credited for this research. WhiteRabbitGeometry is a human-led experimental AI project. Independent verification, peer review, proof-assistant certification, and a literature novelty survey remain outstanding.
