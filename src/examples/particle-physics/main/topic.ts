// topic.ts: every physics page (hadrons.html, forces.html, ...) is this one
// entry. <body data-topic="hadrons"> picks the content module; each module
// exports HERO and SECTIONS (strings) and, optionally, mount(), which wires
// its interactive labs once the HTML is in the page.
//
//   content/topics/<topic>.ts   text, figures, labs
//   shared/index_bubble.ts      the index that follows the reader

import { Page, honorHash } from "../shared/chrome.ts";
import { typeset } from "../shared/math.ts";
import { IndexBubble } from "../shared/index_bubble.ts";
import "./topic.css";

export interface Topic { HERO: string; SECTIONS: string; mount?: (root: HTMLElement) => void }

const TOPICS: Record<string, () => Promise<Topic>> = {
    hadrons: () => import("../content/topics/hadrons.ts"),
    forces: () => import("../content/topics/forces.ts"),
    leptons: () => import("../content/topics/leptons.ts"),
    higgs: () => import("../content/topics/higgs.ts"),
    spin: () => import("../content/topics/spin.ts"),
    beyond: () => import("../content/topics/beyond.ts"),
    names: () => import("../content/topics/names.ts"),
};

const key = document.body.dataset.topic ?? "hadrons";
const main = Page(key);

TOPICS[key]().then(topic => {
    main.insertAdjacentHTML("beforeend", topic.HERO);
    const wrap = document.createElement("div");
    wrap.className = "with-index";
    const flow = document.createElement("div");
    flow.className = "flow";
    flow.innerHTML = topic.SECTIONS;
    wrap.append(IndexBubble(flow, "Thinking about…"), flow);
    main.append(wrap);
    topic.mount?.(flow);
    typeset(main);
    honorHash();
});
