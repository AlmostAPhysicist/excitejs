// history.ts: "A Historical Introduction to the Elementary Particles".
//
// Follows the sections of Griffiths, Introduction to Elementary Particles,
// chapter 1, then carries on past where the book stops (1998 to 2026).
// Each <section class="sec"> feeds the thought-bubble index: data-title,
// data-years, data-thought, and its <h3 id> sub-entries.
//
// Every quotation is verbatim from the source its citation links to; Nobel
// citations are from NobelPrize.org's list of physics prizes.

import { cite, eq, idea, nextLinks, nobel, photo, portraits, quote, table } from "../shared/content.ts";
import { betaSpectrumFigure, chewFrautschiFigure, decupletFigure, eightfoldFigure, rutherfordFigure, yukawaFigure } from "../figures/diagrams.ts";

const sec = (n: number, id: string, title: string, years: string, thought: string, body: string) => String.raw`
<section class="sec" id="${id}" data-title="${title}" data-years="${years}" data-thought="${thought}">
  <header><span class="num">${String(n).padStart(2, "0")}</span><h2>${title}</h2><span class="years">${years}</span></header>
  ${body}
</section>`;

// a timeline strip under the title: [year, what, anchor]
const TIMELINE: [string, string, string][] = [
    ["1897", "electron", "electron"], ["1905", "photon", "photon"], ["1911", "nucleus", "nucleus"], ["1932", "neutron", "neutron"],
    ["1932", "positron", "positron"], ["1937", "muon", "muon"], ["1947", "pion", "pion"], ["1947", "kaon", "kaons"],
    ["1955", "antiproton", "antiproton"], ["1956", "neutrino", "detection"], ["1961", "bootstrap", "bootstrap"], ["1962", "ν_μ", "numu"], ["1964", "Ω⁻", "omega"],
    ["1964", "quarks", "proposal"], ["1974", "charm", "charm"], ["1975", "τ", "tau"], ["1977", "bottom", "bottom"],
    ["1979", "gluon", "freedom"], ["1983", "W, Z", "wz"], ["1995", "top", "bottom"], ["1998", "ν mass", "oscillations"],
    ["2000", "ν_τ", "bottom"], ["2012", "Higgs", "higgs"], ["2015", "pentaquark", "exotic"], ["2026", "cosmic ν", "cosmic"],
];

export const HERO = String.raw`
<header class="pp-hero">
  <p class="pp-kicker">A historical introduction to the elementary particles</p>
  <h1>Ninety years of “what is it made of?”</h1>
  <p class="pp-lede">The story of how physicists found the electron, then the nucleus, then a zoo of particles, and then the dozen or so that everything else is made of. It follows the order of Griffiths' first chapter${cite("griffiths2008")}, carries on to 2026, and lets the discoverers speak for themselves wherever their words survive.</p>
  <ol class="tl" aria-label="Timeline of discoveries">
    ${TIMELINE.map(([y, w, a]) => `<li><a href="#${a}"><b>${y}</b>${w.replace(/_(\S)/, "<sub>$1</sub>")}</a></li>`).join("")}
  </ol>
</header>`;

//// 1. The classical era

const CLASSICAL = sec(1, "classical", "The classical era", "1897–1932", "What is an atom made of?", String.raw`
<p class="prose">In 1897 the atom was thought to be indivisible. Thirty-five years later it had three parts, and those three, the electron, the proton and the neutron, were briefly thought to be all of matter.</p>

<h3 id="electron">The electron</h3>
<div class="duo wide-fig">
  <div class="prose">
    <p>“Cathode rays”, the glow inside an evacuated tube with a high voltage across it, were a puzzle: waves in the ether, or particles? J. J. Thomson bent the rays with an electric field and a magnetic field. Balancing the two gives the speed, and the curvature in the magnetic field alone then gives the ratio of charge to mass:</p>
    ${eq(String.raw`v = \frac{E}{B}, \qquad \frac{e}{m} = \frac{v}{B\,r} = \frac{E}{B^{2} r}`)}
    <p>The ratio came out the same whatever the gas or the metal of the electrodes, and about 2000 times larger than for a hydrogen ion. Either the charge was huge or the mass was tiny.</p>
  </div>
  ${photo("thomsonTube", "Thomson's 1897 tube. The coils on either side make the magnetic field; plates inside make the electric one.")}
</div>
${quote("I can see no escape from the conclusion that they are charges of negative electricity carried by particles of matter.", "J. J. Thomson, “Cathode Rays”, 1897", "thomson1897", "blue")}
${quote("The carrier, then, must be small compared with ordinary molecules.", "the same paper", "thomson1897", "blue")}
<p class="prose">He called them corpuscles; we call them electrons. Since atoms are neutral and far heavier than electrons, Thomson pictured the atom as a large, positively charged “pudding” with the electrons stuck in it like plums.</p>
${nobel(1906, "J. J. Thomson", "in recognition of the great merits of his theoretical and experimental investigations on the conduction of electricity by gases")}

<h3 id="nucleus">The nucleus</h3>
<div class="duo left">
  ${photo("rutherford", "Ernest Rutherford.", { portrait: true })}
  <div class="prose">
    <p>The pudding was tested by shooting at it. In Rutherford's laboratory in Manchester, Hans Geiger and Ernest Marsden fired alpha particles at thin gold foil and counted the flashes they made on a screen. Most went straight through, but about one in 8000 bounced back.</p>
    ${quote("It was almost as incredible as if you fired a 15-inch shell at a piece of tissue paper and it came back and hit you.", "Ernest Rutherford, lecture of 1936", "rutherford1938", "red")}
    <p>A diffuse pudding cannot turn an alpha around. Rutherford concluded in 1911 that the positive charge and nearly all the mass sit in a tiny core, the nucleus, about 10<sup>−14</sup> m across in an atom of 10<sup>−10</sup> m. His formula for the scattering fits the counts at every angle${cite("rutherford1911")}:</p>
  </div>
</div>
${eq(String.raw`\frac{d\sigma}{d\Omega} = \left( \frac{z Z e^{2}}{16 \pi \varepsilon_0 \, K} \right)^{2} \frac{1}{\sin^{4}(\theta/2)}`)}
<p class="prose small">Here \( K \) is the alpha's kinetic energy, \( z = 2 \) its charge number, \( Z = 79 \) the gold nucleus's, and \( \theta \) the scattering angle. The steep \( 1/\sin^4(\theta/2) \) is the fingerprint of a point charge.</p>
${rutherfordFigure()}
<p class="prose">The nucleus of hydrogen, the lightest, was named the <b>proton</b>. In 1913 Niels Bohr put the electrons in orbits around it whose energies come in steps, \( E_n = -13.6\ \text{eV}/n^2 \) for hydrogen, which explained the colors of its spectrum line by line.</p>

<h3 id="neutron">The neutron</h3>
<div class="duo">
  <div class="prose">
    <p>One thing did not add up. Helium has two electrons, so its nucleus has charge 2, but it weighs four times as much as hydrogen. Lithium: charge 3, weight 7. Something neutral was adding mass.</p>
    <p>In 1932 James Chadwick found it. Beryllium struck by alphas gave off a penetrating radiation that knocked protons out of paraffin wax. If it were gamma rays, they would need impossibly high energy; if it were a neutral particle about as heavy as a proton, everything fit.</p>
    ${quote("The difficulties disappear, however, if it be assumed that the radiation consists of particles of mass 1 and charge 0, or neutrons.", "James Chadwick, 1932", "chadwick1932", "purple")}
  </div>
  ${photo("chadwick", "James Chadwick.", { portrait: true })}
</div>
${nobel(1935, "James Chadwick", "for the discovery of the neutron")}
${idea("Where things stood in 1932", `<p>Three particles, the electron, the proton and the neutron, made every atom. Add the photon (next section) and the list looked complete. It lasted less than a year, and it left a question: protons repel one another, so what holds a nucleus together?</p>`)}
`);

//// 2. The photon

const PHOTON = sec(2, "photon", "The photon", "1900–1924", "Is light a particle?", String.raw`
<p class="prose">The photon is the odd one out in this history: it was the last particle anyone wanted, and it took a quarter of a century to be accepted.</p>

<h3 id="planck">Planck's quanta</h3>
<div class="duo">
  <div class="prose">
    <p>Classical physics predicted that a hot cavity radiates infinitely much energy at short wavelengths. In 1900 Max Planck found a formula that fit the measured spectrum, but only by assuming the radiation is emitted and absorbed in lumps${cite("planck1901")}:</p>
    ${eq(String.raw`E = h\nu, \qquad h = 6.626 \times 10^{-34}\ \text{J s}`)}
    <p>Planck regarded this as a fact about the emission process, not about light itself.</p>
  </div>
  ${photo("planck", "Max Planck in 1901.", { portrait: true })}
</div>
${nobel(1918, "Max Planck", "in recognition of the services he rendered to the advancement of Physics by his discovery of energy quanta")}

<h3 id="einstein">The photoelectric effect</h3>
<div class="prose">
  <p>Einstein went further in 1905: light itself comes in quanta${cite("einstein1905")}. Light knocks electrons out of a metal, and their maximum energy depends on the light's frequency, not its brightness. One quantum hands its energy to one electron, which pays a fixed price \( \phi \) to escape:</p>
  ${eq(String.raw`K_{\max} = h\nu - \phi`)}
  <p>Brighter light means more quanta, so more electrons, but not faster ones.</p>
</div>
${nobel(1921, "Albert Einstein", "for his services to Theoretical Physics, and especially for his discovery of the law of the photoelectric effect")}

<h3 id="compton">Compton scattering</h3>
<div class="duo">
  <div class="prose">
    <p>What settled it was a collision. In 1923 Arthur Compton scattered X-rays off electrons and found the scattered rays had longer wavelengths, by exactly the amount you get if a particle of energy \( h\nu \) and momentum \( h/\lambda \) bounces off an electron like a billiard ball${cite("compton1923")}:</p>
    ${eq(String.raw`\begin{gathered} \lambda' - \lambda = \frac{h}{m_e c}\,(1 - \cos\theta), \\[4pt] \frac{h}{m_e c} = 2.43\ \text{pm} \end{gathered}`)}
    <p>A wave does not do that. The quantum of light was named the <b>photon</b> in 1926; in the Standard Model it is the carrier of the electromagnetic force.</p>
  </div>
  ${photo("compton", "Arthur Compton in 1927.", { portrait: true })}
</div>
${nobel(1927, "Arthur H. Compton", "for his discovery of the effect named after him")}
`);

//// 3. Mesons

const MESONS = sec(3, "mesons", "Mesons", "1934–1947", "What holds the nucleus together?", String.raw`
<h3 id="yukawa">Yukawa's proposal</h3>
<div class="duo">
  <div class="prose">
    <p>Whatever binds protons and neutrons must be very strong, to beat the electric repulsion, and very short-ranged, since it is felt across a nucleus but not between nuclei. In 1934 Hideki Yukawa proposed that it is carried by a particle, the way the electric force is carried by the photon${cite("yukawa1935")}.</p>
    <p>The catch is mass. A carrier of mass \( m \) can only borrow its energy for a time \( \hbar/(mc^2) \) and travel about \( \hbar/(mc) \), so the heavier it is, the shorter the reach. Yukawa's potential is Coulomb's with an exponential cut-off:</p>
  </div>
  ${photo("yukawa", "Hideki Yukawa in 1949.", { portrait: true })}
</div>
${eq(String.raw`V(r) = -\frac{g^{2}}{4\pi}\,\frac{e^{-r/a}}{r}, \qquad a = \frac{\hbar}{mc}`)}
<p class="prose">Turned around, the range of the nuclear force fixes the mass. With \( a \approx 1.4\ \text{fm} \) and \( \hbar c = 197\ \text{MeV fm} \),</p>
${eq(String.raw`\begin{gathered} mc^{2} \approx \frac{\hbar c}{a} \\[4pt] = \frac{197\ \text{MeV fm}}{1.4\ \text{fm}} \approx 140\ \text{MeV} \end{gathered}`)}
<p class="prose">or about 300 electron masses: between the electron and the proton, hence the later name <i>meson</i>, “middle”.</p>
${yukawaFigure()}
${nobel(1949, "Hideki Yukawa", "for his prediction of the existence of mesons on the basis of theoretical work on nuclear forces")}

<h3 id="muon">The wrong particle: the muon</h3>
<div class="duo">
  <div class="prose">
    <p>The place to look was cosmic rays, discovered by Victor Hess from a balloon in 1912. In 1937 Seth Neddermeyer and Carl Anderson${cite("neddermeyer1937")}, and independently Street and Stevenson, found tracks in cloud chambers of a particle of about the right mass.</p>
    <p>It behaved wrongly. Cosmic-ray particles arrive in droves at sea level, so these were going straight through the atmosphere instead of being stopped by nuclei. In 1947 Conversi, Pancini and Piccioni showed that negative ones stopped in carbon decay rather than being captured by the nucleus, an interaction with nuclei many orders of magnitude too weak for Yukawa's particle${cite("conversi1947")}. It was something else, a heavy cousin of the electron: the <b>muon</b>, 105.7 MeV.</p>
  </div>
  ${photo("hess", "Victor Hess in a balloon gondola, about 1912.", { portrait: true })}
</div>
${quote("Who ordered that?", "I. I. Rabi, on the muon", "rabi", "green")}
${nobel(1936, "Victor F. Hess", "for his discovery of cosmic radiation")}

<h3 id="pion">The right one: the pion</h3>
<div class="duo left">
  ${photo("powell", "Cecil Powell.", { portrait: true })}
  <div class="prose">
    <p>Also in 1947, Cecil Powell's group in Bristol exposed photographic emulsions on mountain tops, in the Pyrenees and the Andes. Developed under a microscope, the tracks showed one particle stopping and a second, lighter one emerging: a heavier meson decaying to the muon${cite("lattes1947")}.</p>
    <p>The heavier one, the <b>pion</b> (π, 140 MeV), interacts strongly and has Yukawa's mass. It decays as</p>
    ${eq(String.raw`\begin{gathered} \pi^{+} \to \mu^{+} + \nu_\mu, \\[4pt] \mu^{+} \to e^{+} + \nu_e + \bar{\nu}_\mu \end{gathered}`)}
  </div>
</div>
${nobel(1950, "Cecil Powell", "for his development of the photographic method of studying nuclear processes and his discoveries regarding mesons made with this method")}
${idea("What we say now", `<p>The pion is not fundamental; it is a quark and an antiquark (\\( u\\bar{d} \\) for the π<sup>+</sup>). Yukawa's force is the <a href="hadrons.html#residual">residual strong force</a>, a leftover of the force between quarks, much as the van der Waals force is a leftover of the electric force between atoms.</p>`)}
`);

//// 4. Antiparticles

const ANTI = sec(4, "antiparticles", "Antiparticles", "1928–1956", "What are the negative-energy solutions?", String.raw`
<h3 id="dirac">Dirac's equation</h3>
<div class="duo">
  <div class="prose">
    <p>Relativity says energy and momentum are related by</p>
    ${eq(String.raw`\begin{gathered} E^{2} = p^{2}c^{2} + m^{2}c^{4} \\[4pt] \Longrightarrow\quad E = \pm\sqrt{p^{2}c^{2} + m^{2}c^{4}} \end{gathered}`)}
    <p>Classically you throw away the minus sign. In quantum mechanics you cannot: in 1928 Paul Dirac wrote a relativistic wave equation for the electron, which also explained its spin, and its solutions come in pairs, with positive and negative energy${cite("dirac1928")}:</p>
    ${eq(String.raw`\left( i\hbar\,\gamma^{\mu}\partial_{\mu} - mc \right)\psi = 0`)}
    <p>Dirac's reading: the negative-energy states are all filled (a “sea”), and a hole in the sea behaves like a particle with the electron's mass and the opposite charge.</p>
  </div>
  ${photo("dirac", "Paul Dirac in 1933.", { portrait: true })}
</div>
${nobel(1933, "Erwin Schrödinger and Paul A.M. Dirac", "for the discovery of new productive forms of atomic theory")}

<h3 id="positron">The positron</h3>
<div class="duo wide-fig">
  <div class="prose">
    <p>In 1932 Carl Anderson photographed a cosmic-ray track in a cloud chamber in a magnetic field. It curved like an electron but the wrong way. A lead plate across the chamber showed which way it was going: it curves more tightly above the plate, after losing energy in it, so it came from below, and its charge is positive${cite("anderson1933")}.</p>
    <p>A proton would have stopped far sooner. It was a positive electron, the <b>positron</b>. A year later Blackett and Occhialini photographed electrons and positrons created in pairs out of gamma rays, as Dirac's theory says.</p>
  </div>
  ${photo("positron", "Anderson's photograph. The track enters from below, crosses the 6 mm lead plate, and curves more sharply above it.")}
</div>
${nobel(1936, "Carl D. Anderson", "for his discovery of the positron")}
${nobel(1948, "Patrick M.S. Blackett", "for his development of the Wilson cloud chamber method, and his discoveries therewith in the fields of nuclear physics and cosmic radiation")}

<h3 id="antiproton">The antiproton</h3>
<div class="prose">
  <p>If every particle has an antiparticle, the proton should too. Making a proton–antiproton pair in a collision with a proton at rest needs a beam energy found from the invariant mass of the collision:</p>
  ${eq(String.raw`\begin{gathered} (E + m_p c^2)^2 - p^2c^2 \ \ge\ (4 m_p c^2)^2 \\[4pt] \Longrightarrow\quad E \ \ge\ 7\, m_p c^2 \approx 6.6\ \text{GeV} \end{gathered}`)}
  <p>That is, a kinetic energy of about 5.6 GeV. Berkeley's Bevatron was built to reach it, and in 1955 Chamberlain, Segrè, Wiegand and Ypsilantis found the antiproton${cite("chamberlain1955")}.</p>
</div>
${nobel(1959, "Emilio Segrè and Owen Chamberlain", "for their discovery of the antiproton")}

<h3 id="crossing">Crossing symmetry</h3>
<div class="prose">
  <p>Feynman and Stückelberg replaced Dirac's sea with a cleaner picture: an antiparticle is a particle with negative energy travelling backwards in time. One consequence, which Griffiths calls crossing symmetry, is that any reaction can be rearranged by moving a particle to the other side and turning it into its antiparticle${cite("griffiths2008")}:</p>
  ${eq(String.raw`\begin{gathered} A + B \to C + D \\[4pt] \Longrightarrow\quad A \to \bar{B} + C + D, \\[4pt] \bar{C} + \bar{D} \to \bar{A} + \bar{B}, \ \ldots \end{gathered}`)}
  <p>(whenever energy allows it). A few neutral particles, like the photon and the \( \pi^0 \), are their own antiparticles.</p>
</div>
`);

//// 5. Neutrinos

const NEUTRINOS = sec(5, "neutrinos", "Neutrinos", "1930–1962", "Where does the energy go in beta decay?", String.raw`
<h3 id="beta">The missing energy</h3>
<div class="prose">
  <p>In beta decay a nucleus A turns into a nucleus B and emits an electron. If those are the only two products, the electron's energy is fixed by conservation of energy and momentum:</p>
  ${eq(String.raw`E_e = \frac{m_A^{2} - m_B^{2} + m_e^{2}}{2 m_A}\,c^{2}`)}
  <p>Experiments found instead a spread of energies, from zero up to that value. Niels Bohr was ready to give up energy conservation.</p>
</div>
${betaSpectrumFigure()}
<div class="duo">
  <div class="prose">
    <p>Wolfgang Pauli proposed instead a new, neutral, very light particle that carries off the rest. He did it in a letter to a physics meeting in Tübingen, which he skipped for a ball${cite("pauli1930")}:</p>
  </div>
  ${photo("pauli", "Wolfgang Pauli.", { portrait: true, width: 250 })}
</div>
<div class="letter">
  <p class="salute">Dear Radioactive Ladies and Gentlemen,</p>
  ${quote("I have hit upon a desperate remedy to save the “exchange theorem” of statistics and the law of conservation of energy.", "Pauli", "pauli1930", "orange")}
  ${quote("The mass of the neutrons should be of the same order of magnitude as the electron mass", "Pauli, calling them “neutrons”, two years before Chadwick's", "pauli1930", "orange")}
  ${quote("I agree that my remedy could seem incredible because one should have seen these neutrons much earlier if they really exist.", "Pauli", "pauli1930", "orange")}
  ${quote("Thus, dear radioactive people, look and judge.", "Pauli, 4 December 1930", "pauli1930", "orange")}
</div>
<div class="duo">
  <div class="prose">
    <p>Once Chadwick's neutron took the name, Enrico Fermi called Pauli's particle the <b>neutrino</b>, “little neutral one”, and in 1934 built a theory of beta decay on it${cite("fermi1934")}: in modern terms, a neutron turns into a proton, an electron and an antineutrino,</p>
    ${eq(String.raw`n \to p + e^{-} + \bar{\nu}_e`)}
    <p>The theory worked so well that the neutrino was believed long before it was seen.</p>
  </div>
  ${photo("fermi", "Enrico Fermi.")}
</div>

<h3 id="detection">Catching one</h3>
<div class="duo">
  <div class="prose">
    <p>A neutrino of a few MeV can pass through light-years of lead. Clyde Cowan and Frederick Reines used a nuclear reactor, which gives off about 10<sup>13</sup> antineutrinos per square centimetre per second, and tanks of water and scintillator next to it at Savannah River. They looked for inverse beta decay${cite("cowan1956")},</p>
    ${eq(String.raw`\bar{\nu}_e + p \to n + e^{+}`)}
    <p>whose signature is a double flash: the positron annihilating at once, then the neutron being captured a few microseconds later. In June 1956 they telegraphed Pauli. His reply:</p>
  </div>
  ${photo("cowanReines", "Clyde Cowan (left) and Frederick Reines.")}
</div>
${quote("Thanks for message. Everything comes to him who knows how to wait.", "Wolfgang Pauli, 1956 (the draft kept in his papers)", "cernTelegram", "orange")}
${nobel(1995, "Frederick Reines", "for the detection of the neutrino")}

<h3 id="numu">Two neutrinos</h3>
<div class="duo left">
  ${photo("lederman", "Leon Lederman.", { portrait: true })}
  <div class="prose">
    <p>Is the neutrino from pion decay the same as the one from beta decay? In 1962 Lederman, Schwartz, Steinberger and colleagues at Brookhaven made the first neutrino beam, from pion decays. When those neutrinos hit nuclei they produced muons, never electrons${cite("danby1962")}. There are two kinds, \( \nu_e \) and \( \nu_\mu \), each paired with its charged lepton.</p>
    <p>That pairing shows up as conservation laws: electron number and muon number are each conserved, which is why \( \mu^- \to e^- + \gamma \) has never been seen.</p>
  </div>
</div>
${table(["", "e⁻, ν<sub>e</sub>", "μ⁻, ν<sub>μ</sub>", "their antiparticles"], [
        ["electron number \\( L_e \\)", "+1", "0", "−1 for e⁺, ν̄<sub>e</sub>"],
        ["muon number \\( L_\\mu \\)", "0", "+1", "−1 for μ⁺, ν̄<sub>μ</sub>"],
    ])}
${nobel(1988, "Leon M. Lederman, Melvin Schwartz and Jack Steinberger", "for the neutrino beam method and the demonstration of the doublet structure of the leptons through the discovery of the muon neutrino")}
${idea("A loose end", `<p>From 1968 Raymond Davis counted neutrinos from the Sun in a tank of cleaning fluid deep in the Homestake mine, and found about a third of the number predicted${cite("davis1968")}. That deficit took thirty years to explain; see <a href="#oscillations">section 13</a>.</p>`, "q")}
`);

//// 6. Strange particles

const STRANGE = sec(6, "strange", "Strange particles", "1947–1960", "Why are some particles made fast but decay slowly?", String.raw`
<h3 id="kaons">V particles and the zoo</h3>
<div class="prose">
  <p>Late in 1947 Rochester and Butler found a cloud-chamber photograph of a neutral particle decaying into two charged tracks in the shape of a V${cite("rochester1947")}: the first kaon. The Λ followed in 1950, and in the 1950s accelerators and the bubble chamber turned the trickle into a flood.</p>
</div>
${photo("kaonPlate", "A kaon stops in the emulsion and decays into three pions, Bristol, 1949.")}
${quote("subnuclear zoo", "J. R. Oppenheimer's name for the crowd, 1956", "oppenheimer1956", "green")}
<div class="duo wide-fig">
  <div class="prose">
    <p>The bubble chamber, invented by Donald Glaser in 1952, is a tank of superheated liquid in which a charged particle leaves a trail of bubbles. Luis Alvarez's group at Berkeley built hydrogen chambers and the software to scan millions of photographs, and found dozens of short-lived <i>resonances</i>.</p>
  </div>
  ${photo("bebc", "The Big European Bubble Chamber at CERN, a later and much larger descendant.")}
</div>
${nobel(1960, "Donald A. Glaser", "for the invention of the bubble chamber")}
${nobel(1968, "Luis Alvarez", "for his decisive contributions to elementary particle physics, in particular the discovery of a large number of resonance states, made possible through his development of the technique of using hydrogen bubble chamber and data analysis")}

<h3 id="strangeness">Strangeness</h3>
<div class="prose">
  <p>What was strange: kaons and Λs were produced copiously, so by the strong force, in about 10<sup>−23</sup> s, but they lived 10<sup>−10</sup> s, the slowness of a weak decay. And they were always made in pairs:</p>
  ${eq(String.raw`\begin{gathered} \pi^{-} + p \to K^{0} + \Lambda \qquad\text{(often)}, \\[4pt] \pi^{-} + p \to \pi^{0} + \Lambda \qquad\text{(never)} \end{gathered}`)}
  <p>Gell-Mann and, independently, Nakano and Nishijima explained it in 1953 with a new conserved number, <b>strangeness</b> \( S \)${cite("gellmann1953", "nakano1953")}. The strong force conserves it, so strange particles are made in pairs with opposite \( S \); the weak force does not, so a lone strange particle can only decay weakly, and slowly. Charge, isospin, baryon number and strangeness are tied together:</p>
  ${eq(String.raw`Q = I_3 + \frac{B + S}{2}`)}
</div>

<h3 id="parity">Parity falls</h3>
<div class="duo left">
  ${photo("wu", "Chien-Shiung Wu in 1963.")}
  <div class="prose">
    <p>Two strange mesons, the “τ” and the “θ”, had the same mass and lifetime but decayed into states of opposite parity, so they had to be different, unless the weak force could tell left from right. In 1956 Lee and Yang pointed out that nobody had ever tested whether it could${cite("leeyang1956")}.</p>
    <p>Chien-Shiung Wu did, within months. She lined up the spins of cobalt-60 nuclei a few thousandths of a degree above absolute zero, and the beta-decay electrons came out preferentially opposite to the spin${cite("wu1957")}. A mirror image of the experiment would not give the same result. τ and θ were one particle, the K<sup>+</sup>.</p>
  </div>
</div>
${nobel(1957, "Chen Ning Yang and Tsung-Dao Lee", "for their penetrating investigation of the so-called parity laws which has led to important discoveries regarding the elementary particles")}
${nobel(1980, "James Cronin and Val Fitch", "for the discovery of violations of fundamental symmetry principles in the decay of neutral K-mesons")}
`);

//// 7. The Eightfold Way

const EIGHTFOLD = sec(7, "eightfold", "The Eightfold Way", "1961–1964", "Is there a pattern in the zoo?", String.raw`
<h3 id="octets">Octets</h3>
<div class="duo">
  <div class="prose">
    <p>In 1961 Murray Gell-Mann and, independently, Yuval Ne'eman arranged the hadrons by charge and strangeness${cite("gellmann1961", "neeman1961")}. The lightest mesons and baryons fall into hexagons of eight. Gell-Mann named the scheme after Buddhism's eightfold path, which a textbook describes as</p>
    ${quote("a slightly irreverent reference to the Noble Eightfold Path, a set of principles for right living in Buddhism.", "Young and Freedman", "eightfoldName", "purple")}
  </div>
  ${photo("gellmann", "Murray Gell-Mann in 1965.", { portrait: true })}
</div>
${eightfoldFigure()}

<h3 id="omega">A prediction: the Ω⁻</h3>
<div class="duo wide-fig">
  <div class="prose">
    <p>The spin-3/2 baryons should form a triangle of ten. In 1962 nine were known, and the rows were evenly spaced in mass. Gell-Mann predicted the tenth, the \( \Omega^- \): strangeness −3, charge −1, mass about 1680 MeV, and, since nothing lighter with \( S = -3 \) existed for it to decay into strongly, a long, weak lifetime.</p>
    ${table(["row", "S", "mass (MeV)", "step"], [
        ["Δ", "0", "1232", ""],
        ["Σ*", "−1", "1385", "153"],
        ["Ξ*", "−2", "1533", "148"],
        ["Ω⁻", "−3", "1672", "139"],
    ], [1, 2, 3])}
    <p>In 1964 a Brookhaven bubble chamber found it: one event, with exactly those properties${cite("barnes1964")}.</p>
  </div>
  ${decupletFigure()}
</div>
${nobel(1969, "Murray Gell-Mann", "for his contributions and discoveries concerning the classification of elementary particles and their interactions")}
`);

//// 8. What counts as a particle?

const DEMOCRACY = sec(8, "democracy", "What counts as a particle?", "1952–1973", "If everything is a bound state, what is a particle?", String.raw`
<h3 id="resonances">Particles that live for 10⁻²⁴ seconds</h3>
<div class="prose">
  <p>In 1952 Fermi's group in Chicago fired pions at protons and found that the chance of a collision shot up near one energy and fell away again. The pion and the proton were briefly sticking together as a new state, now called the Δ(1232), which falls apart about \( 6 \times 10^{-24} \) s later, in roughly the time light takes to cross a proton. It never leaves a track. It shows up only as a bump in a graph, and the width \( \Gamma \) of the bump measures its lifetime:</p>
</div>
${eq(String.raw`\begin{gathered} \sigma(E) \propto \frac{(\Gamma/2)^2}{(E - M)^2 + (\Gamma/2)^2} \\[4pt] \tau = \frac{\hbar}{\Gamma} \end{gathered}`)}
<div class="prose">
  <p>Bubble chambers in the 1950s and 60s found such bumps by the dozen, and the tables of “particles” grew with every edition. Is a bump a particle? Nothing in the numbers draws a line. Lifetimes run continuously across more than fifty orders of magnitude, and a stable proton and a Δ differ in degree, not in kind:</p>
  ${table(["particle", "quarks", "lifetime", "width Γ = ħ/τ"], [
      ["proton", "uud", "stable (over 10<sup>34</sup> years)", "0"],
      ["neutron", "udd", "879 s", "7.5 × 10<sup>−19</sup> eV"],
      ["π<sup>+</sup>", "u d̄", "2.6 × 10<sup>−8</sup> s", "2.5 × 10<sup>−8</sup> eV"],
      ["π<sup>0</sup>", "u ū, d d̄", "8.4 × 10<sup>−17</sup> s", "7.8 eV"],
      ["ρ(770)", "u ū, d d̄", "4.4 × 10<sup>−24</sup> s", "149 MeV"],
      ["Δ(1232)", "uud and kin", "5.6 × 10<sup>−24</sup> s", "117 MeV"],
  ], [2, 3])}
  <p>Lifetimes and widths are from the Particle Data Group${cite("pdg2024")}.</p>
</div>

<h3 id="ladders">Ladders without a top</h3>
<div class="prose">
  <p>In 1959 Tullio Regge, studying scattering from a potential, treated angular momentum as a continuous variable and found that the bound states of a potential lie on smooth curves, now called Regge trajectories${cite("regge1959")}: the same system spun up to higher and higher angular momentum. In 1961 Geoffrey Chew and Steven Frautschi plotted the hadrons this way, spin against mass squared, and found them on straight lines${cite("chew1961")}. Each line is a ladder of states, and nothing in it says where the ladder stops.</p>
</div>
${chewFrautschiFigure()}

<h3 id="bootstrap">Nuclear democracy</h3>
<div class="prose">
  <p>Chew drew a radical conclusion. If every hadron is a bound state, then perhaps none is fundamental: each is made of the others, held together by exchanging the others, and the whole set is fixed by the requirement that it be consistent with itself. He called this the <b>bootstrap</b>, and gave up fields for the scattering amplitudes alone. The title of his 1961 paper with Frautschi says it: a “principle of equivalence for all strongly interacting particles”${cite("chew1961")}.</p>
</div>
${quote("As suggested by Gell-Mann, Chew advocated for nuclear democracy, the idea that there was no hadron that was more elementary than the others.", "Wikipedia, on Geoffrey Chew", "wikiChew", "green")}
<div class="prose">
  <p>The contrast was with quantum electrodynamics, where a few fields are put in by hand. In the 1960s Berkeley's bootstrap was a serious rival to field theory, and for the strong force often the favourite${cite("kaiser2002")}.</p>
  <p>In 1965 Rolf Hagedorn followed the idea to its end${cite("hagedorn1965")}. Suppose the number of hadron species of mass \( m \) grows exponentially,</p>
</div>
${eq(String.raw`\rho(m) \;\propto\; e^{\,m/T_H}`)}
<div class="prose">
  <p>Then heating a gas of hadrons past a point does not make them move faster. The energy goes into making new, heavier kinds instead, and</p>
</div>
${quote("the temperature becomes stuck at a limiting value", "Wikipedia's summary of Hagedorn's result", "wikiHagedorn", "green")}
<div class="prose">
  <p>Hagedorn put that limit at about 160 MeV, nearly \( 2 \times 10^{12} \) K. In 1968 Gabriele Veneziano wrote down a scattering amplitude with infinitely many straight trajectories built in${cite("veneziano1968")}, and within two years Nambu, Nielsen and Susskind saw that it described a vibrating string. String theory began as a theory of hadrons.</p>
</div>

<h3 id="settled">How it was settled</h3>
<div class="prose">
  <p>From 1969, electrons fired into protons at SLAC bounced off hard, point-like pieces inside (<a href="#dis">next section</a>)${cite("bloom1969")}. Hadrons had constituents after all, and by 1973 there was a field theory of them, QCD. Both sides turned out partly right.</p>
  <p>The ladders are real. A quark and an antiquark are joined by a tube of gluon field with a fixed energy per unit length \( \kappa \), which acts like a string. Spinning such a string gives exactly a straight line of spin against mass squared, with a slope fixed by the tension:</p>
</div>
${eq(String.raw`\begin{gathered} J = \alpha_0 + \alpha' M^2, \qquad \alpha' = \frac{1}{2\pi\kappa} \\[4pt] \alpha' \approx 0.9\ \text{GeV}^{-2} \;\Rightarrow\; \kappa \approx 0.9\ \text{GeV/fm} \end{gathered}`)}
<div class="prose">
  <p>That tension is about 140,000 newtons, the weight of a 15-tonne lorry, and it is why quarks cannot be pulled out. The tower of states really is endless: there is a spin-5, a spin-6 and so on, heavier, broader and harder to see, until neighbouring bumps run together. Democracy holds among hadrons, too. The Δ<sup>+</sup> is the same three quarks as the proton with their spins lined up, no more and no less elementary than it. Hagedorn's limiting temperature is now read as the point where hadrons melt into a plasma of quarks and gluons.</p>
  <p>What failed was the claim that nothing lies underneath. The infinite tower is the spectrum of a few fields, as the endless energy levels of hydrogen are the spectrum of one electron and one proton.</p>
</div>

<h3 id="what-counts">So what counts?</h3>
<div class="prose">
  <p>Hydrogen raises the real question. Its excited states are not called new particles, but the Δ is. The difference is scale. Exciting hydrogen costs about 10 eV out of 938 MeV, one part in \( 10^8 \), so the excited atom weighs the same as before. Exciting a proton into a Δ costs 294 MeV, a third of its mass: it has a clearly different mass, and a mass is what a particle detector sees.</p>
  <p>The definition physicists use came from Eugene Wigner in 1939${cite("wigner1939")}. In empty space, a particle is whatever has a definite mass and spin, because those are the two labels relativity allows a single isolated thing to have. A student once gave this answer to the question “What is a particle?” on the first day of a course in quantum field theory, as Mark Van Raamsdonk recalled it:</p>
</div>
${quote("An irreducible representation of the Poincaré group", "a classmate's answer, as told to Quanta Magazine", "quanta2020", "blue")}
<div class="prose">
  <p>By that definition a hydrogen atom is a particle, and so is a Δ, as long as it lives long enough to have a mass worth quoting: in practice, as long as its bump is narrower than the gaps to its neighbours. Whether it is <i>elementary</i> is a separate question, with an answer that depends on how closely you have looked:</p>
  ${table(["kind", "what it is", "examples"], [
      ["elementary", "an excitation of one of the fields in our best theory, with no size yet measured", "electron, quarks, gluon, photon, Higgs"],
      ["composite", "a bound state with a definite mass and spin", "proton, pion, deuteron, hydrogen atom"],
      ["resonance", "a composite so short-lived that it is a bump, not a track", "Δ(1232), ρ(770), most of the hadron tables"],
      ["quasiparticle", "an excitation of a material, which exists only inside it", "phonon, magnon, a hole in a semiconductor"],
  ])}
</div>
${idea("The list has changed before", String.raw`<p>The proton was elementary until 1969. Even now, at energies below about 1 GeV, physicists describe pions with a field of their own and get correct answers, because at that resolution they cannot see the quarks. “Elementary” means elementary as far as anyone has looked; the electron and the quarks are point-like down to about 10<sup>−18</sup> m. Neither the bootstrap's “nothing is fundamental” nor the old “these three are” is the final word: each was the best answer at its resolution.</p>`)}
`);

//// 9. The quark model

const QUARKS = sec(9, "quarks", "The quark model", "1964–1979", "Why do these patterns exist?", String.raw`
<h3 id="proposal">Three quarks</h3>
<div class="prose">
  <p>Patterns in a periodic table point to structure inside. In 1964 Gell-Mann and George Zweig independently proposed that hadrons are made of three smaller particles with fractional charges${cite("gellmann1964", "zweig1964")}. Zweig called them aces. Gell-Mann's name stuck:</p>
</div>
${quote("In 1963, when I assigned the name “quark” to the fundamental constituents of the nucleon, I had the sound first, without the spelling, which could have been “kwork”.", "Murray Gell-Mann, 1994", "gellmann1994", "purple")}
<p class="prose">The spelling came from a line in Finnegans Wake, “Three quarks for Muster Mark!”${cite("joyce1939")}.</p>
${table(["quark", "charge Q", "strangeness S", "baryon number"], [
        ["u (up)", "\\( +\\tfrac{2}{3} \\)", "0", "\\( \\tfrac{1}{3} \\)"],
        ["d (down)", "\\( -\\tfrac{1}{3} \\)", "0", "\\( \\tfrac{1}{3} \\)"],
        ["s (strange)", "\\( -\\tfrac{1}{3} \\)", "−1", "\\( \\tfrac{1}{3} \\)"],
    ])}
<div class="prose">
  <p>Two rules generate everything: a baryon is three quarks, a meson is a quark and an antiquark. So</p>
  ${eq(String.raw`\begin{gathered} p = uud, \quad n = udd, \\[4pt] \Omega^{-} = sss, \quad \Delta^{++} = uuu, \\[4pt] \pi^{+} = u\bar{d}, \quad K^{+} = u\bar{s} \end{gathered}`)}
  <p>and the octets and the decuplet fall out of the counting (worked through on the <a href="hadrons.html#multiplets">hadrons page</a>). But nobody had seen a free quark, or a particle with charge \( \tfrac{1}{3} \), and many physicists treated quarks as bookkeeping.</p>
</div>

<h3 id="color">Color</h3>
<div class="prose">
  <p>The Δ<sup>++</sup> is three up quarks with spins aligned: three identical fermions in the same state, which the Pauli exclusion principle forbids. In 1964 Oscar Greenberg proposed that quarks carry an extra label that takes three values${cite("greenberg1964")}; Han and Nambu proposed a similar three-valued charge${cite("hannambu1965")}. It came to be called <b>color</b>: red, green, blue. The three quarks in a baryon all have different colors, which makes the state antisymmetric and Pauli is satisfied. The rule that only color-neutral combinations exist is why hadrons come as \( qqq \) and \( q\bar{q} \), and why there are eight gluons and not nine. All of that has its own page: <a href="hadrons.html">Hadrons and color</a>.</p>
</div>

<h3 id="dis">Seeing quarks</h3>
<div class="duo wide-fig">
  <div class="prose">
    <p>In 1968–69 a SLAC–MIT team fired 20 GeV electrons from the new two-mile linear accelerator at protons${cite("bloom1969")}. As in Rutherford's experiment, far more electrons scattered at large angles than a smooth proton allowed: it has hard, point-like pieces inside. Feynman called them partons; they turned out to be quarks, and gluons.</p>
  </div>
  ${photo("slac", "SLAC's two-mile linear accelerator from the air.")}
</div>
${nobel(1990, "Jerome I. Friedman, Henry W. Kendall and Richard E. Taylor", "for their pioneering investigations concerning deep inelastic scattering of electrons on protons and bound neutrons, which have been of essential importance for the development of the quark model in particle physics")}

<h3 id="freedom">Asymptotic freedom</h3>
<div class="prose">
  <p>A puzzle remained: inside the proton the quarks rattle around almost freely, but they cannot be pulled out. In 1973 Gross and Wilczek, and Politzer, showed that the theory of color, quantum chromodynamics, behaves exactly so${cite("gross1973", "politzer1973")}. Its coupling weakens at short distances (high momentum \( Q \)) and grows at long ones:</p>
  ${eq(String.raw`\begin{gathered} \alpha_s(Q^{2}) = \frac{12\pi}{(33 - 2n_f)\,\ln\!\left(Q^{2}/\Lambda^{2}\right)}, \\[4pt] \Lambda \approx 0.2\ \text{GeV} \end{gathered}`)}
  <p>with \( n_f \) the number of quark flavors light enough to matter. At the Z mass \( \alpha_s \approx 0.118 \)${cite("pdg2024")}. In 1979 the TASSO experiment at DESY saw electron–positron collisions produce three jets of hadrons, the third from a gluon${cite("tasso1979")}.</p>
</div>
${nobel(2004, "David J. Gross, H. David Politzer and Frank Wilczek", "for the discovery of asymptotic freedom in the theory of the strong interaction")}
`);

//// 10. The November Revolution

const NOVEMBER = sec(10, "november", "The November Revolution and after", "1974–2000", "How many quarks are there?", String.raw`
<h3 id="charm">Charm</h3>
<div class="prose">
  <p>In 1970 Glashow, Iliopoulos and Maiani argued that a fourth quark, charm, would explain why certain kaon decays are so rare${cite("gim1970")}. On 11 November 1974 two groups announced the same new particle at 3.1 GeV: Samuel Ting's at Brookhaven, which called it J, and Burton Richter's at SLAC, which called it ψ${cite("aubert1974", "augustin1974")}. Its width, 93 keV, is about a thousand times narrower than a typical hadron's, so it lives a thousand times longer. It is \( c\bar{c} \), and the quark model became hard to doubt.</p>
</div>
${portraits([["ting", "Samuel Ting, 1977"], ["richter", "Burton Richter, 1976"]])}
${nobel(1976, "Burton Richter and Samuel C.C. Ting", "for their pioneering work in the discovery of a heavy elementary particle of a new kind")}

<h3 id="tau">A third lepton</h3>
<div class="duo left">
  ${photo("perl", "Martin Perl.", { portrait: true, width: 150 })}
  <div class="prose">
    <p>In 1975 Martin Perl's group at SLAC found electron–positron collisions that produced one electron and one muon and nothing else visible${cite("perl1975")}. They came from pairs of a new, heavy lepton, the <b>tau</b> (1777 MeV), each decaying with neutrinos carrying off the rest.</p>
  </div>
</div>
${nobel(1995, "Martin L. Perl", "for the discovery of the tau lepton")}

<h3 id="bottom">Bottom, top and the third generation</h3>
<div class="duo wide-fig">
  <div class="prose">
    <p>A third lepton suggested a third pair of quarks, and in 1973 Kobayashi and Maskawa had shown that a third generation would let the weak force treat matter and antimatter slightly differently${cite("km1973")}. The Υ (upsilon, \( b\bar{b} \), 9.46 GeV) was found at Fermilab in 1977 by Leon Lederman's group${cite("herb1977")}. The top quark, at 173 GeV about as heavy as a gold atom, took until 1995 and the Tevatron${cite("cdf1995", "d01995")}. The tau neutrino was seen directly by DONUT in 2000${cite("donut2001")}.</p>
  </div>
  ${photo("tevatron", "Fermilab, with the Tevatron's 6.3 km ring.")}
</div>
${table(["generation", "quarks", "found", "leptons", "found"], [
        ["I", "u, d", "1968 (inside the proton)", "e, ν<sub>e</sub>", "1897, 1956"],
        ["II", "s, c", "1947 (kaon), 1974", "μ, ν<sub>μ</sub>", "1937, 1962"],
        ["III", "b, t", "1977, 1995", "τ, ν<sub>τ</sub>", "1975, 2000"],
    ])}
<p class="prose">Is there a fourth? The Z boson's decay width counts the light neutrinos it can decay into. The LEP experiments measured \( N_\nu = 2.984 \pm 0.008 \)${cite("lepz2006")}: three generations, unless a fourth has a neutrino heavier than 45 GeV.</p>
${nobel(2008, "Makoto Kobayashi and Toshihide Maskawa", "for the discovery of the origin of the broken symmetry which predicts the existence of at least three families of quarks in nature")}
`);

//// 11. Intermediate vector bosons

const BOSONS = sec(11, "bosons", "Intermediate vector bosons", "1961–1983", "What carries the weak force?", String.raw`
<h3 id="contact">Fermi's theory runs out</h3>
<div class="prose">
  <p>Fermi's beta decay was a contact interaction: four particles meeting at a point, with strength \( G_F = 1.166 \times 10^{-5}\ \text{GeV}^{-2} \). Its cross-sections grow with the square of the collision energy, which cannot go on forever; the theory stops making sense at a few hundred GeV. A carrier particle, as for Yukawa's force, would soften it, and the weak force's short range means the carrier is heavy.</p>
</div>

<h3 id="electroweak">Electroweak unification</h3>
<div class="prose">
  <p>Glashow (1961), Weinberg (1967) and Salam (1968) built a single theory of the weak and electromagnetic forces with four carriers, the photon, \( W^+ \), \( W^- \) and \( Z^0 \)${cite("glashow1961", "weinberg1967", "salam1968")}. The W and Z get their mass from the Higgs mechanism (<a href="#higgs">section 12</a>) and the photon does not. The theory predicts their masses from the weak mixing angle \( \theta_W \):</p>
  ${eq(String.raw`\begin{gathered} M_W = \left( \frac{\pi \alpha}{\sqrt{2}\,G_F} \right)^{1/2} \frac{1}{\sin\theta_W} \\[4pt] \approx \frac{37.3\ \text{GeV}}{\sin\theta_W}, \qquad M_Z = \frac{M_W}{\cos\theta_W} \end{gathered}`)}
  <p>With \( \sin^2\theta_W \approx 0.23 \), about 78 and 89 GeV at this, lowest, order. In 1971 't Hooft and Veltman showed the theory gives finite answers at every order.</p>
</div>
${portraits([["glashow", "Sheldon Glashow"], ["salam", "Abdus Salam"], ["weinberg", "Steven Weinberg"]])}
${nobel(1979, "Sheldon Glashow, Abdus Salam and Steven Weinberg", "for their contributions to the theory of the unified weak and electromagnetic interaction between elementary particles, including, inter alia, the prediction of the weak neutral current")}
${nobel(1999, "Gerardus 't Hooft and Martinus J.G. Veltman", "for elucidating the quantum structure of electroweak interactions in physics")}

<h3 id="neutral">Neutral currents</h3>
<div class="duo">
  <div class="prose">
    <p>The Z predicts something Fermi's theory lacks: weak interactions where no charge changes hands, such as a neutrino bouncing off an electron. In 1973 the Gargamelle bubble chamber at CERN, filled with 18 tonnes of freon and bombarded by neutrinos, found them${cite("hasert1973")}: an electron set moving by nothing visible.</p>
  </div>
  ${photo("gargamelle", "The Gargamelle event: the beam enters from below, invisible; one electron starts in the middle of the chamber.")}
</div>

<h3 id="wz">W and Z found</h3>
<div class="duo wide-fig">
  <div class="prose">
    <p>Making 90 GeV particles needed a collider. Carlo Rubbia proposed turning CERN's SPS into a proton–antiproton collider, which needed dense beams of antiprotons; Simon van der Meer's “stochastic cooling” made them. In January 1983 the UA1 and UA2 experiments announced the W, and in May the Z${cite("ua1w1983", "ua2w1983", "ua1z1983")}, at the predicted masses. Today: \( M_W = 80.369\ \text{GeV} \), \( M_Z = 91.188\ \text{GeV} \)${cite("pdg2024")}.</p>
  </div>
  ${photo("ua1", "Part of the UA1 detector, now on display.")}
</div>
${nobel(1984, "Carlo Rubbia and Simon van der Meer", "for their decisive contributions to the large project, which led to the discovery of the field particles W and Z, communicators of weak interaction")}
`);

//// 12. The Standard Model

const STANDARD = sec(12, "standard", "The Standard Model", "1978–2012", "Is that everything?", String.raw`
<h3 id="sm">Three forces, one structure</h3>
<div class="prose">
  <p>By the late 1970s it had a name. Quantum electrodynamics (QED), quantum chromodynamics (QCD) and electroweak theory are all gauge theories, of the symmetry groups</p>
  ${eq(String.raw`SU(3)_{\text{color}} \times SU(2)_{L} \times U(1)_{Y}`)}
  <p>and each force is carried by one boson per generator of its group: \( 3^2 - 1 = 8 \) gluons, \( 2^2 - 1 = 3 \) for SU(2) plus 1 for U(1), which mix into the W<sup>±</sup>, the Z and the photon. QED was the model for the rest; its prediction of the electron's magnetic moment agrees with experiment to about one part in a trillion.</p>
</div>
${quote("The Standard Model explains how the basic building blocks of matter interact, governed by four fundamental forces.", "CERN", "cernSM", "cyan")}
${nobel(1965, "Sin-Itiro Tomonaga, Julian Schwinger and Richard P. Feynman", "for their fundamental work in quantum electrodynamics, with deep-ploughing consequences for the physics of elementary particles")}

<h3 id="higgs">The Higgs boson</h3>
<div class="duo left">
  ${photo("higgs", "Peter Higgs.", { portrait: true })}
  <div class="prose">
    <p>A gauge symmetry seems to require massless carriers, and the W and Z are heavy. In 1964 three groups, Englert and Brout; Higgs; and Guralnik, Hagen and Kibble, showed how a field filling space can break the symmetry and give them mass${cite("englert1964", "higgs1964", "guralnik1964")}. Higgs pointed out that the field comes with a particle.</p>
    ${quote("The Higgs field was proposed in 1964 as a new kind of field that fills the entire Universe and gives mass to all elementary particles.", "CERN", "cernHiggs", "yellow")}
  </div>
</div>
<div class="duo wide-fig">
  <div class="prose">
    <p>Finding it took the Large Hadron Collider, a 27 km ring that collides protons at up to 13.6 TeV, and two detectors the size of buildings.</p>
    ${quote("On 4 July 2012, the ATLAS and CMS experiments at CERN's Large Hadron Collider announced they had each observed a new particle in the mass region around 126 GeV.", "CERN", "cernSM", "yellow")}
    <p>Its mass is now 125.20 GeV${cite("pdg2024")}, it has spin zero, and it couples to each particle in proportion to that particle's mass, as predicted${cite("atlas2012", "cms2012")}. More on the <a href="higgs.html">Higgs page</a>.</p>
  </div>
  ${photo("cmsEvent", "A Higgs candidate in CMS, 2012: two high-energy photons (green) out of the debris of a proton collision.")}
</div>
${nobel(2013, "François Englert and Peter Higgs", "for the theoretical discovery of a mechanism that contributes to our understanding of the origin of mass of subatomic particles, and which recently was confirmed through the discovery of the predicted fundamental particle, by the ATLAS and CMS experiments at CERN's Large Hadron Collider")}
`);

//// 13. After Griffiths

const BEYOND = sec(13, "after", "After Griffiths", "1998–2026", "What does the Standard Model leave out?", String.raw`
<p class="prose">Griffiths' history ends with the Standard Model complete except for the Higgs. A few things have happened since.</p>

<h3 id="oscillations">Neutrinos change flavor</h3>
<div class="duo">
  <div class="prose">
    <p>In 1998 Super-Kamiokande, 50,000 tonnes of water under a Japanese mountain, found that muon neutrinos made by cosmic rays in the atmosphere go missing, and more so for those coming up through the Earth, 13,000 km, than for those coming down from 20 km overhead${cite("superk1998")}. In 2002 SNO counted all three flavors of solar neutrino and found the total matches the Sun's output: Davis's missing two-thirds had turned into the other flavors on the way${cite("sno2002")}.</p>
    <p>Changing flavor in flight requires the neutrinos to have different masses. For two flavors,</p>
  </div>
  ${photo("superk", "A 1:135 model of Super-Kamiokande, lined with photomultiplier tubes.")}
</div>
${eq(String.raw`\begin{gathered} P(\nu_\mu \to \nu_\tau) \\[2pt] = \sin^{2}(2\theta)\,\sin^{2}\!\left( 1.27\,\frac{\Delta m^{2}\,L}{E} \right) \\[4pt] \Delta m^{2} \text{ in eV}^{2},\ L \text{ in km},\ E \text{ in GeV} \end{gathered}`)}
<p class="prose">The Standard Model as written has massless neutrinos; this was the first crack. There is a <a href="leptons.html#oscillations">lab for this formula</a> on the leptons page. In 2025 KATRIN put the upper bound on the neutrino mass at 0.45 eV, about a millionth of the electron's${cite("katrin2025")}.</p>
${nobel(2002, "Raymond Davis Jr. and Masatoshi Koshiba", "for pioneering contributions to astrophysics, in particular for the detection of cosmic neutrinos")}
${nobel(2015, "Takaaki Kajita and Arthur B. McDonald", "for the discovery of neutrino oscillations, which shows that neutrinos have mass")}

<h3 id="exotic">Exotic hadrons</h3>
<div class="prose">
  <p>Color neutrality allows more than \( qqq \) and \( q\bar{q} \). Belle's X(3872) in 2003 behaves like four quarks${cite("belle2003")}; LHCb found pentaquarks, \( uudc\bar{c} \), in 2015${cite("lhcb2015")}, and a long-lived tetraquark with two charm quarks in 2022${cite("lhcbtcc2022")}. Why these are allowed is on the <a href="hadrons.html#exotic">hadrons page</a>.</p>
</div>

<h3 id="cosmic">Neutrinos from space</h3>
<div class="prose">
  <p>IceCube, a cubic kilometre of Antarctic ice watched by 5160 light sensors, reported in 2013 the first evidence for high-energy neutrinos from astrophysical sources, with energies up to a PeV, about a billion times those of neutrinos from the Sun${cite("icecube2013")}. The only neutrinos seen before from outside the Solar System were a burst of low-energy ones from supernova 1987A, caught by Koshiba's Kamiokande. Neutrinos travel straight from the most violent places in the universe, through anything in the way.</p>
</div>
${nobel(2026, "Francis Halzen", "for decisive contributions to the IceCube Neutrino Observatory and the discovery of high-energy neutrinos of astrophysical origin")}

<h3 id="open">What is still open</h3>
<div class="prose">
  ${quote("...the most familiar force in our everyday lives, gravity, is not part of the Standard Model...", "CERN", "cernSM", "cyan")}
  <ul>
    <li><b>Gravity.</b> No quantum theory of it is tested.</li>
    <li><b>Dark matter.</b> Ordinary matter is about 5% of the universe's energy; dark matter about 26%, dark energy about 69%${cite("planck2018")}. No Standard Model particle can be the dark matter.</li>
    <li><b>Matter over antimatter.</b> The Big Bang made both, and matter won. Sakharov listed in 1967 what that needs${cite("sakharov1967")}; the Standard Model's CP violation is too small.</li>
    <li><b>Why three generations,</b> and why these masses, spread from under an eV to 173 GeV.</li>
  </ul>
  <p>These are the subject of the <a href="beyond.html">Beyond page</a>.</p>
</div>
`);

export const SECTIONS = [CLASSICAL, PHOTON, MESONS, ANTI, NEUTRINOS, STRANGE, EIGHTFOLD, DEMOCRACY, QUARKS, NOVEMBER, BOSONS, STANDARD, BEYOND].join("\n") + nextLinks([
    ["index.html", "The map", "every particle on one canvas"],
    ["hadrons.html", "Hadrons and color", "why qqq and qq̄, and why 8 gluons"],
    ["forces.html", "Forces", "carriers, ranges and strengths"],
    ["references.html", "References", "every source quoted here"],
]);
