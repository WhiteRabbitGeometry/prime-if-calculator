# Visual models and their mathematical scope

Benjamin Jason Ortlip and WhiteRabbitGeometry · v1.2.0

The calculator distinguishes exact arithmetic, exact abstract mathematical models, and simulated optical geometry. The distinction matters: matching a geometric count does not prove a number-theoretic theorem.

## Prime shadows: central factor reconstruction

The displayed left and right shadows are p−1 and p+1. They straddle p and are adjacent central divisors of the full product p²−1. The 7 example gives 6 × 8 = 48, occupying divisor ranks 5 and 6 of ten. The display distinguishes the full product and the actual reduced kernel, and works for composite inputs too; it is not a primality test. Complete divisor pairs are paginated up to 50,000 divisors, with exact central ranks shown even above that rendering ceiling. This is an arithmetic visualization, distinct from the physical shadow experiment.

## 1. Factor tiles

Each row is a prime factor ℓ of n = p²−1, with e = vℓ(n) tiles. Groups of m tiles disappear; the remaining e mod m tiles denote the exponent in Kₘ(n). Rows remain labeled by the prime, so equal patterns across two inputs represent precisely equal kernels.

## 2. Modular illumination

Factor m into pairwise coprime prime powers q₁,…,qᵣ. A mathematical light denotes one residue e mod qᵢ. The complete set of residues determines e mod m via the Chinese remainder theorem. At m=6 the two channels are mod 2 and mod 3. Closing an eye discards that channel; opening both recovers the six-power-free pattern.

For 2 and 7 at m=6:

| Channel | p=2 | p=7 |
|---|---:|---:|
| K₂ | 3 | 3 |
| K₃ | 3 | 6 |
| K₆ | 3 | 48 |

This is an arithmetic relation, not a statement that a particular number of physical lamps yields injectivity.

## 3. Exact 4D binocular space

For a selected prime p, define V = Fₚ⁴. For composite sizes the same coordinate construction holds on a product of four sets, without a prime-field interpretation. The left eye observes πL(x,y,z,w) = (x,y), and the right eye observes πR(x,y,z,w) = (z,w). The combined map (πL,πR) is a bijection V → Fₚ² × Fₚ².

- Domain cardinality p⁴.
- Each projection has p² possible outputs and a p²-point fiber for each output.
- Each zero fiber (kernel) has p²−1 nonzero vectors plus zero.
- Each projection has p²−1 nonzero outputs.
- Both eyes together identify a single point.

At p=17 the domain has 83,521 points, the image and kernel have 289 each, and the nonzero counts are both 288. The viewer arranges p² sheets (each indexed by x,y) with p² points inside each sheet (indexed by z,w), and depicts the points consistent with the observation. Animation changes hidden coordinates without changing the observed projection.

The link to PIF is conditional: PIF(17)=17²−1=288 because no sixth-power factor is present. PIF(31)=15, even though the corresponding nonzero 2D image has 960 points. Thus this model is not a universal geometric derivation of the fingerprint.

## 4. Optical laboratory

A selected number N of equally spaced point lights lie on a ring at height 2. An opaque disk of radius b lies at height 1 and a receiving plane is at height 0. For source horizontal coordinates (sₓ,sᵧ), rays through the obstruction form a shadow disk centered at (−sₓ,−sᵧ), of radius 2b.

The overlap density at a screen point is the number of disks containing it, bounded by N. Full umbra means all N sources are blocked (not physical vacuum). The software samples the square [−1,1]² at cell centers.

For the original 17-light example, with ring radius 0.55, rotation 13°, and disk radius 0.5:

- 17×17 sample grid: 45 full-umbra samples.
- Calibrating the disk radius to approximately 0.9401323 yields 288 samples on that grid.
- The same calibrated geometry on the 33×33 grid yields 1,085 samples.

The calibrated 288 is therefore a selected result, not an intrinsic density or independent prediction. The maximum number of sources blocked at a point is 17. The optical laboratory deliberately separates physical geometry from the fingerprint arithmetic.

## 5. Exact finite-field complex

The field F₁₇² can be represented as pairs (a,b) with a+b√3, using arithmetic mod 17. Since 3 is not a quadratic residue mod 17, the extension is a field. Its nonzero multiplicative group has size 17²−1=288.

The implementation enumerates powers of g=1+2√3 and verifies exactly 288 distinct nonzero elements before returning to 1. In this model k mod 288 indexes each element gᵏ. Factoring 288=32×9 gives independent residue coordinates k mod 32 and k mod 9. A single channel identifies 9 or 32 possible elements, respectively; their pair identifies one element.

This is a mathematical interpretation of the cardinality 288; these phase coordinates (mod 32 and mod 9) are distinct from the exponent-residue projections K₂ and K₃.

## How to interpret the visuals

An observer is a specified map. A shadow is its image; its hidden information consists of the states in a fiber. For linear projections, the zero fiber is the kernel. The word “void” in this project is a visualization metaphor for that nullspace or for complete obstruction, not a claim of physical emptiness.

## Linked laboratory controls (introduced in v1.1.0)

A successful calculator run synchronizes the first input and its actual fingerprint/power. The inverse is prefilled but waits for a deliberate reconstruction. The binocular viewer keeps the original coordinate size rather than substituting a fingerprint. It renders sizes through 127 (larger sizes use exact cardinalities only); beyond 31 the atlas uses subpixel display marks. The optical model renders the selected count up to 256; larger inputs show a clearly marked preview with no calibration. Outlines are the default and fit the full circles; the dashed square marks the sampled screen, with density, full umbra, maximum overlap and single light available separately. The sampling slider spans 9–129 odd grid sizes. Animation oscillates radii about their initial values within slider limits and rotates at two degrees per second; pause or adjust any geometry control to stop it. The field view generalizes the original 17 example to primes through 127, including the quadratic extension at p=2. Independent controls can change each lab without changing the main calculator.
