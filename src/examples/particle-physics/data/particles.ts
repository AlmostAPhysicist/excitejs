// particles.ts
//
// The seventeen particles of the Standard Model (plus the hypothetical
// graviton and three hadrons for the map), with the numbers the map and the
// pages print. Masses are the Particle Data Group's 2024 averages [pdg2024],
// rounded; quark masses are MS-bar masses (u, d, s at 2 GeV; c, b at their own
// mass), the top is its directly measured mass. Neutrino masses are bounded by
// KATRIN's direct measurement [katrin2025].

export type Family = "quark" | "lepton" | "gauge" | "scalar" | "graviton" | "hadron";
export type Force = "strong" | "em" | "weak";

export interface Particle {
    id: string;
    symbol: string;        // as drawn on the map (Unicode)
    tex: string;           // as typeset by MathJax
    name: string;
    family: Family;
    generation?: 1 | 2 | 3;
    mass: string;          // display string, with units
    mass_mev: number | null; // for charts; null when only bounded
    charge: string;        // in units of e
    spin: string;
    forces: Force[];       // which interactions it feels
    blurb: string;         // one or two sentences, plain text
    page: string;          // where to read more
    content?: string;      // hadrons: quark content
}

const Q: Force[] = ["strong", "em", "weak"];
const L: Force[] = ["em", "weak"];

export const PARTICLES: Particle[] = [
    // quarks
    { id: "u", symbol: "u", tex: "u", name: "up", family: "quark", generation: 1, mass: "2.16 MeV", mass_mev: 2.16, charge: "+2/3", spin: "1/2", forces: Q, page: "hadrons.html", blurb: "The lightest quark. Two ups and a down make a proton." },
    { id: "c", symbol: "c", tex: "c", name: "charm", family: "quark", generation: 2, mass: "1.273 GeV", mass_mev: 1273, charge: "+2/3", spin: "1/2", forces: Q, page: "history.html#november", blurb: "Predicted in 1970 to cancel unseen decays (the GIM mechanism), found inside the J/ψ in November 1974." },
    { id: "t", symbol: "t", tex: "t", name: "top", family: "quark", generation: 3, mass: "172.6 GeV", mass_mev: 172570, charge: "+2/3", spin: "1/2", forces: Q, page: "higgs.html", blurb: "The heaviest known elementary particle, about as heavy as a gold atom. It decays before it can form a hadron." },
    { id: "d", symbol: "d", tex: "d", name: "down", family: "quark", generation: 1, mass: "4.70 MeV", mass_mev: 4.70, charge: "−1/3", spin: "1/2", forces: Q, page: "hadrons.html", blurb: "Two downs and an up make a neutron. Turning a d into a u is beta decay." },
    { id: "s", symbol: "s", tex: "s", name: "strange", family: "quark", generation: 2, mass: "93.5 MeV", mass_mev: 93.5, charge: "−1/3", spin: "1/2", forces: Q, page: "history.html#strange", blurb: "Carried by the 'strange' kaons and hyperons of 1947: made quickly by the strong force, decaying slowly by the weak one." },
    { id: "b", symbol: "b", tex: "b", name: "bottom", family: "quark", generation: 3, mass: "4.183 GeV", mass_mev: 4183, charge: "−1/3", spin: "1/2", forces: Q, page: "history.html#november", blurb: "Found in 1977 inside the Υ (upsilon) at Fermilab. Its decays are a main window on CP violation." },
    // leptons
    { id: "e", symbol: "e", tex: "e", name: "electron", family: "lepton", generation: 1, mass: "0.511 MeV", mass_mev: 0.51099895, charge: "−1", spin: "1/2", forces: L, page: "history.html#classical", blurb: "The first elementary particle found (Thomson, 1897). It carries chemistry, electricity and almost all of everyday physics." },
    { id: "mu", symbol: "μ", tex: "\\mu", name: "muon", family: "lepton", generation: 2, mass: "105.66 MeV", mass_mev: 105.6583755, charge: "−1", spin: "1/2", forces: L, page: "leptons.html", blurb: "A heavy electron that lives 2.2 μs. Rabi's reaction to it: “Who ordered that?”" },
    { id: "tau", symbol: "τ", tex: "\\tau", name: "tau", family: "lepton", generation: 3, mass: "1776.9 MeV", mass_mev: 1776.93, charge: "−1", spin: "1/2", forces: L, page: "leptons.html", blurb: "The third charged lepton (Perl, 1975), heavy enough to decay into hadrons." },
    { id: "ve", symbol: "ν_e", tex: "\\nu_e", name: "electron neutrino", family: "lepton", generation: 1, mass: "< 0.45 eV", mass_mev: null, charge: "0", spin: "1/2", forces: ["weak"], page: "leptons.html", blurb: "Pauli's 'desperate remedy' of 1930, first detected at a reactor in 1956." },
    { id: "vmu", symbol: "ν_μ", tex: "\\nu_\\mu", name: "muon neutrino", family: "lepton", generation: 2, mass: "< 0.45 eV", mass_mev: null, charge: "0", spin: "1/2", forces: ["weak"], page: "leptons.html", blurb: "Shown to be a different particle from νₑ at Brookhaven in 1962." },
    { id: "vtau", symbol: "ν_τ", tex: "\\nu_\\tau", name: "tau neutrino", family: "lepton", generation: 3, mass: "< 0.45 eV", mass_mev: null, charge: "0", spin: "1/2", forces: ["weak"], page: "leptons.html", blurb: "The last Standard Model fermion to be seen directly (DONUT, Fermilab, 2000)." },
    // bosons
    { id: "g", symbol: "g", tex: "g", name: "gluon", family: "gauge", mass: "0", mass_mev: 0, charge: "0", spin: "1", forces: ["strong"], page: "hadrons.html#gluons", blurb: "Carries the strong force, and color charge itself: eight kinds, not nine." },
    { id: "gamma", symbol: "γ", tex: "\\gamma", name: "photon", family: "gauge", mass: "0", mass_mev: 0, charge: "0", spin: "1", forces: ["em"], page: "forces.html", blurb: "The quantum of light and of the electromagnetic force; massless, so the force reaches forever." },
    { id: "W", symbol: "W", tex: "W^\\pm", name: "W boson", family: "gauge", mass: "80.37 GeV", mass_mev: 80369.2, charge: "±1", spin: "1", forces: ["em", "weak"], page: "forces.html#weak", blurb: "Carries the charged weak force: the only interaction that changes one quark or lepton flavor into another." },
    { id: "Z", symbol: "Z", tex: "Z^0", name: "Z boson", family: "gauge", mass: "91.19 GeV", mass_mev: 91188.0, charge: "0", spin: "1", forces: ["weak"], page: "forces.html#weak", blurb: "The neutral weak boson. Its measured width counts the light neutrino species: three." },
    { id: "H", symbol: "H", tex: "H", name: "Higgs boson", family: "scalar", mass: "125.2 GeV", mass_mev: 125200, charge: "0", spin: "0", forces: ["weak"], page: "higgs.html", blurb: "The only elementary scalar: a ripple in the field that gives the W, Z and fermions their masses. Found at CERN in 2012." },
    // hypothetical
    { id: "G", symbol: "G", tex: "G", name: "graviton", family: "graviton", mass: "0 ?", mass_mev: null, charge: "0", spin: "2", forces: [], page: "beyond.html", blurb: "Hypothetical. A quantum theory of gravity would have one, with spin 2; it is not part of the Standard Model and has never been observed." },
    // hadrons (composite)
    { id: "p", symbol: "p", tex: "p", name: "proton", family: "hadron", mass: "938.27 MeV", mass_mev: 938.272, charge: "+1", spin: "1/2", forces: Q, content: "uud", page: "hadrons.html", blurb: "Two ups and a down, held by gluons. Its quarks supply only about 1% of its mass; the rest is the energy of the strong field." },
    { id: "n", symbol: "n", tex: "n", name: "neutron", family: "hadron", mass: "939.57 MeV", mass_mev: 939.565, charge: "0", spin: "1/2", forces: Q, content: "udd", page: "hadrons.html", blurb: "Found by Chadwick in 1932. Free, it beta-decays in about 15 minutes; inside nuclei it can be stable." },
    { id: "pi", symbol: "π⁺", tex: "\\pi^+", name: "pion", family: "hadron", mass: "139.57 MeV", mass_mev: 139.57, charge: "+1", spin: "0", forces: Q, content: "ud̄", page: "history.html#mesons", blurb: "Yukawa's predicted carrier of the nuclear force (1935), found by Powell's group in 1947: a quark with an antiquark." },
];

export const byId = (id: string): Particle => PARTICLES.find(p => p.id === id)!;
