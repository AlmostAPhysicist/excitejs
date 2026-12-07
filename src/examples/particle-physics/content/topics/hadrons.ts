// hadrons.ts: hadrons, color, and why there are eight gluons.
//
// Two labs:
//   the color builder: add quarks and antiquarks, see whether any color
//     singlet can be made from them (the triality rule) and one way to do it
//   the gluon grid: the 3 × 3 color–anticolor table, with the singlet removed

import { Observable, Reactor } from "../../../../core/index";
import { cite, eq, idea, nextLinks, quote, table } from "../../shared/content.ts";
import { baryonOctetSVG, decupletSVG, mesonOctetSVG } from "../../figures/diagrams.ts";

const sec = (id: string, title: string, thought: string, body: string, years = "") => String.raw`
<section class="sec" id="${id}" data-title="${title}" data-years="${years}" data-thought="${thought}">
  <header><h2>${title}</h2>${years ? `<span class="years">${years}</span>` : ""}</header>
  ${body}
</section>`;

export const HERO = String.raw`
<header class="pp-hero">
  <p class="pp-kicker">Hadrons and color</p>
  <h1>Why three quarks, or a quark and an antiquark?</h1>
  <p class="pp-lede">A good first guess: hadrons are color neutral, so you either cancel a color with its anticolor (a meson) or use all three colors at once (a baryon). That guess is right, but it allows more than two options, and it does not by itself say why there are eight gluons. This page works through both.</p>
</header>`;

//// sections

const COLOR = sec("color", "Color charge", "What is color, really?", String.raw`
<div class="prose">
  <p>Quarks carry a charge with three values, called red, green and blue; antiquarks carry anticolors, \( \bar r, \bar g, \bar b \). Nothing is colored in the everyday sense; the names only borrow the rule that red, green and blue light together make white${cite("griffiths2008")}.</p>
  <p>It was needed because of the \( \Delta^{++} \) (see the <a href="history.html#color">history</a>): three up quarks with parallel spins, which Pauli's principle forbids unless the three differ in something else.</p>
</div>
${quote("Quarks also come in three different “colours” and only mix in such ways as to form colourless objects.", "CERN", "cernSM", "red")}
<div class="prose">
  <p>“Colorless” has a precise meaning. A quark's color is a vector with three components, and the strong force is unchanged when those components are rotated into one another by any 3 × 3 unitary matrix of determinant 1: the group SU(3). A colorless state is one that does not change at all under every such rotation, a <b>color singlet</b>, the way a spin-0 state is unchanged by every rotation in space. There are exactly two simple ones${cite("griffiths2008")}:</p>
</div>
${eq(String.raw`\text{meson:}\quad \frac{1}{\sqrt{3}}\left( r\bar r + g\bar g + b\bar b \right)`)}
${eq(String.raw`\begin{gathered} \text{baryon:} \\[4pt] \tfrac{1}{\sqrt{6}}\big( rgb - rbg + gbr \\[2pt] - grb + brg - bgr \big) \\[4pt] = \frac{1}{\sqrt{6}}\,\varepsilon_{ijk}\, q_i q_j q_k \end{gathered}`)}
<div class="prose">
  <p>Two things to notice. A meson is not “a red quark and an antired antiquark”: \( r\bar r \) alone changes under color rotations. It is the equal mixture of all three. And the baryon combination is <i>antisymmetric</i>: swapping any two quarks flips its sign, which is exactly what Pauli requires of three identical fermions. Color rescues the \( \Delta^{++} \).</p>
</div>
`);

const COMBOS = sec("combinations", "Which combinations are allowed?", "Is it really only qqq and qq̄?", String.raw`
<div class="prose">
  <p>Not quite. What a collection of quarks and antiquarks can make is worked out by multiplying representations of SU(3): a quark is a \( \mathbf{3} \), an antiquark a \( \bar{\mathbf{3}} \), and the product splits into pieces. A hadron is possible only if a \( \mathbf{1} \) (a singlet) appears:</p>
</div>
${eq(String.raw`\begin{gathered} \mathbf{3} \otimes \bar{\mathbf{3}} = \mathbf{1} \oplus \mathbf{8} \qquad \mathbf{3} \otimes \mathbf{3} = \bar{\mathbf{3}} \oplus \mathbf{6} \\[4pt] \mathbf{3} \otimes \mathbf{3} \otimes \mathbf{3} = \mathbf{1} \oplus \mathbf{8} \oplus \mathbf{8} \oplus \mathbf{10} \end{gathered}`)}
<div class="prose">
  <p>So a quark–antiquark pair can be colorless, two quarks cannot (no free diquarks), three can. The general rule is short. Give each quark +1 and each antiquark −1 (gluons 0). A singlet exists exactly when the total, called <b>triality</b>, is a multiple of 3:</p>
</div>
${eq(String.raw`n_q - n_{\bar q} \equiv 0 \pmod 3`)}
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
${idea("So why do we mostly see qqq and qq̄?", `<p>Because a colorless group of four or five quarks can usually split into two colorless groups that fly apart: \\( qq\\bar q\\bar q \\to (q\\bar q) + (q\\bar q) \\). Most such states are fleeting or are just two hadrons stuck together (a deuteron is six quarks, as a proton and a neutron). The <a href="#exotic">exotic hadrons</a> found since 2003 are the cases that hold together long enough to be seen.</p>`, "q")}
`);

const GLUONS = sec("gluons", "Why eight gluons?", "Why not (3·2)² + (3·2)³?", String.raw`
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
${eq(String.raw`\frac{1}{\sqrt{3}}\left( r\bar r + g\bar g + b\bar b \right)`)}
<div class="prose">
  <p>A gluon in that state would not care about color at all. It would be exchanged between any two hadrons, colorless or not, and give a long-range strong force between protons and neutrons that is not observed${cite("griffiths2008")}. So it is not there, and the eight that remain are the two diagonal mixtures orthogonal to it plus the six off-diagonal ones:</p>
</div>
${eq(String.raw`\begin{gathered} r\bar g,\ r\bar b,\ g\bar r,\ g\bar b,\ b\bar r,\ b\bar g, \\[4pt] \frac{1}{\sqrt{2}}\left( r\bar r - g\bar g \right),\quad \frac{1}{\sqrt{6}}\left( r\bar r + g\bar g - 2\,b\bar b \right) \end{gathered}`)}
${quote("If the group were U(3), the ninth (colorless singlet) gluon would behave like a “second photon” ...", "Wikipedia, “Gluon”", "wikiGluon", "red")}
<div class="prose">
  <p>In group language: the carriers of a force correspond to the generators of its symmetry group. SU(\( n \)) has \( n^2 - 1 \) of them, because of the determinant-1 condition; U(\( n \)) has \( n^2 \). Nature picked SU(3), so \( 3^2 - 1 = 8 \). The weak force's SU(2) gives \( 2^2 - 1 = 3 \) (the W<sup>+</sup>, W<sup>−</sup> and, mixed with U(1), the Z).</p>
</div>
${idea("Gluons are not photons", `<p>Because gluons carry color themselves, they attract one another: QCD has vertices where three and four gluons meet, while QED has no photon–photon vertex. That self-interaction is behind both <a href="#confinement">confinement</a> and <a href="history.html#freedom">asymptotic freedom</a>.</p>`)}
`);

const MULTIPLETS = sec("multiplets", "Where the octets come from", "Why hexagons and a triangle?", String.raw`
<div class="prose">
  <p>Flavor, the choice of u, d or s, also behaves like a three-valued label, because those three quarks are light compared with the strong force's energy scale. The same multiplication then sorts hadrons, now in flavor${cite("griffiths2008")}:</p>
</div>
${eq(String.raw`\begin{gathered} \text{mesons: } \mathbf{3} \otimes \bar{\mathbf{3}} = \mathbf{8} \oplus \mathbf{1} \\[4pt] \text{baryons: } \mathbf{3} \otimes \mathbf{3} \otimes \mathbf{3} = \mathbf{10} \oplus \mathbf{8} \oplus \mathbf{8} \oplus \mathbf{1} \end{gathered}`)}
<div class="multiplets">${mesonOctetSVG()}${baryonOctetSVG()}${decupletSVG()}</div>
<div class="prose">
  <p>Nine \( q\bar q \) combinations give the meson octet plus a singlet (the \( \eta' \)). For baryons, color is already antisymmetric, so spin and flavor together must be symmetric: with spins parallel (3/2), flavor must be fully symmetric, the 10; with spin 1/2, the mixed symmetry gives one octet. That is why there is a spin-3/2 decuplet and a spin-1/2 octet and no others among the light baryons.</p>
</div>
${table(["decuplet", "quarks", "", "octet", "quarks"], [
        ["Δ⁺⁺, Δ⁺, Δ⁰, Δ⁻", "uuu, uud, udd, ddd", "", "p, n", "uud, udd"],
        ["Σ*⁺, Σ*⁰, Σ*⁻", "uus, uds, dds", "", "Σ⁺, Σ⁰, Σ⁻, Λ", "uus, uds, dds, uds"],
        ["Ξ*⁰, Ξ*⁻", "uss, dss", "", "Ξ⁰, Ξ⁻", "uss, dss"],
        ["Ω⁻", "sss", "", "", ""],
    ])}
${idea("A test the quark model passes", `<p>Add up the magnetic moments of the quarks in their spin states and the model predicts the neutron's moment is \\( -\\tfrac{2}{3} \\) of the proton's. Measured: \\( -0.685 \\)${cite("griffiths2008", "pdg2024")}.</p>`)}
`);

const CONFINE = sec("confinement", "Confinement", "Why can't you pull a quark out?", String.raw`
<div class="prose">
  <p>Between two quarks the energy grows roughly in proportion to their separation, like a stretched string, once they are more than about a femtometre apart${cite("pdg2024")}:</p>
</div>
${eq(String.raw`\begin{gathered} V(r) \approx -\frac{4}{3}\frac{\alpha_s \hbar c}{r} + k\,r, \\[4pt] k \approx 0.9\ \text{GeV/fm} \end{gathered}`)}
<div class="prose">
  <p>Pull hard enough and it becomes cheaper to create a new quark–antiquark pair from the string's energy than to stretch further. The string snaps into two hadrons, never a free quark. At colliders this turns each fast quark into a narrow spray of hadrons, a <b>jet</b>.</p>
  <p>At short distances the \( 1/r \) term rules and \( \alpha_s \) is small, about 0.118 at the Z mass${cite("pdg2024")}: inside a proton, quarks hit hard move almost freely. That is asymptotic freedom; its history is <a href="history.html#freedom">here</a>.</p>
</div>
`);

const MASS = sec("mass", "Where a proton's mass comes from", "Is a proton the sum of its quarks?", String.raw`
<div class="prose">
  <p>No. Add the masses of its quarks:</p>
</div>
${eq(String.raw`\begin{gathered} 2\,m_u + m_d \approx 2(2.16) + 4.70 \\[4pt] \approx 9\ \text{MeV} \quad\text{vs.}\quad m_p = 938.3\ \text{MeV} \end{gathered}`)}
<div class="prose">
  <p>About 1%. The rest is the energy of the quarks' motion and of the gluon field confining them, through \( E = mc^2 \). So the Higgs field gives quarks and electrons their masses, but most of the mass of you comes from the strong force. The <a href="higgs.html">Higgs page</a> takes this up.</p>
</div>
`);

const INSIDE = sec("inside", "Is a proton really uud?", "Is it three quarks, or a magic hat?", String.raw`
<div class="prose">
  <p>Not in the way a hydrogen atom is one proton and one electron. A proton is a state of the quark and gluon fields, and those fields never sit still: gluons split into quark–antiquark pairs, the pairs annihilate back into gluons, and gluons split into more gluons. There is no definite number of particles inside a proton. Quantum field theory does not conserve particle number, only charges.</p>
  <p>So when a high-energy collision reaches into a proton, it can come out with far more than an up or a down quark. Most Higgs bosons at the LHC are made when a gluon from one proton fuses with a gluon from the other${cite("pdg2024")}. Strange, charm and bottom quarks are found inside too, and in 2022 a global analysis reported evidence, at about three standard deviations, that a little charm is there even when the proton is barely probed${cite("nnpdf2022")}. A proton looks like a magic hat. But the hat has rules.</p>
</div>

<h3 id="counts">What “uud” means exactly</h3>
<div class="prose">
  <p>Whatever comes out, the strong force never changes how many quarks of each flavor there are <i>minus</i> how many antiquarks. Pairs come and go, and for a proton these differences are fixed exactly, at every energy:</p>
</div>
${eq(String.raw`\begin{gathered} N_u - N_{\bar u} = 2, \qquad N_d - N_{\bar d} = 1 \\[4pt] N_s - N_{\bar s} = 0, \qquad N_c - N_{\bar c} = 0, \ \ldots \end{gathered}`)}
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
<p class="small muted">Starting shares at \( Q = 2 \) GeV are the benchmark values of the global fits compared in a 2018 community white paper${cite("lin2018")}: up quarks and antiquarks 0.347, down 0.193, strange 0.036, gluons 0.414, and charm the remaining 1%. They are evolved with QCD at leading order (the momentum moments of the DGLAP equations) and a one-loop \( \alpha_s \) with \( \alpha_s(M_Z) = 0.118 \)${cite("pdg2024")}. A precise fit differs by a few percent, not in the trend.</p>
<div class="prose">
  <p>Two things stand out. Gluons already carry about 40% of the momentum at 2 GeV, which is how physicists first inferred that gluons exist: in the early 1970s the quarks seen in deep inelastic scattering added up to only about half the proton's momentum. And the shares stop changing at very high \( Q \), heading to a fixed split set by QCD's numbers alone, with gluons at</p>
</div>
${eq(String.raw`\frac{16}{16 + 3 n_f} \;=\; \frac{16}{34} \approx 47\%`)}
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
  <p>They fail where the sea matters. In 1987 the European Muon Collaboration found that the quarks' spins add up to only a small part of the proton's spin${cite("emc1988")}, not all of it as the simple model says; today's measurements give about a third, with the rest in gluons and orbital motion. And as the <a href="#mass">section above</a> showed, the bare quark masses are only 1% of the proton's.</p>
</div>
${idea("The same hat, emptier", String.raw`<p>The vacuum is the extreme case: the lowest state of every field, with all net charges zero. Give it enough energy in a small enough region, as an electron–positron collision does, and it yields anything the conservation laws allow, in matched pairs. A proton is a hat with the same rules, plus a fixed net content of two up quarks and one down. That net content, not a list of three marbles, is what “a proton is uud” means.</p>`)}
`);

const RESIDUAL = sec("residual", "The residual strong force", "What holds protons and neutrons together?", String.raw`
<div class="prose">
  <p>Protons and neutrons are colorless, so at a distance they do not feel the color force, just as neutral atoms do not feel each other's charge from afar. Up close, at about 1 fm, their quarks and gluons do interact, and the leftover force binds nuclei. It is modelled well by Yukawa's picture: the exchange of a pion, a \( q\bar q \) pair, with range \( \hbar/(m_\pi c) \approx 1.4\ \text{fm} \) (<a href="history.html#yukawa">history</a>).</p>
  <p>It is the analog of the van der Waals force between neutral molecules: a weak residue of a strong force between charged constituents. Weak residue or not, it binds nuclei with about 8 MeV per nucleon, millions of times a chemical bond.</p>
</div>
`);

const EXOTIC = sec("exotic", "Exotic hadrons", "Do four- and five-quark hadrons exist?", String.raw`
<div class="prose">
  <p>Yes. Allowed by the triality rule since 1964, they were found only once experiments collected enough heavy-quark events:</p>
</div>
${table(["state", "found", "minimal content", "by"], [
        ["X(3872)", "2003", "\\( c\\bar c q\\bar q \\) (or a loose \\( D\\bar D^* \\) pair)", `Belle${cite("belle2003")}`],
        ["P<sub>c</sub>(4380), P<sub>c</sub>(4450)", "2015", "\\( uudc\\bar c \\)", `LHCb${cite("lhcb2015")}`],
        ["T<sub>cc</sub><sup>+</sup>", "2022", "\\( cc\\bar u\\bar d \\)", `LHCb${cite("lhcbtcc2022")}`],
    ])}
<div class="prose">
  <p>Whether each is a tight bundle of quarks or two ordinary hadrons loosely bound is still argued. Glueballs, hadrons made of gluons only, are predicted by lattice QCD but not yet unambiguously identified, because they mix with ordinary mesons of similar mass.</p>
</div>
${nextLinks([
        ["forces.html", "Forces", "carriers, ranges and strengths"],
        ["history.html#quarks", "The quark model", "how it was found"],
        ["spin.html", "Spin", "why baryons come in octets and decuplets"],
        ["references.html", "References", "sources for this page"],
    ])}
`);

export const SECTIONS = [COLOR, COMBOS, GLUONS, MULTIPLETS, CONFINE, MASS, INSIDE, RESIDUAL, EXOTIC].join("\n");

//// labs

const COLORS = ["r", "g", "b"] as const;
const NAMES: Record<string, string> = { r: "red", g: "green", b: "blue" };

/** One colorless way to color n quarks, m antiquarks and k gluons, if any */
function colorAssignment(nq: number, na: number, ng: number): { quarks: string[]; anti: string[]; gluons: string[] } | null {
    if (((nq - na) % 3 + 3) % 3 !== 0) return null;
    if (nq + na === 0 && ng === 1) return null; // a lone gluon is an octet
    const quarks: string[] = [], anti: string[] = [], gluons: string[] = [];
    const pairs = Math.min(nq, na);
    for (let i = 0; i < pairs; i++) { quarks.push(COLORS[i % 3]); anti.push(COLORS[i % 3]); }
    for (let i = 0; i < nq - pairs; i++) quarks.push(COLORS[i % 3]);
    for (let i = 0; i < na - pairs; i++) anti.push(COLORS[i % 3]);
    for (let i = 0; i < ng; i++) gluons.push(COLORS[i % 3] + COLORS[(i + 1) % 3]);
    return { quarks, anti, gluons };
}

function hadronName(nq: number, na: number, ng: number): string {
    const tot = nq + na;
    if (tot === 0) return ng >= 2 ? "a glueball" : ng === 1 ? "a lone gluon" : "nothing yet";
    const base = nq === 1 && na === 1 ? "a meson" : nq === 3 && na === 0 ? "a baryon" : nq === 0 && na === 3 ? "an antibaryon"
        : nq === 2 && na === 2 ? "a tetraquark" : (nq === 4 && na === 1) || (nq === 1 && na === 4) ? "a pentaquark"
            : nq === 6 && na === 0 ? "a hexaquark (or two baryons, like a deuteron)" : `a ${tot}-quark state`;
    return ng ? `${base} with ${ng} extra gluon${ng > 1 ? "s" : ""} (a hybrid)` : base;
}

const EXAMPLES: Record<string, string> = {
    "1,1": "π⁺ = ud̄, J/ψ = cc̄", "3,0": "p = uud, Ω⁻ = sss", "0,3": "p̄ = ūūd̄", "2,2": "X(3872), T<sub>cc</sub><sup>+</sup>",
    "4,1": "P<sub>c</sub> = uudcc̄", "6,0": "the deuteron, loosely",
};

function dot(kind: "q" | "a" | "g", c: string): string {
    if (kind === "g") return `<span class="cdot glu" title="gluon ${c[0]}${c[1]}̄" style="--c1: var(--c-${c[0]}); --c2: var(--c-${c[1]})"></span>`;
    return `<span class="cdot ${kind === "a" ? "anti" : ""}" title="${kind === "a" ? "anti" : ""}${NAMES[c]}" style="--c: var(--c-${c})">${kind === "a" ? `<span class="ov">${c}</span>` : c}</span>`;
}

function mountBuilder(root: HTMLElement): void {
    const lab = root.querySelector<HTMLElement>("#builder");
    if (!lab) return;
    const counts = { q: Observable(3), a: Observable(0), g: Observable(0) };
    lab.querySelectorAll<HTMLElement>(".stepper").forEach(st => {
        const k = st.dataset.k as "q" | "a" | "g";
        st.querySelectorAll<HTMLButtonElement>("button").forEach(b => b.addEventListener("click", () => {
            counts[k].value = Math.max(0, Math.min(7, counts[k].value + Number(b.dataset.d)));
        }));
    });
    const row = lab.querySelector<HTMLElement>(".cb-row")!, verdict = lab.querySelector<HTMLElement>(".cb-verdict")!;
    Reactor(() => {
        const nq = counts.q.value, na = counts.a.value, ng = counts.g.value;
        lab.querySelectorAll<HTMLElement>(".stepper").forEach(st => st.querySelector("output")!.textContent = String(counts[st.dataset.k as "q" | "a" | "g"].value));
        const tri = ((nq - na) % 3 + 3) % 3;
        const asg = colorAssignment(nq, na, ng);
        row.innerHTML = asg
            ? [...asg.quarks.map(c => dot("q", c)), ...asg.anti.map(c => dot("a", c)), ...asg.gluons.map(c => dot("g", c))].join("")
            : [...Array(nq)].map(() => `<span class="cdot grey">q</span>`).join("") + [...Array(na)].map(() => `<span class="cdot grey anti">q̄</span>`).join("") + [...Array(ng)].map(() => `<span class="cdot grey glu"></span>`).join("");
        const ex = EXAMPLES[`${nq},${na}`];
        verdict.innerHTML = nq + na + ng === 0 ? "Add some quarks."
            : asg ? `<b class="ok">Colorless is possible:</b> ${hadronName(nq, na, ng)}. Triality ${nq} − ${na} = ${nq - na}, a multiple of 3.${ex ? ` Seen: ${ex}.` : ""} The colors shown are one term of the singlet; the real state is a mixture over all color choices.`
                : `<b class="no">No colorless state.</b> Triality ${nq} − ${na} = ${nq - na} leaves ${tri} mod 3, so some color always shows. ${nq === 2 && na === 0 ? "Two quarks make a 3̄ or a 6, never a 1: no free diquarks." : nq + na === 0 ? "A single gluon carries color and anticolor (an octet)." : "Add or remove quarks until the difference is a multiple of 3."}`;
    });
}

function mountGluons(root: HTMLElement): void {
    const lab = root.querySelector<HTMLElement>("#gluon-grid");
    if (!lab) return;
    const group = Observable<"U3" | "SU3">("SU3");
    lab.querySelectorAll<HTMLButtonElement>(".seg button").forEach(b => b.addEventListener("click", () => group.value = b.dataset.g as "U3" | "SU3"));
    const grid = lab.querySelector<HTMLElement>(".gg")!, note = lab.querySelector<HTMLElement>(".gg-note")!;
    const head = `<span></span>${COLORS.map(c => `<span class="gh"><span class="ov">${c}</span></span>`).join("")}`;
    Reactor(() => {
        const su = group.value === "SU3";
        lab.querySelectorAll<HTMLButtonElement>(".seg button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.g === group.value)));
        grid.innerHTML = head + COLORS.map(a => `<span class="gh">${a}</span>` + COLORS.map(b => {
            const diag = a === b;
            return `<span class="gc${diag ? " diag" : ""}" style="--c1: var(--c-${a}); --c2: var(--c-${b})"><i>${a}<span class="ov">${b}</span></i></span>`;
        }).join("")).join("");
        grid.classList.toggle("su3", su);
        note.innerHTML = su
            ? "SU(3): the three diagonal entries make only <b>two</b> gluons, because their colorless sum is removed. 6 + 2 = <b>8</b>."
            : "U(3): all nine, including the colorless sum \\( (r\\bar r + g\\bar g + b\\bar b)/\\sqrt{3} \\), which would act like a second, strong photon felt by every hadron. Not seen in nature.";
        (window as any).MathJax?.typesetPromise?.([note]);
    });
}

// ── the resolution lab: leading-order evolution of the momentum shares.
// d⟨x⟩_q/dt = a(γqq ⟨x⟩_q + ⟨x⟩_g / 3) for each active flavor q (quark + antiquark),
// d⟨x⟩_g/dt = a(16/9 Σ − nf/3 ⟨x⟩_g), with γqq = −16/9, a = αs/2π, t = ln Q².
// Momentum is conserved exactly; a heavy flavor enters at zero at its mass.
const FLAV = ["u", "d", "s", "c", "b", "t"] as const;
const MQ: Record<string, number> = { c: 1.27, b: 4.18, t: 172.6 };
const START: Record<string, number> = { u: 0.347, d: 0.193, s: 0.036, c: 0.01, b: 0, t: 0, g: 0.414 };
const nfAt = (q: number) => 3 + (q > MQ.c ? 1 : 0) + (q > MQ.b ? 1 : 0) + (q > MQ.t ? 1 : 0);

// one-loop αs from αs(MZ) = 0.118, continuous across the quark thresholds
function alphaS(q: number): number {
    const MZ = 91.1876, b0 = (nf: number) => (33 - 2 * nf) / (12 * Math.PI);
    const run = (inv: number, from: number, to: number, nf: number) => inv + b0(nf) * Math.log(to * to / (from * from));
    let inv = 1 / 0.118;
    if (q >= MZ) {
        if (q <= MQ.t) return 1 / run(inv, MZ, q, 5);
        inv = run(inv, MZ, MQ.t, 5);
        return 1 / run(inv, MQ.t, q, 6);
    }
    if (q >= MQ.b) return 1 / run(inv, MZ, q, 5);
    inv = run(inv, MZ, MQ.b, 5);
    if (q >= MQ.c) return 1 / run(inv, MQ.b, q, 4);
    inv = run(inv, MQ.b, MQ.c, 4);
    return 1 / run(inv, MQ.c, q, 3);
}

type Shares = Record<string, number>;
function derivs(s: Shares, q: number): Shares {
    const a = alphaS(q) / (2 * Math.PI), nf = nfAt(q);
    const d: Shares = { g: 0 };
    let sigma = 0;
    FLAV.forEach((f, i) => {
        if (i < nf) { d[f] = a * (-16 / 9 * s[f] + s.g / 3); sigma += s[f]; }
        else d[f] = 0;
    });
    d.g = a * (16 / 9 * sigma - nf / 3 * s.g);
    return d;
}

// evolve from 2 GeV to every point of a log grid (RK4 in t = ln Q²)
function evolveGrid(lg0: number, lg1: number, n: number): { lg: number; s: Shares }[] {
    const step = (s: Shares, lgFrom: number, lgTo: number): Shares => {
        const M = 8, h = 2 * Math.LN10 * (lgTo - lgFrom) / M;
        let cur = { ...s }, lg = lgFrom;
        for (let k = 0; k < M; k++) {
            const q = 10 ** lg, qm = 10 ** (lg + (lgTo - lgFrom) / M / 2), q1 = 10 ** (lg + (lgTo - lgFrom) / M);
            const add = (x: Shares, y: Shares, f: number) => Object.fromEntries(Object.keys(x).map(k2 => [k2, x[k2] + f * y[k2]]));
            const k1 = derivs(cur, q), k2 = derivs(add(cur, k1, h / 2), qm), k3 = derivs(add(cur, k2, h / 2), qm), k4 = derivs(add(cur, k3, h), q1);
            cur = Object.fromEntries(Object.keys(cur).map(f => [f, cur[f] + h / 6 * (k1[f] + 2 * k2[f] + 2 * k3[f] + k4[f])]));
            lg += (lgTo - lgFrom) / M;
        }
        return cur;
    };
    const LG_START = Math.log10(2);
    const grid: { lg: number; s: Shares }[] = [];
    for (let i = 0; i <= n; i++) grid.push({ lg: lg0 + (lg1 - lg0) * i / n, s: {} });
    // upward and downward from the start
    let s = { ...START }, lg = LG_START;
    for (const p of grid.filter(p => p.lg >= LG_START)) { s = step(s, lg, p.lg); lg = p.lg; p.s = s; }
    s = { ...START }; lg = LG_START;
    for (const p of grid.filter(p => p.lg < LG_START).reverse()) { s = step(s, lg, p.lg); lg = p.lg; p.s = s; }
    return grid;
}

const PART = [
    { key: "u", name: "up quarks and antiquarks", short: "u + ū", col: "var(--red)" },
    { key: "d", name: "down", short: "d + d̄", col: "var(--orange)" },
    { key: "s", name: "strange", short: "s + s̄", col: "var(--purple)" },
    { key: "heavy", name: "charm, bottom, top", short: "c, b, t", col: "var(--cyan)" },
    { key: "g", name: "gluons", short: "gluons", col: "var(--blue)" },
];
const partShare = (s: Shares, key: string) => key === "heavy" ? s.c + s.b + s.t : s[key];

function mountPdf(root: HTMLElement): void {
    const lab = root.querySelector<HTMLElement>("#pdf-lab");
    if (!lab) return;
    const slider = lab.querySelector<HTMLInputElement>("input")!;
    const out = lab.querySelector<HTMLElement>(".q")!, rr = lab.querySelector<HTMLElement>(".rr")!;
    const bar = lab.querySelector<SVGSVGElement>(".pdf-bar")!, run = lab.querySelector<SVGSVGElement>(".pdf-run")!;
    const LG0 = Number(slider.min), LG1 = Number(slider.max);
    const grid = evolveGrid(LG0, LG1, 240);
    const at = (lg: number) => grid[Math.max(0, Math.min(grid.length - 1, Math.round((lg - LG0) / (LG1 - LG0) * (grid.length - 1))))].s;
    const lgQ = Observable(Number(slider.value));
    slider.addEventListener("input", () => lgQ.value = Number(slider.value));
    lab.querySelectorAll<HTMLButtonElement>("[data-q]").forEach(b => b.addEventListener("click", () => { slider.value = b.dataset.q!; lgQ.value = Number(b.dataset.q); }));
    const fmtQ = (q: number) => q >= 1000 ? `${(q / 1000).toPrecision(2)} TeV` : q >= 10 ? `${Math.round(q)} GeV` : `${q.toFixed(1)} GeV`;

    // the running chart: one line per part, against log Q
    const X0 = 44, X1 = 624, Y0 = 10, Y1 = 196, YMAX = 0.6;
    const xOf = (lg: number) => X0 + (lg - LG0) / (LG1 - LG0) * (X1 - X0), yOf = (v: number) => Y1 - v / YMAX * (Y1 - Y0);
    let base = "";
    for (const [lg, lab2] of [[0.301, "2 GeV"], [1, "10"], [2, "100"], [3, "1 TeV"], [4, "10 TeV"]] as [number, string][])
        base += `<line x1="${xOf(lg)}" y1="${Y0}" x2="${xOf(lg)}" y2="${Y1}" style="stroke:var(--line)"/><text x="${xOf(lg)}" y="${Y1 + 17}" text-anchor="middle" class="faint" style="font-size:13px">${lab2}</text>`;
    for (const v of [0, 0.2, 0.4, 0.6]) base += `<line x1="${X0}" y1="${yOf(v)}" x2="${X1}" y2="${yOf(v)}" style="stroke:var(--line)"/><text x="${X0 - 6}" y="${yOf(v) + 4}" text-anchor="end" class="faint" style="font-size:13px">${Math.round(v * 100)}%</text>`;
    for (const p of PART) {
        const pts = grid.map(g => `${xOf(g.lg).toFixed(1)},${yOf(partShare(g.s, p.key)).toFixed(1)}`).join(" ");
        base += `<polyline points="${pts}" style="fill:none;stroke:${p.col};stroke-width:2.3"/>`;
    }
    const end = grid[grid.length - 1].s;
    // labels at the right end, nudged apart
    const ends = PART.map(p => ({ p, y: yOf(partShare(end, p.key)) })).sort((a, b) => a.y - b.y);
    for (let i = 1; i < ends.length; i++) if (ends[i].y - ends[i - 1].y < 15) ends[i].y = ends[i - 1].y + 15;
    for (const e of ends) base += `<text x="${X1 - 4}" y="${e.y - 5}" text-anchor="end" style="font-size:13.5px;fill:${e.p.col}">${e.p.short}</text>`;
    base += `<text x="${X1}" y="${Y1 + 34}" text-anchor="end" class="mut" style="font-size:14px">resolution Q</text>`;

    Reactor(() => {
        const lg = lgQ.value, s = at(lg), q = 10 ** lg;
        out.textContent = fmtQ(q);
        lab.querySelectorAll<HTMLButtonElement>("[data-q]").forEach(b => b.setAttribute("aria-pressed", String(Math.abs(Number(b.dataset.q) - lg) < 0.006)));
        // stacked bar
        let x = 0, segs = "";
        for (const p of PART) {
            const w = partShare(s, p.key) * 640;
            segs += `<rect x="${x}" y="4" width="${Math.max(0, w)}" height="34" style="fill:${p.col}"/>`;
            if (w > 52) segs += `<text x="${x + w / 2}" y="27" text-anchor="middle" style="font-size:14px;fill:var(--bg);font-weight:700">${Math.round(partShare(s, p.key) * 100)}%</text>`;
            x += w;
        }
        segs += `<text x="0" y="58" class="mut" style="font-size:13px">quarks and antiquarks ${Math.round((1 - s.g) * 100)}%</text><text x="640" y="58" text-anchor="end" class="mut" style="font-size:13px">gluons ${Math.round(s.g * 100)}%</text>`;
        bar.innerHTML = segs;
        run.innerHTML = base + `<line x1="${xOf(lg)}" y1="${Y0}" x2="${xOf(lg)}" y2="${Y1}" style="stroke:var(--tx);stroke-width:1.5;stroke-dasharray:4 3"/>`;
        rr.innerHTML = `At ${fmtQ(q)} (\\( \\alpha_s \\approx ${alphaS(q).toFixed(3)} \\)): ` +
            PART.map(p => `${p.name} ${(partShare(s, p.key) * 100).toFixed(1)}%`).join(", ") +
            `. Whatever the resolution, up minus anti-up is still 2 and down minus anti-down is still 1.`;
        (window as any).MathJax?.typesetPromise?.([rr]);
    });
}

export function mount(root: HTMLElement): void {
    mountBuilder(root);
    mountGluons(root);
    mountPdf(root);
}
