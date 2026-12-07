// math.ts
//
// MathJax 3 (SVG output), loaded once from a CDN, typesetting whatever node it
// is given. `math_ready` turns true after the first typeset, so layout that
// depends on the size of equations (the index bubble's section offsets) can
// re-measure. Any TeX error is reported in the console with its source, so a
// broken formula never fails silently.

import { Observable } from "../../../core/index";

export const math_ready = Observable(false);

let requested = false;
const queue: HTMLElement[] = [];

function run(nodes: HTMLElement[]): Promise<void> {
    const mj = (window as any).MathJax;
    return mj.typesetPromise(nodes).then(() => {
        for (const n of nodes) {
            n.querySelectorAll("[data-mjx-error]").forEach(e => console.error("TeX error:", e.getAttribute("data-mjx-error"), "in", e.closest("mjx-container")?.getAttribute("aria-label") ?? e.textContent));
            n.querySelectorAll("mjx-merror").forEach(e => console.error("TeX error:", e.textContent));
        }
        math_ready.value = true;
    }).catch((err: unknown) => console.error("MathJax failed:", err));
}

export function typeset(node: HTMLElement): void {
    const mj = (window as any).MathJax;
    if (mj?.typesetPromise) { run([node]); return; }
    queue.push(node);
    if (requested) return;
    requested = true;
    (window as any).MathJax = {
        tex: {
            inlineMath: [["\\(", "\\)"]],
            displayMath: [["\\[", "\\]"]],
            processEscapes: false,
            macros: {
                GeV: "\\,\\mathrm{GeV}", MeV: "\\,\\mathrm{MeV}", TeV: "\\,\\mathrm{TeV}", eV: "\\,\\mathrm{eV}", fm: "\\,\\mathrm{fm}",
                bar: ["\\overline{#1}", 1],
            },
        },
        svg: { fontCache: "global" },
        options: { enableMenu: false },
        startup: {
            typeset: false,
            ready() {
                const m = (window as any).MathJax;
                m.startup.defaultReady();
                m.startup.promise.then(() => run(queue.splice(0)));
            },
        },
    };
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/mathjax@3.2.2/es5/tex-svg.js";
    script.async = true;
    document.head.append(script);
}
