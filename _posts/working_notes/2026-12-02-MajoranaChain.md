---
layout: post
title:  "Majorana Chain - Part 1: Translation Anomaly of an Interacting Majorana Chain"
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
.note-body img {
  display: block;
  width: 100%;
  max-width: 300px;
  height: auto;
  margin: 0.75em auto 0;
  padding: 0.5em;
  box-sizing: border-box;
  background: #fff;
  border-radius: 4px;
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

.dropdown {
  margin: 1.5em 0;
  padding: 0.75em 1.25em;
  border: 1px solid rgba(128, 128, 128, 0.35);
  border-radius: 6px;
}
.dropdown summary { cursor: pointer; font-weight: 700; }
.dropdown[open] summary { margin-bottom: 1em; }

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
---
**Note:** This was my final project for a graduate chem QIS course I took in Fall 2026 with Professor David Mazziotti. The submission was a Maple Worksheet which you can download as an .mw file here **Maple worksheet:** [Download the .mw file]({{ '/assets/files/majorana_chain_final.mw' | relative_url }}){: download=""}. 

This post just adapts the .mw file, but since this was a numerics projects it seems right to give you access to the actual program which ran the numerics.

---

**Part 1 of 2.** The experimental application is in [Part 2: A Zero-Bias Peak from Superpartners]({{ '/MajoranaChainApplication/' | relative_url }}).

---

# Overview

**Question.** Hsieh, Halász and Grover [[Hsieh et al. 2016]](#hsieh2016) claim that on a translation-invariant ring of $$N$$ Majorana modes with periodic boundary conditions (PBC), every energy level is at least doubly degenerate. This is because translation by one Majorana site *anticommutes* with fermion parity. However, with antiperiodic boundary conditions (APBC) this anomaly, and the degeneracy, disappear. The paired levels carry a hidden $$N = 2$$ supersymmetry that could show up as a zero-bias peak in tunneling.

**Goal.** I build the interacting chain of Rahmani *et al.* [[Rahmani et al. 2015a]](#rahmani2015a) as explicit matrices and test three claims of [[Hsieh et al. 2016]](#hsieh2016): (i) $$\{T, P\} = 0$$ for PBC but $$[\tilde{T}, P] = 0$$ for APBC  (ii) the PBC spectrum splits into even/odd-parity pairs at every interaction strength, and the APBC spectrum does not  (iii) the supercharge obeys $$Q^{2} = 0$$, $$\{Q, Q^{\dagger}\} = 2H$$ . In [Part 2]({{ '/MajoranaChainApplication/' | relative_url }}), I explore a possible application, which is that the tunneling matrix element between the paired ground states is $$2/N$$ and scales as $$N^{-1}$$.

# 1. Background: Majoranas, Parity, and the Model
We first walk through the basic objects you'll need to understand the paper's basic claims. In particular, we introduce the Majorana operators, the idea of fermion parity, and finally the details of the exact model we'll be studying.

## 1.1 Majorana Operators

First, we introduce the idea of Majorana operators. If you start from one ordinary fermion mode <span class="note"><input type="checkbox" id="note-1" class="note-toggle"><label for="note-1" class="note-ref"></label><span class="note-body">A fermion mode is a single-particle state and these operators $$c, c^{\dagger}$$ are its annihilation and creation operators, respectively. They can change whether the state is empty or occupied.</span></span> with operators $$c, c^{\dagger}, \{c, c^{\dagger}\} = 1$$, then you split it into a real and imaginary part, you get \[[Majorana 1937](#majorana1937); [Kitaev 2001](#kitaev2001)\]:

$$
\text{[Real]}\ \gamma_{1} = c + c^{\dagger} \qquad \text{[Imaginary]}\ \gamma_{2} = -i (c - c^{\dagger})
$$

$$
c = (\gamma_{1} + i \gamma_{2}) / 2
$$

We see that each $$\gamma$$ is Hermitian (i.e. its own antiparticle), squares to 1, and distinct $$\gamma$$'s anticommute: $$\{\gamma_{i}, \gamma_{j}\} = 2\delta_{ij}$$. We call each $$\gamma$$ a Majorana operator. Further, we note that two Majoranas make one fermion mode, which is one qubit (i.e. is the mode occupied or not), so $$N$$ Majoranas need a $$2^{N/2}$$-dimensional Hilbert space and a single Majorana can be thought of as half a qubit. In Kitaev's p-wave wire [[Kitaev 2001]](#kitaev2001), we think of there being one qubit split across two Majorana fermions, where the two halves sit at opposite ends of the wire. These Majorana zero modes <span class="note"><input type="checkbox" id="note-2" class="note-toggle"><label for="note-2" class="note-ref"></label><span class="note-body">Which are Majorana fermions which further satisfy $$[H,\gamma]=0$$</span></span> underlie topological quantum computing proposals \[[Das Sarma et al. 2015](#dassarma2015); [Alicea 2012](#alicea2012)\] and are sought as zero-bias conductance peaks (we'll elaborate on this idea in [Part 2]({{ '/MajoranaChainApplication/' | relative_url }})) [[Mourik et al. 2012]](#mourik2012). We can then think of arrays of wires which create a lattice of Majoranas [[*See Figure 1*](#fig-lattice){: style="color: #1d6c00;"}] described by Hamiltonians like the one below \[[Hsieh et al. 2016](#hsieh2016); [Rahmani et al. 2015a](#rahmani2015a)\].

<figure id="fig-lattice" style="text-align: center; margin: 2em 0;">  <img src="{{ '/assets/img/fig_lattice.png' | relative_url }}"
       alt="Majorana nanowire coupled to a two-dimensional lattice"
       style="max-width: 100%; width: 600px;">
  <figcaption>
    <b>Figure 1: Majorana Lattice.</b> Borrowed from <a href="https://www.nature.com/articles/s41598-019-49227-5/figures/1">Fig. 1</a>  of <a href="#kobialka2019">[Kobiałka et al. 2019]</a>, displaying how arrays of Majorana wire can create a lattice.
  </figcaption>
</figure>

## 1.2 Fermion Parity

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

## 1.3 The Model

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

- The Ising phase covers $$-0.285 < g/t < 250$$ [[Rahmani et al. 2015b]](#rahmani2015b). The tunneling calculation in [Part 2]({{ '/MajoranaChainApplication/' | relative_url }}) uses $$0 \le g/t \le 1$$, which is well inside this phase and weak compared with the upper transition at $$g/t \approx 250$$.
- For $$-2.86 < g/t < -0.285$$ the chain enters a different gapless phase with central charge $$3/2$$ [[Rahmani et al. 2015b]](#rahmani2015b). The spectra in §4 run from $$g/t = -1$$ to $$1$$, so they cross into this phase.

## 1.4 Boundary Conditions

Finally, our guiding paper [[Hsieh et al. 2016]](#hsieh2016) studies two types of boundary conditions: periodic i.e. $$\gamma_{N+k} = +\gamma_{k}$$ (PBC) and  anti-periodic i.e.  $$\gamma_{N+k}=-\gamma_{k}$$ (APBC). APBC flips the sign of bonds crossing the "seam" between sites $$N$$ and 1. In the figure ($$N = 10$$), blue bonds sit inside a fermion pair and orange bonds join neighbouring pairs, as in Fig. 2. The dashed orange bond is the seam: it joins two different pairs, and its sign is the only thing that differs between PBC and APBC.

<figure id="fig-ring" style="text-align: center; margin: 2em 0;">
  <img src="{{ '/assets/img/figure_ring.png' | relative_url }}"
       alt="Majorana chain in ring"
       style="max-width: 100%; width: 600px;">
  <figcaption>
    <b>Figure 3: Ring.</b> Bond colors are the same as in Figure 2. The empty bond is the seam, where the ring closes by joining \(\gamma_{10}\) back to \(\gamma_{1}\).  </figcaption>
</figure>

## 1.5 Section 1 Key Takeaways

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

**Visualizing the Translation:** To build fermions we paired the Majoranas as $$(\gamma_{1},\gamma_{2}), (\gamma_{3},\gamma_{4}), \dots$$ A one-site translation moves every Majorana over by one, so the pairs become $$(\gamma_{2},\gamma_{3}), (\gamma_{4},\gamma_{5}), \dots , (\gamma_{10},\gamma_{1})$$. In [Fig. 4](#fig-translation), every blue bond turns orange and every orange bond turns blue.

<figure id="fig-translation" style="text-align: center; margin: 2em 0;">
  <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 1em;">
    <img src="{{ '/assets/img/figure_ring_before.png' | relative_url }}"
         alt="Ring of ten Majoranas before translation, with blue bonds on pairs (1,2), (3,4) and so on"
         style="flex: 1 1 240px; min-width: 0; max-width: 340px; height: auto; margin: 0;">
    <img src="{{ '/assets/img/figure_ring_after.png' | relative_url }}"
         alt="Ring of ten Majoranas after translation, with blue bonds on pairs (2,3), (4,5) and so on"
         style="flex: 1 1 240px; min-width: 0; max-width: 340px; height: auto; margin: 0;">
  </div>
<figcaption style="text-align: left;">
    <b>Figure 4: Translation by One Site.</b> Maple Generated. Pairs before (left) and after (right) applying \(T\). A one-site shift cannot map any pairing of Majoranas into fermions onto itself: it always swaps "inside" and "between" bonds. Translation therefore cannot act as an ordinary operation on the fermion modes, and in fact it must flip fermion parity. Shifting by <i>two</i> sites moves whole fermions and keeps the pairing.
  </figcaption>
</figure>

## 2.1 Section 2 Key Takeaways

Here the most important idea discussed is that with periodic boundaries, translation $$T$$ commutes with $$H$$ but anticommutes with $$P$$. So $$T$$ carries every eigenstate to a partner with the same energy and opposite parity i.e.every level is at least doubly degenerate. Further, twisting the boundary i.e. switching from PBC to APBC removes the minus sign and thus the forced degeneracy.

# 3. Matrix Encoding

We want to be able to numerically investigate the claims of this paper, so we need to encode our model into a matrix formalism.

**Jordan–Wigner.**\\
To make $$\gamma$$'s into matrices, attach one qubit (Pauli matrices $$X$$, $$Y$$, $$Z$$) to each fermion mode $$k = 1 \dots N/2$$ and set [[Jordan & Wigner 1928]](#jordan1928)

$$
\begin{aligned}
\gamma_{2k-1} &= Z \otimes \cdots \otimes Z \otimes X_{k} \otimes 1 \otimes \cdots \otimes 1 \\
 \gamma_{2k} &= Z \otimes \cdots \otimes Z \otimes Y_{k} \otimes 1 \otimes \cdots \otimes 1
\end{aligned}
$$

The Z-strings make Majoranas on different qubits anticommute.  Then, since $$XY = iZ$$,  we have $$-i\gamma_{2k-1}\gamma_{2k} = Z_{k}$$, so $$P = Z \otimes \cdots \otimes Z$$ is diagonal. This means that parity sectors are basis states with an even or odd number of 1's.

**Translation from braids.**\\
Borrowing the braid operator from topological quantum computation,<span class="note"><input type="checkbox" id="note-6" class="note-toggle"><label for="note-6" class="note-ref"></label><span class="note-body">Braiding means physically swapping two Majoranas by moving them around each other, so that their paths through time cross like strands of a braid.<img src="{{ '/assets/img/fig_braiding_qubits.jpg' | relative_url }}" alt="Two Majorana paths crossing to form a braid"> </span></span>

$$
B_{j} = \frac{1 - \gamma_{j}\gamma_{j+1}}{\sqrt{2}}
$$

of non-Abelian anyon theory [[Ivanov 2001]](#ivanov2001), we see that it actually sends

$$
\gamma_{j} \to \gamma_{j+1} \qquad \text{and} \qquad \gamma_{j+1} \to -\gamma_{j}
$$

Thus, the product $$B_{1}B_{2}\cdots B_{N-1}$$ shifts every Majorana by one and the last picks up $$N - 1$$ signs, $$\gamma_{N} \to -\gamma_{1}$$. We call this the **twisted** translation $$\tilde{T}$$ and it commutes with $$P$$ because each braid has two $$\gamma$$'s (so the two -1's we pick up cancel eachother out).

Finally, since multiplying by $$\chi = \gamma_{2}\gamma_{3}\cdots \gamma_{N}$$ flips only the sign of $$\gamma_{1}$$, we get the PBC translation

$$
T = \chi \tilde{T}
$$

where $$\chi$$ has an *odd* number of $$\gamma$$'s, so $$T$$ is parity-odd.
## Toolkit: building the operators

In this dropdown we overview the actual procedures that run in the Maple Worksheet, but to see them all in action you'll need to run worksheet itself. You can find it at the top of this.
<details class="dropdown" markdown="1">
<summary>Show the procedures</summary>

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
</details>

## Checking things work

We run a few verifying checks on some examples, just to check that everything above is working as expected. In particular, we check a $$N = 8$$ (a $$16 \times 16$$ Hilbert space). Note, that all numbers printed below should be at the level of machine precision (i.e. $$\sim 10^{-15}$$), except the last line, which should be $$O(1)$$. Below is the readout from the Maple Worksheet formatted a bit nicer than on the sheet itself.

**Algebra checks:** $$N = 8$$ Majoranas ($$16 \times 16$$ matrices), $$g/t = 0.5$$

| What is checked | Identity | Error | Result |
|:---|:---|:---|:---|
| Majoranas anticommute | $$\{\gamma_{i}, \gamma_{j}\} = 2\delta_{ij}$$ | $$0$$ | holds |
| $$T$$ shifts every Majorana (PBC) | $$T\gamma_{j}T^{-1} = \gamma_{j+1}$$ | $$5.2 \times 10^{-14}$$ | holds |
| $$\tilde{T}$$ shifts, with a sign (APBC) | $$\tilde{T}\gamma_{N}\tilde{T}^{-1} = -\gamma_{1}$$ | $$5.2 \times 10^{-14}$$ | holds |
| $$T$$ flips fermion parity | $$\{T, P\} = 0$$ | $$0$$ | holds |
| $$\tilde{T}$$ keeps fermion parity | $$[\tilde{T}, P] = 0$$ | $$0$$ | holds |
| $$T$$ is a symmetry of $$H$$ (PBC) | $$[T, H_{\text{PBC}}] = 0$$ | $$0$$ | holds |
| $$\tilde{T}$$ is a symmetry of $$H$$ (APBC) | $$[\tilde{T}, H_{\text{APBC}}] = 0$$ | $$0$$ | holds |
| Control: wrong $$T$$ for APBC | $$[T, H_{\text{APBC}}] \neq 0$$ | $$11$$ | nonzero |

**Notation:** $$T$$ = translation (PBC), $$\tilde{T}$$ = twisted translation (APBC), $$P$$ = fermion parity.

While in the dropdown above we have an explicit check for the $$N = 8$$ case. You can also quickly check that two steps should behave differently from one i.e. translating by two sites moves a whole fermion, so $$T^{2}$$ should *commute* with $$P$$. Translating all the way round the ring should do nothing at all. Both are quick to check:

**Two-step and full-circle checks:** $$N = 8$$

| What is checked | Identity | Error | Result |
|:---|:---|:---|:---|
| Two steps move a whole fermion | $$[T^{2}, P] = 0$$ | $$0$$ | holds |
| $$N$$ steps bring every Majorana home | $$T^{8} = 1$$ | $$2.1 \times 10^{-13}$$ | holds |

In this section of the Maple Worksheet, you can also try to change the 0.5 in `HP8 := Hchain(Gam8, N8, 1.0, 0.5, 1)` to any value and re-run the checks. You'll find that these identities hold regardless of interaction strength.

# 4. Simulation: PBC vs. APBC Spectra
In §2 we showed that translation forces every level to have a partner of opposite parity with PBC, but not with APBC. Now we just want to check this numerically.  We predict that:
- **PBC:** the even and odd spectra are identical **at every interaction strength**.
- **APBC:** the even and odd spectra differ.

## 4.1 Splitting the Hamiltonian by Parity

To compare the two spectra, we first need to separate them. Because $$H$$ commutes with $$P$$ we can split $$H$$ splits into two independent parity blocks. For $$N = 10$$ there are 32 states, which gives one $$16 \times 16$$ block for each parity ([Fig. 5](#fig-blocks)).

<figure id="fig-blocks" style="text-align: center; margin: 2em 0;">
  <img src="{{ '/assets/img/figure_parity_blocks.png' | relative_url }}"
       alt="Nonzero entries of the Hamiltonian, all inside an even-parity block and an odd-parity block"
       style="max-width: 100%; width: 600px;">
  <figcaption style="text-align: left;">
    <b>Figure 5: Parity Blocks.</b> Nonzero matrix elements of \(H\) (\(N = 10\), \(g/t = 0.5\), PBC), with rows and columns sorted by parity. Nothing falls outside the two \(16 \times 16\) blocks, so each parity sector can be diagonalized on its own. That is exactly what <code>SectorSpectra</code> does.
  </figcaption>
</figure>

Now we diagonalize each block, sort its 16 energies from lowest to highest, and compare the two lists level by level. If every level has a partner, the lists match exactly.

## 4.2 Comparing the Spectra

We do this at $$g/t = -1$$, $$0$$ and $$1$$. The negative value lies in the range of a different phase from the other two (see §1.3), so this lightly tests not only if the pairing is affected by interaction strenght, but also whether it's phase dependent.

| Boundary | $$g/t$$ | Largest even–odd difference | $$E_{0}$$ (even) | $$E_{0}$$ (odd) |
|:---|---:|---:|---:|---:|
| PBC | $$-1$$ | $$7.1 \times 10^{-15}$$ | $$-5.79003$$ | $$-5.79003$$ |
| PBC | $$0$$ | $$3.6 \times 10^{-15}$$ | $$-6.15537$$ | $$-6.15537$$ |
| PBC | $$1$$ | $$7.1 \times 10^{-15}$$ | $$-11.05739$$ | $$-11.05739$$ |
| APBC | $$-1$$ | $$5.2$$ | $$-4.00000$$ | $$-6.89898$$ |
| APBC | $$0$$ | $$1.2$$ | $$-5.23607$$ | $$-6.47214$$ |
| APBC | $$1$$ | $$5.2$$ | $$-7.11961$$ | $$-12.32456$$ |

Here $$E_{0}$$ is the lowest energy in each block, and the first column is the largest gap between any of the 16 pairs of levels.

With PBC, that gap is about $$10^{-15}$$, which is just rounding error, so all 16 levels are paired at every $$g/t$$ we tried. With APBC, some levels are off by $$1.2$$ or more, so the spectra disagree as expected.


<figure id="fig-spectra" style="text-align: center; margin: 2em 0;">
  <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 1em;">
    <img src="{{ '/assets/img/fig_pbc.png' | relative_url }}"
         alt="Energy levels against g/t with periodic boundaries: every odd-parity circle sits on an even-parity line"
         style="flex: 1 1 240px; min-width: 0; max-width: 420px; height: auto; margin: 0;">
    <img src="{{ '/assets/img/fig_apbc.png' | relative_url }}"
         alt="Energy levels against g/t with antiperiodic boundaries: the odd-parity circles do not follow the even-parity lines"
         style="flex: 1 1 240px; min-width: 0; max-width: 420px; height: auto; margin: 0;">
  </div>
  <figcaption style="text-align: left;">
    <b>Figure 6: PBC vs. APBC Spectra.</b> We see the three lowest levels of each parity block, for PBC (left) and APBC (right). With PBC every red circle (odd) sits exactly on a blue line (even), and the printed differences are on the order of \(10^{-15}\). We see that this holds at every \(g\), from \(g/t = -1\) to \(1\) and on both sides of \(g = 0\), so the pairing is not fine-tuned. However, with APBC the sectors split by \(O(t)\).
  </figcaption>
</figure>

The only difference between the two panels is a minus sign on the few terms that cross the seam: one hopping term and three interaction terms. Everything else in our Hamiltonian $$H$$ is the same. Yet this small change breaks up pairs across the entire spectrum.

**Why does such a small change have such a large effect?** Because the pairs were never the result of the energies happening to line up. If they were, we would expect them to drift apart as we vary $$g/t$$, but with PBC they stay exact at every value. Instead, a single rule, $$\{T, P\} = 0$$, holds every pair together at once. Flipping the sign at the seam changes the translation symmetry from $$T$$ to $$\tilde{T}$$, which commutes with $$P$$, so the rule no longer applies and nothing forces any of the levels to pair. This is the **translation anomaly**. It's the fact that the pairing comes from how translation acts on parity, not from the details of our Hamiltonian $$H$$.

We note that the curves above follow only four levels per sector. Below, we show the eight lowest levels of each sector as rungs of a ladder at one interaction strength to help visualize how the different boundary conditions affect our spcetra.

<figure id="fig-ladders" style="text-align: center; margin: 2em 0;">
  <img src="{{ '/assets/img/fig_spectra_ladders.png' | relative_url }}"
       alt="Nonzero entries of the Hamiltonian, all inside an even-parity block and an odd-parity block"
       style="max-width: 100%; width: 600px;">
  <figcaption style="text-align: left;">
    <b>Figure 5: Spectra Ladders.</b> Energy-level ladders at $$g/t = 0.5$$. With PBC (left) every blue (even) rung has a red (odd) rung at exactly the same height. With APBC (right) the two ladders no longer line up. Where a sector has a degenerate level of its own, two rungs sit on top of each other.
  </figcaption>
</figure>

In the worksheet their is an interactive version of the figure above, where you can drag the slider to change $$g/t$$ and watch the spectra change. All it really demonstrates is that the PBC rungs stay paired at every value, while the APBC rungs never line up.

# 5. The Supersymmetry Perspective

Ref. [[Hsieh et al. 2016]](#hsieh2016) points out that we can think of this pairing as an "$$N = 2$$" supersymmetry (here $$N$$ counts supercharges, not sites). In short, supersymmetry is a symmetry that exchanges the bosonic and fermionic states of a theory. In a supersymmetric theory, every state with positive energy has a partner of the opposite (boson/fermion) type at the same energy, and no energy can be negative.

If we shift our Hamiltonian $$H$$ so that its eigenvalues are all $$\ge 0$$ and define the non-Hermitian supercharge

$$
Q = \sqrt{H/2} \cdot T \cdot (1 + P)
$$

Because $$PT = -TP$$, we have

$$
(1 + P)T = T(1 - P)
$$

so

$$
Q^{2} \propto T(1 - P)(1 + P)T = 0
$$

and with $$T$$ unitary,

$$
\{Q, Q^{\dagger}\} = \underbrace{H(1 - P)}_{QQ^{\dagger}} + \underbrace{H(1 + P)}_{Q^{\dagger}Q} = 2H
$$

This is the fundamental relation between the supercharge and the Hamiltonian in supersymmetric theories. We see that $$Q$$ maps each bosonic eigenstate $$\vert n\rangle_{B}$$ to its fermionic partner

$$
\vert n\rangle_{F} = \frac{Q\vert n\rangle_{B}}{\sqrt{2E_{n}}}
$$

The Witten index, the number of bosonic minus fermionic ground states [[Witten 1982]](#witten1982), is therefore zero: the ground state has a superpartner just like every other level [[Hsieh et al. 2016]](#hsieh2016). We check the algebra of $$Q$$ numerically in the table below, where $$Q$$ is built for $$N = 8$$, $$g/t = 0.5$$.<span class="note"><input type="checkbox" id="note-7" class="note-toggle"><label for="note-7" class="note-ref"></label><span class="note-body">Building $$Q$$ requires the square root of the matrix $$H$$. We diagonalize $$H = V\Lambda V^{\dagger}$$, where $$\Lambda$$ holds the energies and the columns of $$V$$ are the eigenstates, then take the square root of each energy: $$\sqrt{H} = V\sqrt{\Lambda}\,V^{\dagger}$$.</span></span>

**Supersymmetry checks:** $$N = 8$$ Majoranas ($$16 \times 16$$ matrices), $$g/t = 0.5$$, $$E_{0} = -6.60555$$

| What is checked | Identity | Error | Result |
|:---|:---|:---|:---|
| $$Q$$ is nilpotent | $$Q^{2} = 0$$ | $$2.1 \times 10^{-14}$$ | holds |
| $$Q$$ and $$Q^{\dagger}$$ rebuild $$H$$ | $$\{Q, Q^{\dagger}\} = 2(H - E_{0})$$ | $$1.6 \times 10^{-12}$$ | holds |
| $$Q$$ changes fermion parity | $$\{P, Q\} = 0$$ | $$8.6 \times 10^{-15}$$ | holds |

**Notation:** $$Q = \sqrt{(H - E_{0})/2}\; T\,(1 + P)$$, $$Q^{\dagger}$$ is its conjugate transpose, and $$E_{0}$$ is the ground-state energy.

Note that the errors are not exactly zero, but they are tiny (at most about $$10^{-12}$$) and consistent with rounding error that builds up over many matrix operations. We thus find that the $$N = 2$$ supersymmetry algebra holds on the lattice, up to numerical precision, for a generic interaction strength. Interestingly, in Ref. [[Rahmani et al. 2015a]](#rahmani2015a), by contrast, supersymmetry is *emergent* and appears only at the tricritical point.

**What does this actually tell us?** $$Q^{2} = 0$$ and $$\{Q, Q^{\dagger}\} = 2H$$ follow algebraically from $$\{T, P\} = 0$$, $$[T, H] = 0$$, $$[H, P] = 0$$ and the unitarity of $$T$$, all of which we established earlier. So this table confirms that we built $$Q$$ correctly, rather than giving new evidence for the supersymmetry. Note also that $$Q$$ contains $$\sqrt{H}$$ and is highly non-local, so this supersymmetry is exact but formal i.e. $$Q$$ is not generated by any local operator [[Hsieh et al. 2016]](#hsieh2016).

**Witten index.** If every level comes in an even/odd pair, the parity-weighted sum

$$
\mathrm{Tr}(P e^{-H}) = \sum_{n} p_{n} e^{-E_{n}}
$$

cancels exactly. Dividing by $$\mathrm{Tr}(e^{-H})$$ gives the average parity, which should be 0 for PBC and clearly nonzero for APBC. In particular the ground states contribute one bosonic and one fermionic state, so the Witten index is zero. We do some numerical checks in the table below.

**Average parity:** $$\mathrm{Tr}(P e^{-H}) / \mathrm{Tr}(e^{-H})$$ for $$N = 8$$, $$g/t = 0.5$$

| Boundary | Average parity | What it means |
|:---|:---|:---|
| PBC | $$-7.58 \times 10^{-17}$$ | levels paired i.e. even and odd cancel |
| APBC | $$0.9189$$ | no pairing, so one parity dominates |

The PBC value is zero up to rounding error. The APBC value is positive because for $$N = 8$$ the APBC ground state is even.

## 5.1 Key Takeaways

The pairing is an exact lattice supersymmetry since our supercharge $$Q$$ maps each bosonic state to its fermionic partner, and $$Q^{2} = 0$$ and $$\{Q, Q^{\dagger}\} = 2H$$ hold exactly.

# 6. Summary.

In this worksheet we set out to numerically check the claims of Hsieh, Halász and Grover [[Hsieh et al. 2016]](#hsieh2016) for an interacting Majorana chain. By encoding the Majoranas as matrices using Jordan–Wigner, we were able to build the translation and parity operators explicitly. We confirmed that with periodic boundary conditions, translation anticommutes with fermion parity, and that this forces every energy level to come in an even/odd-parity pair, no matter how strong the interaction. When we flip the sign of the terms crossing the seam (antiperiodic boundary conditions), the pairing disappears entirely. We also built the supercharge $$Q$$ and found that it satisfies the $$N = 2$$ supersymmetry algebra exactly, so the pairing really is a lattice supersymmetry rather than something that only emerges at a critical point, as in [[Rahmani et al. 2015a]](#rahmani2015a).

The main takeaway for me is that this degeneracy is not a result of the dynamics at all. It comes purely from counting minus signs; since a single Majorana is only half a qubit, so translating by one site must flip fermion parity. We did not test the paper's antiperiodic result about infinitely long chains or its two-dimensional results, which would be natural next steps.

In [Part 2]({{ '/MajoranaChainApplication/' | relative_url }}), we look at why this might matter experimentally.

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