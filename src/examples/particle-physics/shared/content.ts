// content.ts
//
// Small string builders the pages are written with. Content is written in
// String.raw templates, so TeX keeps single backslashes: \( \alpha \) inline,
// \[ ... \] displayed. MathJax typesets it after the page is built (math.ts).

import { PHOTOS, photoPage, photoUrl } from "../data/images.ts";
import { refById, refNumber } from "../data/references.ts";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** A numbered citation linking to the references page: cite("pdg2024") or cite("a", "b") */
export function cite(...ids: string[]): string {
    return `<sup class="cite">${ids.map(id => {
        const r = refById(id);
        return `<a href="references.html#${id}" title="${esc(`${r.authors}, ${r.title} (${r.year})`)}">${refNumber(id)}</a>`;
    }).join(" ")}</sup>`;
}

/** A verbatim quotation, attributed, with its citation */
export function quote(text: string, who: string, ref: string, color?: string): string {
    return `<blockquote class="quote"${color ? ` style="--q: var(--${color})"` : ""}><p>${text}</p><footer>${who}${cite(ref)}</footer></blockquote>`;
}

/** A Nobel Prize citation, quoted from NobelPrize.org */
export function nobel(year: number, who: string, text: string): string {
    return `<blockquote class="quote nobel"><p>${text}</p><footer>${year}, ${who}${cite("nobel")}</footer></blockquote>`;
}

/** A Commons photograph with its credit and license */
export function photo(key: string, caption: string, opts: { portrait?: boolean; width?: number } = {}): string {
    const p = PHOTOS[key];
    if (!p) throw new Error(`Unknown photo "${key}"`);
    const w = opts.width ?? (opts.portrait ? 330 : 800);
    return `<figure class="fig${opts.portrait ? " portrait" : ""}">
      <img src="${photoUrl(p, w)}" alt="${esc(p.alt)}" width="${p.w}" height="${p.h}" loading="lazy" decoding="async" referrerpolicy="no-referrer">
      <figcaption>${caption}<span class="credit">${esc(p.credit)} · ${esc(p.license)} · <a href="${photoPage(p)}" target="_blank" rel="noopener">Wikimedia Commons</a></span></figcaption>
    </figure>`;
}

/** A row of small portraits: [key, name-and-year] pairs */
export function portraits(list: [string, string][]): string {
    return `<div class="portraits">${list.map(([k, c]) => photo(k, c, { portrait: true, width: 330 })).join("")}</div>`;
}

/** A displayed equation in a scrollable box (wide equations scroll on phones) */
export const eq = (tex: string): string => `<div class="eq">\\[ ${tex} \\]</div>`;

/** A colored particle symbol: chip("u", "quark") */
export const chip = (sym: string, family: string): string => `<span class="chip ${family}">${sym}</span>`;

/** A "key idea" box */
export const idea = (title: string, body: string, kind = ""): string => `<div class="idea ${kind}"><b>${title}</b>${body}</div>`;

/** The strip of links to related pages at the end */
export function nextLinks(links: [string, string, string][]): string {
    return `<nav class="next" aria-label="Read next">${links.map(([href, title, sub]) => `<a href="${href}">${title}<small>${sub}</small></a>`).join("")}</nav>`;
}

/** A table from rows of cells (strings may contain HTML and TeX) */
export function table(head: string[], rows: string[][], numeric: number[] = []): string {
    return `<div class="tbl-wrap"><table class="tbl"><thead><tr>${head.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td${numeric.includes(i) ? ' class="num"' : ""}>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
}
