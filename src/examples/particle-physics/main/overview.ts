// overview.ts: the key ideas, the forces at a glance, and the particle table:
// the reading guide to the poster.

import { Page, honorHash } from "../shared/chrome.ts";
import { typeset } from "../shared/math.ts";
import { IndexBubble } from "../shared/index_bubble.ts";
import { BODY, HERO } from "../content/overview.ts";

const main = Page("overview");
main.insertAdjacentHTML("beforeend", HERO);
const wrap = document.createElement("div");
wrap.className = "with-index";
const flow = document.createElement("div");
flow.className = "flow overview";
flow.innerHTML = BODY;
wrap.append(IndexBubble(flow), flow);
main.append(wrap);
typeset(main);
honorHash();
