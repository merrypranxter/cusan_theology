# Geometry of the Unknowable — experimental roadmap

This is a research and art direction document, not a list of shipped features. It distills a speculative interdisciplinary brainstorming session into implementable experiments. All proposed mathematical models are contemporary analogies; none is evidence for a theological proposition.

## Creative contract

- The project is an artist's instrument first. Wonder, joy, color, density, intricate geometry, and meaningful creative controls are compatible with learned ignorance.
- Make the mathematical process responsible for the behavior. Do not impose blur, inaccessible controls, forced breakdown, or arbitrary noise as a substitute for a mathematical phenomenon.
- Exposure of the mechanics is welcome: retain identifiable structures, parameter names, inspectable views, and honest metrics. Offer a clean artwork view, rather than hiding information by default or permanently removing controls.
- Preserve independent instrument families and the existing seventeen experiments. Prefer a substantial new mechanism or a genuinely new hybrid over a cosmetic variation. Extend an existing instrument if its mechanism is already present.
- Every experiment must identify the mathematical invariant or hypothesis, the approximation used, and the artistic additions. Test those claims independently. Apparent overlap, changes of projection, and changes in a rendered contour do not necessarily imply changes of topology.
- Give each engine a compelling initial preset, meaningful random/mutate, bounded parameters, pause/reset, export, and reversible controls. If history matters, make it explicitly resettable (and distinguish a saved preset from full session state).
- Do not equate a computer's inaccessible internals with an Absolute. Do not claim a perceptual illusion proves metaphysics. Do not deliberately induce visual discomfort: avoid flashing, aggressive binocular rivalry, forced fixation and non-consensual gaze tracking. Use pointer/gesture proxies and accessible alternatives.

## Seven research directions

The order below records the brainstorming directions, not the build order.

### 1. Atlas Mutabilis — a self-rewriting atlas

**Theme:** learned ignorance and viewpoint-dependent conjecture. Unlike the existing recursive zoom, the observer changes the generative geometry, not just the view of a fixed object.

**First prototype:** a triangle mesh with local subdivision driven by pointer dwell and motion, bounded contraction ratios, and two explicitly non-commuting chart transforms. Retain a finite history and render competing chart boundaries with color-coded layers. Test path dependence using two gesture sequences with the same endpoints. A finite inconsistency metric can be optional, not a goal the user must chase.

**Later:** mobile-friendly feedback textures, curvature-dependent branching, and adjustable chart shear. Keep a clean deterministic baseline and an undo/reset path. Repeated projective warps are not automatically a proof that no global atlas exists; demonstrate the precise failure of the chosen transition rules, or call it a stylized rewrite.

### 2. Omnividentia — the field that looks back

**Theme:** The Vision of God. Distinct from the dual silhouette in Visio Dei.

**First prototype:** on a true mathematical sphere, project an external direction onto its tangent plane: V(x) = e - (e·x)x for unit x. For nonzero e, the two zeros are ±e/|e|; the tangent direction cannot extend nonvanishingly across the whole sphere. Show orientable filaments and anisotropic pearlescent material that reorients with a pointer. At the zeros, introduce an intentional, beautiful absence or rosette.

**Later:** different surfaces and a controlled field relaxation model, with actual index measurements. A disk requires boundary conditions; a torus need not have the same defects. A tangent direction is not literal returned gaze.

### 3. Catastrophe / the generative beryl

**Theme:** the coincidence of opposites as changing the distinction itself. Keep Beryllus as the current global comparison lens; add a distinct engine.

**First prototype:** the cusp potential V(x) = x⁴/4 + a x²/2 + b x. Its stationary points solve x³ + ax + b = 0; the fold discriminant is 4a³ + 27b² = 0. Drag in the (a,b) plane, show roots and signed curvature, and seed particles or wavefronts as stable/unstable branches merge. Expose the unfolding controls and optionally visualize the discriminant.

**Later:** feed a bounded reaction-diffusion field using the actual fold geometry as a source. The extra color bloom is an artistic/dynamical coupling, not a mathematical identity between a reaction-diffusion PDE and a catastrophe. Prototype stability before combining them.

### 4. Catena Hopfiana: living phase extension

**Theme:** all forms enfolded in unity. Extend the existing exact Hopf instrument instead of introducing redundant rotating tori.

**First prototype:** retain the S³ Hopf fibers and add independently controllable phase/thickness/color traveling along fibers and a seeded trajectory on the base S². Expose both 4D rotation planes; preserve the actual fibers as a reference view. Introduce coupled oscillators or a discretized complex phase field in a separately verified stage.

**Later:** reaction-diffusion or complex Ginzburg–Landau evolution on an explicit discretization, richer ribbons/tubes, and optional split viewpoints. SO(4) rotations and stereographic projection do not change the full fibers' linking or genus; any topology-changing deformation must be its own clearly labeled mechanism. Do not claim visual link density is a topological invariant.

### 5. Sphaera Inversa — centers without a privileged circumference

**Status:** first prototype shipped as instrument XX, including Descartes and FCC packings, exact generalized sphere inversion, pole selection and finite clipping. Lie-quadric dynamics remain future work.

**Theme:** the center-everywhere image, complementing Circumferentia and Figura U.

**First prototype:** perform genuine circle/sphere inversion with a movable inversion pole, radius, seed spheres and reversible chart changes. Tangencies are preserved by inversion away from singularities. A sphere through the inversion pole becomes a plane; clip the near-infinite geometry rather than quietly clamp it into a tiny sphere. Permit the artist to add spheres or select a center. Color from signed radius or curvature.

**Later:** oriented spheres in Lie/Möbius geometry, explicit contact-preserving transforms and animated surface phase patterns. If a packing solver relaxes tangencies, report that error rather than claiming an exact Lie contact invariant. Use bounded instances and a mobile-safe projected representation first.

### 6. Amoebae — algebraic bodies and tropical skeletons

**Status:** first prototype shipped as instrument XVIII; Ronkin coupling and ensembles remain research directions.

**Theme:** all-in-all, with a radically different mathematical and aesthetic vocabulary from our circle and fiber instruments.

**First prototype (implemented):** actual sampled amoebas of low-degree Laurent polynomials p(z,w): map points of p(z,w)=0 in (C*)² to (log|z|, log|w|). For example, solve a linear or quadratic polynomial in w while sampling z by log-radius and argument; omit zero or nonfinite roots. Color the samples by arg z, arg w, root branch, or a derivative. The phase of p itself at an exact zero is undefined. Display the associated max-plus tropical curve as a related, asymptotic reference, not an identical amoeba spine. Expose coefficients, phases, monomial toggles, sample density, and independent display modes.

**Later:** compute a sampled Ronkin function (torus average of log|p|) and investigate its relationship to the amoeba complement; use log regularization near zeros explicitly. Add a coamoeba view and shared coefficient evolution across multiple polynomial bodies, with optional moment coupling. Those dynamics are a designed generative system, not a theorem of mutual containment or guaranteed algebraic/topological coherence. Avoid thousands of high-degree root solves per frame until the bounded baseline works.

### 7. Maxima / Minima — spectral landscapes

**Status:** first prototype shipped as instrument XIX, including Fourier fields, derivatives, critical-point estimation, sign inversion and near-zero harmonic injection.

**Theme:** coincidence of greater and lesser, explicitly a modern analogue.

**First prototype:** real scalar Fourier modes on a flat torus, where the eigenfunctions and eigenvalues of the Laplace operator are explicit. Let the artist inject/damp modes, invert the sign (exchanging maxima and minima), animate phase, and map the Hessian signature to color. Reveal contours, peaks, valleys, and saddles; use derivatives of the actual field. Track range and show finite-grid extrema as estimates.

**Later:** use threshold-driven higher-mode injection, then independently verify a Swift–Hohenberg or Cahn–Hilliard coupling on a bounded grid. A deformed metric changes the Laplace–Beltrami eigenbasis; do not reuse the flat-torus formula and call it exact on arbitrary curved manifolds. Injecting modes near a low-range event is a designed feedback rule, not a proof of infinite coincidence.

## Suggested build order

1. Amoebae: initial prototype implemented.
2. Spectral landscapes: initial prototype implemented.
3. Sphere inversion: initial prototype implemented; next, generative cusp.
4. Generative cusp: compact dynamical engine, then optional texture coupling.
5. Omnividentia: test topological defects with material and line fields.
6. Self-rewriting atlas: only after state/history, reversible controls and performance budgets are defined.
7. Advanced Hopf phase extension: build on proven exact geometry, not a second redundant mode.

This order is provisional. A surprising, beautiful, mathematically sound small experiment outranks an elaborate hybrid that does not behave well.

## Engineering gates

- Keep the existing dependency-free Canvas 2D studio working. Prototype finite algorithms at modest resolution; employ WebGL or WebGPU only when their device support and performance are actually verified, with a fallback. Do not assume modern compute shaders work on the artist's iPhone or Quest browser.
- Separate reusable data from animated presentation. Cache bounded geometry; avoid unbounded feedback textures, recursive object trees, and allocations per frame. Beryllus must remain non-destructive and respect the render budget.
- Use deterministic seeds and numerical invariant tests when possible; random/mutate should create related playable results, not invalid parameters.
- Validate real mobile interaction, memory, PNG/video output and paused rendering before release. Raster tests alone do not establish Safari compatibility.
- Keep deployment manual while the project is being developed. No Netlify deployment is required to implement this roadmap.




