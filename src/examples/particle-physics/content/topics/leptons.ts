// leptons.ts: the six leptons, what they conserve, why there are three
// generations, handedness, and neutrinos: oscillation, mass, and where they
// come from.
//
// One lab: neutrino oscillation, survival probability against L/E.

import { Observable, Reactor } from "../../../../core/index";
import { cite, eq, idea, nextLinks, nobel, photo, quote, table } from "../../shared/content.ts";

const R = String.raw;
const sec = (id: string, title: string, thought: string, body: string) => R`
<section class="sec" id="${id}" data-title="${title}" data-thought="${thought}">
  <header><h2>${title}</h2></header>
  ${body}
</section>`;

export const HERO = R`
<header class="pp-hero">
  <p class="pp-kicker">Leptons and neutrinos</p>
  <h1>The particles that ignore the strong force</h1>
  <p class="pp-lede">Six leptons: the electron, the muon and the tau, each with a neutrino. They feel the weak force, the charged ones feel electromagnetism, and none of them carries color. The neutrinos, which feel only the weak force, gave the Standard Model its first crack.</p>
</header>`;

const FAMILY = sec("family", "Six leptons", "Who are the leptons?", R`
${table(["generation", "charged lepton", "mass", "lifetime", "neutrino", "mass"], [
    ["I", "electron \\( e^- \\)", "0.511 MeV", "stable", "\\( \\nu_e \\)", "&lt; 0.45 eV"],
    ["II", "muon \\( \\mu^- \\)", "105.66 MeV", "2.197 μs", "\\( \\nu_\\mu \\)", "&lt; 0.45 eV"],
    ["III", "tau \\( \\tau^- \\)", "1776.9 MeV", "0.290 ps", "\\( \\nu_\\tau \\)", "&lt; 0.45 eV"],
], [2, 3, 5])}
<p class="small muted">Masses and lifetimes from the Particle Data Group${cite("pdg2024")}. The neutrinos mix, so each flavor has no single mass; the bound is KATRIN's, for the mass that shows up in tritium beta decay${cite("katrin2025")}, and it applies to all three once oscillations are taken into account.</p>
<div class="prose">
  <p>The name is Greek, <i>leptós</i>, small, from the days when the electron was the lightest thing known. The tau is now heavier than a proton. What makes a lepton is not mass but what it ignores: no color, so no strong force, so leptons are never bound into hadrons. The muon and tau are heavy copies of the electron, with the same charge and spin, identical in every interaction but mass. Isidor Rabi's “who ordered that?” is <a href="history.html#muon">on the history page</a>.</p>
  <p>Each has an antiparticle: the positron \( e^+ \), \( \mu^+ \), \( \tau^+ \), and three antineutrinos \( \bar\nu \).</p>
</div>
`);

const NUMBER = sec("number", "Lepton number", "What does a lepton conserve?", R`
<div class="prose">
  <p>Count leptons as +1 and antileptons as −1, separately for each generation: \( L_e \), \( L_\mu \), \( L_\tau \). Every reaction ever seen in the Standard Model conserves them, which is why the neutrinos come out as they do:</p>
</div>
${eq(R`\begin{gathered} \mu^- \to e^- + \bar\nu_e + \nu_\mu \\[4pt] \begin{array}{l} L_\mu: \ 1 \to 0 + 0 + 1 \\ L_e: \ 0 \to 1 - 1 + 0 \end{array} \end{gathered}`)}
${table(["reaction", "\\( L_e \\)", "\\( L_\\mu \\)", "seen?"], [
    ["\\( n \\to p + e^- + \\bar\\nu_e \\)", "0 → 0", "0 → 0", "yes: beta decay"],
    ["\\( \\pi^+ \\to \\mu^+ + \\nu_\\mu \\)", "0 → 0", "0 → 0", "yes: 99.99%"],
    ["\\( \\mu^- \\to e^- + \\gamma \\)", "0 → 1", "1 → 0", "never: fewer than 3.1 in 10<sup>13</sup>"],
    ["\\( \\nu_\\mu + n \\to e^- + p \\)", "0 → 1", "1 → 0", "never (the 1962 two-neutrino test)"],
])}
<div class="prose">
  <p>The limit on \( \mu \to e\gamma \) is MEG and MEG II's${cite("meg2024")}; the last row is how Lederman, Schwartz and Steinberger showed there are two kinds of neutrino (<a href="history.html#numu">history</a>). But these laws are not exact. Neutrinos change flavor in flight (<a href="#oscillations">below</a>), so \( L_e \), \( L_\mu \), \( L_\tau \) are each broken, and nothing in the theory protects the total \( L \) either. It is one of the “accidental” symmetries (<a href="forces.html#conservation">forces</a>).</p>
</div>
`);

const UNIVERSAL = sec("universality", "Same force, different masses", "Does the weak force treat leptons alike?", R`
<div class="prose">
  <p>Exactly alike: the W couples to \( e\nu_e \), \( \mu\nu_\mu \) and \( \tau\nu_\tau \) with the same strength. This is <b>lepton universality</b>, and it makes predictions you can check with a pencil. A muon decays by Fermi's contact interaction (<a href="forces.html#weak">forces</a>), at a rate</p>
</div>
${eq(R`\begin{gathered} \Gamma(\mu \to e\,\bar\nu_e\,\nu_\mu) = \frac{G_F^2\, m_\mu^5}{192\,\pi^3} \\[4pt] \Rightarrow\quad \tau_\mu = 2.19\ \mu\text{s} \end{gathered}`)}
<div class="prose">
  <p>The tau decays the same way, but it is heavy enough to make more than an electron: the W it emits can become \( e\bar\nu_e \), \( \mu\bar\nu_\mu \), or a quark pair \( d\bar u \) in any of <b>three colors</b>. Five equal options, so each leptonic decay should be about one fifth. The measured fractions are 17.8% and 17.4%${cite("pdg2024")}; the small shortfall is the strong force adding to the quark channel. Then the tau's lifetime follows from the muon's by the fifth power of the mass:</p>
</div>
${eq(R`\begin{gathered} \tau_\tau \approx \tau_\mu \left(\frac{m_\mu}{m_\tau}\right)^{5} \times B(\tau \to e\bar\nu\nu) \\[4pt] = 2.197\ \mu\text{s} \times 7.43 \times 10^{-7} \times 0.178 \\[4pt] = 2.91 \times 10^{-13}\ \text{s} \end{gathered}`)}
<div class="prose">
  <p>Measured: \( 2.903 \times 10^{-13} \) s. Two different particles, one coupling, and quark color counted in passing (<a href="hadrons.html#color">hadrons</a>).</p>
</div>
`);

const GENERATIONS = sec("generations", "Why three generations?", "Why are there exactly three?", R`
<div class="prose">
  <p>Nobody knows why, but we know there are no more light ones. The Z boson decays into every neutrino lighter than half its mass, and each extra kind would widen its resonance. The four LEP experiments measured the width and found${cite("lepz2006")}</p>
</div>
${eq(R`N_\nu = 2.984 \pm 0.008`)}
<div class="prose">
  <p>So a fourth generation would need a neutrino heavier than 45 GeV, 10<sup>11</sup> times heavier than the three we know, which would be strange. There is also a reason each generation must be <i>complete</i>. The theory is consistent only if certain quantum corrections (“anomalies”) cancel, and they cancel generation by generation, between quarks and leptons. One of the conditions is that the charges in a generation add to zero, counting each quark three times for its colors:</p>
</div>
${eq(R`\underbrace{(-1)}_{e} + \underbrace{0}_{\nu_e} + 3\Big(\underbrace{+\tfrac{2}{3}}_{u} + \underbrace{-\tfrac{1}{3}}_{d}\Big) = 0`)}
<div class="prose">
  <p>Leptons and quarks know about each other, and color three is part of the bookkeeping. Why there are three generations, with masses spread over a factor of \( 10^{5} \), is <a href="beyond.html#open">open</a>. Three is the smallest number that lets the weak force treat matter and antimatter differently through quark mixing${cite("km1973")}.</p>
</div>
${nobel(1988, "Leon M. Lederman, Melvin Schwartz and Jack Steinberger", "for the neutrino beam method and the demonstration of the doublet structure of the leptons through the discovery of the muon neutrino")}
${nobel(1995, "Martin L. Perl", "for the discovery of the tau lepton")}
`);

const HELICITY = sec("helicity", "Left-handed neutrinos", "Do neutrinos spin one way?", R`
<div class="prose">
  <p><b>Helicity</b> is spin measured along the direction of motion: right-handed if the particle spins like a right-handed screw as it advances, left-handed if the other way. The weak force couples only to left-handed particles and right-handed antiparticles; it is what broke parity in Wu's cobalt-60 (<a href="history.html#parity">history</a>).</p>
  <p>In 1958 Goldhaber, Grodzins and Sunyar measured the neutrino's directly, from the polarization of the gamma ray emitted after a europium-152 nucleus captured an electron, and found it left-handed${cite("goldhaber1958")}. Every neutrino seen since has been left-handed, and every antineutrino right-handed.</p>
</div>
${idea("A neutrino nobody can see", R`<p>If neutrinos have mass, they move slower than light, and you could overtake one: from your new frame it would seem to spin the other way. So a massive neutrino must have a right-handed part. A right-handed neutrino would feel no Standard Model force at all, neither weak nor electromagnetic nor strong: a “sterile” neutrino, seen only through gravity or through mixing.</p>`)}
`);

const OSC = sec("oscillations", "Neutrino oscillation", "How can a neutrino change flavor?", R`
<div class="duo">
  <div class="prose">
    <p>A neutrino is born with a flavor, \( \nu_e \), \( \nu_\mu \) or \( \nu_\tau \), fixed by the charged lepton it came with. But the states with definite mass, \( \nu_1, \nu_2, \nu_3 \), are different mixtures of the flavors. Each mass state travels with its own phase, the mixture drifts, and a neutrino born \( \nu_\mu \) can be detected as \( \nu_\tau \). For two flavors with mixing angle \( \theta \) and mass splitting \( \Delta m^2 = m_2^2 - m_1^2 \),</p>
  </div>
  ${photo("superk", "A 1:135 model of Super-Kamiokande, whose atmospheric neutrinos gave the first clear evidence in 1998.")}
</div>
${eq(R`\begin{gathered} P(\nu_\mu \to \nu_\tau) \\[2pt] = \sin^{2}(2\theta)\,\sin^{2}\!\left( 1.27\,\frac{\Delta m^{2}\,L}{E} \right) \\[4pt] \Delta m^{2} \text{ in eV}^{2},\ L \text{ in km},\ E \text{ in GeV} \end{gathered}`)}
<div class="prose">
  <p>No mass difference, no oscillation: seeing it proved that at least two neutrinos have mass. It depends only on \( L/E \), distance over energy, so experiments choose theirs. Try it:</p>
</div>
<div class="lab" id="osc-lab">
  <h4>Survival of a neutrino beam</h4>
  <div class="controls">
    <span class="seg" role="group" aria-label="Which mixing"><button type="button" data-mix="atm">atmospheric: \( \nu_\mu \to \nu_\tau \)</button><button type="button" data-mix="sol">solar/reactor: \( \bar\nu_e \to \)  other</button></span>
    <label>\( L/E \) <input type="range" min="0" max="5" step="0.01" value="2.7" aria-label="L over E, log scale"> <output class="le"></output></label>
  </div>
  <div class="controls">
    <span class="seg" role="group" aria-label="Experiments"><button type="button" data-le="20" title="atmospheric neutrinos from overhead: 20 km at 1 GeV">overhead</button><button type="button" data-le="12700" title="atmospheric neutrinos from below: 12,700 km at 1 GeV">through the Earth</button><button type="button" data-le="491" title="T2K: 295 km at 0.6 GeV">T2K</button><button type="button" data-le="45000" title="KamLAND: reactors 180 km away, 4 MeV">KamLAND</button></span>
  </div>
  <p class="rr" aria-live="polite"></p>
  <svg class="ol" viewBox="0 0 640 184" role="img" aria-label="Survival probability against L over E"></svg>
</div>
<div class="prose">
  <p>The curve is averaged over a 20% spread in energy, as real beams are: at large \( L/E \) the wiggles wash out and half the mixing is lost for good. That is what Super-Kamiokande saw: muon neutrinos from overhead arrive intact, those from the far side of the Earth arrive half gone${cite("superk1998")}. KamLAND saw the solar parameters with reactor antineutrinos, and SNO found the Sun's missing electron neutrinos arriving as the other two flavors${cite("sno2002")}.</p>
</div>
${quote("The discovery led to the far-reaching conclusion that neutrinos, which for a long time were considered massless, must have some mass, however small.", "The Royal Swedish Academy of Sciences, 2015", "nobel2015press")}
${nobel(2015, "Takaaki Kajita and Arthur B. McDonald", "for the discovery of neutrino oscillations, which shows that neutrinos have mass")}
`);

const MASS = sec("mass", "How heavy is a neutrino?", "How much do neutrinos weigh?", R`
<div class="prose">
  <p>Oscillations measure only differences of squared masses${cite("pdg2024")}:</p>
</div>
${eq(R`\begin{gathered} \Delta m^2_{21} = 7.5 \times 10^{-5}\ \text{eV}^2, \\[4pt] |\Delta m^2_{32}| = 2.5 \times 10^{-3}\ \text{eV}^2 \end{gathered}`)}
<div class="prose">
  <p>So the heaviest neutrino is at least \( \sqrt{2.5\times10^{-3}} \approx 0.05 \) eV. Whether the odd one out is heavier (“normal ordering”) or lighter (“inverted”) is not yet known. The absolute scale comes from elsewhere: KATRIN weighs the electron antineutrino from the end point of tritium's beta spectrum and finds less than 0.45 eV${cite("katrin2025")}; the cosmic microwave background, which neutrinos would blur, limits the sum of all three to about 0.12 eV${cite("planck2018")}.</p>
  <p>That is at least a million times lighter than the electron, the next lightest. The Higgs could give neutrinos mass the way it gives the electron (<a href="higgs.html#masses">Higgs</a>), but with a coupling of \( 10^{-12} \), which seems to need explaining. One explanation, the <b>seesaw</b>: if a neutrino can be its own antiparticle (a <i>Majorana</i> particle), a very heavy right-handed partner of mass \( M \) pushes the light one down to</p>
</div>
${eq(R`\begin{gathered} m_\nu \sim \frac{(y\,v)^2}{M} \qquad (v = 246\ \text{GeV}) \\[4pt] m_\nu \approx 0.05\ \text{eV} \ \text{ for } \ M \sim 10^{15}\ \text{GeV} \end{gathered}`)}
<div class="prose">
  <p>which is near the <a href="beyond.html#unification">grand unification</a> scale. If neutrinos are Majorana, certain nuclei can undergo <b>neutrinoless double beta decay</b>, \( (A, Z) \to (A, Z+2) + 2e^- \), with no neutrinos out and lepton number broken by two. Experiments in deep underground labs are looking; none has seen it.</p>
</div>
${quote("However, as it requires neutrinos to be massless, the new observations had clearly showed that the Standard Model cannot be the complete theory of the fundamental constituents of the universe.", "The Royal Swedish Academy of Sciences, 2015", "nobel2015press")}
`);

const SOURCES = sec("sources", "Where neutrinos come from", "Where do neutrinos come from?", R`
${quote("After photons, the particles of light, neutrinos are the most numerous in the entire cosmos.", "The Royal Swedish Academy of Sciences, 2015", "nobel2015press")}
${table(["source", "what", "how many"], [
    ["the Big Bang", "a relic background at 1.95 K", "about 336 per cm³, everywhere"],
    ["the Sun", "\\( \\nu_e \\) from fusion, 0.1–18 MeV", "\\( 6.5 \\times 10^{10} \\) per cm² per second at Earth"],
    ["the atmosphere", "cosmic rays → pions → muons → \\( \\nu_\\mu, \\nu_e \\)", "a few per cm² per second, GeV"],
    ["reactors", "\\( \\bar\\nu_e \\) from fission products", "\\( 10^{20} \\) per second per gigawatt"],
    ["supernovae", "99% of a collapsing core's energy", "SN 1987A: about two dozen caught in 1987"],
    ["the cosmos", "accelerators we have not found", "IceCube: PeV neutrinos since 2013"],
])}
<div class="prose">
  <p>Davis's tank in the Homestake mine and Kamiokande's in Japan were the first to see the Sun's${cite("davis1968")} (<a href="history.html#neutrinos">history</a>); Kamiokande and IMB caught SN 1987A's; IceCube reported the first high-energy cosmic ones${cite("icecube2013")}. The relic neutrinos, the most numerous of all, have never been detected: at about \( 10^{-4} \) eV of energy, they barely interact with anything.</p>
</div>
${nobel(2002, "Raymond Davis Jr. and Masatoshi Koshiba", "for pioneering contributions to astrophysics, in particular for the detection of cosmic neutrinos")}
${nextLinks([
    ["higgs.html", "The Higgs", "where the electron's mass comes from"],
    ["spin.html", "Spin", "handedness and the half-integer"],
    ["beyond.html", "Beyond", "what neutrino mass might be telling us"],
    ["references.html", "References", "sources for this page"],
])}
`);

export const SECTIONS = [FAMILY, NUMBER, UNIVERSAL, GENERATIONS, HELICITY, OSC, MASS, SOURCES].join("\n");

// ── the oscillation lab

const MIX = {
    atm: { dm2: 2.5e-3, s22: 0.99, name: "νμ survival", label: "atmospheric" },
    sol: { dm2: 7.5e-5, s22: 0.85, name: "ν̄e survival", label: "solar" },
} as const;

/** survival probability at L/E (km/GeV), averaged over a spread in energy.
 *  A relative spread σ in E spreads the phase φ = 1.267 Δm² L/E by about σφ;
 *  for a Gaussian, ⟨sin²φ⟩ = ½ (1 − cos 2φ · e^(−2σ²φ²)), exact and smooth. */
function survival(le: number, dm2: number, s22: number, spread = 0.2): number {
    const phi = 1.267 * dm2 * le, sp = spread * phi;
    return 1 - s22 * 0.5 * (1 - Math.cos(2 * phi) * Math.exp(-2 * sp * sp));
}

export function mount(root: HTMLElement): void {
    const lab = root.querySelector<HTMLElement>("#osc-lab");
    if (!lab) return;
    const slider = lab.querySelector<HTMLInputElement>("input")!;
    const log_le = Observable(Number(slider.value));
    const mix = Observable<keyof typeof MIX>("atm");
    slider.addEventListener("input", () => log_le.value = Number(slider.value));
    lab.querySelectorAll<HTMLButtonElement>("[data-le]").forEach(b => b.addEventListener("click", () => {
        log_le.value = Math.log10(Number(b.dataset.le)); slider.value = String(log_le.value);
        if (Number(b.dataset.le) > 20000) mix.value = "sol"; else mix.value = "atm";
    }));
    lab.querySelectorAll<HTMLButtonElement>("[data-mix]").forEach(b => b.addEventListener("click", () => mix.value = b.dataset.mix as keyof typeof MIX));

    const out = lab.querySelector<HTMLElement>(".le")!, rr = lab.querySelector<HTMLElement>(".rr")!, svg = lab.querySelector<SVGSVGElement>(".ol")!;
    const X0 = 46, X1 = 626, Y0 = 14, Y1 = 140;
    const xOf = (lg: number) => X0 + (lg / 5) * (X1 - X0), yOf = (p: number) => Y1 - p * (Y1 - Y0);
    const curves = new Map<string, string>();
    const curve = (k: keyof typeof MIX) => {
        if (!curves.has(k)) {
            const m = MIX[k], pts: string[] = [];
            for (let i = 0; i <= 500; i++) { const lg = 5 * i / 500; pts.push(`${xOf(lg).toFixed(1)},${yOf(survival(10 ** lg, m.dm2, m.s22)).toFixed(1)}`); }
            curves.set(k, pts.join(" "));
        }
        return curves.get(k)!;
    };

    Reactor(() => {
        const lg = log_le.value, k = mix.value, m = MIX[k], le = 10 ** lg;
        const p = survival(le, m.dm2, m.s22), p0 = 1 - m.s22 * Math.sin(1.267 * m.dm2 * le) ** 2;
        out.textContent = `${le >= 100 ? Math.round(le).toLocaleString("en") : le.toPrecision(2)} km/GeV`;
        lab.querySelectorAll<HTMLButtonElement>("[data-mix]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.mix === k)));
        lab.querySelectorAll<HTMLButtonElement>("[data-le]").forEach(b => b.setAttribute("aria-pressed", String(Math.abs(Math.log10(Number(b.dataset.le)) - lg) < 0.005)));
        rr.innerHTML = `With the ${m.label} parameters (\\( \\Delta m^2 = ${k === "atm" ? "2.5 \\times 10^{-3}" : "7.5 \\times 10^{-5}"}\\ \\text{eV}^2 \\), \\( \\sin^2 2\\theta = ${m.s22} \\)): <b>${Math.round(p * 100)}%</b> of the beam arrives as it left, averaged over the energy spread (${Math.round(p0 * 100)}% at exactly one energy).`;
        const ticks = [0, 1, 2, 3, 4, 5].map(t => `<line x1="${xOf(t)}" y1="${Y1}" x2="${xOf(t)}" y2="${Y1 + 4}" style="stroke:var(--tx-3)"/><text x="${xOf(t)}" y="${Y1 + 16}" text-anchor="middle" class="faint" style="font-size:13px">${["1", "10", "100", "10³", "10⁴", "10⁵"][t]}</text>`).join("");
        const yt = [0, 0.5, 1].map(v => `<line x1="${X0}" y1="${yOf(v)}" x2="${X1}" y2="${yOf(v)}" style="stroke:var(--line)"/><text x="${X0 - 6}" y="${yOf(v) + 4}" text-anchor="end" class="faint" style="font-size:13px">${v * 100}%</text>`).join("");
        svg.innerHTML = `${yt}${ticks}
          <text x="${X1}" y="${Y1 + 40}" text-anchor="end" class="faint" style="font-size:13px">L/E (km/GeV)</text>
          <polyline points="${curve(k)}" style="fill:none;stroke:var(--${k === "atm" ? "blue" : "red"});stroke-width:2.2"/>
          <line x1="${xOf(lg)}" y1="${Y0}" x2="${xOf(lg)}" y2="${Y1}" style="stroke:var(--tx-2);stroke-dasharray:3 3"/>
          <circle cx="${xOf(lg)}" cy="${yOf(p)}" r="5" style="fill:var(--tx)"/>`;
        (window as any).MathJax?.typesetPromise?.([rr]);
    });
}
