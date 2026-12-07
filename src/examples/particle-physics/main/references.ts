// references.ts: the references page. Every entry of data/references.ts, in
// its group and numbered as the citations elsewhere number it, with an anchor
// (references.html#id) for those citations to land on, and back-links to the
// pages that cite it, found by reading the pages' own content.

import { Page, honorHash } from "../shared/chrome.ts";
import { typeset } from "../shared/math.ts";
import { IndexBubble } from "../shared/index_bubble.ts";
import { REFS, refNumber, type Ref, type RefGroup } from "../data/references.ts";
import * as history from "../content/history.ts";
import * as overview from "../content/overview.ts";
import * as hadrons from "../content/topics/hadrons.ts";
import * as forces from "../content/topics/forces.ts";
import * as leptons from "../content/topics/leptons.ts";
import * as higgs from "../content/topics/higgs.ts";
import * as spin from "../content/topics/spin.ts";
import * as beyond from "../content/topics/beyond.ts";
import * as names from "../content/topics/names.ts";
import "./references.css";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// which pages cite which reference
const PAGES: [string, string, string][] = [
    ["overview.html", "Overview", overview.HERO + overview.BODY],
    ["history.html", "History", history.HERO + history.SECTIONS],
    ["hadrons.html", "Hadrons", hadrons.HERO + hadrons.SECTIONS],
    ["forces.html", "Forces", forces.HERO + forces.SECTIONS],
    ["leptons.html", "Leptons", leptons.HERO + leptons.SECTIONS],
    ["higgs.html", "Higgs", higgs.HERO + higgs.SECTIONS],
    ["spin.html", "Spin", spin.HERO + spin.SECTIONS],
    ["beyond.html", "Beyond", beyond.HERO + beyond.SECTIONS],
    ["names.html", "Names", names.HERO + names.SECTIONS],
];
const citedOn = new Map<string, [string, string][]>();
for (const [href, name, html] of PAGES) {
    const ids = new Set([...html.matchAll(/references\.html#([\w-]+)/g)].map(m => m[1]));
    for (const id of ids) citedOn.set(id, [...(citedOn.get(id) ?? []), [href, name]]);
}

const GROUPS: { group: RefGroup; id: string; thought: string; lede: string }[] = [
    { group: "Textbooks and reviews", id: "books", thought: "Where should I read more?", lede: "Where to read further. Griffiths is the spine of the history page; the Particle Data Group is the source of the numbers." },
    { group: "Original papers", id: "papers", thought: "Where were the discoveries published?", lede: "The papers where the discoveries and the theories first appeared, in order of publication." },
    { group: "Letters, lectures and recollections", id: "letters", thought: "Who said what, and where?", lede: "Words people said or wrote outside the journals. Some were checked against a secondary source, which is named." },
    { group: "Web pages and data", id: "web", thought: "Which web pages are quoted?", lede: "Pages from CERN, the Nobel Foundation and others, quoted verbatim as they stood when this site was written." },
];

function entry(r: Ref): string {
    const where = citedOn.get(r.id) ?? [];
    const link = r.url ? ` <a class="ref-link" href="${r.url}" target="_blank" rel="noopener">${r.url.startsWith("https://doi.org/") ? `doi:${r.url.slice(16)}` : new URL(r.url).hostname.replace(/^www\./, "")}</a>` : "";
    return `<li class="ref" id="${r.id}">
      <span class="ref-n">${refNumber(r.id)}</span>
      <div class="ref-body">
        <p>${esc(r.authors)}, <i>${esc(r.title)}</i>, ${esc(r.venue)} (${esc(r.year)}).${link}</p>
        ${r.via ? `<p class="ref-note">Quoted via ${esc(r.via)}.</p>` : ""}
        ${r.note ? `<p class="ref-note">${esc(r.note)}</p>` : ""}
        ${where.length ? `<p class="ref-cited">Cited on ${where.map(([h, n]) => `<a href="${h}">${n}</a>`).join(", ")}</p>` : ""}
      </div>
    </li>`;
}

const HERO = String.raw`
<header class="pp-hero">
  <p class="pp-kicker">References</p>
  <h1>Sources</h1>
  <p class="pp-lede">Every quotation on this site is copied from the source listed here, and every number not otherwise marked is from the Particle Data Group. The superscript numbers on each page link to these entries; each entry links back to the pages that cite it.</p>
</header>`;

const SECTIONS = GROUPS.map(g => {
    const list = REFS.filter(r => r.group === g.group);
    return `<section class="sec" id="${g.id}" data-title="${g.group}" data-thought="${g.thought}">
      <header><h2>${g.group}</h2></header>
      <p class="prose muted">${g.lede}</p>
      <ol class="refs">${list.map(entry).join("")}</ol>
    </section>`;
}).join("\n");

const main = Page("references");
main.insertAdjacentHTML("beforeend", HERO);
const wrap = document.createElement("div");
wrap.className = "with-index";
const flow = document.createElement("div");
flow.className = "flow";
flow.innerHTML = SECTIONS;
wrap.append(IndexBubble(flow), flow);
main.append(wrap);
typeset(main);
honorHash();
