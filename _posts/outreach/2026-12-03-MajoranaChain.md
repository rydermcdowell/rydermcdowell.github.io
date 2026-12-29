---
layout: post
title:  Majorana Chain
date:   2026-12-02 22:57:49 +0000
categories: jekyll update
usemathjax: true
---
<style>
.note { position: relative; }

.note-toggle {
  position: absolute !important;
  opacity: 0 !important;
  width: 0 !important;
  height: 0 !important;
  margin: 0 !important;
  padding: 0 !important;
  border: 0 !important;
  appearance: none !important;
  -webkit-appearance: none !important;
  pointer-events: none !important;
}

.note-ref {
  display: inline-block;
  vertical-align: super;
  font-size: 0.7em;
  font-weight: 600;
  line-height: 1;
  padding: 0.2em 0.45em;
  margin: 0 0.12em;
  border-radius: 0.6em;
  background: rgba(128, 128, 128, 0.22);
  color: #7aa2d6;
  cursor: pointer;
  user-select: none;
  transition: background 0.15s ease, color 0.15s ease;
}
.note-ref::before {
  counter-increment: note;
  content: counter(note);
}
.note-ref:hover { background: rgba(128, 128, 128, 0.38); }
.note-toggle:checked ~ .note-ref { background: #7aa2d6; color: #14161a; }

.note-body {
  position: absolute !important;
  z-index: 60;
  left: 0;
  top: 1.9em;
  width: min(32rem, calc(100vw - 2.5rem));
  padding: 0.85rem 1rem;
  font-size: 0.88rem;
  font-weight: 400;
  font-style: normal;
  line-height: 1.5;
  text-align: left;
  text-indent: 0;
  background: #21242a;
  color: #d7dae0;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 6px;
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.55);
  opacity: 0 !important;
  visibility: hidden !important;
  transform: translateY(-4px);
  transition: opacity 0.15s ease, transform 0.15s ease, visibility 0.15s;
}
.note-body::before {
  content: counter(note) ".";
  font-weight: 700;
  margin-right: 0.4em;
  color: #7aa2d6;
}
.note-toggle:checked ~ .note-body {
  opacity: 1 !important;
  visibility: visible !important;
  transform: none;
}

@media print {
  .note-body {
    position: static !important;
    display: block;
    opacity: 1 !important;
    visibility: visible !important;
    transform: none;
    width: auto;
    background: none;
    color: inherit;
    border: 0;
    border-left: 3px solid #999;
    box-shadow: none;
    margin: 0.5rem 0;
  }
}
</style>

<script>
(function () {
  var root = document.body || document.documentElement;
  root.style.counterReset = 'note';

  if (!window.MathJax) {
    window.MathJax = {
      tex: {
        inlineMath: [['\\(', '\\)']],
        displayMath: [['\\[', '\\]']],
        tags: 'none'
      },
      options: {
        skipHtmlTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code']
      }
    };
    var mj = document.createElement('script');
    mj.src = 'https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js';
    mj.async = true;
    document.head.appendChild(mj);
  }

  document.addEventListener('change', function (e) {
    var box = e.target;
    if (!box.classList || !box.classList.contains('note-toggle')) return;
    if (!box.checked) return;
    var all = document.querySelectorAll('.note-toggle:checked');
    for (var i = 0; i < all.length; i++) {
      if (all[i] !== box) all[i].checked = false;
    }
    nudge(box.parentNode.querySelector('.note-body'));
  });

  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('.note')) return;
    closeAll();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeAll();
  });

  function closeAll() {
    var open = document.querySelectorAll('.note-toggle:checked');
    for (var i = 0; i < open.length; i++) open[i].checked = false;
  }

  function nudge(body) {
    if (!body) return;
    body.style.left = '0px';
    var rect = body.getBoundingClientRect();
    var over = rect.right - (window.innerWidth - 12);
    if (over > 0) body.style.left = -over + 'px';
    if (rect.left < 12) body.style.left = (12 - rect.left) + 'px';
  }
})();
</script>

<style>
.toc { position: fixed; z-index: 40; font-size: 0.8rem; line-height: 1.35; }
.toc ul { list-style: none; margin: 0; padding: 0; }
.toc li { margin: 0; padding: 0; }
.toc li::before { content: none; }
.toc a {
  display: block;
  padding: 0.35em 0.75em;
  border-left: 2px solid rgba(128, 128, 128, 0.3);
  color: inherit;
  opacity: 0.7;
  text-decoration: none;
}
.toc a.toc-sub { padding-left: 1.75em; }
.toc a:hover { opacity: 1; }
.toc a.toc-active { opacity: 1; font-weight: 700; border-left-color: #7aa2d6; }
.toc-button { display: none; }

/* enough room: list sits beside the text */
.toc-side { top: 6rem; }
.toc-side .toc-list { max-height: calc(100vh - 8rem); overflow-y: auto; }

/* not enough room: button that opens the list */
.toc-small { right: 1rem; bottom: 1rem; }
.toc-small .toc-button {
  display: block;
  margin-left: auto;
  padding: 0.6em 1em;
  font: inherit;
  font-weight: 700;
  color: #fff;
  background: #21242a;
  border: 0;
  border-radius: 6px;
  cursor: pointer;
}
.toc-small .toc-list {
  display: none;
  width: min(18rem, calc(100vw - 2rem));
  max-height: 65vh;
  overflow-y: auto;
  box-sizing: border-box;
  margin-bottom: 0.5rem;
  padding: 0.75rem;
  background: var(--toc-bg, #fff);
  border: 1px solid rgba(128, 128, 128, 0.4);
  border-radius: 6px;
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.25);
}
.toc-small.toc-open .toc-list { display: block; }

@media print { .toc { display: none; } }
</style>

<div id="toc-start"></div>

<script>
(function () {
function buildToc() {
  if (document.querySelector('.toc')) return;
  var start = document.getElementById('toc-start');
  var post = start.parentNode;

  /* every # and ## heading after this point, minus the title */
  var heads = Array.prototype.filter.call(post.querySelectorAll('h1[id], h2[id]'), function (h) {
    return start.compareDocumentPosition(h) & Node.DOCUMENT_POSITION_FOLLOWING;
  }).slice(1);
  if (!heads.length) return;

  var nav = document.createElement('nav');
  nav.className = 'toc';
  nav.setAttribute('aria-label', 'Contents');
  var list = document.createElement('div');
  list.className = 'toc-list';
  list.id = 'toc-list';
  var ul = document.createElement('ul');
  var links = heads.map(function (h) {
    var li = document.createElement('li');
    var a = document.createElement('a');
    a.href = '#' + h.id;
    a.textContent = h.textContent.trim().replace(/\.$/, '');
    if (h.tagName === 'H2') a.className = 'toc-sub';
    li.appendChild(a);
    ul.appendChild(li);
    return a;
  });
  list.appendChild(ul);
  var button = document.createElement('button');
  button.className = 'toc-button';
  button.type = 'button';
  button.textContent = 'Contents';
  button.setAttribute('aria-controls', 'toc-list');
  nav.appendChild(list);
  nav.appendChild(button);
  document.body.appendChild(nav);

  var bg = getComputedStyle(document.body).backgroundColor;
  if (bg !== 'transparent' && bg !== 'rgba(0, 0, 0, 0)') nav.style.setProperty('--toc-bg', bg);

  function setOpen(open) {
    nav.classList.toggle('toc-open', open);
    button.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  setOpen(false);

  /* use the space to the right of the text if there is at least 200px of it */
  function place() {
    var edge = heads[0].getBoundingClientRect().right;
    var gap = document.documentElement.clientWidth - edge;
    var side = gap >= 200;
    nav.classList.toggle('toc-side', side);
    nav.classList.toggle('toc-small', !side);
    nav.style.left = side ? edge + 28 + 'px' : '';
    nav.style.width = side ? Math.min(gap - 44, 240) + 'px' : '';
  }

  /* highlight the section being read */
  var current = -1;
  function track() {
    var now = 0;
    for (var i = 0; i < heads.length; i++) {
      if (heads[i].getBoundingClientRect().top < 140) now = i;
    }
    var page = document.documentElement;
    if (window.innerHeight + window.pageYOffset >= page.scrollHeight - 4) now = heads.length - 1;
    if (now === current) return;
    if (links[current]) {
      links[current].classList.remove('toc-active');
      links[current].removeAttribute('aria-current');
    }
    links[now].classList.add('toc-active');
    links[now].setAttribute('aria-current', 'true');
    current = now;
  }

  heads.forEach(function (h) { h.style.scrollMarginTop = '5rem'; });
  button.addEventListener('click', function () { setOpen(!nav.classList.contains('toc-open')); });
  ul.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('click', function (e) { if (!nav.contains(e.target)) setOpen(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
  window.addEventListener('scroll', track, { passive: true });
  window.addEventListener('resize', function () { place(); track(); });
  window.addEventListener('load', function () { place(); track(); });
  place();
  track();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', buildToc);
else buildToc();
})();
</script>

# Translation Anomaly of an Interacting Majorana Chain

<p align="center"><i>CHEM 269/369 Final Project  ·  Ryder McDowell</i></p>

# Overview

**Question.** Hsieh, Halász and Grover [[Hsieh et al. 2016]](#hsieh2016) claim that on a translation-invariant ring of $$N$$ Majorana modes with periodic boundary conditions (PBC), every energy level is at least doubly degenerate. This is because translation by one Majorana site *anticommutes* with fermion parity. However, with antiperiodic boundary conditions (APBC) this anomaly, and the degeneracy, disappear. The paired levels carry a hidden $$N = 2$$ supersymmetry that could show up as a zero-bias peak in tunneling.

**Goal.** I build the interacting chain of Rahmani *et al.* [[Rahmani et al. 2015a]](#rahmani2015a) as explicit matrices and test three claims of [[Hsieh et al. 2016]](#hsieh2016): (i) $$\{T, P\} = 0$$ for PBC but $$[\tilde{T}, P] = 0$$ for APBC  (ii) the PBC spectrum splits into even/odd-parity pairs at every interaction strength, and the APBC spectrum does not  (iii) the supercharge obeys $$Q^{2} = 0$$, $$\{Q, Q^{\dagger}\} = 2H$$ . Further I explore a possible application, which is that the tunneling matrix element between the paired ground states is $$2/N$$ and scales as $$N^{-1}$$

# 1. Background: Majoranas, Parity, and the Model
We first walk through the basic objects you'll need to understand the paper's basic claims. In particular, we introduce the Majorana operators, the idea of fermion parity, and finally the details of the exact model we'll be studying.

**Majorana operators.**\\
First, we introduce the idea of Majorana operators. If you start from one ordinary fermion mode <span class="note"><input type="checkbox" id="note-1" class="note-toggle"><label for="note-1" class="note-ref"></label><span class="note-body">A fermion mode is a single-particle state and these operators $$c, c^{\dagger}$$ are its annihilation and creation operators, respectively. They can change whether the state is empty or occupied.</span></span> with operators $$c, c^{\dagger}, \{c, c^{\dagger}\} = 1$$, then you split it into a real and imaginary part, you get \[[Majorana 1937](#majorana1937); [Kitaev 2001](#kitaev2001)\]:

$$
\text{[Real]}\ \gamma_{1} = c + c^{\dagger} \qquad \text{[Imaginary]}\ \gamma_{2} = -i (c - c^{\dagger})
$$

$$
c = (\gamma_{1} + i \gamma_{2}) / 2
$$

We see that each $$\gamma$$ is Hermitian (i.e. its own antiparticle), squares to 1, and distinct $$\gamma$$'s anticommute: $$\{\gamma_{i}, \gamma_{j}\} = 2\delta_{ij}$$. We call each $$\gamma$$ a Majorana operator. Further, we note that two Majoranas make one fermion mode, which is one qubit (i.e. is the mode occupied or not), so $$N$$ Majoranas need a $$2^{N/2}$$-dimensional Hilbert space and a single Majorana can be thought of as half a qubit. In Kitaev's p-wave wire [[Kitaev 2001]](#kitaev2001), we think of there being one qubit split across two Majorana fermions, where the two halves sit at opposite ends of the wire. These Majorana zero modes <span class="note"><input type="checkbox" id="note-2" class="note-toggle"><label for="note-2" class="note-ref"></label><span class="note-body">Which are Majorana fermions which further satisfy $$[H,\gamma]=0$$</span></span> underlie topological quantum computing proposals \[[Das Sarma et al. 2015](#dassarma2015); [Alicea 2012](#alicea2012)\] and are sought as zero-bias conductance peaks (we'll elaborate on this idea later) [[Mourik et al. 2012]](#mourik2012). We can then think of arrays of wires which create a lattice of Majoranas [[*See Figure 1*](#fig-lattice){: style="color: #1d6c00;"}] described by Hamiltonians like the one below \[[Hsieh et al. 2016](#hsieh2016); [Rahmani et al. 2015a](#rahmani2015a)\].

<figure id="fig-lattice" style="text-align: center; margin: 2em 0;">  <img src="{{ '/assets/img/fig_lattice.png' | relative_url }}"
       alt="Majorana nanowire coupled to a two-dimensional lattice"
       style="max-width: 100%; width: 600px;">
  <figcaption>
    <b>Figure 1: Majorana Lattice.</b> Borrowed from <a href="https://www.nature.com/articles/s41598-019-49227-5/figures/1">Fig. 1</a>  of <a href="#kobialka2019">[Kobiałka et al. 2019]</a>, displaying how arrays of Majorana wire can create a lattice.
  </figcaption>
</figure>

**Fermion parity.** \\
We introduce $$n=c^{\dagger}c$$ as the fermion occupation number, which tells us whether a fermionic mode is empty ($$n = 0$$) or occupied ($$n = 1$$). From it we can then define the fermion parity operator $$(-1)^{n}$$, which gives $$+1$$ on an empty mode and $$-1$$ on an occupied one. We find that we can express this in terms of Majoranas,

$$
(-1)^{n} = -i\gamma_{1}\gamma_{2}
$$

where we understand $$\gamma_{1},\gamma_{2}$$, as above, to make up one fermionic mode together.<span class="note"><input type="checkbox" id="note-3" class="note-toggle"><label for="note-3" class="note-ref"></label><span class="note-body">Using $$\gamma_{1} = c + c^{\dagger}$$ and $$\gamma_{2} = -i(c - c^{\dagger})$$, and noting that $$cc = c^{\dagger}c^{\dagger} = 0$$, we get $$\gamma_{1}\gamma_{2} = -i(c^{\dagger}c - cc^{\dagger})$$. Since $$cc^{\dagger} = 1 - n$$, this is $$\gamma_{1}\gamma_{2} = -i(2n - 1)$$, so $$-i\gamma_{1}\gamma_{2} = 1 - 2n$$. This equals $$+1$$ for $$n = 0$$ and $$-1$$ for $$n = 1$$, which is exactly $$(-1)^{n}$$.</span></span> Note that it takes both Majoranas to know whether the mode is occupied; thus, the information of the single fermionic occuptation state gets spread across the two Majoranas and thus neither one by itself can tell us anything.

For a chain of Majoranas, we multiply the parities of all the modes together:

$$
P = \prod_{k} (-i\gamma_{2k-1}\gamma_{2k})
$$

Each occupied mode contributes a factor of $$-1$$, so $$P$$ simply tells us whether the total number of fermions in our system is even ($$P = +1$$) or odd ($$P = -1$$).

Further, a single $$\gamma$$ acts like a switch on its mode: since $$\gamma_{1} = c + c^{\dagger}$$, it fills the mode if it is empty and empties it if it is full (and likewise for $$\gamma_{2}$$, up to a phase). Either way the number of fermions changes by one, so a single $$\gamma$$ always flips the parity. Physical Hamiltonians contain only *even* products of $$\gamma$$'s,<span class="note"><input type="checkbox" id="note-4" class="note-toggle"><label for="note-4" class="note-ref"></label><span class="note-body">An odd product would create or destroy a single fermion on its own, which never happens in nature. Our options include hopping which moves a fermion ($$c_{i}^{\dagger}c_{j}$$) and pairing which adds or removes two fermions at a time.</span></span> so these flips cancel in pairs and $$H$$ never changes the parity. The number of fermions can still change, but only by an even amount. We write this as $$[H, P] = 0$$. Because $$H$$ and $$P$$ commute, we can choose every energy eigenstate to have a definite parity. We call an eigenstate "bosonic" for $$P = +1$$ or "fermionic" for $$P = -1$$.

**The model.**\\
We now introduce the specific model we'll be studying our translational anomaly with. First, place $$N$$ Majoranas on a ring and couple them with the two simplest translation-invariant terms: i.) a nearest-neighbour hopping **t**  and ii.) a four-Majorana interaction **g.** 

This follows Eq. 23 of [[Hsieh et al. 2016]](#hsieh2016).

$$
H = \underbrace{-i t \sum_{j=1}^{N} \gamma_{j} \gamma_{j+1}}_{t \text{ term}} + \underbrace{g \sum_{j=1}^{N} \gamma_{j} \gamma_{j+1} \gamma_{j+2} \gamma_{j+3}}_{g \text{ term}}
$$

Here the sites are counted around the ring, so the site after $$N$$ is site 1 again. The last hopping term, $$\gamma_{N}\gamma_{N+1}$$, is therefore the bond joining site $$N$$ back to site 1, which closes the ring (the last three $$g$$ terms wrap around in the same way). We'll see below that there are two ways to close it: $$\gamma_{N+1} = +\gamma_{1}$$ or $$\gamma_{N+1} = -\gamma_{1}$$. 


To think of the **t term** physically<span class="note"><input type="checkbox" id="note-5" class="note-toggle"><label for="note-5" class="note-ref"></label><span class="note-body">Side note: the factor of $$i$$ in the t term is there to make each hopping bond Hermitian, because a product of two Majoranas is anti-Hermitian. It's not in the g term since the four-Majorana product is already Hermitian.</span></span>, recall that two Majoranas make one fermion mode. So we group the chain into pairs: $$(\gamma_{1},\gamma_{2})$$ is mode 1, $$(\gamma_{3},\gamma_{4})$$ is mode 2, and so on. The t term couples every Majorana to its neighbour with the same strength, but once we've paired them up, a bond can sit in one of two places (see [Fig. 2](#fig-bonds)).

**[1.] Inside a pair.** The bond joins the two Majoranas of the same mode, so it only involves that mode:

$$
i\gamma_{2k-1}\gamma_{2k} = 2n_{k} - 1
$$

This is $$-1$$ if mode $$k$$ is empty and $$+1$$ if it is occupied. It is an on-site energy: it sets the energy difference between an empty and an occupied mode.

**[2.] Between two pairs.** The bond joins the last Majorana of mode $$k$$ to the first Majorana of mode $$k+1$$, so it couples the two modes:

$$
i\gamma_{2k}\gamma_{2k+1} = -\underbrace{(c_{k}^{\dagger}c_{k+1} + c_{k+1}^{\dagger}c_{k})}_{\text{hopping}} + \underbrace{(c_{k}c_{k+1} + c_{k+1}^{\dagger}c_{k}^{\dagger})}_{\text{pairing}}
$$

The hopping part moves a fermion from one mode to the other. The pairing part removes or adds a fermion on both modes at once, as in a p-wave superconductor.

<figure id="fig-bonds" style="text-align: center; margin: 2em 0;">
  <img src="{{ '/assets/img/figure_majorana_chain_1.png' | relative_url }}"
       alt="Majorana chain with on-site and inter-site bonds"
       style="max-width: 100%; width: 600px;">
  <figcaption>
    <b>Figure 2: Majorana Bonds.</b> Blue bonds sit inside a fermion pair and orange bonds join neighbouring pairs.
  </figcaption>
</figure>

So we can see that our $$t$$ term is exactly Kitaev's wire [[Kitaev 2001]](#kitaev2001). Further, since we are giving both kinds of bond the same strength, this term is right at the transition between Kitaev's trivial and topological phases. Notably, because it is quadratic, it can be written as an $$N \times N$$ antisymmetric matrix acting on the $$\gamma$$'s. Then, diagonalizing that matrix gives single-particle energies, and we find that every many-body level is a sum of them. This "free-fermion" shortcut is what Rangi's blog post uses [[Rangi 2021]](#rangi2021).


The **g term** is the shortest interaction allowed; specifically, it contains an even number of $$\gamma$$'s and isn't just the hopping term again.

- When its four Majoranas form two pairs, $$\gamma_{3}\gamma_{4}\gamma_{5}\gamma_{6} = -(2n_{2} - 1)(2n_{3} - 1)$$, a density–density interaction between neighbouring modes that is attractive for $$g > 0$$.
- When they straddle pairs, it moves fermions in correlated ways.

Because it is quartic, it has no single-particle matrix, so we must work in the full $$2^{N/2}$$-dimensional many-body space.

Now we make some notes about what phase we're studying of this model and how the paramters of this Hamiltonian affect it. Firstly, for $$g > 0$$, Rahmani et al. [[Rahmani et al. 2015a]](#rahmani2015a) find a gapless Ising phase when hopping dominates and a gapped phase when interactions dominate. These are separated by a tricritical Ising point where supersymmetry emerges at long distances.

In contrast, the supersymmetry of [[Hsieh et al. 2016]](#hsieh2016) tested in this worksheet is exact on the lattice for every $$t$$ and $$g$$, but only with periodic boundaries.

For reference:

- The Ising phase covers $$-0.285 < g/t < 250$$ [[Rahmani et al. 2015b]](#rahmani2015b). The tunneling calculation in §6 uses $$0 \le g/t \le 1$$, which is well inside this phase and weak compared with the upper transition at $$g/t \approx 250$$.
- For $$-2.86 < g/t < -0.285$$ the chain enters a different gapless phase with central charge $$3/2$$ [[Rahmani et al. 2015b]](#rahmani2015b). The spectra in §4 run from $$g/t = -1$$ to $$1$$, so they cross into this phase.

**Boundary conditions.**\\
Finally, our guiding paper [[Hsieh et al. 2016]](#hsieh2016) studies two types of boundary conditions: periodic i.e. $$\gamma_{N+k} = +\gamma_{k}$$ (PBC) and  anti-periodic i.e.  $$\gamma_{N+k}=-\gamma_{k}$$ (APBC). APBC flips the sign of bonds crossing the "seam" between sites $$N$$ and 1. In the figure ($$N = 10$$), blue bonds sit inside a fermion pair and orange bonds join neighbouring pairs, as in Fig. 2. The dashed orange bond is the seam: it joins two different pairs, and its sign is the only thing that differs between PBC and APBC.

<figure id="fig-ring" style="text-align: center; margin: 2em 0;">
  <img src="{{ '/assets/img/figure_ring.png' | relative_url }}"
       alt="Majorana chain in ring"
       style="max-width: 100%; width: 600px;">
  <figcaption>
    <b>Figure 3: Ring.</b> Bond colors are the same as in Figure 2. The empty bond is the seam, where the ring closes by joining \(\gamma_{10}\) back to \(\gamma_{1}\).  </figcaption>
</figure>

**Key Takeaways.**\\
In this section, we walked through a lot of different moving parts. For now the most important things to keep in mind are that:

**(i.)** A Majorana is half of an ordinary fermion, so $$N$$ Majoranas make $$N/2$$ qubits.
{: style="margin-left: 2em;"}

**(ii.)** Every physical Hamiltonian commutes with the fermion parity $$P$$, so its eigenstates split into "bosonic" ($$P = +1$$) and "fermionic" ($$P = -1$$) ones.
{: style="margin-left: 2em;"}

# 2. Translation Anticommutes with Parity

Let $$T$$ be the operator which translates (shifts everything right) by one Majorana site: $$T\gamma_{j}T^{-1} = \gamma_{j+1}$$ and, for PBC, we have $$T\gamma_{N}T^{-1} = \gamma_{1}$$. Our Hamiltonian $$H$$ is a sum of translated copies of one term, so $$[T, H] = 0$$. Now recall our parity operator from above, we write $$P = (-i)^{N/2}\gamma_{1}\gamma_{2}\cdots \gamma_{N}$$, then see

$$
T P T^{-1} = (-i)^{N/2} \gamma_{2} \gamma_{3} \cdots \gamma_{N} \gamma_{1} = (-1)^{N-1} P = -P
$$

Moving $$\gamma_{1}$$ back to the front of the ring passes it through $$N - 1$$ (odd) Majoranas, so **$$\{T, P\} = 0$$**.

Crucially, see that if $$H\vert \psi \rangle = E\vert \psi \rangle$$ and $$P\vert \psi \rangle = p\vert \psi \rangle$$, then $$T\vert \psi \rangle$$ has the *same* energy and the *opposite* parity $$-p$$. Thus, it is orthogonal to $$\vert \psi \rangle$$ and we find that **every level is at least doubly degenerate** [[Hsieh et al. 2016]](#hsieh2016). We can think of this as a realization of Kramers' theorem [[Kramers 1930]](#kramers1930) with translation in place of time reversal.

However, for APBC the symmetry is a *twisted* translation $$\tilde{T}$$ with $$\tilde{T}\gamma_{N}\tilde{T}^{-1} = -\gamma_{1}$$, so the extra sign cancels and $$[\tilde{T}, P] = 0$$. In turn, we don't see the same forced  degeneracy. We can think about this physically too. Since a unit cell with one Majorana is half a qubit our translation can only act *projectively*. This is the same kind of reasoning as the Lieb–Schultz–Mattis theorem [[Lieb et al. 1961]](#lieb1961): when each unit cell holds only a fraction of a degree of freedom, translation symmetry alone constrains the spectrum.

**Visualizing the Translation:** To build fermions we paired the Majoranas as $$(\gamma_{1},\gamma_{2}), (\gamma_{3},\gamma_{4}), \dots$$. a one-site translation moves every Majorana over by one, so the pairs become $$(\gamma_{2},\gamma_{3}), (\gamma_{4},\gamma_{5}), \dots , (\gamma_{10},\gamma_{1})$$. In the figure, every blue bond turns orange and every orange bond turns blue.

*[Figure: plot generated in the Maple worksheet]*

*Figure.* A one-site shift cannot map any pairing of Majoranas into fermions onto itself: it always swaps "inside" and "between" bonds. Translation therefore cannot act as an ordinary operation on the fermion modes, and in fact it must flip fermion parity. Shifting by *two* sites moves whole fermions and keeps the pairing.

*TAKEAWAY*

With periodic boundaries, translation $$T$$ commutes with $$H$$ but anticommutes with $$P$$. So $$T$$ carries every eigenstate to a partner with the same energy and opposite parity: every level is at least doubly degenerate. Twisting the boundary removes the minus sign and thus the forced degeneracy.

# 3. Matrix Encoding

We want to be able to numerically investigate the claims of this paper, so we need to encode our model into a matrix formalism.

**Jordan–Wigner.**

To make $$\gamma$$'s into matrices, attach one qubit (Pauli matrices $$X$$, $$Y$$, $$Z$$) to each fermion mode $$k = 1 \dots N/2$$ and set [[Jordan & Wigner 1928]](#jordan1928)

$$
\begin{aligned}
\gamma_{2k-1} &= Z \otimes \cdots \otimes Z \otimes X_{k} \otimes 1 \otimes \cdots \otimes 1 \\
 \gamma_{2k} &= Z \otimes \cdots \otimes Z \otimes Y_{k} \otimes 1 \otimes \cdots \otimes 1
\end{aligned}
$$

The Z-strings make Majoranas on different qubits anticommute.  Then, since $$XY = iZ$$,  we have $$-i\gamma_{2k-1}\gamma_{2k} = Z_{k}$$, so $$P = Z \otimes \cdots \otimes Z$$ is diagonal. This means that parity sectors are basis states with an even or odd number of 1's.

**Translation from braids.**

Borrowing the braid operator from topological quantum computation, $$B_{j} = (1 - \gamma_{j}\gamma_{j+1})/\sqrt{2}$$ of non-Abelian anyon theory [[Ivanov 2001]](#ivanov2001) , we see that it actually sends $$\gamma_{j} \to \gamma_{j+1}$$ and $$\gamma_{j+1} \to -\gamma_{j}$$. Thus, the product $$B_{1}B_{2}\cdots B_{N-1}$$ shifts every Majorana by one and the last picks up $$N - 1$$ signs, $$\gamma_{N} \to -\gamma_{1}$$. So we realize that this is exactly the **twisted** translation $$\tilde{T}$$ and it commutes with $$P$$ because each braid has two $$\gamma$$'s.  Finally, since multiplying by $$\chi = \gamma_{2}\gamma_{3}\cdots \gamma_{N}$$, flips only the sign of $$\gamma_{1}$$, we get the PBC translation **$$T = \chi \tilde{T}$$,** where $$\chi$$ has an *odd* number of $$\gamma$$'s, so $$T$$ is parity-odd.

## Toolkit: building the operators

These procedures turn the chalkboard objects into matrices. Each block defines one piece, and they must run in order, because later blocks use earlier ones.

### Basics.

Each fermion mode is a qubit, so we start from the Pauli matrices $$X$$, $$Y$$, $$Z$$ (`Xp`, `Yp`, `Zp`) and the $$2 \times 2$$ identity. `Eye(d)` makes a $$d \times d$$ identity in fast hardware floats, and `kron` chains Kronecker (tensor) products to glue qubits together. `Herm` averages a matrix with its conjugate transpose so Maple knows it is exactly Hermitian and returns real, sorted eigenvalues.

### Majorana Operators & Jordan-Wigner

`MajoranaOps(N)` builds $$\gamma_{1} \dots \gamma_{N}$$. $$\gamma_{2k-1}$$ puts $$X$$ on qubit $$k$$ and $$\gamma_{2k}$$ puts $$Y$$ there, with $$Z$$ on every earlier qubit and the identity on every later one. The result is an array of $$N$$ matrices, each $$2^{N/2} \times 2^{N/2}$$.

### Our Hamiltonian

`Hchain(Gam, N, t, g4, bc)` adds up the hopping and four-Majorana terms around the ring. The helper `G(m)` wraps an index past $$N$$ back to the start and multiplies by `bc`, so `bc = +1` gives PBC and `bc = -1` gives APBC. This is the only place the boundary condition enters.

### Fermion Parity

Parity multiplies the single-mode parities $$-i\gamma_{2k-1}\gamma_{2k} = Z_{k}$$, giving $$P = Z \otimes Z \otimes \cdots \otimes Z$$. It is diagonal: +1 on basis states with an even number of filled modes and $$-1$$ on the rest.

### Translation Operators

`TransAPBC` multiplies the braids $$(1 - \gamma_{j}\gamma_{j+1})/\sqrt{2}$$ for $$j = 1 \dots N - 1$$. This shifts every Majorana by one site and gives the twisted translation $$\tilde{T}$$. `TransPBC` then multiplies by $$\chi = \gamma_{2}\gamma_{3}\cdots \gamma_{N}$$, which undoes the sign on $$\gamma_{1}$$ and gives the periodic translation $$T$$.

### Spectra for each parity sector

Because $$P$$ is diagonal, its +1 and $$-1$$ entries tell us which basis states belong to each sector. `SectorSpectra` cuts $$H$$ into those two blocks and returns each block's sorted eigenvalues, so PBC pairing shows up as two identical lists.

### Spectrum Plots

`ScanSpectrum` repeats this for a list of $$g$$ values and keeps the lowest few levels of each sector. `MakePanel` draws even-parity levels as blue lines and odd-parity levels as red circles, so paired levels appear as circles sitting on lines.

### Overlap matrix elements for superpartners

`SuperpartnerOverlap(Nn, g4)` finds the lowest state of each parity block, $$\vert 0\rangle_{B}$$ and $$\vert 0\rangle_{F}$$, and returns $$\vert \langle 0_{F}\vert \gamma_{1}\vert 0_{B}\rangle \vert^{2}$$. This is the quantity that sets the zero-bias peak in §6. It prints a warning if a sector's ground state is degenerate, because the matrix element is then ill-defined.

### Fitting

`Slope` fits a straight line to $$\ln y$$ against $$\ln x$$ by least squares. If $$y \propto N^{\nu}$$, the slope is the exponent $$\nu$$.

## Checking things work

For $$N = 8$$ (a $$16 \times 16$$ Hilbert space). All numbers printed below should be at the level of machine precision ($$\sim 10^{-15}$$), except the last line, which should be $$O(1)$$.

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

While in the dropdown above we have an explicit check for the $$N = 8$$ case. You can also quickly check that two steps should behave differently from one i.e. translating by two sites moves a whole fermion, so $$T^{2}$$ should *commute* with $$P$$. Translating all the way round the ring should do nothing at all. Both are quick to check:

```text
Two-step and full-circle checks: N = 8

What is checked                    Identity           Error   Result
------------------------------------------------------------------------
Two steps move a whole fermion     [T^2, P] = 0     0.0e+00   holds
N steps bring every Majorana home  T^8 = 1          2.1e-13   holds
------------------------------------------------------------------------
```

In the [checking things work](#checking-things-work) section you can also try to change the 0.5 in `HP8 := Hchain(Gam8, N8, 1.0, 0.5, 1)` to any value, even 50 or $$-3$$, and re-run the checks. Every identity still holds, because none of them depends on the interaction strength.

# 4. Simulation: PBC vs. APBC Spectra

Now we run a short simulation which determines the spectra for an $$N = 10$$ (32 states) ring. We diagonalize the even & odd parity blocks separately and compare their sorted spectra as $$g/t$$ runs from $$-1$$ to $$1$$.

Before running the next block, it might be worth taking a second to reflect and try to guess: with PBC, how many of the 16 even-parity levels should have an odd-parity partner at the same energy? With APBC?

```text
PBC  g/t = -1.00   max|E_even - E_odd| = 7.1e-15   E0(even) =  -5.79003   E0(odd) =  -5.79003
PBC  g/t =  0.00   max|E_even - E_odd| = 3.6e-15   E0(even) =  -6.15537   E0(odd) =  -6.15537
PBC  g/t =  1.00   max|E_even - E_odd| = 7.1e-15   E0(even) = -11.05739   E0(odd) = -11.05739
APBC g/t = -1.00   max|E_even - E_odd| = 5.2e+00   E0(even) =  -4.00000   E0(odd) =  -6.89898
APBC g/t =  0.00   max|E_even - E_odd| = 1.2e+00   E0(even) =  -5.23607   E0(odd) =  -6.47214
APBC g/t =  1.00   max|E_even - E_odd| = 5.2e+00   E0(even) =  -7.11961   E0(odd) = -12.32456
```

**Why two separate blocks?** Because $$H$$ commutes with $$P$$, it never connects an even-parity state to an odd one. Sorting the basis so that all 16 even states come first makes this visible; we can see every nonzero entry of the $$N = 10$$ Hamiltonian lands inside one of two diagonal blocks.

*Figure.* Nonzero matrix elements of $$H$$ ($$N = 10$$, $$g/t = 0.5$$, PBC), with rows and columns sorted by parity. Nothing falls outside the two $$16 \times 16$$ blocks, so each parity sector can be diagonalized on its own. That is exactly what `SectorSpectra` does.

*[Figure: plot generated in the Maple worksheet]*

*[Figure: plot generated in the Maple worksheet]*

**Figure 2.** We see the four lowest levels of each parity block. With PBC every red circle (odd) sits exactly on a blue line (even), and the printed differences are on the order of $$10^{-14}$$.  We see that this holds at every $$g$$, from $$g/t = -1$$ to 1 and on both sides of $$g = 0$$, so the pairing is not fine-tuned. However, with APBC the sectors split by $$O(t)$$ and the ground state is unique (at $$g = 0$$: $$E_{0} = -6.472$$ odd vs. $$-5.236$$ even).

The only difference between the panels is the sign of the few terms crossing the seam. But we see that it removes a pairing that runs through the entire spectrum. A change that small at one place cannot do that energetically, we see that it works here because the pairing is enforced by the symmetry algebra ($$\{T, P\} = 0$$), not by the details of our Hamiltonian, $$H$$. This is the **translation anomaly** made visible.

We note that the curves above follow only four levels per sector. Drawing the eight lowest levels of each sector as rungs of a ladder at one interaction strength helps us visualize how the different boundary conditions affect our spcetra.

*[Figure: plot generated in the Maple worksheet]*

*Figure.* Energy-level ladders at $$g/t = 0.5$$. With PBC (left) every blue (even) rung has a red (odd) rung at exactly the same height. With APBC (right) the two ladders no longer line up. Where a sector has a degenerate level of its own, two rungs sit on top of each other.

Here you can drag the slider to change $$g/t$$ and watch the spectra change. The PBC rungs stay paired at every value, while the APBC rungs never line up.

Notbaly, the energy pairing covers every level and every interaction strength, yet disappears when the seam terms change sign i.e. the degeneracy is symmetry enforced, not due to energetics.

# 5. The Hidden Supersymmetry

Ref. [[Hsieh et al. 2016]](#hsieh2016) points out that we can think of this pairing as an "$$N = 2$$" supersymmetry (here $$N$$ counts supercharges, not sites). In short, supersymmetry is a symmetry that exchanges the bosonic and fermionic states of a theory. In a supersymmetric theory, every state with positive energy has a partner of the opposite (boson/fermion) type at the same energy, and no energy can be negative.

If we shift our Hamiltonian $$H$$ so that its eigenvalues are $$\ge 0$$ and define the non-Hermitian supercharge

$$
Q = \sqrt{H/2} \cdot T \cdot (1 + P)
$$

Because $$PT = -TP$$, $$(1 + P)T = T(1 - P)$$, so $$Q^{2} \propto T(1 - P)(1 + P)T = 0$$ and with $$T$$ unitary, $$\{Q, Q^{\dagger}\} = H(1 - P) + H(1 + P) = 2H$$. This is the fundamental relation between the supercharge and the Hamiltonian in supersymmetric theories. We see that $$Q$$ maps each bosonic eigenstate $$\vert n\rangle_{B}$$ to its fermionic partner $$\vert n\rangle_{F} = Q\vert n\rangle_{B}/\sqrt{2E_{n}}$$. The Witten index, the number of bosonic minus fermionic ground states [[Witten 1982]](#witten1982), is therefore zero: the ground state has a superpartner just like every other level [[Hsieh et al. 2016]](#hsieh2016). We check this numerically after the table below.

Below, $$Q$$ is built for $$N = 8$$, $$g/t = 0.5$$, with $$\sqrt{H}$$ taken from the eigendecomposition $$H = V\Lambda V^{\dagger}$$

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

Note that even with non-zero error, we see that they are on the order of  machine rounding error. We thus find that the $$N = 2$$ supersymmetry algebra holds exactly on the lattice for a generic interaction strength. Interestingly, in Ref. [[Rahmani et al. 2015a]](#rahmani2015a), by contrast, supersymmetry is *emergent* and appears only at the tricritical point.

**How independent is this test?** $$Q^{2} = 0$$ and $$\{Q, Q^{\dagger}\} = 2H$$ follow algebraically from $$\{T, P\} = 0$$, $$[T, H] = 0$$, $$[H, P] = 0$$ and the unitarity of $$T$$, all of which were already verified in §3. So this table confirms our construction of $$Q$$ rather than providing an independent test. Note also that $$Q$$ contains $$\sqrt{H}$$ and is highly non-local, so this supersymmetry is exact but formal: $$Q$$ is not generated by any local operator [[Hsieh et al. 2016]](#hsieh2016).

**Witten index.** If every level comes in an even/odd pair, the parity-weighted sum $$\mathrm{Tr}(P e^{-H}) = \sum_{n} p_{n} \exp(-E_{n})$$ cancels exactly. Dividing by $$\mathrm{Tr}(e^{-H})$$ gives the average parity, which should be 0 for PBC and clearly nonzero for APBC. In particular the ground states contribute one bosonic and one fermionic state, so the Witten index is zero.

Expected: about $$10^{-15}$$ for PBC and about 0.92 for APBC (for $$N = 8$$ the APBC ground state is even).

TAKEAWAY

The pairing is an exact lattice supersymmetry since our supercharge $$Q$$ maps each bosonic state to its fermionic partner, and $$Q^{2} = 0$$ and $$\{Q, Q^{\dagger}\} = 2H$$ hold exactly.

# 6. Application: A Zero-Bias Peak from Superpartners

The question still stands of why would anyone really care about this? In particular, why would an experimentalist care?

**Tunneling spectroscopy.**

To probe a superconducting device experimentally, one brings a normal-metal contact (a lead or an STM tip) close to it and applies a voltage $$V$$. An electron can tunnel from the metal into the device only if the device has a state at energy $$eV$$ that the extra electron can occupy. Measuring the differential conductance $$dI/dV$$ as a function of $$V$$ therefore **maps out the device's available excitation energies**.

In a superconductor with gap $$\Delta$$, there are normally no such states for $$\vert eV\vert < \Delta$$, so the conductance is suppressed. A state at exactly zero energy inside the gap can be reached with no applied voltage, so it shows up as a **zero-bias peak**: a narrow spike in $$dI/dV$$ centred at $$V = 0$$. Such a peak is the **main experimental signature sought for Majorana zero modes in nanowires** [[Mourik et al. 2012]](#mourik2012), which are the building blocks proposed for topological quantum computers [[Das Sarma et al. 2015]](#dassarma2015).

The sketch below is schematic (it is not computed from our model). Outside the superconducting gap ($$\vert eV\vert > \Delta$$) electrons tunnel freely. Inside the gap the conductance is suppressed, unless a zero-energy state is present, which adds a sharp spike at $$V = 0$$.

*[Figure: image in the Maple worksheet]*

**We can show that our chain hosts such a zero-bias peak.**

Each Majorana $$\gamma_{j}$$ in our chain lives at the end of a topological wire (Fig. 2 of [[Hsieh et al. 2016]](#hsieh2016)).

*[Figure: image in the Maple worksheet]*

An electron tunnelling into that wire end couples to $$\gamma_{j}$$. Because $$\gamma_{j}$$ is fermion-odd, the tunnelling event always flips the chain's parity, taking the bosonic ground state $$\vert 0_B\rangle$$ to the fermionic sector. Normally, for a chain with an even number of Majoranas, the lowest fermionic state lies at a finite energy above $$\vert 0_B\rangle$$, so there would be no zero-bias peak [[Hsieh et al. 2016]](#hsieh2016). With periodic boundaries, however, the translation anomaly guarantees a fermionic partner $$\vert 0_F\rangle$$ at exactly the same energy. ***The tunnelling event therefore costs zero energy, and a zero-bias peak appears even though no individual Majorana is a zero mode on its own.***

**Can we see these peaks?**

Ref. [[Hsieh et al. 2016]](#hsieh2016) shows that the conductance reaches $$G \sim e^{2}/h$$ only when the temperature and the bias are both below an energy scale $$\Lambda^{*} \propto \vert \langle 0_F\vert \gamma_{j}\vert 0_B\rangle \vert^{2}$$. This matrix element measures how strongly a single local Majorana connects the two superpartners. The operator $$Q$$ that maps $$\vert 0_B\rangle$$ to $$\vert 0_F\rangle$$ is spread over the whole ring, so any local $$\gamma_{j}$$ captures only part of it, and the matrix element shrinks as the chain grows.

**How fast it shrinks decides whether the effect is observable.** If it decayed exponentially in $$N$$, the peak would vanish for any realistic number of wires. If it decays only as a power of $$N$$, it survives for the handful of wires accessible in experiments. Ref. [[Hsieh et al. 2016]](#hsieh2016) states that $$\vert \langle 0_F\vert \gamma_{j}\vert 0_B\rangle \vert^{2} = 2/N$$ exactly at $$g = 0$$. By exact diagonalization it reports a power law $$\propto N^{\nu}$$ with $$\nu = -1.0 \pm 0.1$$ for $$8 \le N \le 20$$ and $$\vert g/t\vert \le 1$$.

We compute both claims for $$N = 6 \dots 16$$ (up to 256 states) and different ratios $$g/t = 0, 0.5, 1$$. For each $$N$$, I take the lowest state of each parity block as $$\vert 0_B\rangle$$ and $$\vert 0_F\rangle$$ and evaluate the matrix element with $$\gamma_{1}$$. Translation symmetry makes the result the same for every $$j$$. I then fit a straight line to $$\ln \vert \langle 0_F\vert \gamma_{1}\vert 0_B\rangle \vert^{2}$$ against $$\ln N$$ to extract $$\nu$$.

**(NOTE:** I keep $$g \ge 0$$ (the regime of [[Rahmani et al. 2015a]](#rahmani2015a)). For $$g < 0$$ some small rings have degenerate ground states *within* a parity sector (e.g. $$g/t = -0.5$$, $$N = 8\text{–}12$$), where the matrix element is ill-defined. The code warns if this happens.)

This is consistent with the phase diagram: for $$g/t < -0.285$$ the chain is no longer in the Ising phase but in a gapless phase with central charge $$3/2$$ and extra (Luttinger-liquid) low-energy modes [[Rahmani et al. 2015b]](#rahmani2015b), so the simple argument below for the exponent does not apply there.

Recall, that the matrix element equals $$2/N$$ without interactions. So the question is how does the speed of fall off of  $$N$$ change when we add back our interactions?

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

**Reading the result.** The $$g = 0$$ column matches $$2/N$$ to every printed digit. With interactions the points stay parallel to the $$2/N$$ line, with fitted $$\nu \approx -1.00, -0.98, -0.95$$ for $$g/t = 0, 0.5, 1$$, inside the paper's $$-1.0 \pm 0.1$$. The superpartner signal shrinks only like $$1/N$$, so for the few wires realistic in experiments a zero-bias peak should remain visible. Without the anomaly (e.g. APBC) no zero-energy partner is guaranteed, and generically there would be no peak [[Hsieh et al. 2016]](#hsieh2016).

**Why $$-1$$?** For $$0 \le g/t \le 1$$ the chain is deep inside the Ising phase, which extends to $$g/t \approx 250$$ [[Rahmani et al. 2015b]](#rahmani2015b). In the Ising critical theory a single Majorana has scaling dimension $$\tfrac{1}{2}$$, so a matrix element of one Majorana between low-lying states scales as $$N^{-1/2}$$, and its square as $$N^{-1}$$. Our fit is therefore a check of this prediction rather than just a number. The small drift away from $$-1$$ as $$g$$ grows ($$-0.98, -0.95$$) is what one expects from finite-size corrections at these small $$N$$.

The degenerate superpartners would appear as a **zero-bias conductance peak whose strength falls only like $$1/N$$**, slowly enough to survive for the few wires available in experiments.

# 7. Summary.

In this worksheet we set out to numerically check the claims of Hsieh, Halász and Grover [[Hsieh et al. 2016]](#hsieh2016) for an interacting Majorana chain. By encoding the Majoranas as matrices using Jordan–Wigner, we were able to build the translation and parity operators explicitly. We confirmed that with periodic boundary conditions, translation anticommutes with fermion parity, and that this forces every energy level to come in an even/odd-parity pair, no matter how strong the interaction. When we flip the sign of the terms crossing the seam (antiperiodic boundary conditions), the pairing disappears entirely. We also built the supercharge $$Q$$ and found that it satisfies the $$N = 2$$ supersymmetry algebra exactly, so the pairing really is a lattice supersymmetry rather than something that only emerges at a critical point, as in [[Rahmani et al. 2015a]](#rahmani2015a).

Finally, we looked at why this might matter experimentally. The paired ground states would show up as a zero-bias peak in tunneling, and we reproduced the paper's result that its strength falls off only like $$1/N$$, so it should be observable for a small number of wires. The main takeaway for me is that this degeneracy is not a result of the dynamics at all. It comes purely from counting minus signs; since a single Majorana is only half a qubit, so translating by one site must flip fermion parity. A purely algebraic fact like this ends up having a measurable consequence. We did not test the paper's antiperiodic result about infinitely long chains or its two-dimensional results, which would be natural next steps.

# References

<a id="alicea2012"></a>**[Alicea 2012]** J. Alicea, "New directions in the pursuit of Majorana fermions in solid state systems," Rep. Prog. Phys. 75, 076501 (2012).

<a id="dassarma2015"></a>**[Das Sarma et al. 2015]** S. Das Sarma, M. Freedman, and C. Nayak, "Majorana zero modes and topological quantum computation," npj Quantum Inf. 1, 15001 (2015); [arXiv:1501.02813](https://arxiv.org/abs/1501.02813).

<a id="hsieh2016"></a>**[Hsieh et al. 2016]** T. H. Hsieh, G. B. Halász, and T. Grover, "All Majorana Models with Translation Symmetry are Supersymmetric," Phys. Rev. Lett. 117, 166802 (2016); [arXiv:1604.08591](https://arxiv.org/abs/1604.08591).

<a id="ivanov2001"></a>**[Ivanov 2001]** D. A. Ivanov, "Non-Abelian statistics of half-quantum vortices in p-wave superconductors," Phys. Rev. Lett. 86, 268 (2001).

<a id="jordan1928"></a>**[Jordan & Wigner 1928]** P. Jordan and E. Wigner, "Über das Paulische Äquivalenzverbot," Z. Phys. 47, 631 (1928).

<a id="kitaev2001"></a>**[Kitaev 2001]** A. Yu. Kitaev, "Unpaired Majorana fermions in quantum wires," Phys.-Usp. 44, 131 (2001).

<a id="kobialka2019"></a>**[Kobiałka et al. 2019]** A. Kobiałka, T. Domański, and A. Ptok, "Delocalisation of Majorana quasiparticles in plaquette–nanowire hybrid system," Sci. Rep. 9, 12933 (2019); [doi:10.1038/s41598-019-49227-5](https://doi.org/10.1038/s41598-019-49227-5).

<a id="kramers1930"></a>**[Kramers 1930]** H. A. Kramers, "Théorie générale de la rotation paramagnétique dans les cristaux," Proc. Amsterdam Acad. 33, 959 (1930).

<a id="lieb1961"></a>**[Lieb et al. 1961]** E. Lieb, T. Schultz, and D. Mattis, "Two soluble models of an antiferromagnetic chain," Ann. Phys. 16, 407 (1961).

<a id="majorana1937"></a>**[Majorana 1937]** E. Majorana, "Teoria simmetrica dell'elettrone e del positrone," Nuovo Cimento 14, 171 (1937).

<a id="mourik2012"></a>**[Mourik et al. 2012]** V. Mourik et al., "Signatures of Majorana fermions in hybrid superconductor-semiconductor nanowire devices," Science 336, 1003 (2012).

<a id="rahmani2015a"></a>**[Rahmani et al. 2015a]** A. Rahmani, X. Zhu, M. Franz, and I. Affleck, "Emergent Supersymmetry from Strongly Interacting Majorana Zero Modes," Phys. Rev. Lett. 115, 166401 (2015); [arXiv:1504.05192](https://arxiv.org/abs/1504.05192).

<a id="rahmani2015b"></a>**[Rahmani et al. 2015b]** A. Rahmani, X. Zhu, M. Franz, and I. Affleck, "Phase diagram of the interacting Majorana chain model," Phys. Rev. B 92, 235123 (2015); [arXiv:1505.03966](https://arxiv.org/abs/1505.03966).

<a id="rangi2021"></a>**[Rangi 2021]** C. Rangi, "A basic introduction to Majorana edge modes in a Kitaev chain," blog post, Feb. 6, 2021, <https://crangi.github.io/post/kitaev_chain/>.

<a id="witten1982"></a>**[Witten 1982]** E. Witten, "Constraints on supersymmetry breaking," Nucl. Phys. B 202, 253 (1982).