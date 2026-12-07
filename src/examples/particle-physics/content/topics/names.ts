// names.ts: what the symbols mean, and one collision followed from start to end.
//
// The worked example is W⁻H with H → SS → b b̄ b b̄, a long-lived scalar S of
// the kind exotic-Higgs-decay searches look for. Three labs:
//   the lookup: every name you will meet, filterable by kind
//   the name builder: pick a quark and an antiquark, get the meson's name
//   the flight lab: how far the S flies before it decays, for a mass and cτ
//
// Masses, lifetimes and PDG codes are from the Particle Data Group.

import { Observable, Reactor } from "../../../../core/index";
import { cite, eq, idea, nextLinks, table } from "../../shared/content.ts";

const R = String.raw;
const sec = (id: string, title: string, thought: string, body: string) => R`
<section class="sec" id="${id}" data-title="${title}" data-thought="${thought}">
  <header><h2>${title}</h2></header>
  ${body}
</section>`;

export const HERO = R`
<header class="pp-hero">
  <p class="pp-kicker">Names, symbols and one collision</p>
  <h1>b or B? D or charm? Jet or quark?</h1>
  <p class="pp-lede">Particle physics names things in layers: a quark, the hadron it ends up in, the jet of particles that hadron becomes, and the tracks a detector records. This page sorts out the words and the symbols, then follows one collision, \( W^-H \) with \( H \to SS \to b\bar b\, b\bar b \), from the protons to what a detector sees and what a simulation adds.</p>
</header>`;

//// sections

const WORDS = sec("words", "The words", "What is a hadron, a meson, a jet?", R`
<div class="prose">
  <p>Start here; everything below uses these words.</p>
  ${table(["word", "means", "examples"], [
      ["<b>quark</b>", "an elementary particle that feels the strong force. Six flavors: up, down, strange, charm, bottom, top. Never seen alone.", "u, d, s, c, b, t"],
      ["<b>antiquark</b>", "the antiparticle of a quark: opposite charges, written with a bar", "b̄ (“b-bar”), c̄"],
      ["<b>gluon</b>", "the carrier of the strong force; it carries color itself", "g"],
      ["<b>parton</b>", "any quark or gluon inside a hadron: the things that actually collide at the LHC", "a gluon carrying 3% of a proton's momentum"],
      ["<b>hadron</b>", "<i>any</i> particle made of quarks, bound by the strong force. Two main kinds:", "π<sup>+</sup>, K<sup>−</sup>, D<sup>0</sup>, B<sup>+</sup>, p, n, Λ"],
      ["&nbsp;&nbsp;<b>meson</b>", "a hadron of one quark and one antiquark", "π<sup>+</sup> = u d̄, B<sup>+</sup> = u b̄"],
      ["&nbsp;&nbsp;<b>baryon</b>", "a hadron of three quarks (antibaryon: three antiquarks)", "p = uud, Λ<sub>b</sub> = udb"],
      ["<b>lepton</b>", "elementary, no strong force, so <i>not</i> a hadron", "e, μ, τ and three neutrinos"],
      ["<b>boson</b>", "a particle with whole-number spin: the force carriers and the Higgs (some hadrons are bosons too)", "γ, g, W, Z, H"],
      ["<b>resonance</b>, “excited state”, “star”", "a heavier version of a hadron that decays almost at once into the ordinary one", "ρ, K*, D*, B*, Δ"],
      ["<b>weakly decaying</b>, “ground state”", "the lightest hadron with a given heavy quark. It can only decay by the weak force, which is slow, so it travels a measurable distance first", "B<sup>0</sup>, D<sup>+</sup>, K<sub>S</sub>, Λ"],
      ["<b>hadronization</b>", "a free quark or gluon turning into hadrons, within about 10<sup>−23</sup> s", "b quark → B<sup>−</sup> + pions"],
      ["<b>jet</b>", "the narrow spray of hadrons a fast quark or gluon becomes. A thing you reconstruct, not a particle", "a b-jet"],
      ["<b>b-jet</b>", "a jet that contains a B hadron", "the four jets of \\( H \\to SS \\to 4b \\)"],
  ])}
</div>
${idea("b, B and b-jet", R`<p>Lowercase <b>b</b> is the quark, which nobody ever sees alone. Capital <b>B</b> is a hadron that contains a b or a b̄: “B hadron”, “b hadron” and “bottom hadron” all mean the same thing. A <b>B meson</b> is narrower: only the mesons, B<sup>0</sup>, B<sup>+</sup>, B<sub>s</sub>, B<sub>c</sub>, not the baryon Λ<sub>b</sub>. A <b>b-jet</b> is what a detector reconstructs: the spray containing the B hadron. Charm works the same way: c is the quark, D a charm meson, and “a charm” or “charm hadron” any hadron with a c.</p>`)}
`);

const FAMILIES = sec("families", "Hadron families", "Why is it called a B, a D, a K?", R`
<div class="prose">
  <p>Hadrons are grouped by the <b>heaviest quark they contain</b>, and each family uses one letter for its mesons. The bottom quark is also called “beauty”; this site always says bottom.</p>
  ${table(["family", "contains", "mesons", "baryons"], [
      ["<b>light</b>", "only u and d", "pions π<sup>±</sup>, π<sup>0</sup>; η, ρ, ω", "nucleons p, n; Δ"],
      ["<b>strange</b>", "an s or s̄ (no c, b)", "kaons K<sup>±</sup>, K<sup>0</sup>; φ = s s̄", "hyperons Λ, Σ, Ξ, Ω"],
      ["<b>charm</b>", "a c or c̄ (no b)", "D<sup>0</sup>, D<sup>+</sup>, D<sub>s</sub><sup>+</sup>; J/ψ = c c̄", "Λ<sub>c</sub>, Σ<sub>c</sub>, Ξ<sub>c</sub>"],
      ["<b>bottom</b>", "a b or b̄", "B<sup>0</sup>, B<sup>+</sup>, B<sub>s</sub><sup>0</sup>, B<sub>c</sub><sup>+</sup>; Υ = b b̄", "Λ<sub>b</sub>, Σ<sub>b</sub>, Ξ<sub>b</sub>"],
      ["<b>top</b>", "a t", "none: the top decays before it can form a hadron", "none"],
  ])}
  <p>A quark paired with its own antiquark is a <b>quarkonium</b>: charmonium (J/ψ) and bottomonium (Υ). And the six quarks come in two types by charge: <b>up-type</b> (u, c, t, charge \( +\tfrac23 \)) and <b>down-type</b> (d, s, b, charge \( -\tfrac13 \)). <b>Heavy flavor</b> means c or b; <b>light flavor</b>, u, d and s.</p>
</div>
`);

const READING = sec("reading", "Reading a name", "What do B⁰, B̄⁰, D*⁺ and B_s mean?", R`
<figure class="fig narrow-fig">
<svg class="diagram" viewBox="0 0 560 250" role="img" aria-label="The parts of a meson's name: letter, subscript, superscript, bar and star">
  <text x="150" y="120" text-anchor="middle" style="font-size:78px;font-style:italic">B</text>
  <text x="194" y="138" style="font-size:36px;font-style:italic">s</text>
  <text x="194" y="80" style="font-size:36px">0</text>
  <line x1="122" y1="55" x2="178" y2="55" style="stroke:var(--tx);stroke-width:4"/>
  <text x="400" y="120" text-anchor="middle" style="font-size:78px;font-style:italic">D</text>
  <text x="440" y="80" style="font-size:36px">*+</text>
  <g class="mut" style="font-size:16px">
    <line x1="150" y1="132" x2="96" y2="196" style="stroke:var(--line)"/><text x="10" y="214">letter: the heavy quark</text><text x="10" y="233">(B → b, D → c, K → s)</text>
    <line x1="205" y1="146" x2="228" y2="196" style="stroke:var(--line)"/><text x="196" y="214">subscript: the partner,</text><text x="196" y="233">only if it is s or c</text>
    <line x1="206" y1="62" x2="250" y2="34" style="stroke:var(--line)"/><text x="254" y="30">superscript: charge</text>
    <line x1="122" y1="50" x2="90" y2="26" style="stroke:var(--line)"/><text x="10" y="20">bar: antiparticle</text>
    <line x1="452" y1="60" x2="500" y2="34" style="stroke:var(--line)"/><text x="556" y="26" text-anchor="end">star: excited</text>
    <text x="380" y="214">D*⁺ → D⁰ π⁺ at once</text>
  </g>
</svg>
<figcaption>The anatomy of a meson's name. B̄<sub>s</sub><sup>0</sup> (“B-s-zero-bar”) is a b quark with an s̄. A number in brackets is the mass in MeV, used to tell resonances apart: K*(892), “K-star eight-ninety-two”.</figcaption>
</figure>
<div class="prose">
  <ul>
    <li><b>Letter</b>: which heavy quark is inside. B: a b or b̄. D: a c or c̄. K: an s or s̄. π: only u and d.</li>
    <li><b>Subscript</b>: the other quark, written only when it is not a plain u or d: B<sub>s</sub>, B<sub>c</sub>, D<sub>s</sub>.</li>
    <li><b>Superscript</b>: the total electric charge, 0, + or −, the sum of the quark charges.</li>
    <li><b>Bar</b>: the antiparticle, every quark swapped for its antiquark. “B-zero-bar”.</li>
    <li><b>Star</b>: a spin-1 excited version that decays at once to the plain one: B* → B γ, D* → D π.</li>
    <li><b>Baryons</b> have Greek letters set by how many s quarks they hold: p and n (none), Λ and Σ (one), Ξ, “ksai” (two), Ω (three). Heavy ones add a subscript: Λ<sub>c</sub> = udc, Λ<sub>b</sub> = udb.</li>
  </ul>
</div>

<h3 id="b-has-antib">Why B⁰ contains an anti-b</h3>
<div class="prose">
  <p>Add the charges, \( +\tfrac23 \) for up-type quarks and \( -\tfrac13 \) for down-type, opposite for antiquarks. The convention is that the <i>positive</i> meson gets the plain name: K<sup>+</sup>, D<sup>+</sup>, B<sup>+</sup>. The b and the s are down-type, so a positive meson with a u needs the <i>anti</i>-b: B<sup>+</sup> = u b̄, and its neutral sibling B<sup>0</sup> = d b̄ has the b̄ too. The c is up-type, so D<sup>+</sup> = c d̄ contains the c quark itself.</p>
  ${table(["meson", "quarks", "charge"], [
      ["B<sup>+</sup>", "u b̄", "\\( +\\tfrac23 + \\tfrac13 = +1 \\)"],
      ["B<sup>0</sup>", "d b̄", "\\( -\\tfrac13 + \\tfrac13 = 0 \\)"],
      ["B̄<sup>0</sup>", "b d̄", "\\( -\\tfrac13 + \\tfrac13 = 0 \\)"],
      ["B<sup>−</sup>", "b ū", "\\( -\\tfrac13 - \\tfrac23 = -1 \\)"],
      ["D<sup>0</sup>", "c ū", "\\( +\\tfrac23 - \\tfrac23 = 0 \\)"],
      ["D<sup>+</sup>", "c d̄", "\\( +\\tfrac23 + \\tfrac13 = +1 \\)"],
      ["K<sup>0</sup>", "d s̄", "\\( -\\tfrac13 + \\tfrac13 = 0 \\)"],
  ])}
  <p>So a <b>b quark</b> ends up in a B̄<sup>0</sup>, B<sup>−</sup>, B̄<sub>s</sub><sup>0</sup> or Λ<sub>b</sub>, and a <b>b̄</b> in a B<sup>0</sup>, B<sup>+</sup>, B<sub>s</sub><sup>0</sup> or Λ̄<sub>b</sub>.</p>
</div>

<div class="lab" id="name-lab">
  <h4>Build a meson</h4>
  <div class="controls">
    <span class="seg" role="group" aria-label="Quark"><b class="muted" style="padding:0 6px">quark</b><button type="button" data-q="u">u</button><button type="button" data-q="d">d</button><button type="button" data-q="s">s</button><button type="button" data-q="c">c</button><button type="button" data-q="b">b</button></span>
    <span class="seg" role="group" aria-label="Antiquark"><b class="muted" style="padding:0 6px">antiquark</b><button type="button" data-a="u">ū</button><button type="button" data-a="d">d̄</button><button type="button" data-a="s">s̄</button><button type="button" data-a="c">c̄</button><button type="button" data-a="b">b̄</button></span>
    <span class="seg" role="group" aria-label="Spin"><button type="button" data-j="0">spin 0</button><button type="button" data-j="1">spin 1</button></span>
  </div>
  <div class="nm-out" aria-live="polite"></div>
</div>
<p class="small muted">Lifetimes from the Particle Data Group${cite("pdg2024")}, given as cτ, the distance light goes in one lifetime. The quark–antiquark pairs u ū, d d̄ and s s̄ do not make separate particles; quantum mechanics mixes them into π<sup>0</sup>, η and η′ (spin 0) and ρ<sup>0</sup>, ω and φ (spin 1).</p>
`);

// ── the lookup table data: [symbol, say, kind, quarks, pdgId, flight class, cτ or fate]
type Kind = "quark" | "lepton" | "boson" | "meson" | "baryon" | "object";
type Fl = "stable" | "track" | "flies" | "instant" | "—";
const ROWS: [string, string, Kind, string, string, Fl, string][] = [
    ["u, d", "up, down", "quark", "", "2, 1", "—", "bound in hadrons"],
    ["s", "strange", "quark", "", "3", "—", "bound in hadrons"],
    ["c", "charm", "quark", "", "4", "—", "bound in hadrons"],
    ["b", "bottom (beauty)", "quark", "", "5", "—", "bound in hadrons"],
    ["t", "top", "quark", "", "6", "instant", "decays before forming a hadron, to W b"],
    ["e<sup>−</sup> / e<sup>+</sup>", "electron / positron", "lepton", "", "11 / −11", "stable", "stable"],
    ["μ<sup>−</sup>", "muon", "lepton", "", "13", "track", "659 m"],
    ["τ<sup>−</sup>", "tau", "lepton", "", "15", "flies", "87 μm"],
    ["ν<sub>e</sub>, ν<sub>μ</sub>, ν<sub>τ</sub>", "neutrinos", "lepton", "", "12, 14, 16", "stable", "invisible to detectors"],
    ["g", "gluon", "boson", "", "21", "—", "makes jets"],
    ["γ", "photon, “gamma”", "boson", "", "22", "stable", "stable"],
    ["Z", "Z boson", "boson", "", "23", "instant", "width 2.5 GeV"],
    ["W<sup>+</sup> / W<sup>−</sup>", "W boson", "boson", "", "24 / −24", "instant", "width 2.1 GeV"],
    ["H", "Higgs", "boson", "", "25", "instant", "width ≈ 4 MeV"],
    ["π<sup>+</sup> / π<sup>−</sup>", "pi-plus, “pion”", "meson", "u d̄ / d ū", "211 / −211", "track", "7.80 m"],
    ["π<sup>0</sup>", "pi-zero", "meson", "u ū, d d̄ mix", "111", "instant", "25 nm, → γγ"],
    ["η", "eta", "meson", "mix", "221", "instant", "→ γγ, 3π"],
    ["ρ<sup>0</sup>, ρ<sup>±</sup>", "rho", "meson", "u ū, d d̄ / u d̄", "113, 213", "instant", "resonance, → ππ"],
    ["ω", "omega", "meson", "mix", "223", "instant", "resonance, → 3π"],
    ["K<sup>+</sup> / K<sup>−</sup>", "K-plus, “kaon”", "meson", "u s̄ / s ū", "321 / −321", "track", "3.71 m"],
    ["K<sup>0</sup> / K̄<sup>0</sup>", "K-zero / K-zero-bar", "meson", "d s̄ / s d̄", "311 / −311", "—", "propagates as K<sub>S</sub> or K<sub>L</sub>"],
    ["K<sub>S</sub><sup>0</sup>", "K-short", "meson", "d s̄, s d̄ mix", "310", "flies", "2.68 cm, → π<sup>+</sup>π<sup>−</sup>"],
    ["K<sub>L</sub><sup>0</sup>", "K-long", "meson", "d s̄, s d̄ mix", "130", "track", "15.3 m, reaches the calorimeter"],
    ["K*(892)", "K-star", "meson", "u s̄, d s̄ (as K)", "313, 323", "instant", "resonance, → Kπ"],
    ["φ", "phi", "meson", "s s̄", "333", "instant", "resonance, → K<sup>+</sup>K<sup>−</sup>"],
    ["D<sup>0</sup> / D̄<sup>0</sup>", "D-zero / D-zero-bar", "meson", "c ū / u c̄", "421 / −421", "flies", "123 μm"],
    ["D<sup>+</sup> / D<sup>−</sup>", "D-plus / D-minus", "meson", "c d̄ / d c̄", "411 / −411", "flies", "312 μm"],
    ["D<sub>s</sub><sup>+</sup>", "D-s-plus", "meson", "c s̄", "431", "flies", "151 μm"],
    ["D*<sup>+</sup>, D*<sup>0</sup>", "D-star", "meson", "c d̄, c ū (as D)", "413, 423", "instant", "→ D π or D γ"],
    ["J/ψ", "J-psi", "meson", "c c̄", "443", "instant", "→ μμ, ee, hadrons"],
    ["B<sup>+</sup> / B<sup>−</sup>", "B-plus / B-minus", "meson", "u b̄ / b ū", "521 / −521", "flies", "491 μm"],
    ["B<sup>0</sup> / B̄<sup>0</sup>", "B-zero / B-zero-bar", "meson", "d b̄ / b d̄", "511 / −511", "flies", "455 μm"],
    ["B<sub>s</sub><sup>0</sup> / B̄<sub>s</sub><sup>0</sup>", "B-s / B-s-bar", "meson", "s b̄ / b s̄", "531 / −531", "flies", "455 μm"],
    ["B<sub>c</sub><sup>+</sup>", "B-c-plus", "meson", "c b̄", "541", "flies", "153 μm"],
    ["B*", "B-star", "meson", "u b̄, d b̄, s b̄ (as B)", "513, 523, 533", "instant", "→ B γ"],
    ["Υ(1S)", "upsilon", "meson", "b b̄", "553", "instant", "→ μμ, hadrons"],
    ["p / p̄", "proton / antiproton", "baryon", "uud", "2212 / −2212", "stable", "stable"],
    ["n", "neutron", "baryon", "udd", "2112", "track", "879 s free; reaches the calorimeter"],
    ["Δ", "Delta", "baryon", "u, d × 3", "2224, 2214, …", "instant", "resonance, → N π"],
    ["Λ", "Lambda", "baryon", "uds", "3122", "flies", "7.89 cm, → p π<sup>−</sup>"],
    ["Σ<sup>+</sup>, Σ<sup>−</sup>", "Sigma", "baryon", "uus, dds", "3222, 3112", "flies", "2.40 cm, 4.43 cm"],
    ["Σ<sup>0</sup>", "Sigma-zero", "baryon", "uds", "3212", "instant", "→ Λ γ"],
    ["Ξ<sup>−</sup>, Ξ<sup>0</sup>", "Xi (“ksai”)", "baryon", "dss, uss", "3312, 3322", "flies", "4.91 cm, 8.71 cm, → Λ π"],
    ["Ω<sup>−</sup>", "Omega-minus", "baryon", "sss", "3334", "flies", "2.46 cm, → Λ K<sup>−</sup>"],
    ["Λ<sub>c</sub><sup>+</sup>", "Lambda-c", "baryon", "udc", "4122", "flies", "61 μm"],
    ["Λ<sub>b</sub><sup>0</sup>", "Lambda-b", "baryon", "udb", "5122", "flies", "441 μm"],
    ["jet", "jet", "object", "", "", "—", "a cone of tracks and calorimeter energy"],
    ["b-jet", "b-jet", "object", "", "", "—", "a jet with a B hadron's displaced tracks"],
    ["PV / SV", "primary / secondary vertex", "object", "", "", "—", "where a collision / a decay happened"],
    ["MET, \\( p_T^{\\text{miss}} \\)", "missing transverse momentum", "object", "", "", "—", "the imbalance neutrinos leave"],
];
const FL_LABEL: Record<Fl, string> = { stable: "stable", track: "crosses the detector", flies: "flies, then decays", instant: "decays at once", "—": "" };

const LOOKUP = sec("lookup", "Every name, in one table", "What is a D_s, a Λ_b, a K_S?", R`
<div class="prose">
  <p>Filter by kind or type a name. “Flies” means it travels a measurable distance, micrometres to centimetres, before decaying, and leaves a displaced vertex; “decays at once” means it decays where it was made. The <b>PDG id</b> is the code every simulation program uses for the particle${cite("pdg2024")}: negative for the antiparticle.</p>
</div>
<div class="lab" id="lookup-lab">
  <div class="controls">
    <label>find <input type="search" placeholder="B, charm, 511, Lambda…" aria-label="Search names" style="font:inherit;padding:3px 8px;width:min(240px,60vw);background:var(--bg);color:var(--tx);border:1px solid var(--line);border-radius:2px"></label>
    <span class="seg" role="group" aria-label="Kind"><button type="button" data-k="all">all</button><button type="button" data-k="quark">quarks</button><button type="button" data-k="lepton">leptons</button><button type="button" data-k="boson">bosons</button><button type="button" data-k="meson">mesons</button><button type="button" data-k="baryon">baryons</button><button type="button" data-k="object">reconstructed</button></span>
  </div>
  <div class="tbl-wrap lookup-out"></div>
  <p class="rr small muted" aria-live="polite"></p>
</div>
<div class="prose">
  <p>The PDG codes have a pattern. Quarks are 1 to 6 (d, u, s, c, b, t), leptons 11 to 16, and the gluon, photon, Z, W and Higgs 21 to 25. A meson's three digits are its two quarks and then \( 2J+1 \): 511 is the B<sup>0</sup> (quarks 5 and 1, spin 0) and 513 its spin-1 B*. Baryons have four digits: 2212 the proton, 5122 the Λ<sub>b</sub>. One trap: for leptons the positive code is the <i>negative</i> particle, so e<sup>−</sup> is 11 and e<sup>+</sup> is −11.</p>
</div>
`);

const FLY = sec("lifetimes", "Why some particles fly", "Why does a B travel half a millimetre and a ρ not at all?", R`
<div class="prose">
  <p>The force that does the decaying sets the clock:</p>
  ${table(["decays by", "typical lifetime", "examples", "in a detector"], [
      ["the strong force", "10<sup>−24</sup> to 10<sup>−23</sup> s", "ρ, K*, Δ, D*, φ", "no flight at all"],
      ["electromagnetism", "10<sup>−20</sup> to 10<sup>−16</sup> s", "π<sup>0</sup> → γγ, Σ<sup>0</sup> → Λγ, B* → Bγ", "no visible flight"],
      ["the weak force", "10<sup>−13</sup> to 10<sup>−8</sup> s, and longer", "B, D, τ, K<sub>S</sub>, Λ, π<sup>±</sup>, μ", "micrometres to kilometres"],
  ])}
  <p>The lightest hadron containing a b cannot decay strongly or electromagnetically, because those forces cannot change the b into anything else. It must wait for the weak force, and the weak coupling of a b to a c is small, so a B hadron lives about 1.5 ps: \( c\tau \approx 0.45 \) mm. It decays almost always to a charm hadron (b → c), which decays in turn, mostly to a strange one (c → s). That <b>b → c → s</b> chain is the <b>heavy-flavor cascade</b>, and each step is a separate decay point.</p>
  <p>A lifetime is quoted at rest. Moving, a particle lives longer by the time-dilation factor, and the distance it goes is exponentially distributed:</p>
</div>
${eq(R`\begin{gathered} \langle L \rangle = \beta\gamma\, c\tau, \qquad \beta\gamma = \frac{p}{m} \\[4pt] P(L > x) = e^{-x/\langle L \rangle} \\[4pt] \text{median} = \ln 2\, \langle L \rangle \end{gathered}`)}
<div class="prose">
  <p>Width and lifetime are one quantity in two units, \( \tau = \hbar/\Gamma \), or \( c\tau = 197\ \text{MeV fm}/\Gamma \). A width in GeV means a decay within about \( 10^{-25} \) s, where it was made. Only particles with tiny widths fly. Why a width marks the edge of what counts as a particle is on the <a href="history.html#democracy">history page</a>.</p>
</div>
`);

// the cascade figure for one S
function cascadeSVG(): string {
    const dot = (x: number, y: number, c = "var(--tx)") => `<circle cx="${x}" cy="${y}" r="5.5" style="fill:${c}"/>`;
    const trk = (x1: number, y1: number, x2: number, y2: number, dash = "", c = "var(--tx-2)") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke:${c};stroke-width:1.8${dash ? `;stroke-dasharray:${dash}` : ""}"/>`;
    const lbl = (x: number, y: number, s: string, anchor = "start", cls = "") => `<text x="${x}" y="${y}" text-anchor="${anchor}" ${cls ? `class="${cls}"` : ""} style="font-size:15px">${s}</text>`;
    let g = "";
    // beam
    g += trk(10, 250, 750, 250, "2 6", "var(--line)") + lbl(744, 268, "beam", "end", "faint");
    // collision: W and H
    g += dot(60, 250, "var(--red)") + lbl(8, 290, "collision", "start", "mut") + `<text x="8" y="307" class="faint" style="font-size:13px">primary vertex</text>`;
    g += trk(60, 250, 120, 300, "", "var(--tx-2)") + lbl(124, 320, "μ⁻ (from W⁻ → μ⁻ ν̄)");
    g += trk(60, 250, 26, 196, "1 5", "var(--tx-3)") + lbl(8, 186, "ν̄ (unseen)", "start", "faint");
    // S1 to upper right, S2 to lower right
    g += trk(60, 250, 300, 110, "8 6", "var(--yellow)") + lbl(176, 224, "S (neutral: no track)", "start", "mut");
    g += trk(60, 250, 330, 300, "8 6", "var(--yellow)") + lbl(338, 306, "second S: the same again", "start", "mut");
    // S1 decay
    g += dot(300, 110, "var(--yellow)") + lbl(296, 96, "S → b b̄", "end");
    // b → B → D → tracks (upper), b̄ → B̄ → D̄ (lower)
    g += trk(300, 110, 392, 62, "", "var(--orange)") + dot(392, 62, "var(--orange)") + lbl(392, 46, "B decays", "middle");
    g += trk(392, 62, 470, 44, "", "var(--cyan)") + dot(470, 44, "var(--cyan)") + lbl(470, 28, "D decays", "middle");
    g += trk(300, 110, 400, 150, "", "var(--orange)") + dot(400, 150, "var(--orange)");
    g += trk(400, 150, 482, 168, "", "var(--cyan)") + dot(482, 168, "var(--cyan)");
    // tracks fanning out
    for (const [x, y, a] of [[392, 62, -0.15], [392, 62, 0.25], [470, 44, -0.25], [470, 44, 0.05], [470, 44, 0.2], [400, 150, 0.45], [482, 168, 0.12], [482, 168, 0.32], [300, 110, 0.05]] as [number, number, number][])
        g += trk(x, y, x + 200 * Math.cos(a), y + 200 * Math.sin(a), "", "var(--tx-3)");
    // a K_S from the D: flies further, then a V
    g += trk(482, 168, 610, 214, "5 4", "var(--purple)") + dot(610, 214, "var(--purple)");
    g += trk(610, 214, 740, 200) + trk(610, 214, 730, 240);
    g += lbl(612, 238, "K<tspan dy='4' style='font-size:11px'>S</tspan><tspan dy='-4'> → π⁺π⁻</tspan>", "start");
    return R`<figure class="fig"><svg class="diagram" viewBox="0 0 760 350" role="img" aria-label="One long-lived S decaying to two b quarks, each becoming a B hadron that flies and decays to a D hadron, which flies and decays to tracks">${g}</svg>
<figcaption>One collision, not to scale. Dashed lines are neutral particles, which leave no track. The S flies millimetres to centimetres; each B about \( 0.45\ \text{mm} \times \beta\gamma \); each D \( 0.06 \)–\( 0.3\ \text{mm} \times \beta\gamma \); a K<sub>S</sub> centimetres. So one S makes about five decay points in a row, plus the K<sub>S</sub> and Λ further out.</figcaption></figure>`;
}

const PROCESS = sec("process", "One collision, step by step", "What happens in W⁻H, H → SS → 4b?", R`
<div class="prose">
  <p>The example: a W<sup>−</sup> and a Higgs made together, with the Higgs decaying to two new, long-lived particles S, each decaying to a b and a b̄. The S is <span style="color:var(--red)"><b>hypothetical</b></span>: a spin-0 particle with no Standard Model charges that talks to the rest only by mixing slightly with the Higgs. Models of a “hidden valley” predict such things${cite("strassler2007", "curtin2014")}, and a tiny mixing means a tiny width, so the S can fly before decaying. Everything after the S decays is ordinary Standard Model physics.</p>
</div>
${cascadeSVG()}

<h3 id="hard">1. The protons and the hard process</h3>
<div class="prose">
  <p>Two protons collide, but what actually meets is one parton from each (<a href="hadrons.html#inside">what is inside a proton</a>). Here a quark and an antiquark annihilate into a virtual W, which radiates the Higgs, “Higgs-strahlung”:</p>
</div>
${eq(R`q\,\bar q' \to W^{*-} \to W^- H`)}
<div class="prose">
  <p>Making W<sup>−</sup>H needs a d and a ū; W<sup>+</sup>H needs a u and a d̄. A proton has two valence u quarks to one d, so W<sup>+</sup>H is about 1.5 times as common. WH is only a few percent of Higgs production; most Higgs bosons come from two gluons fusing${cite("lhchxswg2016")}. Searches use it anyway because the W can decay to an electron or a muon, a clean signal a trigger can recognise among 40 million bunch crossings a second.</p>
</div>

<h3 id="resonance-decays">2. Decays on the spot: W, H</h3>
<div class="prose">
  <p>The W and the Higgs decay where they are made. The W<sup>−</sup> goes to quarks (two jets) about 67% of the time and to each lepton with its antineutrino about 11%; the neutrino leaves unseen. A Standard Model Higgs goes to b b̄ 58% of the time${cite("lhchxswg2016")}, but its total width is only about 4 MeV, so even a weak new coupling could take a sizable share of its decays. Here it is \( H \to SS \), possible if \( m_S < m_H/2 = 62.5 \) GeV.</p>
</div>

<h3 id="flight">3. The S flies</h3>
<div class="prose">
  <p>In the Higgs's rest frame each S gets momentum \( p^* = \sqrt{m_H^2/4 - m_S^2} \), so a light S is fast and goes far; a heavy one is slow and decays close. The lifetime is a free parameter of the model, quoted as \( c\tau \).</p>
</div>
<div class="lab" id="flight-lab">
  <h4>Where does the S decay?</h4>
  <div class="controls">
    <label>\( m_S \) <input type="range" min="10" max="60" step="1" value="15" aria-label="S mass in GeV"> <output class="ms"></output></label>
    <label>\( c\tau \) <input type="range" min="-1" max="3" step="0.05" value="1" aria-label="c tau, log scale"> <output class="ct"></output></label>
  </div>
  <svg class="fl" viewBox="0 0 640 240" role="img" aria-label="Fraction of S particles that fly further than each distance" style="width:100%;height:auto"></svg>
  <p class="rr" aria-live="polite"></p>
</div>
<p class="small muted">The Higgs is taken at rest and the S perpendicular to the beam; in real events the Higgs recoils against the W, which boosts the S a little more. The layers drawn are those of a CMS-like detector: the beam pipe and the four layers of the pixel tracker${cite("cms2008")}.</p>

<h3 id="hadronize">4. b quarks become B hadrons</h3>
<div class="prose">
  <p>Each S decays to \( b\bar b \). The quarks radiate gluons (the <b>parton shower</b>), and within about \( 10^{-23} \) s the color field between them breaks into quark–antiquark pairs, which bind into hadrons (the <b>Lund string</b> model${cite("andersson1983")}). Each b ends up in exactly one B hadron, which keeps most of the b's momentum, typically 70 to 80%. The rest of the energy becomes light hadrons, mostly pions, made at the S decay point.</p>
  <p>How far apart the two b's go depends on how fast the S was moving, roughly \( \Delta R \approx 2 m_S / p_T \) for a fast S. A light, fast S gives two b's inside one jet-sized cone; a heavy, slow one sends them in very different directions.</p>
</div>

<h3 id="cascade">5. The cascade: B → D → K, π</h3>
<div class="prose">
  <p>The B hadron flies, then decays weakly, almost always to a charm hadron, sometimes with an electron or muon and a neutrino. The charm hadron flies a shorter way and decays to kaons and pions. Excited states along the way, B*, D*, K*, ρ, decay at once and add no new decay point. A K<sub>S</sub> or Λ flies centimetres and decays to two charged tracks in a V, a <b>V0</b> in the old bubble-chamber name. What is left, π<sup>±</sup>, K<sup>±</sup>, protons, electrons and muons, crosses the whole tracker.</p>
</div>
${eq(R`\begin{gathered} S \to b\,\bar b, \qquad b \to \bar B^0 \\[4pt] \bar B^0 \to D^{*+} e^- \bar\nu_e \\[4pt] D^{*+} \to D^0 \pi^+, \qquad D^0 \to K^- \pi^+ \end{gathered}`)}

<h3 id="extras">6. Everything else in the event</h3>
<div class="prose">
  <p>The other partons in the two protons also interact softly, and the broken protons' leftovers fly forward: the <b>underlying event</b>. And each bunch crossing at the LHC holds dozens of separate proton–proton collisions, <b>pileup</b>, mostly soft ones, lined up along the beam. Only one is the collision of interest.</p>
</div>
`);

const VARIABLES = sec("variables", "Coordinates and variables", "What are p_T, η and ΔR?", R`
<div class="prose">
  <p>Collider physics uses natural units, \( \hbar = c = 1 \), so mass, energy and momentum are all in eV: “125 GeV” is \( mc^2 \). The z axis runs along the beam. The partons' momentum along z is unknown, but across it is nearly zero, so the <b>transverse</b> momentum must balance in every event.</p>
  ${table(["symbol", "means"], [
      ["\\( p_T \\)", "transverse momentum, \\( \\sqrt{p_x^2 + p_y^2} \\)"],
      ["\\( \\phi \\)", "the angle around the beam"],
      ["\\( \\eta \\)", "pseudorapidity, \\( -\\ln\\tan(\\theta/2) \\): 0 is perpendicular to the beam, 2.5 is about 9° from it"],
      ["\\( \\Delta R \\)", "\\( \\sqrt{\\Delta\\eta^2 + \\Delta\\phi^2} \\), the angular distance used for jets (a standard jet has \\( R = 0.4 \\))"],
      ["\\( d_{xy} \\)", "a track's impact parameter: how far the line misses the beam. Large means displaced"],
      ["\\( L_{xy} \\)", "a vertex's distance from the beam line, across it"],
      ["\\( p_T^{\\text{miss}} \\)", "missing transverse momentum: what is needed to balance the event, carried off by neutrinos or something new"],
  ])}
  <p>A charged particle in a magnetic field \( B \) curls on a helix of radius \( R = p_T/(0.3\,B) \) (metres, GeV, tesla). In a 3.8 T solenoid a 1 GeV track curls with a radius of about 88 cm.</p>
</div>
`);

const SIMULATION = sec("simulation", "Simulated vs reconstructed", "What is truth and what is measured?", R`
<div class="prose">
  <p>A simulated event is built in the same layers as a real one, each by a different program, and then fed through the same reconstruction as real data.</p>
  ${table(["step", "what it does", "typical tools"], [
      ["1. hard process", "the partons that collide and the heavy particles they make, from the matrix element", "POWHEG" + cite("nason2004") + ", MadGraph"],
      ["2. decays, shower, hadronization", "heavy particles decay; quarks and gluons radiate; color strings break into hadrons; short-lived hadrons decay", "Pythia" + cite("pythia2022") + ", Herwig"],
      ["3. underlying event, pileup", "soft interactions of the rest of the protons; extra collisions overlaid", "Pythia, tuned to data"],
      ["4. detector simulation", "every particle is transported through the detector material: hits, energy deposits, and decays of the longer-lived ones, K<sub>S</sub>, Λ", "Geant4" + cite("geant4") + ""],
      ["5. digitization, trigger", "the electronics' response, and the decision whether to keep the event", "experiment software"],
      ["6. reconstruction", "tracks, vertices, identified particles, jets, missing momentum, exactly as for real data", "experiment software"],
  ])}
  <p>The <b>generator record</b>, the output of steps 1 to 3, is the “truth”: every particle with its true momentum and where it was made and decayed. A generator usually decays only particles with short lifetimes (in CMS, cτ below 10 mm) and leaves the rest “stable” for Geant4. That is why a K<sub>S</sub> in the generator record has no daughters even though it decays inside the tracker. Each generator particle carries a <b>status</b>: in Pythia, 1 means final state, 2 a decayed hadron, and 21 to 29 the hard process.</p>
  <p>Reconstruction knows none of that. It sees hits and energy and infers objects from them:</p>
  ${table(["in the generator record", "what the detector reconstructs"], [
      ["W<sup>−</sup> → μ<sup>−</sup> ν̄", "an isolated muon track, plus missing transverse momentum"],
      ["H, S", "nothing directly; an S decay can appear as a displaced vertex if enough tracks come from it"],
      ["b quark", "a <b>b-jet</b>: a jet containing displaced tracks"],
      ["B hadron", "a <b>secondary vertex</b> of displaced tracks (b-tagging); the D's vertex is often merged with it"],
      ["K<sub>S</sub>, Λ", "a <b>V0</b>: two opposite tracks meeting in a V, with the right mass"],
      ["π<sup>±</sup>, K<sup>±</sup>, p", "tracks, plus calorimeter energy; particle flow calls them “charged hadrons”" + cite("cmspf2017") + ""],
      ["π<sup>0</sup> → γγ, photons", "clusters in the electromagnetic calorimeter"],
      ["neutrons, K<sub>L</sub>", "energy in the hadron calorimeter, no track"],
      ["neutrinos", "missing transverse momentum"],
      ["quarks and gluons in general", "<b>jets</b>, clustered from particles, usually with the anti-\\( k_T \\) algorithm" + cite("cacciari2008") + ""],
      ["pileup collisions", "extra primary vertices spread along the beam"],
  ])}
  <p>Linking a reconstructed object back to the generator particle that made it, <b>truth matching</b>, is how simulation tells you how well the reconstruction works. It only exists in simulation.</p>
</div>

<h3 id="detector">The detector, layer by layer</h3>
<div class="prose">
  <p>A general-purpose detector is an onion around the beam. In CMS${cite("cms2008")}, inside a 3.8 T solenoid: the beam pipe (radius about 2.2 cm), a silicon <b>pixel</b> tracker (layers at about 3, 7, 11 and 16 cm, measuring points to about 10 μm, which is what finds decay vertices), a silicon <b>strip</b> tracker out to about 1.1 m (momentum), the electromagnetic calorimeter (electrons and photons), the hadron calorimeter (hadrons, including neutral ones), and the muon chambers outside the magnet. Tracking starts mostly from pixel hits near the beam, so a particle born several centimetres out misses the first layers and is harder to reconstruct: a central difficulty for long-lived particles.</p>
</div>
`);

const CONFUSIONS = sec("confusions", "Common confusions", "Which of these do I keep mixing up?", R`
<div class="prose">
  ${table(["pair", "the difference"], [
      ["b vs B", "b is the quark, never seen alone. B is a hadron containing a b or b̄; it flies about half a millimetre."],
      ["B<sup>0</sup> vs B̄<sup>0</sup>", "B<sup>0</sup> = d b̄ contains the <i>anti</i>-b. A b quark makes a B̄<sup>0</sup> or B<sup>−</sup>."],
      ["B vs B*", "B* is an excited B; it decays at once to B γ. Only the B flies."],
      ["“Bs and Ds” vs B<sub>s</sub>, D<sub>s</sub>", "in speech, usually just plurals: B hadrons and D hadrons. Written with a subscript, the specific strange ones."],
      ["b quark vs b-jet", "the b-jet is the reconstructed spray around the B hadron."],
      ["shower vs hadronization vs fragmentation", "the shower is quarks and gluons radiating more gluons; hadronization turns them into hadrons; “fragmentation” is used for hadronization, and for the light hadrons made alongside a B."],
      ["K<sup>0</sup> vs K<sub>S</sub> vs K<sub>L</sub>", "K<sup>0</sup> is what is made; it travels as K<sub>S</sub> (2.7 cm, → ππ) or K<sub>L</sub> (15 m), half and half."],
      ["“stable” vs stable", "status 1 in a generator means not decayed by the generator. K<sub>S</sub> and Λ are status 1 but decay in the tracker."],
      ["resonance vs weakly decaying", "ρ, K*, D*, Δ decay at birth; B, D, τ, K<sub>S</sub>, Λ fly. Only the second kind makes separate vertices."],
      ["V0 vs vertex", "a V0 is a neutral particle seen through its two-track decay (K<sub>S</sub>, Λ, a photon converting to e<sup>+</sup>e<sup>−</sup>)."],
      ["prompt vs displaced", "prompt: from the collision point, within about 0.1 mm. Displaced: from a decay away from it."],
      ["\\( d_{xy} \\) vs \\( L_{xy} \\)", "\\( d_{xy} \\) is how far a <i>line</i> (a track) misses the beam; \\( L_{xy} \\) how far a <i>point</i> (a vertex) is from it."],
      ["cτ vs flight distance", "cτ is the mean at rest; the flight is βγcτ on average, and exponentially spread."],
      ["H vs S", "the Higgs is measured; the S is a hypothesis. Everything downstream of the S is ordinary physics."],
      ["e<sup>−</sup> is +11", "for leptons, the positive PDG code is the negatively charged particle."],
  ])}
</div>
${nextLinks([
    ["hadrons.html#inside", "Hadrons", "what is inside a proton"],
    ["history.html#democracy", "History", "what counts as a particle"],
    ["higgs.html", "The Higgs", "why it decays mostly to b b̄"],
    ["references.html", "References", "sources for this page"],
])}
`);

export const SECTIONS = [WORDS, FAMILIES, READING, LOOKUP, FLY, PROCESS, VARIABLES, SIMULATION, CONFUSIONS].join("\n");

//// labs

const typeset = (el: HTMLElement) => (window as any).MathJax?.typesetPromise?.([el]);

function mountLookup(root: HTMLElement): void {
    const lab = root.querySelector<HTMLElement>("#lookup-lab");
    if (!lab) return;
    const input = lab.querySelector<HTMLInputElement>("input")!, out = lab.querySelector<HTMLElement>(".lookup-out")!, rr = lab.querySelector<HTMLElement>(".rr")!;
    const kind = Observable<string>("all"), query = Observable("");
    input.addEventListener("input", () => query.value = input.value);
    lab.querySelectorAll<HTMLButtonElement>("[data-k]").forEach(b => b.addEventListener("click", () => kind.value = b.dataset.k!));
    const plain = (s: string) => s.replace(/<[^>]+>/g, "").replace(/\\\(|\\\)|\\/g, "").toLowerCase();
    // family words for a quark content, so "charm" finds the D hadrons and "bottom" the B's
    const families = (content: string) => {
        const q = content.replace(/<[^>]+>|\(.*?\)|mix|×/g, "");
        return [q.includes("b") && "bottom beauty b hadron", q.includes("c") && "charm charmed d hadron", q.includes("s") && "strange"].filter(Boolean).join(" ");
    };
    Reactor(() => {
        const k = kind.value, raw = query.value.trim(), q = raw.toLowerCase();
        lab.querySelectorAll<HTMLButtonElement>("[data-k]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.k === k)));
        // a short query is a symbol (case matters: b vs B) or the start of a PDG code; a longer one searches every column
        const symbol = (r: typeof ROWS[number]) => r[0].replace(/<[^>]+>/g, "");
        const match = (r: typeof ROWS[number]) => !q || (raw.length <= 2
            ? symbol(r).split(/[\s,/]+/).some(w => w.startsWith(raw)) || r[4].split(/[\s,/]+/).some(c => c.replace("−", "-").startsWith(raw))
            : r.some(c => plain(c).includes(q)) || families(r[3]).includes(q));
        const rows = ROWS.filter(r => (k === "all" || r[2] === k) && match(r));
        out.innerHTML = `<table class="tbl" style="min-width:760px"><thead><tr><th>symbol</th><th>say it</th><th>kind</th><th>quarks</th><th>PDG id</th><th>fate</th><th>cτ, or what happens</th></tr></thead><tbody>${rows.map(r => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2] === "object" ? "reconstructed" : r[2]}</td><td>${r[3]}</td><td class="num">${r[4]}</td><td>${FL_LABEL[r[5]]}</td><td>${r[6]}</td></tr>`).join("")}</tbody></table>`;
        rr.textContent = rows.length ? `${rows.length} of ${ROWS.length} names` : "No match. Try a letter like B, a word like charm, or a code like 421.";
        typeset(out);
    });
}

// the name builder: quark × antiquark × spin → name and fate
const QCH: Record<string, number> = { u: 2 / 3, d: -1 / 3, s: -1 / 3, c: 2 / 3, b: -1 / 3 };
const MESON: Record<string, [string, string, string]> = {
    // key quark+antiquark: [spin 0 name, spin 0 fate, spin 1 name]
    ud: ["π<sup>+</sup>", "track: cτ = 7.80 m", "ρ<sup>+</sup>"], du: ["π<sup>−</sup>", "track: cτ = 7.80 m", "ρ<sup>−</sup>"],
    us: ["K<sup>+</sup>", "track: cτ = 3.71 m", "K*<sup>+</sup>"], su: ["K<sup>−</sup>", "track: cτ = 3.71 m", "K*<sup>−</sup>"],
    ds: ["K<sup>0</sup>", "travels as K<sub>S</sub> (cτ = 2.68 cm) or K<sub>L</sub> (15.3 m)", "K*<sup>0</sup>"], sd: ["K̄<sup>0</sup>", "travels as K<sub>S</sub> (cτ = 2.68 cm) or K<sub>L</sub> (15.3 m)", "K̄*<sup>0</sup>"],
    cu: ["D<sup>0</sup>", "flies: cτ = 123 μm", "D*<sup>0</sup>"], uc: ["D̄<sup>0</sup>", "flies: cτ = 123 μm", "D̄*<sup>0</sup>"],
    cd: ["D<sup>+</sup>", "flies: cτ = 312 μm", "D*<sup>+</sup>"], dc: ["D<sup>−</sup>", "flies: cτ = 312 μm", "D*<sup>−</sup>"],
    cs: ["D<sub>s</sub><sup>+</sup>", "flies: cτ = 151 μm", "D<sub>s</sub>*<sup>+</sup>"], sc: ["D<sub>s</sub><sup>−</sup>", "flies: cτ = 151 μm", "D<sub>s</sub>*<sup>−</sup>"],
    ub: ["B<sup>+</sup>", "flies: cτ = 491 μm", "B*<sup>+</sup>"], bu: ["B<sup>−</sup>", "flies: cτ = 491 μm", "B*<sup>−</sup>"],
    db: ["B<sup>0</sup>", "flies: cτ = 455 μm", "B*<sup>0</sup>"], bd: ["B̄<sup>0</sup>", "flies: cτ = 455 μm", "B̄*<sup>0</sup>"],
    sb: ["B<sub>s</sub><sup>0</sup>", "flies: cτ = 455 μm", "B<sub>s</sub>*<sup>0</sup>"], bs: ["B̄<sub>s</sub><sup>0</sup>", "flies: cτ = 455 μm", "B̄<sub>s</sub>*<sup>0</sup>"],
    cb: ["B<sub>c</sub><sup>+</sup>", "flies: cτ = 153 μm", "B<sub>c</sub>*<sup>+</sup>"], bc: ["B<sub>c</sub><sup>−</sup>", "flies: cτ = 153 μm", "B<sub>c</sub>*<sup>−</sup>"],
    uu: ["π<sup>0</sup>, η, η′ (mixed with d d̄, s s̄)", "decays at once (π<sup>0</sup>: cτ = 25 nm, → γγ)", "ρ<sup>0</sup>, ω (mixed with d d̄)"],
    dd: ["π<sup>0</sup>, η, η′ (mixed with u ū, s s̄)", "decays at once (π<sup>0</sup>: cτ = 25 nm, → γγ)", "ρ<sup>0</sup>, ω (mixed with u ū)"],
    ss: ["η, η′ (mixed with u ū, d d̄)", "decays at once", "φ"],
    cc: ["η<sub>c</sub>", "decays at once (charmonium)", "J/ψ"], bb: ["η<sub>b</sub>", "decays at once (bottomonium)", "Υ(1S)"],
};
const FAMILY = (q: string, a: string) => {
    const has = (f: string) => q === f || a === f;
    return has("b") ? "bottom (B) family" : has("c") ? "charm (D) family" : has("s") ? "strange (K) family" : "light family";
};
const bar = (f: string) => ({ u: "ū", d: "d̄", s: "s̄", c: "c̄", b: "b̄" } as Record<string, string>)[f];

function mountBuilder(root: HTMLElement): void {
    const lab = root.querySelector<HTMLElement>("#name-lab");
    if (!lab) return;
    const out = lab.querySelector<HTMLElement>(".nm-out")!;
    const q = Observable("b"), a = Observable("d"), j = Observable("0");
    lab.querySelectorAll<HTMLButtonElement>("[data-q]").forEach(b => b.addEventListener("click", () => q.value = b.dataset.q!));
    lab.querySelectorAll<HTMLButtonElement>("[data-a]").forEach(b => b.addEventListener("click", () => a.value = b.dataset.a!));
    lab.querySelectorAll<HTMLButtonElement>("[data-j]").forEach(b => b.addEventListener("click", () => j.value = b.dataset.j!));
    Reactor(() => {
        const qq = q.value, aa = a.value, jj = j.value;
        lab.querySelectorAll<HTMLButtonElement>("[data-q]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.q === qq)));
        lab.querySelectorAll<HTMLButtonElement>("[data-a]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.a === aa)));
        lab.querySelectorAll<HTMLButtonElement>("[data-j]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.j === jj)));
        const m = MESON[qq + aa], ch = QCH[qq] - QCH[aa];
        const chS = Math.abs(ch) < 1e-9 ? "0" : ch > 0 ? "+1" : "−1";
        const frac = (x: number) => (x > 0 ? "+" : "−") + (Math.abs(x) > 0.5 ? "2/3" : "1/3");
        const name = jj === "0" ? m[0] : m[2];
        const fate = jj === "0" ? m[1] : (qq === aa ? "decays at once (strong or electromagnetic)" : "decays at once, to the spin-0 meson plus a pion or photon");
        out.innerHTML = `<p style="font-size:34px;margin:6px 0 2px"><b>${name}</b></p>
          <p style="margin:0">${qq} ${bar(aa)}: charge ${frac(QCH[qq])} ${frac(-QCH[aa])} = <b>${chS}</b>. A meson of the ${FAMILY(qq, aa)}, spin ${jj}. <b>${fate[0].toUpperCase() + fate.slice(1)}</b>.</p>`;
    });
}

// the flight lab
function mountFlight(root: HTMLElement): void {
    const lab = root.querySelector<HTMLElement>("#flight-lab");
    if (!lab) return;
    const [sm, sc] = [...lab.querySelectorAll<HTMLInputElement>("input")];
    const outM = lab.querySelector<HTMLElement>(".ms")!, outC = lab.querySelector<HTMLElement>(".ct")!, rr = lab.querySelector<HTMLElement>(".rr")!, svg = lab.querySelector<SVGSVGElement>(".fl")!;
    const mS = Observable(Number(sm.value)), lgct = Observable(Number(sc.value));
    sm.addEventListener("input", () => mS.value = Number(sm.value));
    sc.addEventListener("input", () => lgct.value = Number(sc.value));
    const MH = 125.2;
    // distances in cm on a log axis from 10 μm to 10 m
    const X0 = 48, X1 = 624, Y0 = 14, Y1 = 196, LG0 = -3, LG1 = 3;
    const xOf = (cm: number) => X0 + (Math.log10(cm) - LG0) / (LG1 - LG0) * (X1 - X0), yOf = (p: number) => Y1 - p * (Y1 - Y0);
    const LAYERS: [number, string][] = [[2.2, "beam pipe"], [2.9, ""], [6.8, ""], [10.9, ""], [16, "pixel layers"]];
    const fmtL = (cm: number) => cm >= 100 ? `${(cm / 100).toPrecision(2)} m` : cm >= 1 ? `${cm.toPrecision(2)} cm` : cm >= 0.1 ? `${(cm * 10).toPrecision(2)} mm` : `${Math.round(cm * 1e4)} μm`;
    Reactor(() => {
        const m = mS.value, ct = 10 ** lgct.value / 10; // ct slider in log10(mm) → cm
        const p = Math.sqrt(MH * MH / 4 - m * m), bg = p / m, L = bg * ct;
        outM.textContent = `${m} GeV`;
        outC.textContent = fmtL(ct);
        let g = "";
        for (let lg = LG0; lg <= LG1; lg++) g += `<line x1="${xOf(10 ** lg)}" y1="${Y0}" x2="${xOf(10 ** lg)}" y2="${Y1}" style="stroke:var(--line)"/><text x="${xOf(10 ** lg)}" y="${Y1 + 17}" text-anchor="middle" class="faint" style="font-size:13px">${fmtL(10 ** lg)}</text>`;
        for (const v of [0, 0.5, 1]) g += `<text x="${X0 - 6}" y="${yOf(v) + 4}" text-anchor="end" class="faint" style="font-size:13px">${v * 100}%</text>`;
        for (const [r, name] of LAYERS) {
            g += `<line x1="${xOf(r)}" y1="${Y0}" x2="${xOf(r)}" y2="${Y1}" style="stroke:var(--cyan);stroke-width:1.4;opacity:.75"/>`;
            if (name) g += `<text x="${xOf(r) + (name === "beam pipe" ? -4 : 4)}" y="${Y0 + 12}" text-anchor="${name === "beam pipe" ? "end" : "start"}" style="font-size:13px;fill:var(--cyan)">${name}</text>`;
        }
        const pts: string[] = [];
        for (let k = 0; k <= 200; k++) { const lg = LG0 + (LG1 - LG0) * k / 200, x = 10 ** lg; pts.push(`${xOf(x).toFixed(1)},${yOf(Math.exp(-x / L)).toFixed(1)}`); }
        g += `<polyline points="${pts.join(" ")}" style="fill:none;stroke:var(--yellow);stroke-width:2.6"/>`;
        const med = Math.LN2 * L;
        if (med > 10 ** LG0 && med < 10 ** LG1) g += `<circle cx="${xOf(med)}" cy="${yOf(0.5)}" r="5" style="fill:var(--yellow)"/><text x="${xOf(med) - 10}" y="${yOf(0.5) + 22}" text-anchor="end" style="font-size:14px;paint-order:stroke;stroke:var(--bg-2);stroke-width:5px">median ${fmtL(med)}</text>`;
        g += `<text x="${X1}" y="${Y1 + 36}" text-anchor="end" class="mut" style="font-size:14px">distance flown before decaying</text>`;
        g += `<text x="${X0 + 6}" y="${Y1 - 8}" class="mut" style="font-size:13px">share of S still undecayed</text>`;
        svg.innerHTML = g;
        const beyond = (x: number) => Math.exp(-x / L);
        const dR = 2 * m / p;
        rr.innerHTML = `Each S has \\( p^* = ${p.toFixed(1)} \\) GeV and \\( \\beta\\gamma = ${bg.toFixed(2)} \\), so on average it flies ${fmtL(L)} (median ${fmtL(med)}). ` +
            `${Math.round((1 - beyond(2.2)) * 100)}% decay inside the beam pipe, ${Math.round(beyond(16) * 100)}% beyond the last pixel layer, ${Math.round(beyond(110) * 100)}% beyond the tracker. ` +
            (dR < 1.2 ? `The two b's are close, \\( \\Delta R \\approx ${dR.toFixed(1)} \\): one narrow spray.` : `The S is slow, so its two b's go in quite different directions: two separate sprays.`);
        typeset(rr);
    });
}

export function mount(root: HTMLElement): void {
    mountLookup(root);
    mountBuilder(root);
    mountFlight(root);
}
