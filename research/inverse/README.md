# Matryoshka inverse reconstruction — factorization-free bounded lift search

Benjamin Jason Ortlip / WhiteRabbitGeometry, 22 December 2026  
Research module included in Prime Identity Fingerprint v1.2.0.

## The result

For even m ≥ 6, a valid fingerprint F = Kₘ(p²−1) satisfies the exact identity

$$p^2=F A^m+1,$$

where A is the positive integer whose mth power was removed.

Rather than factor F or scan primes, try the possible positive integers A in increasing order. Compute the exact integer square root of F Aᵐ+1. When the result is a perfect square, independently test whether its root is prime. The projection theorem implies that at most one prime can match a **canonical** fingerprint. A composite square root is not sufficient.

This is a direct inversion procedure; the only primality classification used by the implementation is established deterministic 64-bit Miller–Rabin.

## Finite bound and correctness

Assume 2 ≤ p ≤ B. Then

$$A\le\left\lfloor\left(\frac{B^2-1}{F}\right)^{1/m}\right\rfloor.$$

The search exhausts every possible multiplier within this bound, so it is complete on that finite domain. All arithmetic, including the root bound and square checks, uses Python integers. For m=6, B=2⁶⁴−1, and any positive F, the absolute multiplier ceiling is 2,642,245. A square F cannot occur for even m since that would make p²−1 a square.

The algorithm accepts F as a claimed power-free fingerprint. If F is not actually mth-power-free, finding a prime solution only certifies the equation, not that F equals its canonical fingerprint. A trusted forward calculation or separate verification of power-freeness is necessary for that assertion. The benchmark generates every positive case using a separate factorization-based forward oracle. The negative control F=2 is canonical.

This is O((B²/F)^(1/m)) candidate square checks, ignoring their bit-operation cost. For m=6 the universal upper bound is O(B^(1/3)), substantially fewer candidates than scanning an entire bound B, but still exponential in the worst-case bit length. No polynomial-time inversion or factorization theorem follows.

### Residue wheel

An optional filter eliminates multipliers that cannot yield a square modulo 7, 13 or 19. It builds admissible residues modulo 1729 and enumerates them in increasing order after the first 32 lifts. Every true perfect square necessarily passes these modular checks, so the filter introduces no false negatives. It reduces square checks but may add setup overhead on short searches.

### Why small removed multipliers are plausible

The following exact congruences explain why the randomly sampled multipliers are frequently small. For an odd prime p, 2 divides A (at m=6) exactly when p ≡ ±1 (mod 32); one of p−1 and p+1 contributes exactly one factor of 2. For an odd prime ℓ, ℓ divides A exactly when p ≡ ±1 (mod ℓ⁶), since no odd prime divides both p−1 and p+1. Large removed powers therefore impose strong arithmetic constraints. These identities do not establish a distributional theorem or a worst-case small multiplier bound.

## Reproduced experiment

256 random primes across 16-, 32-, 48-, and 64-bit ranges (64 per range), 14 specially constructed congruence primes, and 8 known examples were tested. The random generator and deterministic prime test are documented in benchmark.py; seed=17288. Random sampling uses independent odd candidate draws followed by primality rejection. The forced examples intentionally create large removed powers. All 278 fingerprints were recovered by both the plain search and the residue wheel.

| Random sample metric | Result |
|---|---:|
| Total | 256 |
| A=1 | 218 |
| A≤2 | 255 |
| Maximum A | 4 |
| Median inverse time on this run | 0.054751 ms |
| Median reference forward time on this run | 0.244238 ms |

Largest forced multiplier observed: 512, with p=180143985094819841 and F=1801439850948198420. Plain inversion took 512 square checks; the residue filter took 361. The measured plain time was 0.262 ms versus 0.486 ms with the wheel, demonstrating that reducing checks is not always faster on small problems.

Negative control F=2: no solution within the entire 64-bit bound. Plain search checked 2,353,973 candidates (1.707 seconds on this run); the residue-wheel search checked 123,924 candidates (0.102 seconds). Both returned no preimage in range.

Timing is machine-dependent and compares different operations on a small sample; it is not a benchmark against all possible inversion or factorization algorithms. SymPy factorint generated the forward oracle; the inverse itself does not use it. Raw rows and summary are included.

## Factor recovery: what is and is not established

If a composite integer N and a valid fingerprint of a prime factor p are supplied, the inverse can recover p and the exact quotient N/p if the bound includes p. This is **recovery given side information**, not blind factorization.

If only N is supplied, its own fingerprint Kₘ(N²−1) necessarily divides N²−1, and

$$\gcd(N,K_m(N^2-1))=1.$$

Thus taking the gcd of a composite with its own fingerprint does not expose any nontrivial factor. That does not rule out every future structural route, but it rules out this direct approach. Distinct factors of N need not have visible fingerprints in N²−1.

No RSA break, blind efficient factorization, or cryptographic security claim is made. The prototype's deterministic primality classifier supports at most unsigned 64-bit integers. Public fingerprints are not secrecy-preserving representations; the intended use is mathematical identification. Worst-case scaling beyond bounded examples is unresolved.

## Reproduce

Python 3.10+; no dependencies for the inverse or unit tests.

```sh
python inverse.py 147
python inverse.py 15 --bound 31
python inverse.py 2 --no-wheel
python -m unittest -v test_inverse.py
```

The benchmark alone needs SymPy, version 1.14 used for this run.

```sh
python -m pip install sympy==1.14.0
python benchmark.py
```

The benchmark rewrites results.csv and summary.json. The supplied measurements are the original run.

## References

- Companion Matryoshka Projection Theorem proof, PIF release v1.2.0 (Ortlip and WhiteRabbitGeometry, 2026).
- Deterministic Miller–Rabin base set: https://miller-rabin.appspot.com/
- Standard exact integer square root: https://docs.python.org/3/library/math.html#math.isqrt
- Classical Pell inverse route: https://crypto.stanford.edu/pbc/notes/contfrac/pell.html
- NIST SP 800-56B Rev.2 (RSA context): https://csrc.nist.gov/pubs/sp/800/56/b/r2/final

Credit: Benjamin Jason Ortlip and WhiteRabbitGeometry (human-led experimental AI project). The bounded inversion argument is elementary and reproducible; algorithmic novelty has not been established. No external peer review or proof-assistant certification has been performed.
