// beyond.ts: what the Standard Model does not explain. Gravity, unification
// and proton decay, dark matter and dark energy, the missing antimatter, the
// lightness of the Higgs, and the free parameters.
//
// One lab: the three couplings run with energy; do they meet?

import { Observable, Reactor } from "../../../../core/index";
import { cite, eq, idea, nextLinks, nobel, quote, table } from "../../shared/content.ts";

const R = String.raw;
const sec = (id: string, title: string, thought: string, body: string) => R`
<section class="sec" id="${id}" data-title="${title}" data-thought="${thought}">
  <header><h2>${title}</h2></header>
  ${body}
</section>`;

export const HERO = R`
<header class="pp-hero">
  <p class="pp-kicker">Beyond the Standard Model</p>
  <h1>What the theory leaves out</h1>
  <p class="pp-lede">The Standard Model has passed every test at every collider for fifty years. It is also certainly incomplete: it has no gravity, no dark matter, not enough antimatter asymmetry, and neutrino masses it did not predict. Here is what is missing, and the best guesses.</p>
</header>`;

const MISSING = sec("missing", "Incomplete, and known to be", "What can't the Standard Model explain?", R`
${quote("The Standard Model has worked beautifully to predict what experiments have shown so far about the basic building blocks of matter, but physicists recognize that it is incomplete.", "CERN, “Supersymmetry”", "cernSusy")}
${table(["what is missing", "how we know", "see"], [
    ["gravity", "it exists; the theory has no graviton and breaks down at the Planck energy", "<a href=\"#gravity\">gravity</a>"],
    ["neutrino mass", "neutrinos oscillate", "<a href=\"leptons.html#mass\">leptons</a>"],
    ["dark matter", "galaxies rotate too fast; the cosmic microwave background", "<a href=\"#darkmatter\">dark matter</a>"],
    ["dark energy", "the expansion of the universe accelerates", "<a href=\"#darkenergy\">dark energy</a>"],
    ["the matter–antimatter imbalance", "we are here", "<a href=\"#antimatter\">antimatter</a>"],
    ["why the Higgs is light", "125 GeV, not \\( 10^{19} \\)", "<a href=\"#hierarchy\">hierarchy</a>"],
])}
`);

const GRAVITY = sec("gravity", "Gravity", "Why isn't gravity in the Standard Model?", R`
<div class="prose">
  <p>Between two protons, gravity is weaker than their electric repulsion by a factor of</p>
</div>
${eq(R`\begin{gathered} \frac{G\,m_p^2}{e^2/4\pi\varepsilon_0} \\[4pt] = \frac{6.67\times10^{-11} \times (1.67\times10^{-27})^2}{8.99\times10^{9} \times (1.60\times10^{-19})^2} \\[4pt] \approx 8 \times 10^{-37} \end{gathered}`)}
${quote("A small fridge magnet is enough to create an electromagnetic force greater than the gravitational pull exerted by planet Earth.", "CERN, “Extra dimensions, gravitons, and tiny black holes”", "cernExtraDim")}
<div class="prose">
  <p>So for particle physics, gravity can be ignored, except that it cannot be included. A quantum field theory of gravity would have a spin-2 carrier, the <b>graviton</b>, and works at low energies; but each order of the calculation grows as \( (E/E_P)^2 \), and the series fails as energies approach the Planck energy,</p>
</div>
${eq(R`E_P = \sqrt{\frac{\hbar c^5}{G}} = 1.22 \times 10^{19}\ \text{GeV}`)}
<div class="prose">
  <p>which is where the gravity of a particle becomes as strong as its other forces. Something else must take over there: string theory and loop quantum gravity are the leading candidates, and neither has a tested prediction. Gravitational <i>waves</i>, the classical version of the graviton, were detected by LIGO in 2015; a single graviton is almost certainly beyond any detector.</p>
</div>
${quote("Some theorists suggest that a particle called the “graviton” is associated with gravity in the same way as the photon is associated with the electromagnetic force.", "CERN, “Extra dimensions, gravitons, and tiny black holes”", "cernExtraDim")}
${nobel(2017, "Rainer Weiss, Barry C. Barish and Kip S. Thorne", "for decisive contributions to the LIGO detector and the observation of gravitational waves")}
`);

const UNIFY = sec("unification", "Grand unification", "Are the three forces one force?", R`
<div class="prose">
  <p>The strengths of the forces change with energy (<a href="forces.html#strength">forces</a>): the strong coupling falls, the electromagnetic one rises. Run them up by the equations of the theory, at one loop,</p>
</div>
${eq(R`\frac{1}{\alpha_i(\mu)} = \frac{1}{\alpha_i(M_Z)} - \frac{b_i}{2\pi}\,\ln\frac{\mu}{M_Z}`)}
<div class="prose">
  <p>and they approach each other near \( 10^{15} \)–\( 10^{16} \) GeV. In 1974 Georgi and Glashow proposed that above that energy there is one force, with one coupling, and quarks and leptons sit together in its multiplets${cite("georgi1974")}. That would explain a coincidence the Standard Model only accepts: the proton's charge is exactly the opposite of the electron's. Try it:</p>
</div>
<div class="lab" id="gut-lab">
  <h4>Run the couplings</h4>
  <div class="controls">
    <span class="seg" role="group" aria-label="Theory"><button type="button" data-th="sm">Standard Model</button><button type="button" data-th="susy">with supersymmetry</button></span>
    <label>superpartners at <input type="range" min="2.3" max="5" step="0.05" value="3" aria-label="superpartner mass, log scale"> <output class="ms"></output></label>
  </div>
  <svg class="gut" viewBox="0 0 640 250" role="img" aria-label="Inverse couplings against energy"></svg>
  <p class="rr" aria-live="polite"></p>
</div>
<p class="small muted">\( \alpha_1 \) is the hypercharge coupling in the normalization grand unification uses; \( \alpha_2 \), the weak; \( \alpha_3 \), the strong. Starting values at the Z mass from the Particle Data Group${cite("pdg2024")}; one-loop running only, which is enough to see the effect.</p>
<div class="prose">
  <p>In the Standard Model the lines miss: they cross in pairs at three different energies. Add supersymmetry's partner particles near a TeV and they meet at one point, about \( 10^{16} \) GeV, a striking coincidence that is one reason supersymmetry was so popular.</p>
</div>
${quote("If supersymmetric particles were included in the Standard Model, the interactions of its three forces – electromagnetism and the strong and weak nuclear forces – could have the exact same strength at very high energies, as in the early universe.", "CERN, “Supersymmetry”", "cernSusy")}
`);

const PROTON = sec("proton", "Do protons decay?", "Do protons live forever?", R`
<div class="prose">
  <p>If quarks and leptons share multiplets, the heavy carriers of the unified force can turn one into the other, and the proton can decay, most simply as</p>
</div>
${eq(R`p \to e^+ + \pi^0 \qquad (\pi^0 \to \gamma\gamma)`)}
<div class="prose">
  <p>Nothing in the Standard Model forbids this but an “accidental” conservation of baryon number (<a href="forces.html#conservation">forces</a>). Super-Kamiokande has watched about \( 10^{34} \) protons in its 50,000 tonnes of water for over two decades and seen none decay this way${cite("superkp2020")}:</p>
</div>
${eq(R`\begin{gathered} \tau(p \to e^+\pi^0) > 2.4 \times 10^{34}\ \text{years} \\[4pt] \approx 10^{24} \times \text{the age of the universe} \end{gathered}`)}
<div class="prose">
  <p>That rules out the simplest version of Georgi and Glashow's theory, which predicted about \( 10^{30} \) years; supersymmetric versions survive. Hyper-Kamiokande, eight times larger, is being built to look further.</p>
</div>
`);

const DARK = sec("darkmatter", "Dark matter", "What is dark matter?", R`
<div class="prose">
  <p>Stars at the edges of galaxies orbit as fast as those further in, which takes far more mass than the stars and gas provide; galaxy clusters bend light more than their visible matter can; and the pattern of hot and cold spots in the cosmic microwave background fixes the budget precisely${cite("planck2018")}:</p>
</div>
${table(["component", "share of the universe today"], [
    ["ordinary matter (all of the Standard Model)", "4.9%"],
    ["dark matter", "26.5%"],
    ["dark energy", "68.5%"],
], [1])}
${quote("Unlike normal matter, dark matter does not interact with the electromagnetic force. This means it does not absorb, reflect or emit light, making it extremely hard to spot.", "CERN, “Dark matter”", "cernDarkMatter")}
<div class="prose">
  <p>No Standard Model particle will do. It must be stable, so not the muon or the hadrons; neutral, so not the electron; and slow, “cold”, to let galaxies form, which rules out the neutrinos: they are too light and move too fast. Candidates:</p>
  <ul>
    <li><b>WIMPs</b>, weakly interacting massive particles, such as the lightest supersymmetric particle. Underground detectors have pushed their interaction rate down by orders of magnitude without a signal.</li>
    <li><b>Axions</b>, very light particles first proposed to solve the strong CP problem (<a href="#open">below</a>).</li>
    <li><b>Sterile neutrinos</b>, the right-handed partners of the neutrinos (<a href="leptons.html#helicity">leptons</a>).</li>
  </ul>
</div>
${quote("Dark matter seems to outweigh visible matter roughly six to one, making up about 27% of the universe.", "CERN, “Dark matter”", "cernDarkMatter")}
${nobel(2019, "James Peebles", "for theoretical discoveries in physical cosmology")}
`);

const ENERGY = sec("darkenergy", "Dark energy", "What is accelerating the universe?", R`
<div class="prose">
  <p>In 1998 two teams measuring distant supernovae found the expansion of the universe speeding up. Whatever does it behaves like an energy of empty space itself, a cosmological constant. Quantum field theory does predict a vacuum energy: every field's zero-point jiggling contributes. The crude estimate is too big by something like \( 10^{120} \), the worst prediction in physics, and nobody knows what cancels it.</p>
</div>
${quote("Dark energy makes up approximately 68% of the universe and appears to be associated with the vacuum in space.", "CERN, “Dark matter”", "cernDarkMatter")}
${nobel(2011, "Saul Perlmutter, Brian P. Schmidt and Adam G. Riess", "for the discovery of the accelerating expansion of the Universe through observations of distant supernovae")}
`);

const ANTI = sec("antimatter", "Where is the antimatter?", "Why is there more matter than antimatter?", R`
<div class="prose">
  <p>Every particle has an antiparticle, made and destroyed in pairs (<a href="history.html#antiparticles">history</a>). The Big Bang should have made equal amounts, which would have annihilated into light. Instead, for every billion or so photons in the cosmic background there is about one proton: the baryon-to-photon ratio is \( 6.1 \times 10^{-10} \)${cite("planck2018")}.</p>
</div>
${quote("The current best explanation for this is that after the Big Bang some unknown mechanism created a tiny excess of matter – approximately one extra particle per billion antiparticles. When all the matter and antimatter annihilated, this excess is all that remained.", "CERN, “Antimatter”", "cernAntimatter")}
<div class="prose">
  <p>In 1967 Andrei Sakharov listed what any such mechanism needs${cite("sakharov1967")}:</p>
  <ol>
    <li>a process that changes <b>baryon number</b>;</li>
    <li>violation of <b>C and CP</b>, so matter and antimatter are not made at the same rate;</li>
    <li>a departure from <b>thermal equilibrium</b>, or the reverse process undoes it.</li>
  </ol>
  <p>The Standard Model has all three, in principle. But its CP violation, from the quark mixing matrix (<a href="history.html#bottom">history</a>), is billions of times too small, and its electroweak transition is a smooth crossover, not out of equilibrium enough (<a href="higgs.html#potential">Higgs</a>). Something else did it. A favorite is <b>leptogenesis</b>: the heavy partners of the neutrinos of the seesaw (<a href="leptons.html#mass">leptons</a>) decayed unequally to leptons and antileptons, and the Standard Model's own processes turned that into a baryon excess.</p>
</div>
${idea("Testing antimatter directly", R`<p>At CERN's Antiproton Decelerator, experiments trap antihydrogen and compare it with hydrogen. ALPHA has measured antihydrogen's spectrum to 12 significant figures${cite("cernAntimatter")}; so far antimatter and matter look identical, as the CPT theorem requires.</p>`)}
${nobel(1980, "James Cronin and Val Fitch", "for the discovery of violations of fundamental symmetry principles in the decay of neutral K-mesons")}
`);

const HIERARCHY = sec("hierarchy", "Why is the Higgs so light?", "Why is the Higgs mass 125 GeV and not 10¹⁹?", R`
<div class="prose">
  <p>A Higgs boson constantly turns into virtual pairs of everything it couples to, and each loop shifts its mass. For the top quark the shift grows with the highest energy \( \Lambda \) at which the Standard Model still holds:</p>
</div>
${eq(R`\delta m_H^2 \approx -\frac{3\,y_t^2}{8\pi^2}\,\Lambda^2`)}
<div class="prose">
  <p>If nothing new happens before the Planck energy, \( \Lambda \sim 10^{19} \) GeV and the measured \( (125\ \text{GeV})^2 \) is what is left after cancelling two numbers of size \( 10^{38}\ \text{GeV}^2 \) to 34 decimal places. Nothing in the theory is wrong; it is just very unlikely-looking. Spin is involved: fermion loops come with a minus sign and boson loops with a plus, so a symmetry pairing each fermion with a boson of the same mass would cancel the \( \Lambda^2 \) exactly. That is <b>supersymmetry</b>.</p>
</div>
${quote("However, it is a puzzle why the Higgs boson should be light, as interactions between it and Standard-Model particles would tend to make it very heavy. The extra particles predicted by supersymmetry would cancel out the contributions to the Higgs mass from their Standard-Model partners, making a light Higgs boson possible.", "CERN, “Supersymmetry”", "cernSusy")}
<div class="prose">
  <p>For the cancellation to be natural, the partners should weigh not much more than a TeV, within reach of the LHC. None has been found. Either they are heavier and the Higgs is somewhat fine-tuned anyway, or the answer is something else: extra dimensions${cite("cernExtraDim")}, a composite Higgs, or a reason no one has thought of.</p>
</div>
`);

const OPEN = sec("open", "Smaller puzzles", "What other loose ends are there?", R`
<div class="prose">
  <ul>
    <li><b>Nineteen numbers.</b> The Standard Model has 19 free parameters (six quark masses, three lepton masses, four quark-mixing parameters, three couplings, the Higgs mass and value, and \( \theta_{\text{QCD}} \)), plus seven or nine for the neutrinos. It explains none of them.</li>
    <li><b>Why three generations,</b> and why masses from 0.5 MeV to 173 GeV (<a href="leptons.html#generations">leptons</a>).</li>
    <li><b>The strong CP problem.</b> The strong force could violate CP through \( \theta_{\text{QCD}} \), which would give the neutron an electric dipole moment. None is seen, so \( \theta < 10^{-10} \). Why so small? The axion was invented to answer this.</li>
    <li><b>Is the neutrino its own antiparticle?</b> (<a href="leptons.html#mass">leptons</a>)</li>
    <li><b>Is our vacuum stable?</b> (<a href="higgs.html#open">Higgs</a>)</li>
  </ul>
</div>
${nextLinks([
    ["leptons.html#mass", "Leptons", "neutrino mass, the first crack"],
    ["higgs.html#open", "The Higgs", "what is left to measure"],
    ["history.html#after", "History", "after the Standard Model"],
    ["references.html", "References", "sources for this page"],
])}
`);

export const SECTIONS = [MISSING, GRAVITY, UNIFY, PROTON, DARK, ENERGY, ANTI, HIERARCHY, OPEN].join("\n");

// ── the lab: one-loop running of the three inverse couplings

const MZ = 91.19;
const A0 = [59.0, 29.6, 8.47];                    // 1/α₁ (GUT-normalized), 1/α₂, 1/α₃ at M_Z
const B_SM = [41 / 10, -19 / 6, -7], B_SUSY = [33 / 5, 1, -3];
const NAMES = ["α₁ hypercharge", "α₂ weak", "α₃ strong"], COLS = ["var(--blue)", "var(--cyan)", "var(--red)"];

function inv(i: number, lg: number, susy: boolean, lgS: number): number {
    const L = (lg - Math.log10(MZ)) * Math.LN10;
    if (!susy || lg <= lgS) return A0[i] - B_SM[i] / (2 * Math.PI) * L;
    const LS = (lgS - Math.log10(MZ)) * Math.LN10;
    return A0[i] - B_SM[i] / (2 * Math.PI) * LS - B_SUSY[i] / (2 * Math.PI) * (L - LS);
}

export function mount(root: HTMLElement): void {
    const lab = root.querySelector<HTMLElement>("#gut-lab");
    if (!lab) return;
    const slider = lab.querySelector<HTMLInputElement>("input")!;
    const th = Observable<"sm" | "susy">("sm");
    const lgS = Observable(Number(slider.value));
    slider.addEventListener("input", () => { lgS.value = Number(slider.value); th.value = "susy"; });
    lab.querySelectorAll<HTMLButtonElement>("[data-th]").forEach(b => b.addEventListener("click", () => th.value = b.dataset.th as "sm" | "susy"));
    const out = lab.querySelector<HTMLElement>(".ms")!, rr = lab.querySelector<HTMLElement>(".rr")!, svg = lab.querySelector<SVGSVGElement>(".gut")!;

    const X0 = 44, X1 = 620, Y0 = 12, Y1 = 214, LG0 = 2, LG1 = 19, AMAX = 65;
    const xOf = (lg: number) => X0 + (lg - LG0) / (LG1 - LG0) * (X1 - X0), yOf = (a: number) => Y1 - a / AMAX * (Y1 - Y0);

    Reactor(() => {
        const susy = th.value === "susy", s = lgS.value;
        const ms = 10 ** s;
        out.textContent = ms >= 1000 ? `${(ms / 1000).toPrecision(2)} TeV` : `${Math.round(ms)} GeV`;
        lab.querySelectorAll<HTMLButtonElement>("[data-th]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.th === th.value)));
        slider.closest("label")!.style.opacity = susy ? "1" : "0.45";
        let grid = "";
        for (let lg = 2; lg <= 19; lg += 1) if ((lg % 2 === 0 && lg > 2) || lg === 19) grid += `<line x1="${xOf(lg)}" y1="${Y0}" x2="${xOf(lg)}" y2="${Y1}" style="stroke:var(--line)"/><text x="${xOf(lg)}" y="${Y1 + 15}" text-anchor="middle" class="faint" style="font-size:13px">10<tspan dy="-5" style="font-size:10px">${lg}</tspan></text>`;
        for (const a of [0, 20, 40, 60]) grid += `<text x="${X0 - 6}" y="${yOf(a) + 4}" text-anchor="end" class="faint" style="font-size:13px">${a}</text>`;
        let lines = "";
        for (let i = 0; i < 3; i++) {
            const pts: string[] = [];
            for (let k = 0; k <= 170; k++) { const lg = LG0 + (LG1 - LG0) * k / 170; pts.push(`${xOf(lg).toFixed(1)},${yOf(inv(i, lg, susy, s)).toFixed(1)}`); }
            lines += `<polyline points="${pts.join(" ")}" style="fill:none;stroke:${COLS[i]};stroke-width:2.3"/><text x="${X0 + 6}" y="${yOf(A0[i]) - 6}" style="font-size:14px;fill:${COLS[i]}">1/${NAMES[i]}</text>`;
        }
        // where α₁ and α₂ cross, and how far α₃ is from them there
        let lx = NaN;
        for (let k = 0; k < 1700; k++) {
            const a = LG0 + (LG1 - LG0) * k / 1700, b = a + (LG1 - LG0) / 1700;
            const d0 = inv(0, a, susy, s) - inv(1, a, susy, s), d1 = inv(0, b, susy, s) - inv(1, b, susy, s);
            if (d0 > 0 && d1 <= 0) { lx = a + (b - a) * d0 / (d0 - d1); break; }
        }
        const gap = isNaN(lx) ? NaN : inv(2, lx, susy, s) - inv(0, lx, susy, s);
        if (!isNaN(lx)) lines += `<line x1="${xOf(lx)}" y1="${Y0}" x2="${xOf(lx)}" y2="${Y1}" style="stroke:var(--tx-2);stroke-dasharray:3 3"/>`;
        if (susy) lines += `<line x1="${xOf(s)}" y1="${Y1 - 6}" x2="${xOf(s)}" y2="${Y1}" style="stroke:var(--tx);stroke-width:2"/>`;
        svg.innerHTML = `${grid}${lines}<text x="${X1}" y="${Y1 + 32}" text-anchor="end" class="mut" style="font-size:14px">energy (GeV)</text>`;
        rr.innerHTML = isNaN(lx) ? "" : `\\( \\alpha_1 \\) and \\( \\alpha_2 \\) meet at \\( ${(10 ** (lx % 1)).toFixed(1)} \\times 10^{${Math.floor(lx)}} \\) GeV, where \\( 1/\\alpha_3 \\) is off by <b>${Math.abs(gap).toFixed(1)}</b>. ${Math.abs(gap) < 1 ? "The three meet: unification." : susy ? "Closer, but not one point: move the superpartners." : "They miss."}`;
        (window as any).MathJax?.typesetPromise?.([rr]);
    });
}
