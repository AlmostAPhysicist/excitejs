// color_toggle.ts
//
// The theme switch, in color charge: three choices on a line.
//
//   ●  r     light    a red quark
//   ○  r+r̄   system   red and antired together: colorless, so it takes
//                      whatever the system says
//   ◯  r̄     dark     an antired antiquark (hollow, as antiquarks are
//                      drawn on the poster)
//
// Bound to `theme_choice` of the Pan & Zoom palette. A radio group: arrow
// keys move between the three.

import { Reactor } from "../../../core/index";
import { chooseThemeChoice, theme_choice, type ThemeChoice } from "../../pan-zoom/palette.ts";
import "./color_toggle.css";

export const THEME_OPTIONS: { key: ThemeChoice; label: string; tip: string }[] = [
    { key: "light", label: "light", tip: "Light: a red quark" },
    { key: "system", label: "system", tip: "System: red + antired, colorless, follows your device" },
    { key: "dark", label: "dark", tip: "Dark: an antired antiquark" },
];

export function ColorToggle(): HTMLElement {
    const g = document.createElement("div");
    g.className = "cc-toggle";
    g.setAttribute("role", "radiogroup");
    g.setAttribute("aria-label", "Theme");
    g.innerHTML = THEME_OPTIONS.map(o => `
      <button type="button" role="radio" class="cc-opt cc-${o.key}" data-k="${o.key}" title="${o.tip}">
        <span class="cc-dot" aria-hidden="true"></span><span class="cc-lab">${o.label}</span>
      </button>`).join("");
    const opts = [...g.querySelectorAll<HTMLButtonElement>(".cc-opt")];
    opts.forEach((b, i) => {
        b.addEventListener("click", () => chooseThemeChoice(b.dataset.k as ThemeChoice));
        b.addEventListener("keydown", e => {
            const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
            if (!d) return;
            e.preventDefault();
            const next = opts[(i + d + opts.length) % opts.length];
            next.focus(); next.click();
        });
    });
    Reactor(() => {
        const k = theme_choice.value;
        opts.forEach(b => {
            const on = b.dataset.k === k;
            b.setAttribute("aria-checked", String(on));
            b.tabIndex = on ? 0 : -1;
        });
    });
    return g;
}
