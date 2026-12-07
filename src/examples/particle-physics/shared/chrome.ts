// chrome.ts
//
// What every page shares: the palette and fonts, the top bar (brand, page
// links, the color-charge theme switch), and the
// footer. Page(...) builds them around a <main> and returns it.

import "../../pan-zoom/palette.ts"; // Hubble colors + the `theme` Observable (applies <html data-theme>)
import { ColorToggle } from "./color_toggle.ts";
import "./site.css";
import { Reactor } from "../../../core/index";
import { math_ready } from "./math.ts";

export interface NavLink { href: string; label: string; key: string }

export const NAV: NavLink[] = [
    { href: "index.html", label: "Poster", key: "landing" },
    { href: "overview.html", label: "Overview", key: "overview" },
    { href: "history.html", label: "History", key: "history" },
    { href: "hadrons.html", label: "Hadrons & Color", key: "hadrons" },
    { href: "forces.html", label: "Forces", key: "forces" },
    { href: "leptons.html", label: "Leptons & Neutrinos", key: "leptons" },
    { href: "higgs.html", label: "The Higgs", key: "higgs" },
    { href: "spin.html", label: "Spin", key: "spin" },
    { href: "beyond.html", label: "Beyond", key: "beyond" },
    { href: "names.html", label: "Names & Collisions", key: "names" },
    { href: "references.html", label: "References", key: "references" },
];

// a tiny atom-ish mark: three quark dots in a ring
const LOGO = `<svg viewBox="0 0 32 32" aria-hidden="true">
  <circle cx="16" cy="16" r="13" fill="none" stroke="var(--tx-3)" stroke-width="1.5"/>
  <circle cx="16" cy="8.6" r="4" fill="var(--red)"/>
  <circle cx="9.6" cy="19.7" r="4" fill="var(--green)"/>
  <circle cx="22.4" cy="19.7" r="4" fill="var(--blue)"/>
</svg>`;

export function Page(key: string): HTMLElement {
    const top = document.createElement("header");
    top.className = "pp-top";
    top.innerHTML = `
      <a class="pp-brand" href="index.html">${LOGO}<span>Particles</span></a>
      <nav class="pp-nav" aria-label="Pages">
        ${NAV.map(n => `<a href="${n.href}"${n.key === key ? ' aria-current="page"' : ""}>${n.label}</a>`).join("")}
      </nav>`;
    const holder = document.createElement("div");
    holder.className = "pp-theme";
    holder.append(ColorToggle());
    top.append(holder);

    const main = document.createElement("main");
    main.className = "pp-main";
    main.id = "main";

    const foot = document.createElement("footer");
    foot.className = "pp-foot";
    foot.innerHTML = `
      <p>An introduction to particle physics, built with <a href="../../../index.html">ExciteJS</a>. Colors: the Hubble palette. Type: Libron, from <a href="https://github.com/nicoverbruggen/ebook-fonts" target="_blank" rel="noopener">nicoverbruggen/ebook-fonts</a>. Math by <a href="https://www.mathjax.org/" target="_blank" rel="noopener">MathJax</a>.</p>
      <p>Numbers are from the Particle Data Group's 2024 review unless stated; every quotation links to its source on the <a href="references.html">references page</a>. Photographs from Wikimedia Commons, credited where they appear.</p>`;

    document.body.append(top, main, foot);

    // the current page's link in view on narrow screens
    const nav = top.querySelector<HTMLElement>(".pp-nav")!, here = nav.querySelector<HTMLElement>('[aria-current="page"]');
    if (here) requestAnimationFrame(() => {
        const n = nav.getBoundingClientRect(), h = here.getBoundingClientRect();
        if (h.left < n.left || h.right > n.right - 24) nav.scrollLeft += h.left - n.left - (n.width - h.width) / 2;
    });
    return main;
}

/** Pages build their content in script, and typesetting then changes heights:
 *  go to the #hash once the content is in, and again once the math is set,
 *  unless the reader has scrolled in between. */
export function honorHash(): void {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    const go = () => document.getElementById(id)?.scrollIntoView();
    go();
    let y = scrollY, moved = false;
    addEventListener("wheel", () => moved = true, { once: true, passive: true });
    addEventListener("touchstart", () => moved = true, { once: true, passive: true });
    Reactor(() => { if (math_ready.value && !moved && Math.abs(scrollY - y) < 4) requestAnimationFrame(go); });
}
