// forces.ts: the forces, their carriers, ranges and strengths, the units
// physicists measure them in, and what each one conserves.
//
// One lab: the range of a force from the mass of its carrier (Yukawa).

import { Observable, Reactor } from "../../../../core/index";
import { cite, eq, idea, nextLinks, nobel, quote, table } from "../../shared/content.ts";

const sec = (id: string, title: string, thought: string, body: string) => String.raw`
<section class="sec" id="${id}" data-title="${title}" data-thought="${thought}">
  <header><h2>${title}</h2></header>
  ${body}
</section>`;

export const HERO = String.raw`
<header class="pp-hero">
  <p class="pp-kicker">Forces</p>
  <h1>How particles push and pull</h1>
  <p class="pp-lede">In quantum field theory a force is an exchange: two particles trade a third, the carrier. The carrier's mass sets how far the force reaches, its coupling sets how strong it is, and the charge it responds to sets who feels it.</p>
</header>`;

const UNITS = sec("units", "Units and scales", "What is an electron volt, and why GeV?", String.raw`
<div class="prose">
  <p>Particle physicists measure everything in energy. One <b>electron volt</b> is the energy an electron gains crossing one volt${cite("codata2018")}:</p>
</div>
${eq(String.raw`1\ \text{eV} = 1.602\,176\,634 \times 10^{-19}\ \text{J}`)}
<div class="prose">
  <p>Masses become energies through \( E = mc^2 \), momenta through \( E = pc \), and lengths and times through \( \hbar \). Setting \( \hbar = c = 1 \) (“natural units”) leaves one unit for everything. The conversions you need:</p>
</div>
${table(["quantity", "in natural units", "back to SI"], [
        ["mass", "\\( m \\) in GeV", "\\( 1\\ \\text{GeV}/c^2 = 1.783 \\times 10^{-27}\\ \\text{kg} \\)"],
        ["length", "\\( 1/E \\)", "\\( \\hbar c = 197.327\\ \\text{MeV fm} \\)"],
        ["time", "\\( 1/E \\)", "\\( \\hbar = 6.582 \\times 10^{-25}\\ \\text{GeV s} \\)"],
        ["cross-section", "\\( 1/E^2 \\)", "\\( 1\\ \\text{GeV}^{-2} = 0.3894\\ \\text{mb} \\)"],
    ])}
<div class="prose">
  <p>So a proton (938 MeV) is about \( 1\ \text{GeV} \), its size about \( 1\ \text{fm} \approx 1/(0.2\ \text{GeV}) \), and probing distances of \( 10^{-18} \) m needs collisions of about 200 GeV. Smaller means higher energy; that is why particle physics is high-energy physics.</p>
</div>
`);

const CARRIERS = sec("carriers", "Four forces, their carriers", "Who carries what?", String.raw`
${table(["force", "carrier", "spin", "mass", "acts on", "range"], [
        ["strong", "8 gluons", "1", "0", "color", "≈ 1 fm (confined)"],
        ["electromagnetic", "photon", "1", "0", "electric charge", "infinite"],
        ["weak", "W⁺, W⁻, Z⁰", "1", "80.37, 91.19 GeV", "weak isospin (all fermions)", "≈ 10⁻¹⁸ m"],
        ["gravity", "graviton?", "2", "0", "energy", "infinite"],
    ])}
<div class="prose">
  <p>Every carrier of the three Standard Model forces has spin 1; they are <b>gauge bosons</b>, one for each independent symmetry of the theory (<a href="hadrons.html#gluons">why eight gluons</a>). Gravity would need a spin-2 carrier, which is one reason it does not fit (<a href="beyond.html#gravity">beyond</a>).</p>
</div>
`);

const RANGE = sec("range", "Range from mass", "Why are some forces short-ranged?", String.raw`
<div class="prose">
  <p>To exchange a carrier of mass \( m \), the energy \( mc^2 \) has to be borrowed, which the uncertainty principle allows for a time of about \( \hbar/(mc^2) \). In that time the carrier gets no farther than</p>
</div>
${eq(String.raw`R \approx \frac{\hbar}{mc} = \frac{197.3\ \text{MeV fm}}{mc^2}`)}
<div class="prose">
  <p>and the force between two charges, instead of Coulomb's \( 1/r \), falls off as Yukawa's \( e^{-r/R}/r \) (<a href="history.html#yukawa">history</a>). A massless carrier, the photon, gives infinite range.</p>
</div>
<div class="lab" id="range-lab">
  <h4>Carrier mass and range</h4>
  <div class="controls">
    <label>mass <input type="range" min="-1" max="5.2" step="0.01" value="2.146" aria-label="carrier mass (log scale)"> <output class="m"></output></label>
    <span class="seg" role="group" aria-label="Carriers"><button type="button" data-m="139.57">pion</button><button type="button" data-m="80369">W</button><button type="button" data-m="91188">Z</button><button type="button" data-m="0.511">electron mass</button></span>
  </div>
  <p class="rr" aria-live="polite"></p>
  <svg class="rl" viewBox="0 0 600 80" aria-hidden="true"></svg>
</div>
`);

const STRENGTH = sec("strength", "How strong", "How do the strengths compare?", String.raw`
<div class="prose">
  <p>Each force has a dimensionless coupling, compared here at the scale of a proton${cite("pdg2024")}:</p>
</div>
${table(["force", "coupling", "roughly"], [
        ["strong", "\\( \\alpha_s \\)", "≈ 1 at 1 fm; 0.118 at 91 GeV"],
        ["electromagnetic", "\\( \\alpha = \\dfrac{e^2}{4\\pi\\varepsilon_0 \\hbar c} \\)", "1/137.036"],
        ["weak", "\\( G_F\\, m_p^2 \\)", "1.0 × 10⁻⁵"],
        ["gravity", "\\( G m_p^2 / \\hbar c \\)", "5.9 × 10⁻³⁹"],
    ])}
${idea("Couplings run", `<p>These numbers depend on the energy at which you look. Virtual pairs screen electric charge, so \\( \\alpha \\) grows to about 1/128 at the Z mass; gluons anti-screen color, so \\( \\alpha_s \\) shrinks at high energy (<a href="history.html#freedom">asymptotic freedom</a>). Extrapolated, the three nearly meet near \\( 10^{15} \\)–\\( 10^{16} \\) GeV: the hint behind <a href="beyond.html#unification">grand unification</a>.</p>`)}
`);

const STRONG = sec("strong", "The strong force", "What does the strong force do?", String.raw`
<div class="prose">
  <p>Gluons couple to color; quarks carry it, and so do gluons themselves. The basic vertex is a quark emitting a gluon and changing color; because gluons carry color, there are also vertices where three or four gluons meet. That self-coupling makes the force grow with distance and <a href="hadrons.html#confinement">confines</a> quarks in hadrons. What leaks out between colorless nucleons is the <a href="hadrons.html#residual">nuclear force</a>.</p>
</div>
${nobel(2004, "David J. Gross, H. David Politzer and Frank Wilczek", "for the discovery of asymptotic freedom in the theory of the strong interaction")}
`);

const EM = sec("em", "Electromagnetism", "How does light make a force?", String.raw`
<div class="prose">
  <p>Quantum electrodynamics has one vertex: a charged particle emits or absorbs a photon, with amplitude proportional to its charge, \( \sqrt{\alpha} \). Everything else is built from it. Two electrons repel by trading a photon; an electron and a positron annihilate into two photons. Because \( \alpha \) is small, each extra vertex costs a factor of about 1/137 and the series converges fast: QED's prediction of the electron's magnetic moment matches experiment to about a part in a trillion (<a href="spin.html#magnetic">spin</a>).</p>
</div>
${nobel(1965, "Sin-Itiro Tomonaga, Julian Schwinger and Richard P. Feynman", "for their fundamental work in quantum electrodynamics, with deep-ploughing consequences for the physics of elementary particles")}
`);

const WEAK = sec("weak", "The weak force", "Why is the weak force special?", String.raw`
<div class="prose">
  <p>It is the only force that changes one kind of particle into another. In beta decay a down quark becomes an up quark by emitting a \( W^- \), which becomes an electron and an antineutrino:</p>
</div>
${eq(String.raw`\begin{gathered} d \to u + W^- \to u + e^- + \bar\nu_e \\[4pt] \text{so}\quad n\,(udd) \to p\,(uud) + e^- + \bar\nu_e \end{gathered}`)}
<div class="prose">
  <p>It is weak only because the W is heavy: at energies far below 80 GeV the exchange is suppressed by \( 1/M_W^2 \), which is why Fermi could treat it as a contact force with strength \( G_F \). It acts only on left-handed particles (and right-handed antiparticles), so it tells left from right (<a href="history.html#parity">parity</a>). The W can change quark flavor across generations, with probabilities set by the CKM matrix; a small complex phase in that matrix lets it treat matter and antimatter slightly differently.</p>
</div>
${table(["decay", "force", "lifetime"], [
        ["Δ⁺⁺ → p π⁺", "strong", "5.6 × 10⁻²⁴ s"],
        ["π⁰ → γ γ", "electromagnetic", "8.4 × 10⁻¹⁷ s"],
        ["π⁺ → μ⁺ ν<sub>μ</sub>", "weak", "2.6 × 10⁻⁸ s"],
        ["n → p e⁻ ν̄<sub>e</sub>", "weak", "879 s"],
    ], [2])}
<p class="small muted">Lifetimes from the Particle Data Group${cite("pdg2024")}. The force responsible shows in the lifetime: strong decays are over in the time light crosses a proton.</p>
`);

const EW = sec("electroweak", "Electroweak unification", "Are electromagnetism and the weak force one thing?", String.raw`
<div class="prose">
  <p>Yes, above about 100 GeV. Glashow, Weinberg and Salam described both with one gauge theory, SU(2) × U(1), with four massless carriers${cite("glashow1961", "weinberg1967", "salam1968")}. The <a href="higgs.html">Higgs field</a> breaks the symmetry: three carriers mix and become the massive \( W^\pm \) and \( Z \), and one combination stays massless, the photon. The mixing angle ties the masses and couplings together:</p>
</div>
${eq(String.raw`\begin{gathered} e = g \sin\theta_W, \qquad \frac{M_W}{M_Z} = \cos\theta_W, \\[4pt] \sin^2\theta_W = 1 - \frac{M_W^2}{M_Z^2} \approx 0.223 \end{gathered}`)}
${quote("The Standard Model explains how the basic building blocks of matter interact, governed by four fundamental forces.", "CERN", "cernSM")}
${nobel(1979, "Sheldon Glashow, Abdus Salam and Steven Weinberg", "for their contributions to the theory of the unified weak and electromagnetic interaction between elementary particles, including, inter alia, the prediction of the weak neutral current")}
`);

const CONS = sec("conservation", "What is conserved", "What can never change?", String.raw`
${table(["quantity", "strong", "electromagnetic", "weak"], [
        ["energy, momentum, angular momentum", "✓", "✓", "✓"],
        ["electric charge, color", "✓", "✓", "✓"],
        ["baryon number (quarks − antiquarks)/3", "✓", "✓", "✓"],
        ["lepton number, each flavor", "✓", "✓", "✓ (but neutrinos oscillate)"],
        ["quark flavor (strangeness, charm, ...)", "✓", "✓", "✗"],
        ["parity P, charge conjugation C", "✓", "✓", "✗"],
        ["CP", "✓", "✓", "✗ (slightly)"],
        ["CPT", "✓", "✓", "✓"],
    ])}
<div class="prose">
  <p>Every exact conservation law comes from a symmetry (Noether's theorem): energy from time translation, charge from the gauge symmetry of electromagnetism. Baryon and lepton number are “accidental”: nothing in the theory demands them, and <a href="beyond.html#proton">grand unified theories</a> predict that protons decay.</p>
</div>
${nextLinks([
        ["hadrons.html", "Hadrons and color", "the strong force at work"],
        ["higgs.html", "The Higgs", "how the W and Z got heavy"],
        ["leptons.html", "Leptons and neutrinos", "the weak force's favorite particles"],
        ["references.html", "References", "sources for this page"],
    ])}
`);

export const SECTIONS = [UNITS, CARRIERS, RANGE, STRENGTH, STRONG, EM, WEAK, EW, CONS].join("\n");

export function mount(root: HTMLElement): void {
    const lab = root.querySelector<HTMLElement>("#range-lab");
    if (!lab) return;
    const slider = lab.querySelector<HTMLInputElement>("input")!;
    const log_m = Observable(Number(slider.value)); // log10 of the mass in MeV
    slider.addEventListener("input", () => log_m.value = Number(slider.value));
    lab.querySelectorAll<HTMLButtonElement>("[data-m]").forEach(b => b.addEventListener("click", () => {
        log_m.value = Math.log10(Number(b.dataset.m)); slider.value = String(log_m.value);
    }));
    const out = lab.querySelector<HTMLElement>(".m")!, rr = lab.querySelector<HTMLElement>(".rr")!, svg = lab.querySelector<SVGSVGElement>(".rl")!;
    const fmtM = (m: number) => m >= 1000 ? `${(m / 1000).toPrecision(3)} GeV` : m >= 1 ? `${m.toPrecision(3)} MeV` : `${(m * 1000).toPrecision(3)} keV`;
    const fmtR = (fm: number) => fm >= 1e5 ? `${(fm * 1e-15).toExponential(1)} m` : fm >= 0.01 ? `${fm.toPrecision(3)} fm` : `${(fm * 1e-15).toExponential(1)} m`;
    Reactor(() => {
        const m = 10 ** log_m.value, R = 197.327 / m;
        out.textContent = fmtM(m);
        lab.querySelectorAll<HTMLButtonElement>("[data-m]").forEach(b => b.setAttribute("aria-pressed", String(Math.abs(Math.log10(Number(b.dataset.m)) - log_m.value) < 0.005)));
        rr.innerHTML = `Range \\(\\hbar/(mc)\\) ≈ <b>${fmtR(R)}</b>. ${R > 1e4 ? "Larger than an atom's nucleus by far." : R > 0.5 ? "About the size of a nucleus: nuclear-force territory." : R > 0.01 ? "Deep inside a proton." : "A thousandth of a proton or less: the weak force's reach."}`;
        // the potential e^{-r/R}/r, drawn over 0..3 fm
        const pts: string[] = [];
        for (let i = 1; i <= 120; i++) { const r = 3 * i / 120, v = Math.exp(-r / R) / r; pts.push(`${(20 + r / 3 * 560).toFixed(1)},${(70 - Math.min(60, v * 18)).toFixed(1)}`); }
        svg.innerHTML = `<line x1="20" y1="70" x2="580" y2="70" style="stroke:var(--tx-3)"/><polyline points="${pts.join(" ")}" style="fill:none;stroke:var(--red);stroke-width:2.4"/>
          ${[0, 1, 2, 3].map(r => `<text x="${20 + r / 3 * 560}" y="80" text-anchor="middle" style="font-size:10px;fill:var(--tx-3)">${r} fm</text>`).join("")}`;
        (window as any).MathJax?.typesetPromise?.([rr]);
    });
}
