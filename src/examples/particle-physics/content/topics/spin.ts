// spin.ts: what spin is, the values particles have, the strange 360°
// rotation of a spin-½ particle, fermions and bosons (the spin-statistics
// connection), magnetic moments and g − 2, and handedness.
//
// One lab: filling energy levels with fermions or with bosons.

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
  <p class="pp-kicker">Spin</p>
  <h1>Angular momentum nobody is turning</h1>
  <p class="pp-lede">Every particle carries a fixed amount of angular momentum, in multiples of \( \hbar/2 \), that it can never lose. Whether that amount is a whole or a half multiple decides how the particle behaves in a crowd: whether it builds atoms and stars, or lasers and superfluids.</p>
</header>`;

const WHAT = sec("what", "What spin is", "Is a particle really spinning?", R`
<div class="prose">
  <p>Spin is angular momentum that belongs to a particle the way its charge does. Its size is fixed: an electron has spin \( \tfrac12 \), meaning angular momentum \( \tfrac12\hbar \) along any axis you measure, and only two results are possible, \( +\tfrac12\hbar \) (“up”) or \( -\tfrac12\hbar \) (“down”).</p>
  <p>It is not literally rotation. The electron has no measured size (less than \( 10^{-18} \) m); to carry \( \tfrac12\hbar \) by spinning, its surface would have to move far faster than light. What it shares with rotation is the mathematics: spin adds to orbital angular momentum, is conserved with it, and makes the particle a tiny magnet.</p>
  <p>In 1922 Otto Stern and Walther Gerlach sent silver atoms through a non-uniform magnetic field${cite("gerlach1922")}. A spinning classical magnet would be deflected by any amount, smearing the beam; the beam split into two spots. It was the electron's spin, though nobody knew it yet: Uhlenbeck and Goudsmit proposed spin in 1925 to explain doubled spectral lines${cite("uhlenbeck1925")}, and Dirac's equation of 1928 predicted it, with no extra assumption${cite("dirac1928")}.</p>
</div>
${nobel(1943, "Otto Stern", "for his contribution to the development of the molecular ray method and his discovery of the magnetic moment of the proton")}
`);

const VALUES = sec("values", "Spins of the particles", "What spin does each particle have?", R`
${table(["spin", "particles", "kind"], [
    ["0", "Higgs boson; pions, kaons; helium-4 atoms", "boson"],
    ["½", "all quarks and leptons; protons, neutrons; helium-3 atoms", "fermion"],
    ["1", "photon, gluons, W, Z; ρ meson, J/ψ", "boson"],
    ["3/2", "Δ baryons, Ω⁻", "fermion"],
    ["2", "graviton (if it exists)", "boson"],
])}
<div class="prose">
  <p>Every elementary matter particle has spin ½, every force carrier spin 1, the Higgs spin 0. Composites add their parts' spins and orbital motion, with quantum rules: two spin-½ quarks make 0 or 1, three make ½ or 3/2 (<a href="hadrons.html#multiplets">the multiplets</a>). An odd number of fermions makes a fermion, an even number a boson. That is why the two isotopes of helium behave so differently near absolute zero (<a href="#statistics">below</a>).</p>
</div>
`);

const ROTATION = sec("rotation", "Turn it twice", "What happens when you rotate an electron by 360°?", R`
<div class="prose">
  <p>Rotate a spin-\( s \) state by an angle \( \varphi \) about its axis and its amplitude picks up a phase \( e^{i m \varphi} \), with \( m \) running from \( -s \) to \( s \). For spin ½, \( m = \pm\tfrac12 \), so a full turn gives</p>
</div>
${eq(R`\begin{gathered} R(360^\circ)\,|\psi\rangle = e^{\,i\pi}\,|\psi\rangle = -\,|\psi\rangle, \\[4pt] R(720^\circ)\,|\psi\rangle = +\,|\psi\rangle \end{gathered}`)}
${quote("It is very curious to say that if you turn the apparatus 360° you get new amplitudes. They aren’t really new, though, because the common change of sign doesn’t give any different physics.", "R. P. Feynman, <i>Lectures</i> Vol. III, §6", "feynman1965")}
<div class="prose">
  <p>An overall sign is invisible, but a <i>relative</i> one is not. Split a neutron beam in two, turn the spins in one half by precessing them in a magnetic field, and recombine: the interference pattern repeats every 720° of precession, not 360°. Werner, Colella, Overhauser and Eagen saw it in 1975${cite("werner1975")}.</p>
</div>
`);

const STATS = sec("statistics", "Fermions and bosons", "Why can't two electrons share a state?", R`
<div class="prose">
  <p>Identical particles are truly identical: swapping two electrons cannot change anything measurable, so the wavefunction can only change by a sign. Nature uses both signs:</p>
</div>
${eq(R`\begin{gathered} \psi(x_2, x_1) = +\,\psi(x_1, x_2) \ \ \text{bosons}, \\[4pt] \psi(x_2, x_1) = -\,\psi(x_1, x_2) \ \ \text{fermions} \end{gathered}`)}
<div class="prose">
  <p>For fermions, put both in the same state, \( x_1 = x_2 \), and the wavefunction must equal minus itself: zero. Two identical fermions cannot share a state. That is <b>Pauli's exclusion principle</b>${cite("pauli1925")}, and it is why atoms have shells, why chemistry exists, and why you do not fall through the floor. Bosons are the opposite: the plus sign makes them more likely to pile into the same state, which is how lasers and superfluid helium-4 work.</p>
</div>
${quote("Fermions are very standoffish; every one must be in a different state. On the other hand, bosons are very clannish; they prefer to be in the same state.", "CERN, “Supersymmetry”", "cernSusy")}
<div class="lab" id="fill-lab">
  <h4>Fill the levels</h4>
  <div class="controls">
    <span class="seg" role="group" aria-label="Particle"><button type="button" data-k="f">spin-½ fermions</button><button type="button" data-k="b">spin-0 bosons</button></span>
    <label>particles <input type="range" min="1" max="20" step="1" value="8" aria-label="number of particles"> <output class="n"></output></label>
  </div>
  <svg class="lv" viewBox="0 0 640 230" role="img" aria-label="Particles in equally spaced energy levels"></svg>
  <p class="rr" aria-live="polite"></p>
</div>
<div class="prose">
  <p>Which sign a particle gets is fixed by its spin: half-integer spin, fermion; integer spin, boson. Pauli proved in 1940 that relativity and quantum mechanics together allow nothing else${cite("pauli1940")}. The proof is not simple, and the best teachers have said so:</p>
</div>
${quote("We apologize for the fact that we cannot give you an elementary explanation. An explanation has been worked out by Pauli from complicated arguments of quantum field theory and relativity.", "R. P. Feynman, <i>Lectures</i> Vol. III, §4", "feynman1965")}
${quote("This probably means that we do not have a complete understanding of the fundamental principle involved.", "R. P. Feynman, <i>Lectures</i> Vol. III, §4", "feynman1965")}
${idea("Where exclusion holds up stars", R`<p>A white dwarf is a star that has burned out and collapsed until its electrons are packed as tightly as exclusion allows. Squeezing further would mean pushing electrons into higher-energy states, and that resistance, <i>degeneracy pressure</i>, holds up a star the mass of the Sun in a ball the size of the Earth. Neutron stars are the same with neutrons, a city across. And exclusion among quarks is why color had to exist: the \( \Delta^{++} \) is three up quarks in the same state (<a href="hadrons.html#color">hadrons</a>).</p>`)}
${nobel(1945, "Wolfgang Pauli", "for the discovery of the Exclusion Principle, also called the Pauli Principle")}
`);

const MAGNETIC = sec("magnetic", "Magnetic moments and g − 2", "How well do we know the electron's magnetism?", R`
<div class="prose">
  <p>A spinning charge is a magnet. For a particle of charge \( e \) and mass \( m \), the magnetic moment is written</p>
</div>
${eq(R`\vec\mu = g\,\frac{e}{2m}\,\vec S`)}
<div class="prose">
  <p>with \( g = 1 \) for a classical orbit. Dirac's equation predicted \( g = 2 \) exactly for the electron${cite("dirac1928")}. Then QED added a cloud of virtual photons and pairs, and in 1948 Schwinger computed the first correction${cite("schwinger1948")}:</p>
</div>
${eq(R`\begin{gathered} a_e \equiv \frac{g - 2}{2} = \frac{\alpha}{2\pi} + \dots \\[4pt] = 0.001\,161\dots \end{gathered}`)}
<div class="prose">
  <p>Today the series is known to five loops, and the electron's magnetic moment is the most precisely measured property of any elementary particle. Gabrielse's group, with a single electron held in a trap for months, measured in 2023${cite("fan2023")}</p>
</div>
${eq(R`\frac{g_e}{2} = 1.001\,159\,652\,180\,59\,(13)`)}
<div class="prose">
  <p>a precision of 0.13 parts per trillion, matching QED. The muon is 207 times heavier and so 43,000 times more sensitive to heavy virtual particles, known or not. Fermilab's Muon g−2 experiment finished in 2025, with \( a_\mu = 0.001\,165\,920\,705 \) to 127 parts per billion${cite("muong2_2025", "fnalG2")}. Earlier theory seemed to disagree with it, a possible sign of new physics; newer lattice calculations of the hardest part, the strong-force contribution, have largely closed the gap.</p>
</div>
${quote("For over a century, g-2 has been teaching us a lot about the nature of nature.", "Lawrence Gibbons, Fermilab press release, 2025", "fnalG2")}
${nobel(1955, "Polykarp Kusch", "for his precision determination of the magnetic moment of the electron")}
`);

const HANDED = sec("handedness", "Spin and handedness", "Does a particle's spin have a direction?", R`
<div class="prose">
  <p>Measured along the direction of motion, spin defines <b>helicity</b>: right-handed if spin and motion point the same way, left-handed if opposite. For a massless particle helicity is absolute, since nothing can overtake it; a photon has helicity \( \pm 1 \) (the two circular polarizations) and no 0, which is why light has two polarizations, not three. A massive spin-1 particle, the W or Z, has three.</p>
  <p>The weak force acts only on left-handed fermions and right-handed antifermions. That is the deepest asymmetry of the Standard Model: mirror images of weak processes do not happen (<a href="history.html#parity">parity</a>), and neutrinos have only ever been seen left-handed (<a href="leptons.html#helicity">leptons</a>).</p>
</div>
${nextLinks([
    ["leptons.html#helicity", "Leptons", "the left-handed neutrino"],
    ["hadrons.html#color", "Hadrons", "how exclusion forced color"],
    ["beyond.html#hierarchy", "Beyond", "supersymmetry: a partner of each spin"],
    ["references.html", "References", "sources for this page"],
])}
`);

export const SECTIONS = [WHAT, VALUES, ROTATION, STATS, MAGNETIC, HANDED].join("\n");

// ── the lab: N particles in equally spaced levels (energy n ħω), at zero temperature

export function mount(root: HTMLElement): void {
    const lab = root.querySelector<HTMLElement>("#fill-lab");
    if (!lab) return;
    const slider = lab.querySelector<HTMLInputElement>("input")!;
    const N = Observable(Number(slider.value));
    const kind = Observable<"f" | "b">("f");
    slider.addEventListener("input", () => N.value = Number(slider.value));
    lab.querySelectorAll<HTMLButtonElement>("[data-k]").forEach(b => b.addEventListener("click", () => kind.value = b.dataset.k as "f" | "b"));
    const out = lab.querySelector<HTMLElement>(".n")!, rr = lab.querySelector<HTMLElement>(".rr")!, svg = lab.querySelector<SVGSVGElement>(".lv")!;

    const LEVELS = 10, X0 = 110, X1 = 610, Yb = 212, dy = 20;
    Reactor(() => {
        const n = N.value, k = kind.value;
        out.textContent = String(n);
        lab.querySelectorAll<HTMLButtonElement>("[data-k]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.k === k)));
        // occupancy of each level: fermions two per level (up and down), bosons all in the lowest
        const occ = Array.from({ length: LEVELS }, (_, l) => k === "b" ? (l === 0 ? n : 0) : Math.max(0, Math.min(2, n - 2 * l)));
        const E = occ.reduce((s, o, l) => s + o * l, 0);
        let top = -1;
        occ.forEach((o, l) => { if (o > 0) top = l; });
        let s = "";
        for (let l = 0; l < LEVELS; l++) {
            const y = Yb - l * dy;
            s += `<line x1="${X0}" y1="${y}" x2="${X1}" y2="${y}" style="stroke:var(--tx-3)"/><text x="${X0 - 10}" y="${y + 4}" text-anchor="end" class="faint" style="font-size:13px">${l} ħω</text>`;
            for (let i = 0; i < occ[l]; i++) {
                const cx = k === "b" ? X0 + 24 + i * 24 : X0 + 220 + i * 40;
                s += k === "f"
                    ? `<circle cx="${cx}" cy="${y - 7}" r="6.5" style="fill:var(--blue)"/><text x="${cx + 10}" y="${y - 2}" class="mut" style="font-size:14px">${i ? "↓" : "↑"}</text>`
                    : `<circle cx="${cx}" cy="${y - 7}" r="6.5" style="fill:var(--red)"/>`;
            }
        }
        if (k === "f" && top >= 0) s += `<text x="${X1}" y="${Yb - top * dy - 4}" text-anchor="end" class="mut" style="font-size:14px">highest filled: ${top} ħω</text>`;
        svg.innerHTML = s;
        rr.innerHTML = k === "f"
            ? `${n} fermions need ${Math.ceil(n / 2)} levels, two per level (one spin up, one down). Total energy <b>${E} ħω</b>, even at absolute zero; it grows as \\( N^2 \\). That resistance to squeezing is degeneracy pressure.`
            : `${n} bosons all sit in the lowest level. Total energy <b>0</b>: a Bose–Einstein condensate, the state behind superfluid helium-4 and lasers.`;
        (window as any).MathJax?.typesetPromise?.([rr]);
    });
}
