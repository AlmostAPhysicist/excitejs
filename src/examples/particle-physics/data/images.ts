// images.ts
//
// Photographs from Wikimedia Commons, each checked for its license and
// author through the Commons API. They are loaded straight from Commons
// through Special:FilePath, which serves a thumbnail of the requested width.

export interface Photo {
    file: string;     // the Commons file name, without "File:"
    w: number; h: number; // the original's size (for the aspect ratio)
    credit: string;
    license: string;
    alt: string;
}

export const PHOTOS: Record<string, Photo> = {
    thomson: { file: "JJ Thomson (Nobel).jpg", w: 280, h: 396, credit: "Nobel Foundation", license: "Public domain", alt: "Portrait of J. J. Thomson" },
    thomsonTube: { file: "J J Thomsons cathode ray tube with magnet coils, 1897. (9663807404).jpg", w: 1250, h: 832, credit: "Science Museum, London; photo on Flickr", license: "CC BY-SA 2.0", alt: "Thomson's cathode ray tube of 1897 with its magnet coils" },
    rutherford: { file: "Ernest Rutherford LOC.jpg", w: 3190, h: 4279, credit: "George Grantham Bain Collection, Library of Congress", license: "Public domain", alt: "Portrait of Ernest Rutherford" },
    chadwick: { file: "James Chadwick.jpg", w: 1320, h: 1650, credit: "Los Alamos National Laboratory", license: "Attribution", alt: "Portrait of James Chadwick" },
    planck: { file: "Max Planck 1901.GIF", w: 301, h: 461, credit: "unknown photographer", license: "Public domain", alt: "Max Planck in 1901" },
    compton: { file: "Arthur Compton 1927.jpg", w: 615, h: 823, credit: "Mondadori Publishers", license: "Public domain", alt: "Arthur Compton in 1927" },
    solvay: { file: "Solvay conference 1927 Version2.jpg", w: 2126, h: 1463, credit: "Benjamin Couprie, Institut International de Physique Solvay", license: "Public domain", alt: "Group photograph of the 1927 Solvay Conference" },
    yukawa: { file: "Hideki Yukawa 1949.jpg", w: 685, h: 1024, credit: "Asahi Shimbun", license: "Public domain", alt: "Hideki Yukawa in 1949" },
    powell: { file: "Cecil Powell.jpg", w: 280, h: 396, credit: "Nobel Foundation", license: "Public domain", alt: "Portrait of Cecil Powell" },
    rabi: { file: "II Rabi.jpg", w: 992, h: 1488, credit: "Nobel Foundation", license: "Public domain", alt: "Portrait of I. I. Rabi" },
    hess: { file: "Hessballon.jpg", w: 876, h: 1018, credit: "unknown photographer", license: "Public domain", alt: "Victor Hess in a balloon gondola, about 1912" },
    kaonPlate: { file: "The \"k track plate\" showing three-pion decay mode of a kaon, 15 Jan 1949.png", w: 1098, h: 473, credit: "University of Bristol (Powell group)", license: "Public domain", alt: "Nuclear emulsion tracks of a kaon decaying into three pions" },
    dirac: { file: "Paul Dirac, 1933.jpg", w: 750, h: 1107, credit: "Nobel Foundation", license: "Public domain", alt: "Paul Dirac in 1933" },
    positron: { file: "PositronDiscovery.jpg", w: 2408, h: 2374, credit: "Carl D. Anderson", license: "Public domain", alt: "Cloud chamber photograph of the first identified positron track, curving through a lead plate" },
    anderson: { file: "Carl David Anderson.jpg", w: 2700, h: 3703, credit: "Smithsonian Institution", license: "No known restrictions", alt: "Portrait of Carl D. Anderson" },
    pauli: { file: "Wolfgang Pauli young.jpg", w: 250, h: 300, credit: "unknown photographer", license: "Public domain", alt: "Wolfgang Pauli as a young man" },
    fermi: { file: "Informal Portrait of Enrico Fermi.jpg", w: 3002, h: 1961, credit: "Emilio Segrè, courtesy AIP Emilio Segrè Visual Archives", license: "CC BY 4.0", alt: "Enrico Fermi at a blackboard" },
    cowanReines: { file: "Clyde Cowan and Frederick Reines.jpg", w: 880, h: 900, credit: "Los Alamos National Laboratory", license: "Public domain", alt: "Clyde Cowan and Frederick Reines at their neutrino detector" },
    wu: { file: "Chien-Shiung Wu (1912-1997) in 1963 - Restoration.jpg", w: 2000, h: 1623, credit: "Smithsonian Institution", license: "No known restrictions", alt: "Chien-Shiung Wu in 1963" },
    lederman: { file: "Leon M. Lederman.jpg", w: 1024, h: 768, credit: "Fermilab", license: "Public domain", alt: "Leon Lederman" },
    gellmann: { file: "Murray Gell-Mann 1965.png", w: 711, h: 714, credit: "unknown photographer", license: "Public domain", alt: "Murray Gell-Mann in 1965" },
    bebc: { file: "Big European Bubble Chamber.jpg", w: 1200, h: 1600, credit: "CERN / Wikimedia Commons", license: "CC BY-SA 3.0", alt: "The Big European Bubble Chamber at CERN" },
    slac: { file: "SLAC aerial.jpg", w: 3120, h: 4160, credit: "Dicklyon / Wikimedia Commons", license: "CC BY-SA 4.0", alt: "Aerial view of the two-mile SLAC linear accelerator" },
    richter: { file: "Burton Richter 1976 (cropped).jpg", w: 199, h: 260, credit: "National Science Foundation", license: "Public domain", alt: "Burton Richter in 1976" },
    ting: { file: "Samuel Ting 1977.jpg", w: 1862, h: 3000, credit: "AIP Emilio Segrè Visual Archives", license: "see Commons", alt: "Samuel Ting in 1977" },
    perl: { file: "Martin Perl - tau.jpg", w: 123, h: 148, credit: "unknown photographer", license: "Public domain", alt: "Martin Perl" },
    tevatron: { file: "Fermilab Tevatron Aerial.jpg", w: 3600, h: 2400, credit: "formulanone", license: "CC BY-SA 2.0", alt: "Aerial view of Fermilab and the Tevatron ring" },
    gargamelle: { file: "Leptonic event in Gargamelle bubble chamber.jpg", w: 1021, h: 1506, credit: "CERN", license: "CC BY 4.0", alt: "Bubble chamber photograph of a neutral-current event in Gargamelle: a lone electron struck by an invisible neutrino" },
    ua1: { file: "UA1 detector chamber.jpg", w: 3072, h: 2304, credit: "Mark Williamson / Wikimedia Commons", license: "CC BY-SA 4.0", alt: "Part of the UA1 detector on display" },
    weinberg: { file: "Steven Weinberg 1983.jpg", w: 475, h: 657, credit: "Rob Croes / Anefo", license: "CC0", alt: "Steven Weinberg in 1983" },
    salam: { file: "Abdus Salam 1987 (cropped).jpg", w: 1383, h: 1711, credit: "Bart Molendijk / Anefo", license: "CC BY-SA 3.0 NL", alt: "Abdus Salam in 1987" },
    glashow: { file: "Sheldon Glashow (cropped).jpg", w: 1497, h: 1809, credit: "AIP Emilio Segrè Visual Archives", license: "see Commons", alt: "Sheldon Glashow" },
    superk: { file: "Super Kamiokande, 1 to 135th.jpg", w: 3648, h: 5472, credit: "Motokoka / Wikimedia Commons", license: "CC BY-SA 4.0", alt: "A 1:135 model of the Super-Kamiokande detector, lined with photomultipliers" },
    higgs: { file: "Higgs, Peter (1929)3.jpg", w: 250, h: 375, credit: "Gert-Martin Greuel", license: "CC BY-SA 2.0 DE", alt: "Peter Higgs" },
    cmsEvent: { file: "CMS-PHO-EVENTS-2012-007-1.png", w: 1972, h: 1262, credit: "CMS Collaboration; T. McCauley, L. Taylor", license: "CC BY 4.0", alt: "A 2012 CMS event display of a Higgs boson candidate" },
    lhc: { file: "CERN Large Hadron Collider.jpg", w: 2592, h: 1944, credit: "LeicesterChris / Wikimedia Commons", license: "CC BY-SA 4.0", alt: "A section of the Large Hadron Collider tunnel" },
    blackett: { file: "Experiments by Blackett in a Wilson Cloud Chamber. Wellcome M0015316.jpg", w: 3970, h: 2687, credit: "Wellcome Collection", license: "CC BY 4.0", alt: "Cloud chamber photographs from Blackett's experiments" },
};

export function photoUrl(p: Photo, width: number): string {
    return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(p.file)}?width=${width}`;
}

export function photoPage(p: Photo): string {
    return `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(p.file.replace(/ /g, "_"))}`;
}
