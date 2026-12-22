# Prime Identity Fingerprint (PIF)

**Benjamin Jason Ortlip and WhiteRabbitGeometry**

An offline, dependency-free calculator and interactive visual laboratory for the Matryoshka Projection Theorem. Calculate a prime's power-free fingerprint, inspect its arithmetic, compare two inputs, and explore complementary projections.

## Try it

Open [index.html](index.html) in a modern browser. If GitHub displays source instead of rendering it, download the file and open it locally, or use GitHub Pages (see below).

1. Enter an integer p, and optionally a second integer q.
2. Set the power m (default: **6**).
3. Click **Calculate**. The new **Prime shadows** display shows the two central factors p−1 and p+1, their midpoint, full product, fingerprint, and ordered factor pairs. The default example is 7, with shadows 6 and 8. A **Compare 6 and 7** example illustrates the same midpoint identity for a composite and a prime. The calculator independently verifies primality and shows discarded powers.
4. The first input’s fingerprint and power automatically populate **Inverse reconstruction**. Press **Reconstruct prime** to run the search; optional forward verification checks the result. You can also enter a different fingerprint yourself.
5. The first input also selects the binocular coordinate size and shadow light count. Edit each laboratory independently, or use its synchronization button to restore the calculator selection. The shadow screen opens in individual-outline mode. Animate the radii and ring rotation, or adjust sampling with the slider.

No installation, account, server, external library or network is needed to calculate. The HTML is the complete application. Reference hyperlinks are optional.

## What does it do?

For a positive integer n, let vℓ(n) denote the exponent of prime ℓ in n. Define

$$K_m(n)=\prod_{\ell\ \text{prime}} \ell^{v_\ell(n)\bmod m}.$$

The Prime Identity Fingerprint is

$$\mathrm{PIF}(p)=K_6(p^2-1).$$

Square p, subtract one, factor the result, reduce each exponent modulo 6, and multiply the retained factors.

### Prime shadows: the 6–7–8 example

We call p−1 and p+1 the left and right prime shadows when p is prime.

- For p=7, the shadows are 6 and 8. Their arithmetic mean is 7 and their product is 48.
- The sorted divisors of 48 are 1, 2, 3, 4, 6, 8, 12, 16, 24, 48. Their two central values are 6 and 8 (positions 5 and 6).
- No sixth power is removed, so PIF(7)=48.
- For p=6 (composite), the shadows are 5 and 7, their product and sixth-power-free kernel are 35. The midpoint identity applies to every integer p≥2, not just primes.
- For p=31, the shadows are 30 and 32, the full product is 960, and PIF(31)=15 after removing 2⁶. The central divisors belong to the full product, not necessarily the reduced fingerprint.

The general fact follows from (p−1)(p+1)=p²−1 and the fact that p does not divide p²−1. The full product's square root lies strictly between p−1 and p; hence these are the adjacent central divisors. Their ranks are τ(p²−1)/2 and τ(p²−1)/2+1, where τ counts positive divisors.

The interface enumerates and pages complete factor lists up to 50,000 divisors. For bigger lists it reports the exact central pair and ranks directly, using the factorization already computed. This visualization does not replace the prime-domain projection theorem.

For example, p = 97:

$$97^2-1=9408=2^6\cdot 3\cdot 7^2.$$

Discard the sixth power, leaving $3\cdot 7^2=147$. The fingerprint of 97 is **147**.

### Matryoshka Projection Theorem

For every even m ≥ 6, the map p ↦ Kₘ(p²−1) is injective on the positive primes. At m = 4 the only prime collision consists of 2 and 7. Each smaller modulus 2–5 has at least one collision. The included pen-and-paper argument establishes these statements conditional only on standard positive Pell theory; the result has not been independently refereed or proof-assistant certified.

**[Read the full proof](docs/PROOF.md)** · [Research note (PDF)](docs/Prime_Identity_Fingerprint_Research_Note.pdf). The original v1.0.0 mathematical proof is unchanged in this interface release.

The conjecture was investigated in the Matryoshka research project. Here the claimed statement and its supporting proof are presented for public scrutiny. Novelty relative to the literature has not been independently established.

### Inverse reconstruction

A valid fingerprint F satisfies p² = F Aᵐ + 1. Scan positive multipliers A, check whether the resulting integer is a perfect square, and separately test whether the root is prime. For a given prime bound B the search ends at ⌊((B²−1)/F)^(1/m)⌋. This does not require factoring F.

At m=6 and a 64-bit bound, at most 2,642,245 multiplier candidates need be considered. An optional residue filter skips impossible square residues. The calculator provides the inverse and independent forward verification of canonical fingerprints.

**[Read the inversion argument and experimental results](research/inverse/README.md)**. All 278 tested valid fingerprints were reconstructed by both the plain and filtered Python searches; 255 of 256 randomly sampled primes needed at most two trials. These are finite observations, not an asymptotic efficiency guarantee. A prime solution alone does not validate a noncanonical F supplied by a user.

### Why the visual layers?

| Layer | Exact meaning |
| --- | --- |
| Factor tiles | Each tile denotes a prime-factor occurrence. Complete groups of m are removed. |
| Modular illumination | Each light is a modular residue channel; coprime channels reconstruct the combined residue. |
| 4D binocular viewer | Two coordinate projections of a finite four-dimensional space reconstruct one registered point. |
| Physical illumination | A variable ring of point lights casts overlapping shadow disks; overlap counts depend on geometry and sampling. |
| Finite-field complex | For supported prime inputs, the p²−1 nonzero field points admit exact coprime residue channels. |

The optical and geometric models are visual analogies or separate mathematical constructions, not proofs of injectivity. [Read the model documentation](docs/VISUAL_MODELS.md).

## Important limitations

- The fingerprint is **not a primality test**, a nearest-prime finder, or a demonstrated efficient factorization algorithm.
- The calculator accepts positive integers from 2 to 2⁶⁴−1 and m from 2 to 1000, uses exact BigInt arithmetic for factorization, and may time out on difficult inputs. Its separate primality classifier uses deterministic Miller–Rabin in the supported range.
- A composite can share a fingerprint with a prime. For example, K₆(4²−1) = K₆(31²−1) = 15. The theorem is prime-domain only.
- The bounded inverse requires no factorization of F; its worst-case candidate count is exponential in input bit length. No cryptographic break, collision-resistant hash, general compression guarantee, or blind-factorization algorithm is claimed.
- The proof establishes injectivity for even m ≥ 6, not for all odd m ≥ 7.
- The optical experiment renders up to 256 lights; larger requests show an explicitly labeled 256-light preview. The interactive binocular atlas and exact field view support sizes through 127 (prime only for the field). Larger binocular inputs display exact cardinalities without an atlas. Composite binocular coordinate grids do not imply finite fields. No fingerprint is substituted as a prime.

See [implementation and security notes](docs/IMPLEMENTATION.md) and [FAQ](docs/FAQ.md).

## Reproduce the checks

Install Node.js 20 or newer if desired. The calculator itself does not require Node.

```sh
npm test
```

No JavaScript dependencies need to be installed. The optional Python inverse and benchmark are in `research/inverse/` (only the benchmark needs SymPy). The tests load the exact JavaScript from index.html, check known examples and collisions, compare the fingerprint to a separate sieve-based implementation, test modular reconstruction, the optical experiment, the finite-field and 4D constructions, and the bounded inverse against the recorded experiment. GitHub Actions runs the same tests on pushes and pull requests.

Tests are finite corroboration, not a replacement for the mathematical proof. The release is syntax-checked; automated tests cover arithmetic, prime-shadow midpoint identities, exact divisor ranks and linked interface state. Live browser rendering has not been independently verified.

## Publish on GitHub

1. Use your existing repository, or create one if needed. Its Git object hash format is independent of the release checksum.
2. Unzip this package, and upload the contents of the inner project folder (including dotfiles) to the repository root.
3. To host the calculator, open **Settings → Pages**, choose deployment from a branch, select your default branch and the root folder, then save.
4. Share the generated Pages URL, or distribute the standalone index.html directly.

Optional: verify the extracted package with `sha256sum -c SHA256SUMS` from the project root. These file checksums are independent of the Git repository’s SHA-1 or SHA-256 object format.

No backend, build command, or external credentials are required. This package does not create or publish a repository by itself.

## Cite this work

Please cite the authors and version when discussing the project:

> Ortlip, Benjamin Jason, and WhiteRabbitGeometry. (2026). *Prime Identity Fingerprint: Matryoshka Projection Calculator and Proof*, v1.2.0. WhiteRabbitGeometry. Independent research software and note.

See [CITATION.cff](CITATION.cff). When a public repository URL or DOI exists, add it to your citation. Do not cite a nonexistent DOI.

WhiteRabbitGeometry is a human-led experimental AI project. The joint credit does not imply independent peer review.

## License

Source-available for noncommercial use. Software: **PolyForm Noncommercial 1.0.0**. Documentation and authored explanatory text: **CC BY-NC 4.0**. Commercial use of the licensed materials outside the licenses' permissions requires separate authorization. See [LICENSE](LICENSE) for the exact scope and official legal terms.

Mathematical facts, ideas and algorithms as such are not made exclusive by these copyright licenses. Ordinary scholarly citation and uses permitted by applicable law remain unaffected.

## Contribute

Please report exact inputs, exact modulus, expected and observed outputs, and reproduction steps. See [CONTRIBUTING.md](CONTRIBUTING.md). Counterexamples and independent proof checking are welcome.
