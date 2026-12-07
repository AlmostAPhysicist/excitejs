// overview.ts: the key ideas behind the poster, as text: what used to sit
// under the map. The poster (index.html) links here from its title and notes.

import { PARTICLES } from "../data/particles.ts";
import { chip, cite, nextLinks, quote, table } from "../shared/content.ts";

export const HERO = String.raw`
  <header class="pp-hero">
    <p class="pp-kicker">Overview</p>
    <h1>What is everything made of?</h1>
    <p class="pp-lede">Seventeen particles and three forces account for almost everything we have ever measured, from chemistry to the inside of stars. The <a href="index.html">poster</a> shows the whole <b>Standard Model</b> at once; this page is the reading guide to it.</p>
  </header>`;

const DISCOVERED: Record<string, string> = {
    u: "1968 · SLAC (inside the proton)", d: "1968 · SLAC (inside the proton)", s: "1947 · cosmic rays (as kaons)",
    c: "1974 · Brookhaven and SLAC", b: "1977 · Fermilab", t: "1995 · Fermilab",
    e: "1897 · Cambridge (Thomson)", mu: "1936 · cosmic rays (Anderson, Neddermeyer)", tau: "1975 · SLAC (Perl)",
    ve: "1956 · Savannah River reactor", vmu: "1962 · Brookhaven", vtau: "2000 · Fermilab (DONUT)",
    g: "1979 · DESY (three-jet events)", gamma: "1905 · Einstein; 1923 · Compton", W: "1983 · CERN (UA1, UA2)", Z: "1983 · CERN (UA1, UA2)", H: "2012 · CERN (ATLAS, CMS)",
};

const famChip: Record<string, string> = { quark: "quark", lepton: "lepton", gauge: "gauge", scalar: "scalar" };

function particleTable(): string {
    const rows = PARTICLES.filter(p => DISCOVERED[p.id]).map(p => [
        chip(p.symbol.replace(/_(.+)/, "<sub>$1</sub>"), famChip[p.family]) + ` ${p.name}`,
        p.mass, p.charge, p.spin.replace("1/2", "½"),
        p.forces.map(f => ({ strong: "S", em: "EM", weak: "W" })[f]).join(" · "),
        DISCOVERED[p.id],
    ]);
    return table(["particle", "mass", "charge (e)", "spin (ħ)", "feels", "first seen"], rows, [1, 2, 3]);
}

export const BODY = String.raw`
<section class="sec" id="takeaways" data-title="The key ideas" data-thought="What should I remember?">
  <header><h2>The key ideas</h2><span class="years">twelve things to carry around</span></header>
  <div class="points">
    <article class="point">
      <h3>Matter is made of fermions</h3>
      <p>Six <b>quarks</b> and six <b>leptons</b>, all with spin ½. They come in three generations, each a heavier copy of the one before.</p>
      ${quote("All stable matter in the universe is made from particles that belong to the first generation", "CERN, “The Standard Model”", "cernSM", "purple")}
      <p class="more"><a href="leptons.html">Leptons and neutrinos →</a></p>
    </article>
    <article class="point">
      <h3>Forces are exchanged bosons</h3>
      <p>Particles push and pull by trading force carriers: the <b>photon</b>, eight <b>gluons</b>, the <b>W and Z</b>. A heavy carrier gives a short-range force: range \( \approx \hbar / (mc) \).</p>
      <p class="more"><a href="forces.html">Forces and their carriers →</a></p>
    </article>
    <article class="point">
      <h3>Quarks never come alone</h3>
      <p>Quarks carry <b>color</b> and are confined inside colorless <b>hadrons</b>: three quarks (baryons, like the proton) or quark plus antiquark (mesons, like the pion).</p>
      <p class="more"><a href="hadrons.html">Hadrons, color and the eight gluons →</a></p>
    </article>
    <article class="point">
      <h3>A field gives mass</h3>
      ${quote("Particles get their mass by interacting with the Higgs field; they do not have a mass of their own.", "CERN, “The Higgs boson”", "cernHiggs", "yellow")}
      <p>That is true of the elementary particles. The proton's mass, and so yours, comes mostly from the energy of the gluon field inside it.</p>
      <p class="more"><a href="higgs.html">The Higgs mechanism →</a></p>
    </article>
    <article class="point">
      <h3>Every particle is a wave in a field</h3>
      ${quote("In our current description of Nature, every particle is a wave in a field.", "CERN, “The Higgs boson”", "cernHiggs", "cyan")}
      <p>That is why every electron is exactly like every other: they are all ripples of the same electron field.</p>
    </article>
    <article class="point">
      <h3>Every particle has an antiparticle</h3>
      <p>Same mass and spin, opposite charges. Dirac's equation demanded the positron in 1928; Anderson photographed one in 1932. Particle and antiparticle can annihilate into energy, and energy can make pairs.</p>
      <p class="more"><a href="history.html#antiparticles">The story →</a></p>
    </article>
    <article class="point">
      <h3>\( E = mc^2 \) makes new particles</h3>
      <p>Collide particles hard enough and their energy turns into new, heavier ones. That is how almost everything on the map after 1950 was found: at accelerators, by watching what comes out.</p>
      <p class="more"><a href="history.html">A history of the discoveries →</a></p>
    </article>
    <article class="point">
      <h3>Fermions keep their distance</h3>
      <p>No two identical fermions can share a quantum state (Pauli). Bosons can, and like to. One rule explains atomic shells, the stiffness of matter, and lasers.</p>
      <p class="more"><a href="spin.html">Spin and statistics →</a></p>
    </article>
    <article class="point">
      <h3>Some things are always conserved</h3>
      <p>Energy, momentum, angular momentum, electric charge, color, and (as far as anyone has seen) the number of quarks minus antiquarks. The <b>weak</b> force alone changes flavor, and it alone tells left from right.</p>
      <p class="more"><a href="forces.html#conservation">Conservation laws →</a></p>
    </article>
    <article class="point" id="units">
      <h3>Physicists' units</h3>
      <p>Energies, masses and momenta in eV (GeV for colliders), with \( c = \hbar = 1 \). The one conversion you need: \( \hbar c \approx 197.3\ \mathrm{MeV\,fm} \), so 1 fm corresponds to about 200 MeV.${cite("codata2018")}</p>
    </article>
    <article class="point">
      <h3>Electroweak unification</h3>
      <p>Electromagnetism and the weak force are one theory, broken into two at low energy by the Higgs field. Its prediction of the W and Z masses was confirmed at CERN in 1983.</p>
      <p class="more"><a href="forces.html#electroweak">Electroweak theory →</a></p>
    </article>
    <article class="point">
      <h3>It is not the whole story</h3>
      ${quote("The theory incorporates only three out of the four fundamental forces, omitting gravity.", "CERN, “The Standard Model”", "cernSM", "tx-3")}
      <p>Nor does it explain dark matter, neutrino masses, or why matter beat antimatter.</p>
      <p class="more"><a href="beyond.html">Beyond the Standard Model →</a></p>
    </article>
  </div>
</section>

<section class="sec" id="forces-glance" data-title="The four forces" data-thought="How do the forces compare?">
  <header><h2>The four forces at a glance</h2><span class="years">strength compared at the size of a proton</span></header>
  ${table(["force", "carrier", "acts on", "coupling", "range", "theory"], [
      ["<b>strong</b>", "8 gluons (spin 1, massless)", "color", String.raw`\( \alpha_s \sim 1 \)`, String.raw`\( \sim 10^{-15} \) m (confinement)`, "quantum chromodynamics"],
      ["<b>electromagnetic</b>", "photon (spin 1, massless)", "electric charge", String.raw`\( \alpha = \frac{e^2}{4\pi\varepsilon_0\hbar c} \approx \frac{1}{137} \)`, "infinite", "quantum electrodynamics"],
      ["<b>weak</b>", String.raw`\( W^\pm, Z^0 \) (spin 1, 80 and 91 GeV)`, "flavor (all fermions)", String.raw`\( G_F m_p^2 \approx 10^{-5} \)`, String.raw`\( \sim 10^{-18} \) m`, "electroweak theory"],
      ["<b>gravity</b>", "graviton? (spin 2, never seen)", "energy and momentum", String.raw`\( \frac{G m_p^2}{\hbar c} \approx 6 \times 10^{-39} \)`, "infinite", "general relativity (not quantum)"],
  ], [3])}
  <p class="muted small">The couplings are dimensionless measures of strength; how strong a force looks depends on the energy and distance at which you look (they “run”), so these compare them at roughly the proton's mass and size. Values from the Particle Data Group${cite("pdg2024")}.</p>
</section>

<section class="sec" id="table" data-title="The seventeen particles" data-thought="What are their masses and charges?">
  <header><h2>The seventeen particles</h2><span class="years">masses from the Particle Data Group, 2024</span></header>
  ${particleTable()}
  <p class="muted small">S, EM and W: the strong, electromagnetic and weak interactions. Quark masses are not directly measurable (quarks are never free); these are the standard “MS-bar” values${cite("pdg2024")}. The neutrino bound is KATRIN's direct measurement${cite("katrin2025")}; oscillations prove neutrinos have mass, but not how much.</p>
</section>

<section class="sec" id="scales" data-title="How small" data-thought="How small is small?">
  <header><h2>How small, how heavy</h2></header>
  <div class="prose">
    <p>An atom is about \( 10^{-10} \) m across; its nucleus about \( 10^{-14} \) m; a proton about 0.84 fm, where 1 fm \( = 10^{-15} \) m. Quarks and electrons have shown no size at all, down to about \( 10^{-18} \) m: as far as anyone can tell they are points.</p>
    <p>Because \( \hbar c \approx 197.3\ \text{MeV fm} \)${cite("codata2018")}, looking at smaller distances takes higher energies: resolving 1 fm needs about 200 MeV, and \( 10^{-18} \) m needs about 200 GeV. That is why particle physics and high-energy physics are the same thing.</p>
  </div>
</section>

<section class="sec" id="explore" data-title="Where next" data-thought="Where should I go next?">
  <header><h2>Where next</h2></header>
  ${nextLinks([
      ["history.html", "A historical introduction", "from the electron (1897) to IceCube (2026)"],
      ["hadrons.html", "Hadrons, color and the eight gluons", "why qqq and q q̄, and why 8 not 9"],
      ["forces.html", "Forces and their carriers", "ranges, vertices, unification"],
      ["leptons.html", "Leptons and neutrinos", "lepton number, oscillations, mass"],
      ["higgs.html", "The Higgs mechanism", "symmetry breaking and the 2012 discovery"],
      ["spin.html", "Spin and statistics", "fermions, bosons, exclusion"],
      ["beyond.html", "Beyond the Standard Model", "unification, gravity, dark matter"],
      ["names.html", "Names and one collision", "b or B, D or charm, jets, and what a detector sees"],
      ["references.html", "References", "every source, with links"],
  ])}
</section>`;
