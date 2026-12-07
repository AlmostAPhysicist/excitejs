import{t as e}from"./rolldown-runtime-DK3Fl9T5.js";import{n as t,t as n}from"./reactor-BbvqANad.js";import{a as r,i,l as a,n as o,r as s,u as c}from"./content-D9ROElSQ.js";import{a as l,s as u,t as d}from"./diagrams-BnzYSAp1.js";var f=e({HERO:()=>m,SECTIONS:()=>h,mount:()=>P}),p=(e,t,n,r,i=``)=>String.raw`
<section class="sec" id="${e}" data-title="${t}" data-years="${i}" data-thought="${n}">
  <header><h2>${t}</h2>${i?`<span class="years">${i}</span>`:``}</header>
  ${r}
</section>`,m=String.raw`
<header class="pp-hero">
  <p class="pp-kicker">Hadrons and color</p>
  <h1>Why three quarks, or a quark and an antiquark?</h1>
  <p class="pp-lede">A good first guess: hadrons are color neutral, so you either cancel a color with its anticolor (a meson) or use all three colors at once (a baryon). That guess is right, but it allows more than two options, and it does not by itself say why there are eight gluons. This page works through both.</p>
</header>`,h=[p(`color`,`Color charge`,`What is color, really?`,String.raw`
<div class="prose">
  <p>Quarks carry a charge with three values, called red, green and blue; antiquarks carry anticolors, \( \bar r, \bar g, \bar b \). Nothing is colored in the everyday sense; the names only borrow the rule that red, green and blue light together make white${o(`griffiths2008`)}.</p>
  <p>It was needed because of the \( \Delta^{++} \) (see the <a href="history.html#color">history</a>): three up quarks with parallel spins, which Pauli's principle forbids unless the three differ in something else.</p>
</div>
${a(`Quarks also come in three different “colours” and only mix in such ways as to form colourless objects.`,`CERN`,`cernSM`,`red`)}
<div class="prose">
  <p>“Colorless” has a precise meaning. A quark's color is a vector with three components, and the strong force is unchanged when those components are rotated into one another by any 3 × 3 unitary matrix of determinant 1: the group SU(3). A colorless state is one that does not change at all under every such rotation, a <b>color singlet</b>, the way a spin-0 state is unchanged by every rotation in space. There are exactly two simple ones${o(`griffiths2008`)}:</p>
</div>
${s(String.raw`\text{meson:}\quad \frac{1}{\sqrt{3}}\left( r\bar r + g\bar g + b\bar b \right)`)}
${s(String.raw`\begin{gathered} \text{baryon:} \\[4pt] \tfrac{1}{\sqrt{6}}\big( rgb - rbg + gbr \\[2pt] - grb + brg - bgr \big) \\[4pt] = \frac{1}{\sqrt{6}}\,\varepsilon_{ijk}\, q_i q_j q_k \end{gathered}`)}
<div class="prose">
  <p>Two things to notice. A meson is not “a red quark and an antired antiquark”: \( r\bar r \) alone changes under color rotations. It is the equal mixture of all three. And the baryon combination is <i>antisymmetric</i>: swapping any two quarks flips its sign, which is exactly what Pauli requires of three identical fermions. Color rescues the \( \Delta^{++} \).</p>
</div>
`),p(`combinations`,`Which combinations are allowed?`,`Is it really only qqq and qq̄?`,String.raw`
<div class="prose">
  <p>Not quite. What a collection of quarks and antiquarks can make is worked out by multiplying representations of SU(3): a quark is a \( \mathbf{3} \), an antiquark a \( \bar{\mathbf{3}} \), and the product splits into pieces. A hadron is possible only if a \( \mathbf{1} \) (a singlet) appears:</p>
</div>
${s(String.raw`\begin{gathered} \mathbf{3} \otimes \bar{\mathbf{3}} = \mathbf{1} \oplus \mathbf{8} \qquad \mathbf{3} \otimes \mathbf{3} = \bar{\mathbf{3}} \oplus \mathbf{6} \\[4pt] \mathbf{3} \otimes \mathbf{3} \otimes \mathbf{3} = \mathbf{1} \oplus \mathbf{8} \oplus \mathbf{8} \oplus \mathbf{10} \end{gathered}`)}
<div class="prose">
  <p>So a quark–antiquark pair can be colorless, two quarks cannot (no free diquarks), three can. The general rule is short. Give each quark +1 and each antiquark −1 (gluons 0). A singlet exists exactly when the total, called <b>triality</b>, is a multiple of 3:</p>
</div>
${s(String.raw`n_q - n_{\bar q} \equiv 0 \pmod 3`)}
<div class="prose">
  <p>That allows \( qq\bar q\bar q \) (tetraquarks), \( qqqq\bar q \) (pentaquarks), six quarks, and states of gluons alone (glueballs). It is a consequence of the same rule, not an exception to it. Try it:</p>
</div>
<div class="lab" id="builder">
  <h4>Build a hadron</h4>
  <div class="controls">
    <span class="stepper" data-k="q">quarks <button type="button" data-d="-1" aria-label="fewer quarks">−</button><output>3</output><button type="button" data-d="1" aria-label="more quarks">+</button></span>
    <span class="stepper" data-k="a">antiquarks <button type="button" data-d="-1" aria-label="fewer antiquarks">−</button><output>0</output><button type="button" data-d="1" aria-label="more antiquarks">+</button></span>
    <span class="stepper" data-k="g">gluons <button type="button" data-d="-1" aria-label="fewer gluons">−</button><output>0</output><button type="button" data-d="1" aria-label="more gluons">+</button></span>
  </div>
  <div class="cb-row" aria-hidden="true"></div>
  <p class="cb-verdict" aria-live="polite"></p>
</div>
${i(`So why do we mostly see qqq and qq̄?`,`<p>Because a colorless group of four or five quarks can usually split into two colorless groups that fly apart: \\( qq\\bar q\\bar q \\to (q\\bar q) + (q\\bar q) \\). Most such states are fleeting or are just two hadrons stuck together (a deuteron is six quarks, as a proton and a neutron). The <a href="#exotic">exotic hadrons</a> found since 2003 are the cases that hold together long enough to be seen.</p>`,`q`)}
`),p(`gluons`,`Why eight gluons?`,`Why not (3·2)² + (3·2)³?`,String.raw`
<div class="prose">
  <p>A natural guess counts colors and anticolors as six objects and lets a gluon carry any two or three of them: \( 6^2 + 6^3 = 252 \). The count is much smaller because of what a gluon actually does.</p>
  <p>A gluon is emitted where a quark changes color: a red quark comes in, a green one goes out. Exactly three lines meet at that point, so the gluon carries away exactly one color and one anticolor, here \( r\bar g \). There is no slot for a second pair. That gives \( 3 \times 3 = 9 \) combinations, and the “× 2” is not needed: the antiparticle of the \( r\bar g \) gluon is \( g\bar r \), which is already in the nine.</p>
</div>
<div class="lab" id="gluon-grid">
  <h4>The color–anticolor table</h4>
  <div class="controls"><span class="seg" role="group" aria-label="Symmetry group"><button type="button" data-g="U3" aria-pressed="false">U(3): 9</button><button type="button" data-g="SU3" aria-pressed="true">SU(3): 8</button></span></div>
  <div class="gg"></div>
  <p class="gg-note small" aria-live="polite"></p>
</div>
<div class="prose">
  <p>The six off-diagonal entries are fine as they are. The three on the diagonal, \( r\bar r, g\bar g, b\bar b \), carry no net color, and they mix. One particular mixture is the colorless singlet, the same combination that makes a meson colorless:</p>
</div>
${s(String.raw`\frac{1}{\sqrt{3}}\left( r\bar r + g\bar g + b\bar b \right)`)}
<div class="prose">
  <p>A gluon in that state would not care about color at all. It would be exchanged between any two hadrons, colorless or not, and give a long-range strong force between protons and neutrons that is not observed${o(`griffiths2008`)}. So it is not there, and the eight that remain are the two diagonal mixtures orthogonal to it plus the six off-diagonal ones:</p>
</div>
${s(String.raw`\begin{gathered} r\bar g,\ r\bar b,\ g\bar r,\ g\bar b,\ b\bar r,\ b\bar g, \\[4pt] \frac{1}{\sqrt{2}}\left( r\bar r - g\bar g \right),\quad \frac{1}{\sqrt{6}}\left( r\bar r + g\bar g - 2\,b\bar b \right) \end{gathered}`)}
${a(`If the group were U(3), the ninth (colorless singlet) gluon would behave like a “second photon” ...`,`Wikipedia, “Gluon”`,`wikiGluon`,`red`)}
<div class="prose">
  <p>In group language: the carriers of a force correspond to the generators of its symmetry group. SU(\( n \)) has \( n^2 - 1 \) of them, because of the determinant-1 condition; U(\( n \)) has \( n^2 \). Nature picked SU(3), so \( 3^2 - 1 = 8 \). The weak force's SU(2) gives \( 2^2 - 1 = 3 \) (the W<sup>+</sup>, W<sup>−</sup> and, mixed with U(1), the Z).</p>
</div>
${i(`Gluons are not photons`,`<p>Because gluons carry color themselves, they attract one another: QCD has vertices where three and four gluons meet, while QED has no photon–photon vertex. That self-interaction is behind both <a href="#confinement">confinement</a> and <a href="history.html#freedom">asymptotic freedom</a>.</p>`)}
`),p(`multiplets`,`Where the octets come from`,`Why hexagons and a triangle?`,String.raw`
<div class="prose">
  <p>Flavor, the choice of u, d or s, also behaves like a three-valued label, because those three quarks are light compared with the strong force's energy scale. The same multiplication then sorts hadrons, now in flavor${o(`griffiths2008`)}:</p>
</div>
${s(String.raw`\begin{gathered} \text{mesons: } \mathbf{3} \otimes \bar{\mathbf{3}} = \mathbf{8} \oplus \mathbf{1} \\[4pt] \text{baryons: } \mathbf{3} \otimes \mathbf{3} \otimes \mathbf{3} = \mathbf{10} \oplus \mathbf{8} \oplus \mathbf{8} \oplus \mathbf{1} \end{gathered}`)}
<div class="multiplets">${u()}${d()}${l()}</div>
<div class="prose">
  <p>Nine \( q\bar q \) combinations give the meson octet plus a singlet (the \( \eta' \)). For baryons, color is already antisymmetric, so spin and flavor together must be symmetric: with spins parallel (3/2), flavor must be fully symmetric, the 10; with spin 1/2, the mixed symmetry gives one octet. That is why there is a spin-3/2 decuplet and a spin-1/2 octet and no others among the light baryons.</p>
</div>
${c([`decuplet`,`quarks`,``,`octet`,`quarks`],[[`Δ⁺⁺, Δ⁺, Δ⁰, Δ⁻`,`uuu, uud, udd, ddd`,``,`p, n`,`uud, udd`],[`Σ*⁺, Σ*⁰, Σ*⁻`,`uus, uds, dds`,``,`Σ⁺, Σ⁰, Σ⁻, Λ`,`uus, uds, dds, uds`],[`Ξ*⁰, Ξ*⁻`,`uss, dss`,``,`Ξ⁰, Ξ⁻`,`uss, dss`],[`Ω⁻`,`sss`,``,``,``]])}
${i(`A test the quark model passes`,`<p>Add up the magnetic moments of the quarks in their spin states and the model predicts the neutron's moment is \\( -\\tfrac{2}{3} \\) of the proton's. Measured: \\( -0.685 \\)${o(`griffiths2008`,`pdg2024`)}.</p>`)}
`),p(`confinement`,`Confinement`,`Why can't you pull a quark out?`,String.raw`
<div class="prose">
  <p>Between two quarks the energy grows roughly in proportion to their separation, like a stretched string, once they are more than about a femtometre apart${o(`pdg2024`)}:</p>
</div>
${s(String.raw`\begin{gathered} V(r) \approx -\frac{4}{3}\frac{\alpha_s \hbar c}{r} + k\,r, \\[4pt] k \approx 0.9\ \text{GeV/fm} \end{gathered}`)}
<div class="prose">
  <p>Pull hard enough and it becomes cheaper to create a new quark–antiquark pair from the string's energy than to stretch further. The string snaps into two hadrons, never a free quark. At colliders this turns each fast quark into a narrow spray of hadrons, a <b>jet</b>.</p>
  <p>At short distances the \( 1/r \) term rules and \( \alpha_s \) is small, about 0.118 at the Z mass${o(`pdg2024`)}: inside a proton, quarks hit hard move almost freely. That is asymptotic freedom; its history is <a href="history.html#freedom">here</a>.</p>
</div>
`),p(`mass`,`Where a proton's mass comes from`,`Is a proton the sum of its quarks?`,String.raw`
<div class="prose">
  <p>No. Add the masses of its quarks:</p>
</div>
${s(String.raw`\begin{gathered} 2\,m_u + m_d \approx 2(2.16) + 4.70 \\[4pt] \approx 9\ \text{MeV} \quad\text{vs.}\quad m_p = 938.3\ \text{MeV} \end{gathered}`)}
<div class="prose">
  <p>About 1%. The rest is the energy of the quarks' motion and of the gluon field confining them, through \( E = mc^2 \). So the Higgs field gives quarks and electrons their masses, but most of the mass of you comes from the strong force. The <a href="higgs.html">Higgs page</a> takes this up.</p>
</div>
`),p(`inside`,`Is a proton really uud?`,`Is it three quarks, or a magic hat?`,String.raw`
<div class="prose">
  <p>Not in the way a hydrogen atom is one proton and one electron. A proton is a state of the quark and gluon fields, and those fields never sit still: gluons split into quark–antiquark pairs, the pairs annihilate back into gluons, and gluons split into more gluons. There is no definite number of particles inside a proton. Quantum field theory does not conserve particle number, only charges.</p>
  <p>So when a high-energy collision reaches into a proton, it can come out with far more than an up or a down quark. Most Higgs bosons at the LHC are made when a gluon from one proton fuses with a gluon from the other${o(`pdg2024`)}. Strange, charm and bottom quarks are found inside too, and in 2022 a global analysis reported evidence, at about three standard deviations, that a little charm is there even when the proton is barely probed${o(`nnpdf2022`)}. A proton looks like a magic hat. But the hat has rules.</p>
</div>

<h3 id="counts">What “uud” means exactly</h3>
<div class="prose">
  <p>Whatever comes out, the strong force never changes how many quarks of each flavor there are <i>minus</i> how many antiquarks. Pairs come and go, and for a proton these differences are fixed exactly, at every energy:</p>
</div>
${s(String.raw`\begin{gathered} N_u - N_{\bar u} = 2, \qquad N_d - N_{\bar d} = 1 \\[4pt] N_s - N_{\bar s} = 0, \qquad N_c - N_{\bar c} = 0, \ \ldots \end{gathered}`)}
<div class="prose">
  <p>That is the hard meaning of “uud”: the net count, the part the hat must give back. These three are called the <b>valence</b> quarks; the pairs are the <b>sea</b>. A heavy particle pulled out of a proton, a bottom quark or a Higgs, takes its energy from the collision, not from the proton, and any flavor it carries comes with its antiparticle somewhere else in the debris.</p>
  <p>The total number of sea quarks and gluons is not even finite: count the ones carrying a smaller and smaller share of the proton's momentum and the count grows without limit. What is finite is how the <i>momentum</i> is shared, and that is what experiments measure.</p>
</div>

<h3 id="resolution">It depends how hard you look</h3>
<div class="prose">
  <p>A collision with momentum transfer \( Q \) resolves distances of about \( \hbar/Q \). Look harder and each quark you see turns out to be a quark that has just shed a gluon, or a gluon that has just split, so the share of the momentum carried by gluons and the sea grows and the valence share shrinks. The rate is fixed by QCD. The lab starts from the shares measured at \( Q = 2 \) GeV and runs them up and down:</p>
</div>
<div class="lab" id="pdf-lab">
  <h4>Share of a proton's momentum</h4>
  <div class="controls">
    <label>resolution \( Q \) <input type="range" min="0.18" max="4.11" step="0.01" value="0.301" aria-label="resolution Q, log scale"> <output class="q"></output></label>
    <span class="seg" role="group" aria-label="Examples"><button type="button" data-q="0.301">2 GeV</button><button type="button" data-q="1.96">Z boson</button><button type="button" data-q="2.097">Higgs</button><button type="button" data-q="4.11">13 TeV</button></span>
  </div>
  <svg class="pdf-bar" viewBox="0 0 640 64" role="img" aria-label="Momentum shares as a stacked bar" style="width:100%;height:auto"></svg>
  <svg class="pdf-run" viewBox="0 0 640 230" role="img" aria-label="Momentum shares against resolution" style="width:100%;height:auto"></svg>
  <p class="rr" aria-live="polite"></p>
</div>
<p class="small muted">Starting shares at \( Q = 2 \) GeV are the benchmark values of the global fits compared in a 2018 community white paper${o(`lin2018`)}: up quarks and antiquarks 0.347, down 0.193, strange 0.036, gluons 0.414, and charm the remaining 1%. They are evolved with QCD at leading order (the momentum moments of the DGLAP equations) and a one-loop \( \alpha_s \) with \( \alpha_s(M_Z) = 0.118 \)${o(`pdg2024`)}. A precise fit differs by a few percent, not in the trend.</p>
<div class="prose">
  <p>Two things stand out. Gluons already carry about 40% of the momentum at 2 GeV, which is how physicists first inferred that gluons exist: in the early 1970s the quarks seen in deep inelastic scattering added up to only about half the proton's momentum. And the shares stop changing at very high \( Q \), heading to a fixed split set by QCD's numbers alone, with gluons at</p>
</div>
${s(String.raw`\frac{16}{16 + 3 n_f} \;=\; \frac{16}{34} \approx 47\%`)}
<div class="prose">
  <p>where \( n_f \), here 6, counts the quark flavors light enough to be made at that resolution. The lab is already close to it at 13 TeV.</p>
</div>

<h3 id="big-pieces">Most likely draw: big pieces and small</h3>
<div class="prose">
  <p>Is uud then simply what the hat most often gives? For the big pieces, yes. Pick a parton carrying a large share of the proton's momentum, more than about a third, and it is almost always an up or a down quark, roughly twice as often up. Pick one carrying a small share, below a few percent, and it is overwhelmingly a gluon, with sea quarks next. The valence quarks are the ones that carry the proton's momentum in large pieces.</p>
</div>

<h3 id="constituent">Why the three-quark picture still works</h3>
<div class="prose">
  <p>At low resolution the three valence quarks, each wrapped in its cloud of gluons and pairs, behave like three particles of about 300 MeV, a third of the proton's mass each. These <b>constituent quarks</b> are what the quark model of 1964 really described, and they work remarkably well. They give the octets and the decuplet, and the magnetic moments: the neutron's should be \( -\tfrac23 \) of the proton's, and it is \( -0.685 \) (the test in <a href="#multiplets">the multiplets section</a>).</p>
</div>
<div class="prose">
  <p>They fail where the sea matters. In 1987 the European Muon Collaboration found that the quarks' spins add up to only a small part of the proton's spin${o(`emc1988`)}, not all of it as the simple model says; today's measurements give about a third, with the rest in gluons and orbital motion. And as the <a href="#mass">section above</a> showed, the bare quark masses are only 1% of the proton's.</p>
</div>
${i(`The same hat, emptier`,String.raw`<p>The vacuum is the extreme case: the lowest state of every field, with all net charges zero. Give it enough energy in a small enough region, as an electron–positron collision does, and it yields anything the conservation laws allow, in matched pairs. A proton is a hat with the same rules, plus a fixed net content of two up quarks and one down. That net content, not a list of three marbles, is what “a proton is uud” means.</p>`)}
`),p(`residual`,`The residual strong force`,`What holds protons and neutrons together?`,String.raw`
<div class="prose">
  <p>Protons and neutrons are colorless, so at a distance they do not feel the color force, just as neutral atoms do not feel each other's charge from afar. Up close, at about 1 fm, their quarks and gluons do interact, and the leftover force binds nuclei. It is modelled well by Yukawa's picture: the exchange of a pion, a \( q\bar q \) pair, with range \( \hbar/(m_\pi c) \approx 1.4\ \text{fm} \) (<a href="history.html#yukawa">history</a>).</p>
  <p>It is the analog of the van der Waals force between neutral molecules: a weak residue of a strong force between charged constituents. Weak residue or not, it binds nuclei with about 8 MeV per nucleon, millions of times a chemical bond.</p>
</div>
`),p(`exotic`,`Exotic hadrons`,`Do four- and five-quark hadrons exist?`,String.raw`
<div class="prose">
  <p>Yes. Allowed by the triality rule since 1964, they were found only once experiments collected enough heavy-quark events:</p>
</div>
${c([`state`,`found`,`minimal content`,`by`],[[`X(3872)`,`2003`,`\\( c\\bar c q\\bar q \\) (or a loose \\( D\\bar D^* \\) pair)`,`Belle${o(`belle2003`)}`],[`P<sub>c</sub>(4380), P<sub>c</sub>(4450)`,`2015`,`\\( uudc\\bar c \\)`,`LHCb${o(`lhcb2015`)}`],[`T<sub>cc</sub><sup>+</sup>`,`2022`,`\\( cc\\bar u\\bar d \\)`,`LHCb${o(`lhcbtcc2022`)}`]])}
<div class="prose">
  <p>Whether each is a tight bundle of quarks or two ordinary hadrons loosely bound is still argued. Glueballs, hadrons made of gluons only, are predicted by lattice QCD but not yet unambiguously identified, because they mix with ordinary mesons of similar mass.</p>
</div>
${r([[`forces.html`,`Forces`,`carriers, ranges and strengths`],[`history.html#quarks`,`The quark model`,`how it was found`],[`spin.html`,`Spin`,`why baryons come in octets and decuplets`],[`references.html`,`References`,`sources for this page`]])}
`)].join(`
`),g=[`r`,`g`,`b`],_={r:`red`,g:`green`,b:`blue`};function v(e,t,n){if(((e-t)%3+3)%3!=0||e+t===0&&n===1)return null;let r=[],i=[],a=[],o=Math.min(e,t);for(let e=0;e<o;e++)r.push(g[e%3]),i.push(g[e%3]);for(let t=0;t<e-o;t++)r.push(g[t%3]);for(let e=0;e<t-o;e++)i.push(g[e%3]);for(let e=0;e<n;e++)a.push(g[e%3]+g[(e+1)%3]);return{quarks:r,anti:i,gluons:a}}function y(e,t,n){let r=e+t;if(r===0)return n>=2?`a glueball`:n===1?`a lone gluon`:`nothing yet`;let i=e===1&&t===1?`a meson`:e===3&&t===0?`a baryon`:e===0&&t===3?`an antibaryon`:e===2&&t===2?`a tetraquark`:e===4&&t===1||e===1&&t===4?`a pentaquark`:e===6&&t===0?`a hexaquark (or two baryons, like a deuteron)`:`a ${r}-quark state`;return n?`${i} with ${n} extra gluon${n>1?`s`:``} (a hybrid)`:i}var b={"1,1":`π⁺ = ud̄, J/ψ = cc̄`,"3,0":`p = uud, Ω⁻ = sss`,"0,3":`p̄ = ūūd̄`,"2,2":`X(3872), T<sub>cc</sub><sup>+</sup>`,"4,1":`P<sub>c</sub> = uudcc̄`,"6,0":`the deuteron, loosely`};function x(e,t){return e===`g`?`<span class="cdot glu" title="gluon ${t[0]}${t[1]}̄" style="--c1: var(--c-${t[0]}); --c2: var(--c-${t[1]})"></span>`:`<span class="cdot ${e===`a`?`anti`:``}" title="${e===`a`?`anti`:``}${_[t]}" style="--c: var(--c-${t})">${e===`a`?`<span class="ov">${t}</span>`:t}</span>`}function S(e){let r=e.querySelector(`#builder`);if(!r)return;let i={q:t(3),a:t(0),g:t(0)};r.querySelectorAll(`.stepper`).forEach(e=>{let t=e.dataset.k;e.querySelectorAll(`button`).forEach(e=>e.addEventListener(`click`,()=>{i[t].value=Math.max(0,Math.min(7,i[t].value+Number(e.dataset.d)))}))});let a=r.querySelector(`.cb-row`),o=r.querySelector(`.cb-verdict`);n(()=>{let e=i.q.value,t=i.a.value,n=i.g.value;r.querySelectorAll(`.stepper`).forEach(e=>e.querySelector(`output`).textContent=String(i[e.dataset.k].value));let s=((e-t)%3+3)%3,c=v(e,t,n);a.innerHTML=c?[...c.quarks.map(e=>x(`q`,e)),...c.anti.map(e=>x(`a`,e)),...c.gluons.map(e=>x(`g`,e))].join(``):[...Array(e)].map(()=>`<span class="cdot grey">q</span>`).join(``)+[...Array(t)].map(()=>`<span class="cdot grey anti">q̄</span>`).join(``)+[...Array(n)].map(()=>`<span class="cdot grey glu"></span>`).join(``);let l=b[`${e},${t}`];o.innerHTML=e+t+n===0?`Add some quarks.`:c?`<b class="ok">Colorless is possible:</b> ${y(e,t,n)}. Triality ${e} − ${t} = ${e-t}, a multiple of 3.${l?` Seen: ${l}.`:``} The colors shown are one term of the singlet; the real state is a mixture over all color choices.`:`<b class="no">No colorless state.</b> Triality ${e} − ${t} = ${e-t} leaves ${s} mod 3, so some color always shows. ${e===2&&t===0?`Two quarks make a 3̄ or a 6, never a 1: no free diquarks.`:e+t===0?`A single gluon carries color and anticolor (an octet).`:`Add or remove quarks until the difference is a multiple of 3.`}`})}function C(e){let r=e.querySelector(`#gluon-grid`);if(!r)return;let i=t(`SU3`);r.querySelectorAll(`.seg button`).forEach(e=>e.addEventListener(`click`,()=>i.value=e.dataset.g));let a=r.querySelector(`.gg`),o=r.querySelector(`.gg-note`),s=`<span></span>${g.map(e=>`<span class="gh"><span class="ov">${e}</span></span>`).join(``)}`;n(()=>{let e=i.value===`SU3`;r.querySelectorAll(`.seg button`).forEach(e=>e.setAttribute(`aria-pressed`,String(e.dataset.g===i.value))),a.innerHTML=s+g.map(e=>`<span class="gh">${e}</span>`+g.map(t=>`<span class="gc${e===t?` diag`:``}" style="--c1: var(--c-${e}); --c2: var(--c-${t})"><i>${e}<span class="ov">${t}</span></i></span>`).join(``)).join(``),a.classList.toggle(`su3`,e),o.innerHTML=e?`SU(3): the three diagonal entries make only <b>two</b> gluons, because their colorless sum is removed. 6 + 2 = <b>8</b>.`:`U(3): all nine, including the colorless sum \\( (r\\bar r + g\\bar g + b\\bar b)/\\sqrt{3} \\), which would act like a second, strong photon felt by every hadron. Not seen in nature.`,window.MathJax?.typesetPromise?.([o])})}var w=[`u`,`d`,`s`,`c`,`b`,`t`],T={c:1.27,b:4.18,t:172.6},E={u:.347,d:.193,s:.036,c:.01,b:0,t:0,g:.414},D=e=>3+ +(e>T.c)+ +(e>T.b)+ +(e>T.t);function O(e){let t=91.1876,n=e=>(33-2*e)/(12*Math.PI),r=(e,t,r,i)=>e+n(i)*Math.log(r*r/(t*t)),i=1/.118;return e>=t?e<=T.t?1/r(i,t,e,5):(i=r(i,t,T.t,5),1/r(i,T.t,e,6)):e>=T.b?1/r(i,t,e,5):(i=r(i,t,T.b,5),e>=T.c?1/r(i,T.b,e,4):(i=r(i,T.b,T.c,4),1/r(i,T.c,e,3)))}function k(e,t){let n=O(t)/(2*Math.PI),r=D(t),i={g:0},a=0;return w.forEach((t,o)=>{o<r?(i[t]=n*(-16/9*e[t]+e.g/3),a+=e[t]):i[t]=0}),i.g=n*(16/9*a-r/3*e.g),i}function A(e,t,n){let r=(e,t,n)=>{let r=2*Math.LN10*(n-t)/8,i={...e},a=t;for(let e=0;e<8;e++){let e=10**a,o=10**(a+(n-t)/8/2),s=10**(a+(n-t)/8),c=(e,t,n)=>Object.fromEntries(Object.keys(e).map(r=>[r,e[r]+n*t[r]])),l=k(i,e),u=k(c(i,l,r/2),o),d=k(c(i,u,r/2),o),f=k(c(i,d,r),s);i=Object.fromEntries(Object.keys(i).map(e=>[e,i[e]+r/6*(l[e]+2*u[e]+2*d[e]+f[e])])),a+=(n-t)/8}return i},i=Math.log10(2),a=[];for(let r=0;r<=n;r++)a.push({lg:e+(t-e)*r/n,s:{}});let o={...E},s=i;for(let e of a.filter(e=>e.lg>=i))o=r(o,s,e.lg),s=e.lg,e.s=o;o={...E},s=i;for(let e of a.filter(e=>e.lg<i).reverse())o=r(o,s,e.lg),s=e.lg,e.s=o;return a}var j=[{key:`u`,name:`up quarks and antiquarks`,short:`u + ū`,col:`var(--red)`},{key:`d`,name:`down`,short:`d + d̄`,col:`var(--orange)`},{key:`s`,name:`strange`,short:`s + s̄`,col:`var(--purple)`},{key:`heavy`,name:`charm, bottom, top`,short:`c, b, t`,col:`var(--cyan)`},{key:`g`,name:`gluons`,short:`gluons`,col:`var(--blue)`}],M=(e,t)=>t===`heavy`?e.c+e.b+e.t:e[t];function N(e){let r=e.querySelector(`#pdf-lab`);if(!r)return;let i=r.querySelector(`input`),a=r.querySelector(`.q`),o=r.querySelector(`.rr`),s=r.querySelector(`.pdf-bar`),c=r.querySelector(`.pdf-run`),l=Number(i.min),u=Number(i.max),d=A(l,u,240),f=e=>d[Math.max(0,Math.min(d.length-1,Math.round((e-l)/(u-l)*(d.length-1))))].s,p=t(Number(i.value));i.addEventListener(`input`,()=>p.value=Number(i.value)),r.querySelectorAll(`[data-q]`).forEach(e=>e.addEventListener(`click`,()=>{i.value=e.dataset.q,p.value=Number(e.dataset.q)}));let m=e=>e>=1e3?`${(e/1e3).toPrecision(2)} TeV`:e>=10?`${Math.round(e)} GeV`:`${e.toFixed(1)} GeV`,h=e=>44+(e-l)/(u-l)*580,g=e=>196-e/.6*186,_=``;for(let[e,t]of[[.301,`2 GeV`],[1,`10`],[2,`100`],[3,`1 TeV`],[4,`10 TeV`]])_+=`<line x1="${h(e)}" y1="10" x2="${h(e)}" y2="196" style="stroke:var(--line)"/><text x="${h(e)}" y="213" text-anchor="middle" class="faint" style="font-size:13px">${t}</text>`;for(let e of[0,.2,.4,.6])_+=`<line x1="44" y1="${g(e)}" x2="624" y2="${g(e)}" style="stroke:var(--line)"/><text x="38" y="${g(e)+4}" text-anchor="end" class="faint" style="font-size:13px">${Math.round(e*100)}%</text>`;for(let e of j){let t=d.map(t=>`${h(t.lg).toFixed(1)},${g(M(t.s,e.key)).toFixed(1)}`).join(` `);_+=`<polyline points="${t}" style="fill:none;stroke:${e.col};stroke-width:2.3"/>`}let v=d[d.length-1].s,y=j.map(e=>({p:e,y:g(M(v,e.key))})).sort((e,t)=>e.y-t.y);for(let e=1;e<y.length;e++)y[e].y-y[e-1].y<15&&(y[e].y=y[e-1].y+15);for(let e of y)_+=`<text x="620" y="${e.y-5}" text-anchor="end" style="font-size:13.5px;fill:${e.p.col}">${e.p.short}</text>`;_+=`<text x="624" y="230" text-anchor="end" class="mut" style="font-size:14px">resolution Q</text>`,n(()=>{let e=p.value,t=f(e),n=10**e;a.textContent=m(n),r.querySelectorAll(`[data-q]`).forEach(t=>t.setAttribute(`aria-pressed`,String(Math.abs(Number(t.dataset.q)-e)<.006)));let i=0,l=``;for(let e of j){let n=M(t,e.key)*640;l+=`<rect x="${i}" y="4" width="${Math.max(0,n)}" height="34" style="fill:${e.col}"/>`,n>52&&(l+=`<text x="${i+n/2}" y="27" text-anchor="middle" style="font-size:14px;fill:var(--bg);font-weight:700">${Math.round(M(t,e.key)*100)}%</text>`),i+=n}l+=`<text x="0" y="58" class="mut" style="font-size:13px">quarks and antiquarks ${Math.round((1-t.g)*100)}%</text><text x="640" y="58" text-anchor="end" class="mut" style="font-size:13px">gluons ${Math.round(t.g*100)}%</text>`,s.innerHTML=l,c.innerHTML=_+`<line x1="${h(e)}" y1="10" x2="${h(e)}" y2="196" style="stroke:var(--tx);stroke-width:1.5;stroke-dasharray:4 3"/>`,o.innerHTML=`At ${m(n)} (\\( \\alpha_s \\approx ${O(n).toFixed(3)} \\)): `+j.map(e=>`${e.name} ${(M(t,e.key)*100).toFixed(1)}%`).join(`, `)+`. Whatever the resolution, up minus anti-up is still 2 and down minus anti-down is still 1.`,window.MathJax?.typesetPromise?.([o])})}function P(e){S(e),C(e),N(e)}export{h as n,f as r,m as t};