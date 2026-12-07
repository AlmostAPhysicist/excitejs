// history.ts: the history page. The sections (content/history.ts) in a
// .flow column, the thought-bubble index (shared/index_bubble.ts) beside it.

import { Page, honorHash } from "../shared/chrome.ts";
import { typeset } from "../shared/math.ts";
import { IndexBubble } from "../shared/index_bubble.ts";
import { HERO, SECTIONS } from "../content/history.ts";

const main = Page("history");
main.insertAdjacentHTML("beforeend", HERO);

const wrap = document.createElement("div");
wrap.className = "with-index";
const flow = document.createElement("div");
flow.className = "flow";
flow.innerHTML = SECTIONS;
wrap.append(IndexBubble(flow, "Thinking about…"), flow);
main.append(wrap);

typeset(main);
honorHash();
