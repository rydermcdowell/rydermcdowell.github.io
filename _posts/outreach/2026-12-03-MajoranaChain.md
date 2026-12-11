---
layout: post
title:  Majorana Chain
date:   2026-12-02 22:57:49 +0000
categories: jekyll update
usemathjax: true
---
# Translation Anomaly of an Interacting Majorana Chain

<p align="center"><i>CHEM 269/369 Final Project  ·  Ryder McDowell</i></p>

# Overview

**Question.** Hsieh, Halász and Grover [1] claim that on a translation-invariant ring of N Majorana modes with periodic boundary conditions (PBC), every energy level is at least doubly degenerate. This is because translation by one Majorana site *anticommutes* with fermion parity. However, with antiperiodic boundary conditions (APBC) this anomaly, and the degeneracy, disappear. The paired levels carry a hidden N = 2 supersymmetry that could show up as a zero-bias peak in tunneling.

**Goal.** I build the interacting chain of Rahmani *et al.* [2] as explicit matrices and test three claims of [1]: (i) {T, P} = 0 for PBC but [T̃, P] = 0 for APBC  (ii) the PBC spectrum splits into even/odd-parity pairs at every interaction strength, and the APBC spectrum does not  (iii) the supercharge obeys Q<sup>2</sup> = 0, {Q, Q<sup>†</sup>} = 2H . Further I explore a possible application, which is that the tunneling matrix element between the paired ground states is 2/N and scales as N<sup>−1</sup>

# 1. Background: Majoranas, Parity, and the Model

**Majorana operators.**

First, we introduce the idea of Majorana operators. If you start from one ordinary fermion mode with operators c, c<sup>†</sup>, {c, c<sup>†</sup>} = 1, then you split it into a real and imaginary part, you get [3, 4]:

<p align="center"><i>[Real] γ<sub>1</sub> = c + c<sup>†</sup>     [Imaginary] γ<sub>2</sub> = −i (c − c<sup>†</sup>)</i></p>

<p align="center"><i>c = (γ<sub>1</sub> + i γ<sub>2</sub>) / 2</i></p>

We see that each γ is Hermitian (i.e. its own antiparticle), squares to 1, and distinct γ's anticommute: {γ<sub>i</sub>, γ<sub>j</sub>} = 2δ<sub>ij</sub>. We call each γ a Majorana operator. Further, we note that two Majoranas make one fermion mode, which is one qubit (i.e. is the mode occupied or not), so N Majoranas need a 2<sup>N/2</sup>-dimensional Hilbert space and a single Majorana can be thought of as half a qubit. In Kitaev's p-wave wire [4], we think of there being one qubit split across two Majorana fermions, where the two halves sit at opposite ends of the wire. These Majorana zero modes–which further satisfy [H,γ]=0–underlie topological quantum computing proposals [5, 6] and are sought as zero-bias conductance peaks (we'll elaborate on this idea later) [7]. We can then think of arrays of wires which create a lattice of Majoranas described by Hamiltonians like the one below [1, 2].

**Fermion parity.**

We introduce n=c<sup>†</sup>c as the fermion occupation number, which tells us whether or not a fermionic mode is occupied. We find that we can express this in a fermion parity operator (−1)<sup>n</sup> = −iγ<sub>1</sub>γ<sub>2</sub>, where we understand  γ<sub>1</sub>,γ<sub>2</sub>, as above, to make up one fermionic mode together. Thus, if we had a chain of Majoranas it would have parity P = ∏<sub>k</sub> (−iγ<sub>2k−1</sub>γ<sub>2k</sub>).  Further, since physical Hamiltonians contain only *even* products of γ's, we find [H, P] = 0 and we call each eigenstate "bosonic" for P = +1 or "fermionic" for P = −1.

**The model.**

We now introduce the specific model we'll be studying our translational anomaly with. First, place N Majoranas on a ring and couple them with the two simplest translation-invariant terms: i.) a nearest-neighbour hopping **t**  and ii.) a four-Majorana interaction **g.** This follows Eq. 23 of [1].

<p align="center"><i>H = −i t Σ<sub>j=1</sub><sup>N</sup> γ<sub>j</sub> γ<sub>j+1</sub>  +  g Σ<sub>j=1</sub><sup>N</sup> γ<sub>j</sub> γ<sub>j+1</sub> γ<sub>j+2</sub> γ<sub>j+3</sub></i></p>

The factor i makes each hopping bond Hermitian, because a product of two Majoranas is anti-Hermitian and the four-Majorana product is already Hermitian.

To think of the **t term** physically, if we pair the Majoranas into fermion modes (as above), then we see that hopping bonds  come in two kinds  (see Fig.1).

**[1.]** A bond between the two Majoranas that make up a single fermion mode is an on-site energy, iγ<sub>2k−1</sub>γ<sub>2k</sub> = 2n<sub>k</sub> − 1

**[2.]** A bond between neighbouring pairs, iγ<sub>2k</sub>γ<sub>2k+1</sub>, expands into hopping (c†c) and p-wave pairing (cc) between modes k and k + 1.

So we can see that our t term is exactly Kitaev's wire [4]. Further, since we are giving both kinds of bond the same strength, this term is right at the transition between Kitaev's trivial and topological phases. Notably, because it is quadratic, it can be written as an N × N antisymmetric matrix acting on the γ's. Then, diagonalizing that matrix gives single-particle energies, and we find that every many-body level is a sum of them. This "free-fermion" shortcut is what Rangi's blog post uses [10].

*[Figure: image in the Maple worksheet]*

The **g term** is the shortest interaction allowed; specifically, it contains an even number of γ's and isn't just the hopping term again. When its four Majoranas form two pairs, γ₃γ₄γ₅γ₆ = -(2n₂ - 1)(2n₃ - 1), a density–density interaction between neighbouring modes that is attractive for g > 0. When they straddle pairs, it moves fermions in correlated ways. Because it is quartic, it has no single-particle matrix, so we must work in the full 2^(N/2)-dimensional many-body space. Note, that for g > 0, Rahmani et al. [2] find a gapless Ising phase when hopping dominates and a gapped phase when interactions dominate. These are separated by a tricritical Ising point where supersymmetry emerges at long distances. In contrast, the supersymmetry of [1] tested in this worksheet is exact on the lattice for every t and g, but only with periodic boundaries. For reference, the Ising phase covers −0.285 < g/t < 250 [14], so the interaction strengths used in this worksheet (|g/t| ≤ 1) are weak on the scale of the model's phase transitions. For −2.86 < g/t < −0.285 the chain enters a different gapless phase with central charge 3/2 [14].

**Boundary conditions.**

Finally, our guiding paper [1] studies two types of boundary conditions: periodic i.e. γ<sub>N+k</sub> = +γ<sub>k</sub> (PBC) and  anti-periodic i.e.  γ<sub>N+k</sub>=−γ<sub>k</sub> (APBC). APBC flips the sign of bonds crossing the "seam" between sites N and 1. In the figure (N = 10), blue bonds sit inside a fermion pair and orange bonds join neighbouring pairs, as in Fig. 1. The dashed orange bond is the seam: it joins two different pairs, and its sign is the only thing that differs between PBC and APBC.

*[Figure: plot generated in the Maple worksheet]*

**Key idea.** A Majorana is half of an ordinary fermion, so N Majoranas make N/2 qubits. Every physical Hamiltonian commutes with the fermion parity P, so its eigenstates split into "bosonic" (P = +1) and "fermionic" (P = −1) ones.

# 2. Translation Anticommutes with Parity

Let T be the operator which translates (shifts everything right) by one Majorana site: Tγ<sub>j</sub>T<sup>−1</sup> = γ<sub>j+1</sub> and, for PBC, we have Tγ<sub>N</sub>T<sup>−1</sup> = γ<sub>1</sub>. Our Hamiltonian H is a sum of translated copies of one term, so [T, H] = 0. Now recall our parity operator from above, we write P = (−i)<sup>N/2</sup>γ<sub>1</sub>γ<sub>2</sub>⋯γ<sub>N</sub>, then see

<p align="center"><i>T P T<sup>−1</sup> = (−i)<sup>N/2</sup> γ<sub>2</sub> γ<sub>3</sub> ⋯ γ<sub>N</sub> γ<sub>1</sub> = (−1)<sup>N−1</sup> P = −P</i></p>

Moving γ<sub>1</sub> back to the front of the ring passes it through N − 1 (odd) Majoranas, so **{T, P} = 0**.

Crucially, see that if H|ψ⟩ = E|ψ⟩ and P|ψ⟩ = p|ψ⟩, then T|ψ⟩ has the *same* energy and the *opposite* parity −p. Thus, it is orthogonal to |ψ⟩ and we find that **every level is at least doubly degenerate** [1]. We can think of this as a realization of Kramers' theorem [11] with translation in place of time reversal.

However, for APBC the symmetry is a *twisted* translation T̃ with T̃γ<sub>N</sub>T̃<sup>−1</sup> = −γ<sub>1</sub>, so the extra sign cancels and [T̃, P] = 0. In turn, we don't see the same forced  degeneracy. We can think about this physically too. Since a unit cell with one Majorana is half a qubit our translation can only act *projectively*. This is the same kind of reasoning as the Lieb–Schultz–Mattis theorem [13]: when each unit cell holds only a fraction of a degree of freedom, translation symmetry alone constrains the spectrum.

**Visualizing the Translation:** To build fermions we paired the Majoranas as (γ₁,γ₂), (γ₃,γ₄), …. a one-site translation moves every Majorana over by one, so the pairs become (γ₂,γ₃), (γ₄,γ₅), …, (γ₁₀,γ₁). In the figure, every blue bond turns orange and every orange bond turns blue.

*[Figure: plot generated in the Maple worksheet]*

*Figure.* A one-site shift cannot map any pairing of Majoranas into fermions onto itself: it always swaps "inside" and "between" bonds. Translation therefore cannot act as an ordinary operation on the fermion modes, and in fact it must flip fermion parity. Shifting by *two* sites moves whole fermions and keeps the pairing.

*TAKEAWAY*

With periodic boundaries, translation T commutes with H but anticommutes with P. So T carries every eigenstate to a partner with the same energy and opposite parity: every level is at least doubly degenerate. Twisting the boundary removes the minus sign and thus the forced degeneracy.

# 3. Matrix Encoding

We want to be able to numerically investigate the claims of this paper, so we need to encode our model into a matrix formalism.

**Jordan–Wigner.**

To make γ's into matrices, attach one qubit (Pauli matrices X, Y, Z) to each fermion mode k = 1 … N/2 and set [8]

<p align="center"><i>γ<sub>2k−1</sub> = Z ⊗ ⋯ ⊗ Z ⊗ X<sub>k</sub> ⊗ 1 ⊗ ⋯ ⊗ 1            γ<sub>2k</sub> = Z ⊗ ⋯ ⊗ Z ⊗ Y<sub>k</sub> ⊗ 1 ⊗ ⋯ ⊗ 1</i></p>

The Z-strings make Majoranas on different qubits anticommute.  Then, since XY = iZ,  we have−iγ<sub>2k−1</sub>γ<sub>2k</sub> = Z<sub>k</sub>, so P = Z ⊗ ⋯ ⊗ Z is diagonal. This means that parity sectors are basis states with an even or odd number of 1's.

**Translation from braids.**

Borrowing the braid operator from topological quantum computation, B<sub>j</sub> = (1 − γ<sub>j</sub>γ<sub>j+1</sub>)/√2 of non-Abelian anyon theory [9] , we see that it actually sends γ<sub>j</sub> → γ<sub>j+1</sub> and γ<sub>j+1</sub> → −γ<sub>j</sub>. Thus, the product B<sub>1</sub>B<sub>2</sub>⋯B<sub>N−1</sub> shifts every Majorana by one and the last picks up N − 1 signs, γ<sub>N</sub> → −γ<sub>1</sub>. So we realize that this is exactly the **twisted** translation T̃ and it commutes with P because each braid has two γ's.  Finally, since multiplying by χ = γ<sub>2</sub>γ<sub>3</sub>⋯γ<sub>N</sub>, flips only the sign of γ<sub>1</sub>, we get the PBC translation **T = χT̃,** where χ has an *odd* number of γ's, so T is parity-odd.

## Toolkit: building the operators

These procedures turn the chalkboard objects into matrices. Each block defines one piece, and they must run in order, because later blocks use earlier ones.

### Basics.

Each fermion mode is a qubit, so we start from the Pauli matrices X, Y, Z (Xp, Yp, Zp) and the 2 × 2 identity. Eye(d) makes a d × d identity in fast hardware floats, and kron chains Kronecker (tensor) products to glue qubits together. Herm averages a matrix with its conjugate transpose so Maple knows it is exactly Hermitian and returns real, sorted eigenvalues.

### Majorana Operators & Jordan-Wigner

MajoranaOps(N) builds γ<sub>1</sub> … γ<sub>N</sub>. γ<sub>2k−1</sub> puts X on qubit k and γ<sub>2k</sub> puts Y there, with Z on every earlier qubit and the identity on every later one. The result is an array of N matrices, each 2<sup>N/2</sup> × 2<sup>N/2</sup>.

### Our Hamiltonian

Hchain(Gam, N, t, g4, bc) adds up the hopping and four-Majorana terms around the ring. The helper G(m) wraps an index past N back to the start and multiplies by bc, so bc = +1 gives PBC and bc = −1 gives APBC. This is the only place the boundary condition enters.

### Fermion Parity

Parity multiplies the single-mode parities −iγ<sub>2k−1</sub>γ<sub>2k</sub> = Z<sub>k</sub>, giving P = Z ⊗ Z ⊗ ⋯ ⊗ Z. It is diagonal: +1 on basis states with an even number of filled modes and −1 on the rest.

### Translation Operators

TransAPBC multiplies the braids (1 − γ<sub>j</sub>γ<sub>j+1</sub>)/√2 for j = 1 … N − 1. This shifts every Majorana by one site and gives the twisted translation T̃. TransPBC then multiplies by χ = γ<sub>2</sub>γ<sub>3</sub>⋯γ<sub>N</sub>, which undoes the sign on γ<sub>1</sub> and gives the periodic translation T.

### Spectra for each parity sector

Because P is diagonal, its +1 and −1 entries tell us which basis states belong to each sector. SectorSpectra cuts H into those two blocks and returns each block's sorted eigenvalues, so PBC pairing shows up as two identical lists.

### Spectrum Plots

ScanSpectrum repeats this for a list of g values and keeps the lowest few levels of each sector. MakePanel draws even-parity levels as blue lines and odd-parity levels as red circles, so paired levels appear as circles sitting on lines.

### Overlap matrix elements for superpartners

SuperpartnerOverlap(Nn, g4) finds the lowest state of each parity block, |0⟩<sub>B</sub> and |0⟩<sub>F</sub>, and returns |⟨0<sub>F</sub>|γ<sub>1</sub>|0<sub>B</sub>⟩|<sup>2</sup>. This is the quantity that sets the zero-bias peak in §6. It prints a warning if a sector's ground state is degenerate, because the matrix element is then ill-defined.

### Fitting

Slope fits a straight line to ln y against ln x by least squares. If y ∝ N<sup>ν</sup>, the slope is the exponent ν.

## Checking things work

For N = 8 (a 16 × 16 Hilbert space). All numbers printed below should be at the level of machine precision (~10<sup>−15</sup>), except the last line, which should be O(1).

```text
Algebra checks: N = 8 Majoranas (16 x 16 matrices), g/t = 0.5

What is checked                 Identity                      Error   Result
----------------------------------------------------------------------------------
Majoranas anticommute           {g_i, g_j} = 2 delta_ij     0.0e+00   holds
T shifts every Majorana (PBC)   T g_j T^-1 = g_(j+1)        5.2e-14   holds
T~ shifts, with a sign (APBC)   T~ g_N T~^-1 = -g_1         5.2e-14   holds
T flips fermion parity          {T, P} = 0                  0.0e+00   holds
T~ keeps fermion parity         [T~, P] = 0                 0.0e+00   holds
T is a symmetry of H (PBC)      [T, H_PBC] = 0              0.0e+00   holds
T~ is a symmetry of H (APBC)    [T~, H_APBC] = 0            0.0e+00   holds
Control: wrong T for APBC       [T, H_APBC] =/= 0           1.1e+01   nonzero, as it should be
----------------------------------------------------------------------------------
g_j = gamma_j;  T = translation (PBC);  T~ = twisted translation (APBC);  P = fermion parity
```

While in the dropdown above we have an explicit check for the N=8 case. You can also quickly check that two steps should behave differently from one i.e. translating by two sites moves a whole fermion, so T² should *commute* with P. Translating all the way round the ring should do nothing at all. Both are quick to check:

```text
Two-step and full-circle checks: N = 8

What is checked                    Identity           Error   Result
------------------------------------------------------------------------
Two steps move a whole fermion     [T^2, P] = 0     0.0e+00   holds
N steps bring every Majorana home  T^8 = 1          2.1e-13   holds
------------------------------------------------------------------------
```

In the [checking things work] section you can also try to change the 0.5 in HP8 := Hchain(Gam8, N8, 1.0, 0.5, 1) to any value, even 50 or −3, and re-run the checks. Every identity still holds, because none of them depends on the interaction strength.

# 4. Simulation: PBC vs. APBC Spectra

Now we run a short simulation which determines the spectra for an N = 10 (32 states) ring. We diagonalize the even & odd parity blocks separately and compare their sorted spectra as g/t runs from −1 to 1.

Before running the next block, it might be worth taking a second to reflect and try to guess: with PBC, how many of the 16 even-parity levels should have an odd-parity partner at the same energy? With APBC?

```text
PBC  g/t = -1.00   max|E_even - E_odd| = 7.1e-15   E0(even) =  -5.79003   E0(odd) =  -5.79003
PBC  g/t =  0.00   max|E_even - E_odd| = 3.6e-15   E0(even) =  -6.15537   E0(odd) =  -6.15537
PBC  g/t =  1.00   max|E_even - E_odd| = 7.1e-15   E0(even) = -11.05739   E0(odd) = -11.05739
APBC g/t = -1.00   max|E_even - E_odd| = 5.2e+00   E0(even) =  -4.00000   E0(odd) =  -6.89898
APBC g/t =  0.00   max|E_even - E_odd| = 1.2e+00   E0(even) =  -5.23607   E0(odd) =  -6.47214
APBC g/t =  1.00   max|E_even - E_odd| = 5.2e+00   E0(even) =  -7.11961   E0(odd) = -12.32456
```

**Why two separate blocks?** Because H commutes with P, it never connects an even-parity state to an odd one. Sorting the basis so that all 16 even states come first makes this visible; we can see every nonzero entry of the N = 10 Hamiltonian lands inside one of two diagonal blocks.

*Figure.* Nonzero matrix elements of H (N = 10, g/t = 0.5, PBC), with rows and columns sorted by parity. Nothing falls outside the two 16 × 16 blocks, so each parity sector can be diagonalized on its own. That is exactly what SectorSpectra does.

*[Figure: plot generated in the Maple worksheet]*

*[Figure: plot generated in the Maple worksheet]*

**Figure 2.** We see the four lowest levels of each parity block. With PBC every red circle (odd) sits exactly on a blue line (even), and the printed differences are on the order of 10<sup>−14</sup>.  We see that this holds at every g, from g/t = -1 to 1 and on both sides of g = 0, so the pairing is not fine-tuned. However, with APBC the sectors split by O(t) and the ground state is unique (at g = 0: E<sub>0</sub> = −6.472 odd vs. −5.236 even).

The only difference between the panels is the sign of the few terms crossing the seam. But we see that it removes a pairing that runs through the entire spectrum. A change that small at one place cannot do that energetically, we see that it works here because the pairing is enforced by the symmetry algebra ({T, P} = 0), not by the details of our Hamiltonian, H. This is the **translation anomaly** made visible.

We note that the curves above follow only four levels per sector. Drawing the eight lowest levels of each sector as rungs of a ladder at one interaction strength helps us visualize how the different boundary conditions affect our spcetra.

*[Figure: plot generated in the Maple worksheet]*

*Figure.* Energy-level ladders at g/t = 0.5. With PBC (left) every blue (even) rung has a red (odd) rung at exactly the same height. With APBC (right) the two ladders no longer line up. Where a sector has a degenerate level of its own, two rungs sit on top of each other.

Here you can drag the slider to change g/t and watch the spectra change. The PBC rungs stay paired at every value, while the APBC rungs never line up.

Notbaly, the energy pairing covers every level and every interaction strength, yet disappears when the seam terms change sign i.e. the degeneracy is symmetry enforced, not due to energetics.

# 5. The Hidden Supersymmetry

Ref. [1] points out that we can think of this pairing as an "N = 2" supersymmetry (here N counts supercharges, not sites). In short, supersymmetry is a symmetry that exchanges the bosonic and fermionic states of a theory. In a supersymmetric theory, every state with positive energy has a partner of the opposite (boson/fermion) type at the same energy, and no energy can be negative.

If we shift our Hamiltonian H so that its eigenvalues are ≥ 0 and define the non-Hermitian supercharge

<p align="center"><i>Q = √(H/2) · T · (1 + P)</i></p>

Because PT = −TP, (1 + P)T = T(1 − P), so Q<sup>2</sup> ∝ T(1 − P)(1 + P)T = 0 and with T unitary, {Q, Q<sup>†</sup>} = H(1 − P) + H(1 + P) = 2H. This is the fundamental relation between the supercharge and the Hamiltonian in supersymmetric theories. We see that Q maps each bosonic eigenstate |n⟩<sub>B</sub> to its fermionic partner |n⟩<sub>F</sub> = Q|n⟩<sub>B</sub>/√(2E<sub>n</sub>). The Witten index, the number of bosonic minus fermionic ground states [12], is therefore zero: the ground state has a superpartner just like every other level [1]. We check this numerically after the table below.

Below, Q is built for N = 8, g/t = 0.5, with √H taken from the eigendecomposition H = VΛV<sup>†</sup>

```text
Supersymmetry checks: N = 8 Majoranas (16 x 16 matrices), g/t = 0.5, E0 = -6.60555

What is checked                 Identity                      Error   Result
----------------------------------------------------------------------------------
Q is nilpotent                  Q^2 = 0                     2.1e-14   holds
Q and Q^dag rebuild H           {Q, Q^dag} = 2(H - E0)      1.6e-12   holds
Q changes fermion parity        {P, Q} = 0                  8.6e-15   holds
----------------------------------------------------------------------------------
Q = sqrt(H/2) T (1 + P);  Q^dag = its conjugate transpose;  E0 = ground-state energy
```

Note that even with non-zero error, we see that they are on the order of  machine rounding error. We thus find that the N = 2 supersymmetry algebra holds exactly on the lattice for a generic interaction strength. Interestingly, in Ref. [2], by contrast, supersymmetry is *emergent* and appears only at the tricritical point.

**How independent is this test?** Q² = 0 and {Q, Q†} = 2H follow algebraically from {T, P} = 0, [T, H] = 0, [H, P] = 0 and the unitarity of T, all of which were already verified in §3. So this table confirms our construction of Q rather than providing an independent test. Note also that Q contains √H and is highly non-local, so this supersymmetry is exact but formal: Q is not generated by any local operator [1].

**Witten index.** If every level comes in an even/odd pair, the parity-weighted sum Tr(P e<sup>−H</sup>) = Σ<sub>n</sub> p<sub>n</sub> exp(−E<sub>n</sub>) cancels exactly. Dividing by Tr(e<sup>−H</sup>) gives the average parity, which should be 0 for PBC and clearly nonzero for APBC. In particular the ground states contribute one bosonic and one fermionic state, so the Witten index is zero.

Expected: about 10<sup>−15</sup> for PBC and about 0.92 for APBC (for N = 8 the APBC ground state is even).

TAKEAWAY

The pairing is an exact lattice supersymmetry since our supercharge Q maps each bosonic state to its fermionic partner, and Q² = 0 and {Q, Q†} = 2H hold exactly.

# 6. Application: A Zero-Bias Peak from Superpartners

The question still stands of why would anyone really care about this? In particular, why would an experimentalist care?

**Tunneling spectroscopy.**

To probe a superconducting device experimentally, one brings a normal-metal contact (a lead or an STM tip) close to it and applies a voltage V. An electron can tunnel from the metal into the device only if the device has a state at energy eV that the extra electron can occupy. Measuring the differential conductance dI/dV as a function of V therefore **maps out the device's available excitation energies**.

In a superconductor with gap Δ, there are normally no such states for |eV| < Δ, so the conductance is suppressed. A state at exactly zero energy inside the gap can be reached with no applied voltage, so it shows up as a **zero-bias peak**: a narrow spike in dI/dV centred at V = 0. Such a peak is the **main experimental signature sought for Majorana zero modes in nanowires** [7], which are the building blocks proposed for topological quantum computers [5].

The sketch below is schematic (it is not computed from our model). Outside the superconducting gap (|eV| > Δ) electrons tunnel freely. Inside the gap the conductance is suppressed, unless a zero-energy state is present, which adds a sharp spike at V = 0.

*[Figure: image in the Maple worksheet]*

**We can show that our chain hosts such a zero-bias peak.**

Each Majorana γⱼ in our chain lives at the end of a topological wire (Fig. 2 of [1]).

*[Figure: image in the Maple worksheet]*

An electron tunnelling into that wire end couples to γⱼ. Because γⱼ is fermion-odd, the tunnelling event always flips the chain's parity, taking the bosonic ground state |0_B⟩ to the fermionic sector. Normally, for a chain with an even number of Majoranas, the lowest fermionic state lies at a finite energy above |0_B⟩, so there would be no zero-bias peak [1]. With periodic boundaries, however, the translation anomaly guarantees a fermionic partner |0_F⟩ at exactly the same energy. ***The tunnelling event therefore costs zero energy, and a zero-bias peak appears even though no individual Majorana is a zero mode on its own.*Can we see these peaks?**

Ref. [1] shows that the conductance reaches G ~ e²/h only when the temperature and the bias are both below an energy scale Λ* ∝ |⟨0_F|γⱼ|0_B⟩|². This matrix element measures how strongly a single local Majorana connects the two superpartners. The operator Q that maps |0_B⟩ to |0_F⟩ is spread over the whole ring, so any local γⱼ captures only part of it, and the matrix element shrinks as the chain grows.

**How fast it shrinks decides whether the effect is observable.** If it decayed exponentially in N, the peak would vanish for any realistic number of wires. If it decays only as a power of N, it survives for the handful of wires accessible in experiments. Ref. [1] states that |⟨0_F|γⱼ|0_B⟩|² = 2/N exactly at g = 0. By exact diagonalization it reports a power law ∝ N^ν with ν = -1.0 ± 0.1 for 8 ≤ N ≤ 20 and |g/t| ≤ 1.

We compute both claims for N = 6 … 16 (up to 256 states) and different ratios g/t = 0, 0.5, 1. For each N, I take the lowest state of each parity block as |0_B⟩ and |0_F⟩ and evaluate the matrix element with γ₁. Translation symmetry makes the result the same for every j. I then fit a straight line to ln|⟨0_F|γ₁|0_B⟩|² against ln N to extract ν.

**(NOTE:** I keep g ≥ 0 (the regime of [2]). For g < 0 some small rings have degenerate ground states *within* a parity sector (e.g. g/t = −0.5, N = 8–12), where the matrix element is ill-defined. The code warns if this happens.)

This is consistent with the phase diagram: for g/t < −0.285 the chain is no longer in the Ising phase but in a gapless phase with central charge 3/2 and extra (Luttinger-liquid) low-energy modes [14], so the simple argument below for the exponent does not apply there.

Recall, that the matrix element equals 2/N without interactions. So the question is how does the speed of fall off of  N change when we add back our interactions?

```text
 N     2/N     g=0.0    g=0.5    g=1.0
 6   0.3333   0.3333   0.3077   0.2500
 8   0.2500   0.2500   0.2404   0.2250
10   0.2000   0.2000   0.1929   0.1787
12   0.1667   0.1667   0.1616   0.1519
14   0.1429   0.1429   0.1390   0.1312
16   0.1250   0.1250   0.1219   0.1157
g/t = 0.0 :  fitted exponent nu (N = 8..16) = -1.000
g/t = 0.5 :  fitted exponent nu (N = 8..16) = -0.979
g/t = 1.0 :  fitted exponent nu (N = 8..16) = -0.953
```

*[Figure: plot generated in the Maple worksheet]*

**Reading the result.** The g = 0 column matches 2/N to every printed digit. With interactions the points stay parallel to the 2/N line, with fitted ν ≈ −1.00, −0.98, −0.95 for g/t = 0, 0.5, 1, inside the paper's −1.0 ± 0.1. The superpartner signal shrinks only like 1/N, so for the few wires realistic in experiments a zero-bias peak should remain visible. Without the anomaly (e.g. APBC) no zero-energy partner is guaranteed, and generically there would be no peak [1].

**Why −1?** For 0 ≤ g/t ≤ 1 the chain is deep inside the Ising phase, which extends to g/t ≈ 250 [14]. In the Ising critical theory a single Majorana has scaling dimension ½, so a matrix element of one Majorana between low-lying states scales as N<sup>−1/2</sup>, and its square as N<sup>−1</sup>. Our fit is therefore a check of this prediction rather than just a number. The small drift away from −1 as g grows (−0.98, −0.95) is what one expects from finite-size corrections at these small N.

The degenerate superpartners would appear as a **zero-bias conductance peak whose strength falls only like 1/N**, slowly enough to survive for the few wires available in experiments.

# 7. Summary.

In this worksheet we set out to numerically check the claims of Hsieh, Halász and Grover [1] for an interacting Majorana chain. By encoding the Majoranas as matrices using Jordan–Wigner, we were able to build the translation and parity operators explicitly. We confirmed that with periodic boundary conditions, translation anticommutes with fermion parity, and that this forces every energy level to come in an even/odd-parity pair, no matter how strong the interaction. When we flip the sign of the terms crossing the seam (antiperiodic boundary conditions), the pairing disappears entirely. We also built the supercharge Q and found that it satisfies the N = 2 supersymmetry algebra exactly, so the pairing really is a lattice supersymmetry rather than something that only emerges at a critical point, as in [2].

Finally, we looked at why this might matter experimentally. The paired ground states would show up as a zero-bias peak in tunneling, and we reproduced the paper's result that its strength falls off only like 1/N, so it should be observable for a small number of wires. The main takeaway for me is that this degeneracy is not a result of the dynamics at all. It comes purely from counting minus signs; since a single Majorana is only half a qubit, so translating by one site must flip fermion parity. A purely algebraic fact like this ends up having a measurable consequence. We did not test the paper's antiperiodic result about infinitely long chains or its two-dimensional results, which would be natural next steps.

# References

[1] T. H. Hsieh, G. B. Halász, and T. Grover, "All Majorana Models with Translation Symmetry are Supersymmetric," Phys. Rev. Lett. 117, 166802 (2016); arXiv:1604.08591.

[2] A. Rahmani, X. Zhu, M. Franz, and I. Affleck, "Emergent Supersymmetry from Strongly Interacting Majorana Zero Modes," Phys. Rev. Lett. 115, 166401 (2015); arXiv:1504.05192.

[3] E. Majorana, "Teoria simmetrica dell'elettrone e del positrone," Nuovo Cimento 14, 171 (1937).

[4] A. Yu. Kitaev, "Unpaired Majorana fermions in quantum wires," Phys.-Usp. 44, 131 (2001).

[5] S. Das Sarma, M. Freedman, and C. Nayak, "Majorana zero modes and topological quantum computation," npj Quantum Inf. 1, 15001 (2015); arXiv:1501.02813.

[6] J. Alicea, "New directions in the pursuit of Majorana fermions in solid state systems," Rep. Prog. Phys. 75, 076501 (2012).

[7] V. Mourik et al., "Signatures of Majorana fermions in hybrid superconductor-semiconductor nanowire devices," Science 336, 1003 (2012).

[8] P. Jordan and E. Wigner, "Über das Paulische Äquivalenzverbot," Z. Phys. 47, 631 (1928).

[9] D. A. Ivanov, "Non-Abelian statistics of half-quantum vortices in p-wave superconductors," Phys. Rev. Lett. 86, 268 (2001).

[10] C. Rangi, "A basic introduction to Majorana edge modes in a Kitaev chain," blog post, Feb. 6, 2021, https://crangi.github.io/post/kitaev_chain/.

[11] H. A. Kramers, "Théorie générale de la rotation paramagnétique dans les cristaux," Proc. Amsterdam Acad. 33, 959 (1930).

[12] E. Witten, "Constraints on supersymmetry breaking," Nucl. Phys. B 202, 253 (1982).

[13] E. Lieb, T. Schultz, and D. Mattis, "Two soluble models of an antiferromagnetic chain," Ann. Phys. 16, 407 (1961).

[14] A. Rahmani, X. Zhu, M. Franz, and I. Affleck, "Phase diagram of the interacting Majorana chain model," Phys. Rev. B 92, 235123 (2015); arXiv:1505.03966.
