// higgs.ts: why the Standard Model needs a Higgs field, the difference
// between the field and the boson, where mass comes from (and how much of it
// the Higgs gives), the discovery, and what is still open.
//
// One lab: the Higgs potential as the universe cools. Two drawn figures: the
// mass budget of a hydrogen atom, and the Higgs couplings against mass.

import { Observable, Reactor } from "../../../../core/index";
import { cite, eq, idea, nextLinks, nobel, photo, quote, table } from "../../shared/content.ts";

const R = String.raw;
const sec = (id: string, title: string, thought: string, body: string) => R`
<section class="sec" id="${id}" data-title="${title}" data-thought="${thought}">
  <header><h2>${title}</h2></header>
  ${body}
</section>`;

const V = 246.22; // the Higgs field's vacuum value, GeV

export const HERO = R`
<header class="pp-hero">
  <p class="pp-kicker">The Higgs</p>
  <h1>A field that is never zero</h1>
  <p class="pp-lede">Space is filled with a field whose lowest-energy value is not zero but 246 GeV. Particles that couple to it get a mass in proportion; ripples in it are the Higgs boson, found at CERN in 2012. It gives every massive elementary particle its mass, and yet only about 1% of yours.</p>
</header>`;

const PROBLEM = sec("problem", "Why the theory needs it", "Why can't particles just have mass?", R`
<div class="prose">
  <p>The forces of the Standard Model come from symmetries (<a href="forces.html#carriers">forces</a>), and those symmetries forbid two kinds of mass outright:</p>
  <ul>
    <li><b>Carrier masses.</b> A mass term for a gauge boson breaks its gauge symmetry, so the W and Z “should” be massless like the photon. They weigh 80 and 91 GeV.</li>
    <li><b>Fermion masses.</b> A mass term links a particle's left-handed part to its right-handed part. The weak force treats those differently (only left-handed electrons feel it), so they carry different charges, and a term linking them is not symmetric either.</li>
  </ul>
  <p>The way out, found in 1964 by Englert and Brout; Higgs; and Guralnik, Hagen and Kibble${cite("englert1964", "higgs1964", "guralnik1964")}: keep the laws symmetric and let the <i>vacuum</i> break the symmetry. Add a field whose state of lowest energy is not zero. The equations stay symmetric; the world we live in, sitting in one particular lowest state, does not.</p>
</div>
${quote("Stars, planets and life could only emerge because particles gained their mass from a fundamental field associated with the Higgs boson.", "CERN, “The Higgs boson”", "cernHiggs", "yellow")}
`);

const FIELD = sec("field-and-boson", "The field and the boson", "Are the Higgs field and the Higgs boson the same thing?", R`
<div class="prose">
  <p>No, and the difference is the key to the whole subject. In quantum field theory the <b>fields</b> are the basic things: each is a quantity with a value at every point in space and time. A <b>particle</b> is a ripple in a field, a smallest packet of vibration, a quantum. Photons are ripples in the electromagnetic field, electrons in the electron field, gluons in the gluon fields.</p>
</div>
${quote("In our current description of Nature, every particle is a wave in a field. The most familiar example of this is light: light is simultaneously a wave in the electromagnetic field and a stream of particles called photons.", "CERN, “The Higgs boson”", "cernHiggs", "cyan")}
<div class="prose">
  <p>A field can have a value with no particles in it at all. A fridge magnet fills the space around it with a magnetic field, but no photons stream out of it; photons are what you get when you shake the field. So there are two separate things:</p>
</div>
${table(["", "the Higgs field", "the Higgs boson"], [
    ["what it is", "a field filling all of space", "a ripple in that field"],
    ["its size", "a steady value \\( v = 246\\ \\text{GeV} \\) everywhere, even in empty space", "a particle of mass \\( 125\\ \\text{GeV} \\), lasting about \\( 10^{-22} \\) s"],
    ["what it does", "gives the W, Z, quarks and charged leptons their masses", "proves the field is there; made only in collisions"],
    ["where", "here, now, around you", "about one LHC collision in a billion"],
])}
<div class="prose">
  <p>Particles do not get their mass by bumping into Higgs <i>bosons</i>; there are essentially none around. They get it from the steady background <i>value</i> of the field, which is the same everywhere. An electron's mass is its coupling to the field times that value: \( m_e = y_e v / \sqrt{2} \). The boson is the evidence. You cannot test a field that never changes by looking at it, but you can hit it hard enough, at the LHC, to make it ring, and a ring of 125 GeV, with no charge and no spin, decaying in proportion to the masses of what it decays into, is what was seen.</p>
</div>
${quote("In the Higgs boson’s case, the field came first. The Higgs field was proposed in 1964 as a new kind of field that fills the entire Universe and gives mass to all elementary particles. The Higgs boson is a wave in that field. Its discovery confirms the existence of the Higgs field.", "CERN, “The Higgs boson”", "cernHiggs", "yellow")}
${quote("This particle originates from an invisible field that fills up all space. Even when the universe seems empty this field is there.", "The Royal Swedish Academy of Sciences, 2013", "nobel2013press", "yellow")}
`);

const POTENTIAL = sec("potential", "Why the field is not zero", "Why does the Higgs field have a value in empty space?", R`
<div class="prose">
  <p>For most fields the energy is lowest when the field is zero: empty space, no field. The Higgs field's energy is shaped like the bottom of a wine bottle, or a sombrero:</p>
</div>
${eq(R`\begin{gathered} V(\phi) = -\mu^2\,|\phi|^2 + \lambda\,|\phi|^4 \\[4pt] \text{lowest at } |\phi| = \frac{v}{\sqrt 2}, \\[4pt] v = \frac{\mu}{\sqrt{\lambda}} = 246\ \text{GeV} \end{gathered}`)}
<div class="prose">
  <p>The center, \( \phi = 0 \), is symmetric but it is a hilltop. The lowest energy is anywhere on the ring around it; the field has to settle somewhere on the ring, and wherever it settles, the symmetry is hidden. Rolling around the ring costs nothing: those directions are the ones the W⁺, W⁻ and Z absorb to become massive (their third, longitudinal, way of vibrating). Climbing the walls of the hat costs energy: that is the Higgs boson.</p>
  <p>In the hot early universe the shape was different: heat adds a term like \( +T^2|\phi|^2 \), the hat becomes a bowl, and the field sits at zero, with every particle massless. As the universe cooled through about 160 GeV, some \( 10^{-11} \) seconds after the Big Bang, the bottom rose into a hilltop and the field rolled out${cite("donofrio2016")}.</p>
</div>
<div class="lab" id="hat-lab">
  <h4>Cool the universe</h4>
  <div class="controls">
    <label>temperature <input type="range" min="0" max="300" step="1" value="0" aria-label="temperature in GeV"> <output class="t"></output></label>
    <span class="seg" role="group" aria-label="Moments"><button type="button" data-t="0">today</button><button type="button" data-t="120">cooling</button><button type="button" data-t="159">just below</button><button type="button" data-t="250">early universe</button></span>
  </div>
  <p class="rr" aria-live="polite"></p>
  <svg class="hat" viewBox="0 0 640 210" role="img" aria-label="The Higgs potential at the chosen temperature"></svg>
</div>
<p class="small muted">The drawing is a slice through the hat, with the strength of the thermal term chosen so that the field vanishes at 160 GeV. In the real Standard Model the change is a smooth crossover rather than a sharp transition${cite("donofrio2016")}.</p>
`);

// ── the couplings figure: the Higgs coupling of each fermion against its mass
const FERMIONS: [string, number, "quark" | "lepton", boolean][] = [
    ["e", 0.000511, "lepton", false], ["u", 0.00216, "quark", false], ["d", 0.0047, "quark", false],
    ["s", 0.0935, "quark", false], ["μ", 0.10566, "lepton", true], ["c", 1.273, "quark", false],
    ["τ", 1.777, "lepton", true], ["b", 4.183, "quark", true], ["t", 172.57, "quark", true],
];
function couplingsSVG(): string {
    const X0 = 60, X1 = 600, Y0 = 16, Y1 = 196;
    const xOf = (m: number) => X0 + (Math.log10(m) + 4) / 7 * (X1 - X0);     // 10⁻⁴ … 10³ GeV
    const yOf = (y: number) => Y1 - (Math.log10(y) + 6.5) / 6.7 * (Y1 - Y0); // 10⁻⁶·⁵ … 10⁰·²
    const XL: Record<number, string> = { [-4]: "10⁻⁴", [-3]: "10⁻³", [-2]: "0.01", [-1]: "0.1", 0: "1", 1: "10", 2: "100", 3: "1000" };
    const YL: Record<number, string> = { [-6]: "10⁻⁶", [-4]: "10⁻⁴", [-2]: "0.01", 0: "1" };
    const grid = Object.keys(XL).map(Number).map(k => `<line x1="${xOf(10 ** k)}" y1="${Y0}" x2="${xOf(10 ** k)}" y2="${Y1}" style="stroke:var(--line)"/><text x="${xOf(10 ** k)}" y="${Y1 + 20}" text-anchor="middle" class="faint" style="font-size:15px">${XL[k]}</text>`).join("")
        + Object.keys(YL).map(Number).map(k => `<line x1="${X0}" y1="${yOf(10 ** k)}" x2="${X1}" y2="${yOf(10 ** k)}" style="stroke:var(--line)"/><text x="${X0 - 8}" y="${yOf(10 ** k) + 5}" text-anchor="end" class="faint" style="font-size:15px">${YL[k]}</text>`).join("");
    const line = `<line x1="${xOf(1e-4)}" y1="${yOf(Math.SQRT2 * 1e-4 / V)}" x2="${xOf(1e3)}" y2="${yOf(Math.SQRT2 * 1e3 / V)}" style="stroke:var(--tx-3);stroke-dasharray:4 4"/>`;
    const pts = FERMIONS.map(([s, m, fam, seen]) => {
        const right = s === "μ" || s === "τ" || s === "b" || s === "t", x = xOf(m), y = yOf(Math.SQRT2 * m / V), col = fam === "quark" ? "var(--cyan)" : "var(--tx)";
        return `<circle cx="${x}" cy="${y}" r="7.5" style="fill:${seen ? col : "var(--bg-2)"};stroke:${col};stroke-width:2"/><text x="${right ? x + 11 : x - 11}" y="${right ? y + 18 : y - 9}" text-anchor="${right ? "start" : "end"}" style="font-size:20px;font-style:italic">${s}</text>`;
    }).join("");
    return `<svg class="diagram" viewBox="0 0 640 250" role="img" aria-label="Higgs coupling against mass for the nine charged fermions, on a straight line">
      ${grid}${line}${pts}
      <text x="${X1}" y="${Y1 + 42}" text-anchor="end" class="mut" style="font-size:16px">mass (GeV)</text>
      <text x="${X0 + 6}" y="${Y0 + 14}" class="mut" style="font-size:16px">coupling y</text>
      <text x="${xOf(0.9)}" y="${yOf(6e-5)}" class="faint" style="font-size:16px;font-style:italic">y = √2 m / v</text>
    </svg>`;
}

const MASSES = sec("masses", "Mass from a coupling", "How does a field give mass?", R`
<div class="prose">
  <p>Everything that couples to the Higgs field gets a mass equal to its coupling times \( v \). For the carriers the coupling is the weak force itself, \( g \approx 0.65 \), and the masses come out as measured:</p>
</div>
${eq(R`\begin{gathered} M_W = \frac{g\,v}{2} = \frac{0.652 \times 246.2}{2} \\[4pt] = 80.3\ \text{GeV} \\[4pt] M_Z = \frac{M_W}{\cos\theta_W} = 91.2\ \text{GeV} \\[4pt] M_\gamma = 0 \end{gathered}`)}
<div class="prose">
  <p>For quarks and charged leptons each has its own <b>Yukawa coupling</b> \( y_f \), and \( m_f = y_f\,v/\sqrt2 \). The theory does not predict the \( y_f \); they are nine numbers measured, not explained, from \( y_e = 2.9 \times 10^{-6} \) to \( y_t = 0.99 \). The Higgs boson's own mass comes from the shape of the hat: \( m_H = \sqrt{2\lambda}\, v \), so \( \lambda \approx 0.13 \).</p>
</div>
<figure class="fig">${couplingsSVG()}
  <figcaption>The coupling to the Higgs of each charged fermion, against its mass: one straight line, as the theory requires. Filled: couplings the LHC has seen directly (top, bottom, tau, and evidence for the muon); hollow: too small to measure yet. Masses from the Particle Data Group${cite("pdg2024")}.</figcaption>
</figure>
${quote("The stronger a particle interacts with the Higgs field, the heavier the particle ends up being. Photons, for example, do not interact with this field and therefore have no mass.", "CERN, “The Higgs boson”", "cernHiggs", "yellow")}
`);

// ── the mass budget of hydrogen
function budgetSVG(): string {
    // proton 938.272 = quark rest masses (≈ 9.1) + the rest; electron 0.511; binding −13.6 eV
    const W = 600, x0 = 20, total = 938.783;
    const q = 9.1 / total * W, e = Math.max(2, 0.511 / total * W);
    return `<svg class="diagram" viewBox="0 0 640 86" role="img" aria-label="The mass of a hydrogen atom: about 99% from the strong force, about 1% from the Higgs field">
      <rect x="${x0}" y="30" width="${W - q - e}" height="44" style="fill:var(--red);opacity:.85"/>
      <rect x="${x0 + W - q - e}" y="30" width="${q}" height="44" style="fill:var(--yellow)"/>
      <rect x="${x0 + W - e}" y="30" width="${e}" height="44" style="fill:var(--tx)"/>
      <text x="${x0 + 14}" y="59" style="font-size:20px;fill:var(--bg)">strong force: 929 MeV, 99%</text>
      <text x="${x0 + W}" y="20" text-anchor="end" style="font-size:18px">Higgs: ≈ 1% ↓</text>
    </svg>`;
}

const SHARE = sec("how-much", "How much of your mass is the Higgs?", "Does the Higgs give everything its mass?", R`
<div class="prose">
  <p>Both things you have heard are true, about different masses. The Higgs field gives mass to every <i>elementary</i> particle that has one (with neutrinos the open case), and without it they would all be massless. But most of the mass of <i>matter</i> is not the mass of elementary particles. A proton is two up quarks and a down quark, and their masses add to about 9 MeV of the proton's 938 (<a href="hadrons.html#mass">hadrons</a>). The rest is energy: quarks moving near the speed of light, confined by a gluon field, all counting as mass through \( E = mc^2 \).</p>
</div>
<figure class="fig">${budgetSVG()}
  <figcaption>The mass of a hydrogen atom, 938.8 MeV. Red: the energy of quark motion and the gluon field, the strong force's share. Yellow: the three quarks' own masses, about 9 MeV; black: the electron's, 0.5 MeV. Those two are the Higgs field's share. The atom's binding energy, 13.6 eV, is a hundred-millionth of the total, too small to draw.</figcaption>
</figure>
${table(["what", "its mass comes from"], [
    ["W and Z bosons", "the Higgs field, through the weak coupling \\( g \\)"],
    ["quarks, electron, muon, tau", "the Higgs field, through each one's Yukawa coupling"],
    ["the Higgs boson", "the shape of its own potential, \\( \\lambda \\)"],
    ["neutrinos", "unknown: a tiny Yukawa coupling, or a heavy partner (<a href=\"leptons.html#mass\">seesaw</a>), or both"],
    ["photon, gluons", "none: their symmetries are unbroken"],
    ["protons, neutrons", "99%: the strong force; 1%: quark masses from the Higgs"],
    ["atoms, you, planets", "almost all from nucleons, so about 99% the strong force"],
    ["dark matter", "unknown (<a href=\"beyond.html#darkmatter\">beyond</a>)"],
])}
${idea("A universe without the Higgs", R`<p>It would not be massless. Protons would still form and weigh nearly what they do, since their mass is mostly the strong force's. Strangely, the W and Z would get small masses anyway, about 30 MeV instead of 80 and 91 GeV, because the strong force's quark–antiquark condensate also breaks the electroweak symmetry${cite("quigg2009")}. What would change completely is the electron: massless, so atoms, whose size goes as \( 1/m_e \), could not form at all. The Higgs gives you 1% of your mass and 100% of your size.</p>`)}
`);

const DISCOVERY = sec("discovery", "Finding the boson", "How was the Higgs boson found?", R`
<div class="duo">
  <div class="prose">
    <p>The boson can only be made, never found lying around. At the LHC, two protons collide at 13.6 TeV; most often two gluons fuse, through a loop of top quarks, into a Higgs, which lives about \( 1.6 \times 10^{-22} \) s and decays. Its decays follow its couplings: mostly to the heaviest things it can afford${cite("pdg2024")}.</p>
    ${quote("The Higgs boson can’t be “discovered” by finding it somewhere but has to be created in a particle collision.", "CERN, “The Higgs boson”", "cernHiggs", "yellow")}
  </div>
  ${photo("cmsEvent", "A 2012 CMS candidate: a Higgs boson decaying into two Z bosons, each into a pair of muons (red tracks).")}
</div>
${table(["decay", "fraction", "why"], [
    ["\\( H \\to b\\bar b \\)", "58%", "the heaviest pair it can afford"],
    ["\\( H \\to WW^* \\)", "21%", "one W must be virtual: 2 × 80 GeV > 125 GeV"],
    ["\\( H \\to gg \\)", "8%", "through a loop of top quarks"],
    ["\\( H \\to \\tau^+\\tau^- \\)", "6.3%", "the heaviest lepton"],
    ["\\( H \\to c\\bar c \\)", "2.9%", ""],
    ["\\( H \\to ZZ^* \\)", "2.6%", "then four leptons: rare, but very clean"],
    ["\\( H \\to \\gamma\\gamma \\)", "0.23%", "through loops of W and top: the discovery channel"],
    ["\\( H \\to \\mu^+\\mu^- \\)", "0.022%", "evidence since 2020"],
], [1])}
<div class="prose">
  <p>The discovery came from the rare channels: two photons, or four leptons, are easy to measure precisely, while a pair of bottom quarks is buried in collisions that make bottom quarks anyway. On 4 July 2012 ATLAS and CMS each reported a new boson near 125 GeV at five standard deviations${cite("atlas2012", "cms2012")} (<a href="history.html#higgs">history</a>). It decays to two photons, so it has no charge and its spin is not 1; the angles of its decays showed spin zero.</p>
</div>
${quote("the Higgs boson is the only particle to have a spin of zero.", "CERN, “The Higgs boson” (of the elementary particles)", "cernHiggs", "yellow")}
${nobel(2013, "François Englert and Peter Higgs", "for the theoretical discovery of a mechanism that contributes to our understanding of the origin of mass of subatomic particles, and which recently was confirmed through the discovery of the predicted fundamental particle, by the ATLAS and CMS experiments at CERN's Large Hadron Collider")}
`);

const OPEN = sec("open", "What we still don't know", "What is left to learn about the Higgs?", R`
<div class="prose">
  <p>Every coupling measured so far is on the line (<a href="#masses">above</a>), to about 10%. The questions that are left are about the hat itself:</p>
  <ul>
    <li><b>The shape.</b> \( \lambda \) has only been inferred from \( m_H \). Measuring it directly needs pairs of Higgs bosons, \( HH \), a thousand times rarer; the High-Luminosity LHC is aimed at it.</li>
    <li><b>Why 125 GeV.</b> Quantum corrections from heavy particles should drag the Higgs mass up to the heaviest scale in nature. Something keeps it light; supersymmetry was one proposal (<a href="beyond.html#hierarchy">the hierarchy problem</a>).</li>
    <li><b>Is our vacuum the lowest?</b> With the measured Higgs and top masses, the potential may turn down again at very large \( \phi \): our vacuum would be metastable, with a lifetime vastly longer than the age of the universe.</li>
    <li><b>One Higgs, or a family?</b> Nothing requires a single one.</li>
  </ul>
</div>
${quote("Is it one-of-a-kind or is there a whole Higgs sector of particles? Does it help to explain how the universe was formed, with matter triumphing over antimatter?", "CERN, “The Higgs boson”", "cernHiggs", "yellow")}
${nextLinks([
    ["hadrons.html#mass", "Hadrons", "where the other 99% comes from"],
    ["forces.html#electroweak", "Forces", "electroweak unification"],
    ["beyond.html", "Beyond", "the hierarchy problem and more"],
    ["references.html", "References", "sources for this page"],
])}
`);

export const SECTIONS = [PROBLEM, FIELD, POTENTIAL, MASSES, SHARE, DISCOVERY, OPEN].join("\n");

// ── the lab: the potential V(φ) = a φ² + φ⁴/2 in units of today's v, a = T²/Tc² − 1

const TC = 160;

export function mount(root: HTMLElement): void {
    const lab = root.querySelector<HTMLElement>("#hat-lab");
    if (!lab) return;
    const slider = lab.querySelector<HTMLInputElement>("input")!;
    const T = Observable(Number(slider.value));
    slider.addEventListener("input", () => T.value = Number(slider.value));
    lab.querySelectorAll<HTMLButtonElement>("[data-t]").forEach(b => b.addEventListener("click", () => { T.value = Number(b.dataset.t); slider.value = b.dataset.t!; }));
    const out = lab.querySelector<HTMLElement>(".t")!, rr = lab.querySelector<HTMLElement>(".rr")!, svg = lab.querySelector<SVGSVGElement>(".hat")!;

    const X0 = 40, X1 = 600, Ymid = 120;
    const xOf = (f: number) => (X0 + X1) / 2 + f / 1.7 * (X1 - X0) / 2;
    const yOf = (v: number) => Ymid - v * 110;

    Reactor(() => {
        const t = T.value, a = (t / TC) ** 2 - 1, fmin = Math.sqrt(Math.max(0, -a));
        const Vf = (f: number) => a * f * f + f ** 4 / 2;
        out.textContent = `${t} GeV`;
        lab.querySelectorAll<HTMLButtonElement>("[data-t]").forEach(b => b.setAttribute("aria-pressed", String(Number(b.dataset.t) === t)));
        const v = V * fmin, when = t >= 1 ? ` That is about ${(0.234 / (t * 1000) ** 2).toExponential(0).replace("e", " × 10^").replace(/\^(-?\d+)/, (_, n) => `<sup>${n}</sup>`)} s after the Big Bang.` : " Today the universe is at 2.7 K, effectively zero on this scale.";
        rr.innerHTML = fmin > 0
            ? `The field settles at <b>\\( v = ${v.toFixed(0)}\\ \\text{GeV} \\)</b>, so \\( M_W = ${(80.37 * fmin).toFixed(1)}\\ \\text{GeV} \\) and the electron weighs \\( ${(0.511 * fmin).toFixed(3)}\\ \\text{MeV} \\).${when}`
            : `The bowl's lowest point is \\( \\phi = 0 \\): <b>no Higgs value, so the W, Z, quarks and leptons are all massless</b>.${when}`;
        const pts: string[] = [];
        for (let i = 0; i <= 240; i++) { const f = -1.7 + 3.4 * i / 240, y = Vf(f); if (y < 0.85) pts.push(`${xOf(f).toFixed(1)},${yOf(y).toFixed(1)}`); }
        const ym = yOf(Vf(fmin));
        svg.innerHTML = `
          <line x1="${X0}" y1="${Ymid}" x2="${X1}" y2="${Ymid}" style="stroke:var(--line)"/>
          <line x1="${xOf(0)}" y1="16" x2="${xOf(0)}" y2="200" style="stroke:var(--line)"/>
          <text x="${X1}" y="${Ymid - 8}" text-anchor="end" class="faint" style="font-size:14px">field φ</text>
          <text x="${xOf(0) + 6}" y="26" class="faint" style="font-size:14px">energy V</text>
          ${fmin > 0 ? `<ellipse cx="${xOf(0)}" cy="${ym}" rx="${xOf(fmin) - xOf(0)}" ry="9" style="fill:none;stroke:var(--yellow);stroke-width:1.5;stroke-dasharray:4 3"/>` : ""}
          <polyline points="${pts.join(" ")}" style="fill:none;stroke:var(--tx);stroke-width:2.4"/>
          <circle cx="${xOf(fmin)}" cy="${ym - 9}" r="9" style="fill:var(--red)"/>
          ${fmin > 0 ? `<text x="${(xOf(0) + xOf(fmin)) / 2}" y="${ym + 26}" text-anchor="middle" class="mut" style="font-size:14px">v</text><text x="${xOf(-fmin)}" y="${ym + 26}" text-anchor="middle" class="faint" style="font-size:13px">the ring of lowest points</text>` : ""}`;
        (window as any).MathJax?.typesetPromise?.([rr]);
    });
}
