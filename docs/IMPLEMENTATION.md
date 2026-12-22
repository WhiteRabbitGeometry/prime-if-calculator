# Implementation and computational limits

Benjamin Jason Ortlip and WhiteRabbitGeometry · v1.2.0

## Standalone architecture

- index.html contains CSS, a BigInt arithmetic engine in a nonexecuting script block, and plain JavaScript UI logic.
- The engine runs in a Blob Web Worker when permitted by the browser. There is a bounded synchronous fallback for environments that deny workers.
- No network calls are required. All inputs are processed on the visitor's device. Optional reference links navigate externally.
- The test runner extracts the exact engine and UI functions from index.html, so the distributed artifact and the tested code are the same.
- Use a current browser supporting BigInt, canvas, Worker (optional), and Array.findLastIndex. Node.js 20+ is recommended for the tests.

## Arithmetic

For p between 2 and 2⁶⁴−1, factor p−1 and p+1 independently. Combine prime valuations, then construct the kernel by reducing exponents modulo m. This avoids directly factoring the up-to-128-bit product p²−1. The case p+1 = 2⁶⁴ is handled by removal of its factor 2 before primality classification.

The program uses small-prime trial division and Pollard's rho. Deterministic Miller–Rabin with the established seven-base set classifies unsigned 64-bit inputs. It reconstructs p²−1 from the factors and verifies AᵐF = p²−1. Difficult factorization can fail or time out rather than return a fabricated value.

Reference for the base set: https://miller-rabin.appspot.com/ .

## Inverse module

`inverseCompute(F,B,m)` searches exact lifts A satisfying p² = FAᵐ+1 for even m ≥ 6, using a BigInt integer root, a bounded multiplier range, and an optional residue wheel modulo 7, 13 and 19. It does not call the factoring routine during inversion. The independent primality test classifies square roots, and composite roots are skipped.

The browser labels the result a prime equation solution until the optional canonical verification calls the forward factorization routine on the recovered prime. Invalid or noncanonical F is not silently treated as a valid fingerprint. The inverse is confined to the unsigned 64-bit prime range and can time out. The Python counterpart, recorded 278-case dataset, tests and benchmark script are in `research/inverse/`.

## Security and cryptography

This package does not break RSA or provide a new primality test. Its independent primality classifier is Miller–Rabin. The theorem proves uniqueness of a fingerprint on primes, not how to distinguish arbitrary primes from composites using fingerprints.

RSA publishes a modulus formed from two secret primes. Knowing that the modulus is composite does not recover those primes. A method for determining primality is not in itself a method for efficiently factoring an RSA-size composite. The included bounded arithmetic engine is not suitable for analyzing modern RSA key sizes.

No cryptographic use is recommended, and no security guarantee is claimed. A fingerprint is not necessarily shorter than its input and is not a cryptographic hash. No cryptographic break or efficient blind factorization algorithm has been demonstrated. The bounded multiplier search does not require factoring F, but worst-case complexity still grows exponentially with bit length.

Reference: NIST SP 800-56B Rev. 2, *Recommendation for Pair-Wise Key-Establishment Schemes Using Integer Factorization Cryptography*: https://csrc.nist.gov/pubs/sp/800/56/b/r2/final .

## Tests and limitations

Tests use a separate sieve and integer-factorization implementation to compare many small cases, explicit collision witnesses, and the exact mathematical projections and optical model. They also syntax-check the embedded JavaScript. They do not constitute a universal proof, full cross-browser accessibility audit, or independent peer review. The release has not been live browser playtested.

For reporting a reproducible failure, include the input, modulus, exact decimal fingerprints, factorization if available, environment and version.

## Prime shadows display

The midpoint and divisor ranks use exact BigInt arithmetic from the already-computed factorization; the divisor count is the product of (e+1) over all factor exponents. For up to 50,000 divisors, the UI enumerates and sorts the complete divisor sequence and verifies its central pair; larger sequences are not allocated. The midpoint p and full product p²−1 remain exact across the forward calculator’s entire range.
