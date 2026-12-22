# Frequently asked questions

Benjamin Jason Ortlip and WhiteRabbitGeometry · v1.2.0

**What am I calculating?**  
The mth-power-free part of p²−1, not the prime factorization of p itself.

**Why is m=6 the default?**  
For distinct primes, kernel equality is impossible at every even m≥6 under the presented proof. Each smaller m=2,3,4,5 has a counterexample.

**Can I use composite inputs?**  
Yes, to study the map. Uniqueness applies to prime inputs only. Try 4 and 31 at m=6.

**What does 288 mean for 17?**  
17²−1=288=2⁵×3², already free of sixth powers. It is also the number of nonzero states in a 17×17 finite plane and of nonzero vectors in the zero fiber of a coordinate projection from a 17⁴-state space. These are precise mathematical constructions. A physical shadow's point count depends on geometry and sample resolution.

**Can I reconstruct the prime from its fingerprint?**  
Yes, on a bounded domain. Enter F, an even modulus m≥6, and an upper bound for p, then search missing multipliers A for a prime square FAᵐ+1. The inverse needs no factorization of F. A square solution is not canonical until F is known to be power-free or verified by the forward calculation. The worst-case search is not polynomial in bit length.

**Is this a primality test?**  
No. The webpage independently tests whether the input is prime using established Miller–Rabin arithmetic. The fingerprint's injectivity is not a test that a supplied integer is prime.

**Does this break RSA encryption?**  
No demonstrated implication. Efficient primality testing, which already exists, is not the secret-prime recovery or efficient integer factorization required for an RSA factoring attack.

**Is the result novel?**  
The proof is offered for scrutiny; novelty has not been established by an independent literature survey. The underlying Pell theory, valuation arithmetic, and Chinese remainder theorem are classical.

**Can I use the package for research?**  
Yes, within the noncommercial license terms; see LICENSE. Cite the research note and version. Mathematical facts and ordinary scholarly citation are not made exclusive by copyright.

**How do I report a counterexample?**  
Supply two distinct verified primes p and q, even m≥6, and their equal exact kernels. A collision involving a composite or a smaller modulus is not a counterexample to the stated theorem.

**What are the prime shadows?**  
The central divisors of p²−1 are p−1 and p+1. For 7 they are 6 and 8, with product 48 and mean 7. They are not generally the central factors of the reduced fingerprint (for 31 the product is 960 but the fingerprint is 15). The midpoint identity holds for composite inputs as well.
