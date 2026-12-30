---
layout: post
title:  "Majorana Chain - Part 2: A Zero-Bias Peak Application "
date:   2026-12-29 22:58:49 +0000
categories: jekyll update
usemathjax: true
pinned: true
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


.dropdown {
  margin: 1.5em 0;
  padding: 0.75em 1.25em;
  border: 1px solid rgba(128, 128, 128, 0.35);
  border-radius: 6px;
}
.dropdown summary { cursor: pointer; font-weight: 700; }
.dropdown[open] summary { margin-bottom: 1em; }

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

# A Zero-Bias Peak from Superpartners

**Part 2 of 2.** This post builds on [Part 1: Translation Anomaly of an Interacting Majorana Chain]({{ '/MajoranaChain/' | relative_url }}).

# Overview

**Review of Part 1.** We do a quick review of the most crucial content covered in Part 1.\\

We study a ring of $$N$$ Majoranas $$\gamma_{j}$$ with a hopping term $$t$$ and an interaction term $$g$$:

$$
H = -i t \sum_{j=1}^{N} \gamma_{j} \gamma_{j+1} + g \sum_{j=1}^{N} \gamma_{j} \gamma_{j+1} \gamma_{j+2} \gamma_{j+3}
$$

- Every energy state has a definite fermion parity: "bosonic" (even) or "fermionic" (odd).
- With periodic boundary conditions (PBC), [translation anticommutes with parity]({{ '/MajoranaChain/' | relative_url }}#2-translation-anticommutes-with-parity). Which induces that every bosonic level has a fermionic partner at exactly the same energy. With antiperiodic boundary conditions (APBC), this is not guaranteed.
- An operator $$Q$$, [the supercharge]({{ '/MajoranaChain/' | relative_url }}#5-the-hidden-supersymmetry), maps each bosonic state to its fermionic partner. In particular, it connects the two ground states, $$\vert 0_B\rangle$$ and $$\vert 0_F\rangle$$.

The question still stands of why would anyone really care about this? I think it's important to consider theoretical problems with interesting real-world applications. So we walk through the most compelling (to me) application of the ideas discussed in Part 1.

# 1. Tunneling Spectroscopy

This brings us to Scanning Tunneling Spectroscopy (STS). The basic idea is to
bring a sharp metal tip to a fixed distance, typically less than a nanometer,
above the material we want to study, and apply a voltage between the two [[UW Nanolab]](#uwnanolab_stm). Electrons can then tunnel quantum mechanically across the gap, provided there is a filled state on one side and an empty state at the same energy on the other. The sign of our applied voltage sets the direction of travel i.e. electrons tunnel either out of the sample's filled states or into its empty states.

<figure id="fig-stm" style="text-align: center; margin: 2em 0;">
  <img src="{{ '/assets/img/fig-stm.png' | relative_url }}"
       alt="Basic parts of a scanning tunneling microscope"
       style="max-width: 100%; width: 600px;">
  <figcaption>
    <b>Figure 1: Basic parts of an STM.</b> Borrowed from <a href="#yilmaz2024">[Yılmaz et al. 2024]</a>, Figure 10.1.
  </figcaption>
</figure>

The voltage V sets the range of energies that contribute to the tunneling
current I. Increasing V slightly brings in states at a new energy, so the
resulting change in current, dI/dV, tells us how many states the sample has
there. If the tip's own density of states is roughly constant, plotting dI/dV
against V gives the sample's local density of states as a function of energy [[UW Nanolab]](#uwnanolab_stm).

<figure id="fig-sts" style="text-align: center; margin: 2em 0;">
  <img src="{{ '/assets/img/fig-sts.png' | relative_url }}"
       alt="Electronic structures with their corresponding I-V and dI/dV curves"
       style="max-width: 100%; width: 600px;">
  <figcaption>
    <b>Figure 2: Electronic structures and the corresponding I-V and dI/dV curves in tunneling spectroscopy.</b> Borrowed from <a href="#uwnanolab_stm">[UW Nanolab]</a>, Figure 7.
  </figcaption>
</figure>

Let's say the material we want to study is a superconductor with energy gap $$\Delta$$, the minimum energy needed to create a single-electron excitation. A voltage $$V$$ supplies a tunneling electron with energy of about $$\vert eV\vert$$. When $$\vert eV\vert < \Delta$$, this is not enough to create an excitation, so very little current flows and the conductance $$dI/dV$$ is suppressed.

The exception is a state at exactly zero energy, in the middle of the gap. Electrons can tunnel into it at almost no energy cost, so the current rises steeply as soon as we move away from $$V = 0$$. This shows up as a **zero-bias peak**: a narrow spike in $$dI/dV$$ centred at $$V = 0$$. Such a peak is a key  experimental signature sought for Majorana zero modes (MZMs) in nanowires [[Mourik et al. 2012]](#mourik2012), which are the building blocks proposed for topological quantum computers [[Das Sarma et al. 2015]](#dassarma2015). Note, importantly that observing such peaks is not enough to conclusively determine we're observing MZMs. In short, such an observation is neccesary, but not sufficent [[Chen et al. 2019]](#chen2019), [[Legg 2026]](#legg2026).

The sketch below is schematic (it is not computed from our model). Outside the superconducting gap ($$\vert eV\vert > \Delta$$) electrons tunnel freely. Inside the gap the conductance is suppressed, unless a zero-energy state is present, which adds a sharp spike at $$V = 0$$.

<figure id="fig-bonds" style="text-align: center; margin: 2em 0;">
  <img src="{{ '/assets/img/fig_tunneling_schematic.png' | relative_url }}"
       alt="Majorana chain with on-site and inter-site bonds"
       style="max-width: 100%; width: 600px;">
  <figcaption>
    <b>Figure 3: Tunneling Schematic.</b>
  </figcaption>
</figure>

# 2. A Zero-Bias Peak in Our Chain

We now investigate our model and find it host a zero-bias peak. 

Recall, that each Majorana $$\gamma_{j}$$ in our chain lives at the end of a topological wire (Fig. 2 of [[Hsieh et al. 2016]](#hsieh2016)).

<figure id="fig-wires" style="text-align: center; margin: 2em 0;">
  <img src="{{ '/assets/img/fig-wires.png' | relative_url }}"
       alt="Majorana chain with on-site and inter-site bonds"
       style="max-width: 100%; width: 600px;">
  <figcaption>
    <b>Figure 4: Majorana Wires.</b>  Borrowed from <a href="#hsieh2016">[Hsieh et al. 2016]</a>, Figure 2. 
  </figcaption>
</figure>

An electron tunnelling into that wire end couples to $$\gamma_{j}$$. Because $$\gamma_{j}$$ is fermion-odd, the tunnelling event always flips the chain's parity, taking the bosonic ground state $$\vert 0_B\rangle$$ to the fermionic sector. Normally, for a chain with an even number of Majoranas, the lowest fermionic state lies at a finite energy above $$\vert 0_B\rangle$$, so there would be no zero-bias peak [[Hsieh et al. 2016]](#hsieh2016). With periodic boundaries, however, the translation anomaly guarantees a fermionic partner $$\vert 0_F\rangle$$ at exactly the same energy. Hence, in our model, the tunnelling event costs zero energy, and a zero-bias peak appears even though no individual Majorana is a zero mode on its own.

# 3. Can we observe these peaks?

Ref. [[Hsieh et al. 2016]](#hsieh2016) shows that the conductance reaches $$G \sim e^{2}/h$$ only when the temperature and the bias are both below an energy scale $$\Lambda^{*} \propto \vert \langle 0_F\vert \gamma_{j}\vert 0_B\rangle \vert^{2}$$. This matrix element measures how strongly a single local Majorana connects the two superpartners. The operator $$Q$$ that maps $$\vert 0_B\rangle$$ to $$\vert 0_F\rangle$$ is spread over the whole ring, so any local $$\gamma_{j}$$ captures only part of it, and the matrix element shrinks as the chain grows.

So the question is how fast does this matrix element decay? This will determine whether or not it would be realistically observable. If it decayed exponentially in $$N$$, the peak would vanish for any realistic number of wires. If it decays only as a power of $$N$$, it survives for the handful of wires accessible in current experiments.

Ref. [[Hsieh et al. 2016]](#hsieh2016) states that $$\vert \langle 0_F\vert \gamma_{j}\vert 0_B\rangle \vert^{2} = 2/N$$ exactly at $$g = 0$$. By exact diagonalization it reports a power law $$\propto N^{\nu}$$ with $$\nu = -1.0 \pm 0.1$$ for $$8 \le N \le 20$$ and $$\vert g/t\vert \le 1$$.

We test both claims for $$N = 6, 8, \dots, 16$$ (up to 256 states) at three interaction strengths, $$g/t = 0, 0.5, 1$$. For each $$N$$ and $$g/t$$:

1. Take the lowest state of each parity block as $$\vert 0_B\rangle$$ and $$\vert 0_F\rangle$$.
2. Evaluate $$\vert \langle 0_F\vert \gamma_{1}\vert 0_B\rangle \vert^{2}$$. By translation symmetry, every other $$\gamma_{j}$$ gives the same result.

For each $$g/t$$, I then fit a straight line to $$\ln \vert \langle 0_F\vert \gamma_{1}\vert 0_B\rangle \vert^{2}$$ against $$\ln N$$ over $$N = 8 \dots 16$$. The slope is the exponent $$\nu$$.

**Why only $$g \ge 0$$?** As noted in Part 1, for $$g/t < -0.285$$ the chain leaves the Ising phase and enters a gapless phase with central charge $$3/2$$ and extra (Luttinger-liquid) low-energy modes [[Rahmani et al. 2015b]](#rahmani2015b). The argument for the exponent in Section 4 relies on the Ising phase, so it does not apply there. I therefore keep $$g \ge 0$$, the regime of [[Rahmani et al. 2015a]](#rahmani2015a).<span class="note"><input type="checkbox" id="note-5" class="note-toggle"><label for="note-5" class="note-ref"></label><span class="note-body">There is also a numerical problem for $$g < 0$$: some small rings have degenerate ground states *within* a parity sector (e.g. $$g/t = -0.5$$, $$N = 8$$ to $$12$$), which makes the matrix element ill-defined. The code warns if this happens.</span></span>

## Helper procedures

This dropdown covers the two extra procedures used in the Maple Worksheet for this part. To see them in action, you'll need to run the worksheet itself, which you can download at the top of [Part 1]({{ '/MajoranaChain/' | relative_url }}).

<details class="dropdown" markdown="1">
<summary>Show the procedures</summary>

### Overlap Matrix Elements for Superpartners

`SuperpartnerOverlap(Nn, g4)` finds the lowest state of each parity block, $$\vert 0_B\rangle$$ and $$\vert 0_F\rangle$$, and returns $$\vert \langle 0_F\vert \gamma_{1}\vert 0_B\rangle \vert^{2}$$. This is the quantity that sets the zero-bias peak. It prints a warning if a sector's ground state is degenerate, because the matrix element is then ill-defined.

### Fitting

`Slope` fits a straight line to $$\ln y$$ against $$\ln x$$ by least squares. If $$y \propto N^{\nu}$$, the slope is the exponent $$\nu$$.

</details>

# 4. Results

Recall, that the matrix element equals $$2/N$$ without interactions. So the question is how does the speed of fall off of  $$N$$ change when we add back our interactions?

**Superpartner overlap:** $$\vert \langle 0_F\vert \gamma_{1}\vert 0_B\rangle \vert^{2}$$ with PBC

| $$N$$ | $$2/N$$ | $$g/t = 0$$ | $$g/t = 0.5$$ | $$g/t = 1$$ |
|:---:|:---:|:---:|:---:|:---:|
| 6 | 0.3333 | 0.3333 | 0.3077 | 0.2500 |
| 8 | 0.2500 | 0.2500 | 0.2404 | 0.2250 |
| 10 | 0.2000 | 0.2000 | 0.1929 | 0.1787 |
| 12 | 0.1667 | 0.1667 | 0.1616 | 0.1519 |
| 14 | 0.1429 | 0.1429 | 0.1390 | 0.1312 |
| 16 | 0.1250 | 0.1250 | 0.1219 | 0.1157 |

**Fitted exponent** $$\nu$$, using $$N = 8$$ to $$16$$

| $$g/t$$ | $$\nu$$ |
|:---:|:---:|
| 0 | $$-1.000$$ |
| 0.5 | $$-0.979$$ |
| 1 | $$-0.953$$ |

The $$g = 0$$ column matches $$2/N$$ to every printed digit. With interactions the points stay parallel to the $$2/N$$ line, with fitted $$\nu \approx -1.00, -0.98, -0.95$$ for $$g/t = 0, 0.5, 1$$, inside the paper's $$-1.0 \pm 0.1$$. The superpartner signal shrinks only like $$1/N$$, so for the few wires realistic in experiments a zero-bias peak should remain visible. Without the anomaly (e.g. APBC) no zero-energy partner is guaranteed, and generically there would be no peak [[Hsieh et al. 2016]](#hsieh2016).

We plot our results below. 

<figure id="fig_tunneling_plot" style="text-align: center; margin: 2em 0;">
  <img src="{{ '/assets/img/fig_tunneling_plot.png' | relative_url }}"
       alt="Majorana chain with on-site and inter-site bonds"
       style="max-width: 100%; width: 600px;">
  <figcaption>
    <b>Figure 4: Majorana Wires.</b>  Borrowed from <a href="#hsieh2016">[Hsieh et al. 2016]</a>, Figure 2. 
  </figcaption>
</figure>

Technical Note. <span class="note"><input type="checkbox" id="note-6" class="note-toggle"><label for="note-6" class="note-ref"></label><span class="note-body"> For $$0 \le g/t \le 1$$ the chain is deep inside the Ising phase, which extends to $$g/t \approx 250$$ [[Rahmani et al. 2015b]](#rahmani2015b). In the Ising critical theory a single Majorana has scaling dimension $$\tfrac{1}{2}$$, so a matrix element of one Majorana between low-lying states scales as $$N^{-1/2}$$, and its square as $$N^{-1}$$. Our fit is therefore a check of this prediction rather than just a number. The small drift away from $$-1$$ as $$g$$ grows ($$-0.98, -0.95$$) is what one expects from finite-size corrections at these small $$N$$. </span></span>

The degenerate superpartners would appear as a zero-bias conductance peak whose strength falls only like $$1/N$$, slowly enough to survive for the few wires available in experiments.

# 5. Summary

In this post, we looked at why the degeneracy from Part 1 could genuinely matter experimentally. The paired ground states would show up as a zero-bias peak in tunneling, and we reproduced the paper's result that its strength falls off only like $$1/N$$, so it should be observable for a small number of wires. 

# References

<a id="dassarma2015"></a>**[Das Sarma et al. 2015]** S. Das Sarma, M. Freedman, and C. Nayak, "Majorana zero modes and topological quantum computation," npj Quantum Inf. 1, 15001 (2015); [arXiv:1501.02813](https://arxiv.org/abs/1501.02813).

<a id="hsieh2016"></a>**[Hsieh et al. 2016]** T. H. Hsieh, G. B. Halász, and T. Grover, "All Majorana Models with Translation Symmetry are Supersymmetric," Phys. Rev. Lett. 117, 166802 (2016); [arXiv:1604.08591](https://arxiv.org/abs/1604.08591).

<a id="mourik2012"></a>**[Mourik et al. 2012]** V. Mourik et al., "Signatures of Majorana fermions in hybrid superconductor-semiconductor nanowire devices," Science 336, 1003 (2012).

<a id="rahmani2015a"></a>**[Rahmani et al. 2015a]** A. Rahmani, X. Zhu, M. Franz, and I. Affleck, "Emergent Supersymmetry from Strongly Interacting Majorana Zero Modes," Phys. Rev. Lett. 115, 166401 (2015); [arXiv:1504.05192](https://arxiv.org/abs/1504.05192).

<a id="rahmani2015b"></a>**[Rahmani et al. 2015b]** A. Rahmani, X. Zhu, M. Franz, and I. Affleck, "Phase diagram of the interacting Majorana chain model," Phys. Rev. B 92, 235123 (2015); [arXiv:1505.03966](https://arxiv.org/abs/1505.03966).

<a id="uwnanolab_stm"></a>**[UW Nanolab]** University of Washington Nanolab, "Scanning Tunneling Microscopy and Spectroscopy," *Nanoscience on the Tip* workshop notes (n.d.); [PDF](https://depts.washington.edu/nanolab/NUE_UNIQUE/Background/AFM.pdf).

<a id="yilmaz2024"></a>**[Yılmaz et al. 2024]** E. Yılmaz, E. Özgür, S. Akgönüllü, M. A. Özbek, N. Bereli, H. Yavuz, and A. Denizli, "Atomic force microscopy and scanning tunneling microscopy of live cells," in *Biophysics at the Nanoscale: Applications of Functional Materials*, edited by A. Denizli (Academic Press, 2024), Ch. 10, pp. 183–202; [doi:10.1016/B978-0-443-15359-4.00010-3](https://doi.org/10.1016/B978-0-443-15359-4.00010-3).

<a id="chen2019"></a>**[Chen et al. 2019]** J. Chen et al., "Ubiquitous Non-Majorana Zero-Bias Conductance Peaks in Nanowire Devices," Phys. Rev. Lett. 123, 107703 (2019); [arXiv:1902.02773](https://arxiv.org/abs/1902.02773).

<a id="legg2026"></a>**[Legg 2026]** H. F. Legg, "On the robustness of topological gap detection via transport," Nature 654, E22–E26 (2026); [doi:10.1038/s41586-026-10567-8](https://doi.org/10.1038/s41586-026-10567-8).