// palette_data.ts
//
// Every color a palette page shows, as plain data: for each theme (flavours
// included) the base slots, the accents, the 50–950 ramps, tints, tones and
// shades, and the palette's extra named colors. The page's Export panel
// writes it out as JSON, CSS, Tailwind or design tokens, and the site build
// (scripts/color_palette_data.ts) publishes it next to the page as colors/<id>.json and
// colors/llms.txt, so anyone with the link, people or agents, can fetch it.
//
// No DOM here: the build loads this module in Node.

import { ACCENTS, ACCENT_NAMES, SLOTS, SLOT_NAMES, SLOT_ROLES, themes, type Palette, type Theme } from "../palette_settings.ts";
import { MIXS, STEPS, derived, mix, type RampStep } from "./color.ts";

export type ShadeMode = "ramp" | "tints" | "tones" | "shades";
export const MIX_TARGETS: Record<Exclude<ShadeMode, "ramp">, string> = { tints: "#FFFFFF", tones: "#8A8A8A", shades: "#000000" };

// A palette's own neutral ramp, when it has one: the "base" row of its
// official ramps, or its named neutrals for this theme
function officialNeutrals(p: Palette, h: Theme): RampStep[] | null {
    if (p.ramps && p.ramps.colors.base) return p.ramps.colors.base.map((x, i) => ({ s: p.ramps!.steps[i], hex: x }));
    const named = p.neutrals && p.neutrals[h.key];
    return named ? named.map(([s, hex]) => ({ s, hex })) : null;
}

// One shade row per accent (key) plus a "neutral" row, as the page draws them
export function shadeRows(p: Palette, h: Theme, mode: ShadeMode): { k: string; tag?: string; list: RampStep[] }[] {
    const m = h.m, ramps = p.ramps, neutral_src = m.tx2 || m.tx3 || m.tx!;
    if (mode === "ramp") {
        const rows: { k: string; tag?: string; list: RampStep[] }[] = (ramps ? ACCENTS : ACCENTS.filter(k => m[k])).map(k => ({
            k,
            list: ramps ? ramps.colors[k].map((x, i) => ({ s: ramps.steps[i], hex: x, base: ramps.steps[i] === ramps.base_step[h.kind] })) : derived(m[k]!),
        }));
        const off = officialNeutrals(p, h);
        rows.push(off
            ? {
                k: "neutral", tag: "official", list: off.map(x => {
                    const b = x.hex.toLowerCase() === m.bg!.toLowerCase(), t = x.hex.toLowerCase() === m.tx!.toLowerCase();
                    return { ...x, base: b || t, lab: b ? "bg" : t ? "tx" : "" };
                }),
            }
            : { k: "neutral", tag: "derived", list: derived(neutral_src) });
        return rows;
    }
    const target = MIX_TARGETS[mode], head = MIXS.map(t => t ? Math.round(t * 100) + "%" : "base");
    const row = (src: string) => MIXS.map((t, i) => ({ s: head[i], hex: mix(src, target, t), base: i === 0 }));
    return [
        ...ACCENTS.filter(k => m[k]).map(k => ({ k, list: row(m[k]!) })),
        { k: "neutral", tag: "from tx-2", list: row(neutral_src) },
    ];
}

//// The data

export interface ColorEntry { hex: string; slot: string; role?: string; label?: string }
export interface ThemeData {
    key: string;
    name: string;
    kind: "light" | "dark";
    base: Record<string, ColorEntry>;     // bg, bg-2, ui, ui-2, ui-3, tx-3, tx-2, tx
    accents: Record<string, ColorEntry>;  // red, orange, yellow, green, cyan, blue, purple, magenta
    ramp: { source: string; steps: (number | string)[]; colors: Record<string, Record<string, string>> };
    tints: Record<string, string[]>;      // mixed toward white by `mix_amounts`
    tones: Record<string, string[]>;      // toward mid-gray #8A8A8A
    shades: Record<string, string[]>;     // toward black
    extra: { group: string; note?: string; colors: { name: string; hex: string; run?: string }[] }[];
}
export interface PaletteData {
    id: string;
    name: string;
    description: string;
    author: string;
    year: string;
    license: string;
    source: string;
    notes: string;
    mix_amounts: number[];
    themes: ThemeData[];
}

const accentKey = (k: string) => k === "neutral" ? "neutral" : ACCENT_NAMES[k];
const up = (h: string) => h.toUpperCase();

export function themeData(p: Palette, h: Theme): ThemeData {
    const m = h.m, labels = p.labels || {};
    const base: Record<string, ColorEntry> = {}, accents: Record<string, ColorEntry> = {};
    SLOTS.forEach(k => { if (m[k]) base[SLOT_NAMES[k]] = { hex: up(m[k]!), slot: k, role: SLOT_ROLES[k], ...(labels[k] ? { label: labels[k] } : {}) }; });
    ACCENTS.forEach(k => { if (m[k]) accents[ACCENT_NAMES[k]] = { hex: up(m[k]!), slot: k, ...(labels[k] ? { label: labels[k] } : {}) }; });

    const ramp_rows = shadeRows(p, h, "ramp");
    const neutral = ramp_rows.find(r => r.k === "neutral")!;
    const ramp = {
        source: p.ramps ? "official" : "derived in OKLCH from each official color (the official color is kept at its nearest step)",
        steps: p.ramps ? p.ramps.steps : STEPS,
        colors: Object.fromEntries(ramp_rows.map(r => [accentKey(r.k), Object.fromEntries(r.list.map(x => [String(x.s), up(x.hex)]))])),
    };
    if (neutral.tag === "official" && !p.ramps) ramp.source += "; neutral is the palette's own named neutrals";
    const mixed = (mode: ShadeMode) => Object.fromEntries(shadeRows(p, h, mode).map(r => [accentKey(r.k), r.list.map(x => x.hex)]));

    const extra = ((p.extra || {})[h.key] || []).map(g => ({
        group: g.title,
        ...(g.note ? { note: g.note } : {}),
        colors: g.type === "row"
            ? g.sw.map(([name, hex]) => ({ name, hex: up(hex) }))
            : g.rows.flatMap(([run, sw]) => sw.map(([name, hex]) => ({ name, hex: up(hex), run }))),
    }));

    return { key: h.key, name: h.name, kind: h.kind, base, accents, ramp, tints: mixed("tints"), tones: mixed("tones"), shades: mixed("shades"), extra };
}

export function paletteData(p: Palette): PaletteData {
    return {
        id: p.id,
        name: p.name,
        description: p.description,
        author: p.by,
        year: p.year,
        license: p.license,
        source: p.url,
        notes: "Base slots run lightest-to-darkest in light themes (bg = page, bg-2 = panels, ui = borders, ui-2 = hover, ui-3 = active, tx-3 = faint text, tx-2 = muted text, tx = text). "
            + "`label` is the palette's own name for a slot. Ramps are keyed by step (50 lightest … 950 darkest, or the palette's own names). "
            + "tints / tones / shades list the color mixed in sRGB toward white / #8A8A8A / black by each of `mix_amounts` (index 0 is the color itself). "
            + (p.map ? p.map : ""),
        mix_amounts: MIXS,
        themes: themes(p).map(h => themeData(p, h)),
    };
}

//// Formats

const varName = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

// name → hex for one theme, flat; every name is a valid CSS custom property name
export function flatVars(t: ThemeData, mix_amounts: number[]): [string, string][] {
    const out: [string, string][] = [];
    Object.entries(t.base).forEach(([n, c]) => out.push([n, c.hex]));
    Object.entries(t.accents).forEach(([n, c]) => out.push([n, c.hex]));
    Object.entries(t.ramp.colors).forEach(([n, steps]) => Object.entries(steps).forEach(([s, hex]) => out.push([`${n}-${varName(s)}`, hex])));
    (["tints", "tones", "shades"] as const).forEach(mode => Object.entries(t[mode]).forEach(([n, list]) =>
        list.forEach((hex, i) => { if (i) out.push([`${n}-${mode.slice(0, -1)}-${Math.round(mix_amounts[i] * 100)}`, hex]); })));
    const used = new Set(out.map(x => x[0]));
    t.extra.forEach(g => g.colors.forEach(c => {
        let n = varName((c.run ? c.run + "-" : "") + c.name) || "extra", k = n, i = 2;
        while (used.has(k)) k = `${n}-${i++}`;
        used.add(k);
        out.push([k, c.hex]);
    }));
    return out;
}

export function toJSON(d: PaletteData): string {
    return JSON.stringify(d, null, 2);
}

export function toCSS(d: PaletteData, tailwind = false): string {
    const decl = (t: ThemeData, ind: string) => flatVars(t, d.mix_amounts).map(([n, h]) => `${ind}--${n}: ${h};`).join("\n");
    const light = d.themes.find(t => t.key === "light")!, dark = d.themes.find(t => t.key === "dark")!;
    let s = `/* ${d.name}${d.author ? " by " + d.author : ""}${d.license ? " · " + d.license : ""} · exported from Color Palettes */\n`
        + `/* Default: ${light.name} on :root, ${dark.name} when the system is dark. Any theme can be forced with data-theme="<key>" on <html>. */\n`
        + `/* Names: base slots (bg … tx), accents (red … magenta), ramps (red-50 … red-950), red-tint-10 … red-tint-80, -tone-, -shade-, then the palette's extra colors. */\n`
        + (tailwind ? `/* Tailwind CSS v4: add this after @import "tailwindcss"; then use classes like bg-bg, text-tx, text-red-600 or border-ui. */\n` : "")
        + `\n:root {\n  color-scheme: light;\n${decl(light, "  ")}\n}\n\n@media (prefers-color-scheme: dark) {\n  :root:not([data-theme]) {\n    color-scheme: dark;\n${decl(dark, "    ")}\n  }\n}\n`;
    d.themes.forEach(t => s += `\n/* ${d.name} ${t.name} */\n[data-theme="${t.key}"] {\n  color-scheme: ${t.kind};\n${decl(t, "  ")}\n}\n`);
    if (tailwind) {
        const names = [...new Set(d.themes.flatMap(t => flatVars(t, d.mix_amounts).map(x => x[0])))];
        s += `\n@theme inline {\n${names.map(n => `  --color-${n}: var(--${n});`).join("\n")}\n}\n`;
    }
    return s;
}

// W3C Design Tokens (DTCG): one group per theme
export function toTokens(d: PaletteData): string {
    const tok = (hex: string, description?: string) => ({ "$value": hex, ...(description ? { "$description": description } : {}) });
    const group = (t: ThemeData) => ({
        "$type": "color",
        "$description": `${d.name} ${t.name} (${t.kind})`,
        base: Object.fromEntries(Object.entries(t.base).map(([n, c]) => [n, tok(c.hex, [c.role, c.label].filter(Boolean).join(" · "))])),
        accent: Object.fromEntries(Object.entries(t.accents).map(([n, c]) => [n, tok(c.hex, c.label)])),
        ramp: Object.fromEntries(Object.entries(t.ramp.colors).map(([n, steps]) => [n, Object.fromEntries(Object.entries(steps).map(([s, h]) => [s, tok(h)]))])),
        ...Object.fromEntries((["tints", "tones", "shades"] as const).map(mode => [mode.slice(0, -1), Object.fromEntries(Object.entries(t[mode]).map(([n, list]) =>
            [n, Object.fromEntries(list.slice(1).map((h, i) => [String(Math.round(d.mix_amounts[i + 1] * 100)), tok(h)]))]))])),
        ...(t.extra.length ? { extra: Object.fromEntries(t.extra.map(g => [g.group, Object.fromEntries(g.colors.map(c => [(c.run ? c.run + " " : "") + c.name, tok(c.hex)]))])) } : {}),
    });
    return JSON.stringify({
        "$description": `${d.name}${d.author ? " by " + d.author : ""}. ${d.description}`,
        ...Object.fromEntries(d.themes.map(t => [t.key, group(t)])),
    }, null, 2);
}

// Plain text overview of every palette, for llms.txt
export function toLlmsText(all: PaletteData[], base_url = "."): string {
    const line = (t: ThemeData) => `- ${t.name} (${t.kind}, key "${t.key}"): `
        + Object.entries(t.base).map(([n, c]) => `${n} ${c.hex}`).join(", ") + "; "
        + Object.entries(t.accents).map(([n, c]) => `${n}${c.label ? ` (${c.label})` : ""} ${c.hex}`).join(", ");
    return [
        "# Color Palettes",
        "",
        "> Calm, readable color schemes with light and dark themes. Every color shown on the palette pages is published here as plain data.",
        "",
        "Each palette has a JSON file with every theme (flavours included): base slots, accents, the 50–950 ramp for every accent and a neutral,",
        "tints, tones and shades (mixed toward white, mid-gray and black), and the palette's own extra named colors.",
        "Slots: bg = page, bg-2 = panels, ui = borders, ui-2 = hover, ui-3 = active, tx-3 = faint text, tx-2 = muted text, tx = text.",
        "",
        `- Index of all palettes: ${base_url}/colors/index.json`,
        `- One palette: ${base_url}/colors/<id>.json (e.g. ${base_url}/colors/${all[0]?.id || "flexoki"}.json)`,
        `- Palette page for people: ${base_url}/index.html#<id>`,
        "",
        ...all.flatMap(d => [
            `## ${d.name} (id "${d.id}")`,
            "",
            [d.description, [d.author, d.year, d.license].filter(Boolean).join(" · "), d.source].filter(Boolean).join(" "),
            `JSON: ${base_url}/colors/${d.id}.json`,
            "",
            ...d.themes.map(line),
            "",
        ]),
    ].join("\n");
}

// The index: one entry per palette
export function toIndex(all: PaletteData[]): string {
    return JSON.stringify({
        description: "Color Palettes: every palette's colors as JSON. Fetch colors/<id>.json for one palette; colors/llms.txt is a plain-text overview.",
        palettes: all.map(d => ({ id: d.id, name: d.name, description: d.description, author: d.author, license: d.license, json: `colors/${d.id}.json`, page: `index.html#${d.id}`, themes: d.themes.map(t => ({ key: t.key, name: t.name, kind: t.kind, bg: t.base.bg?.hex, tx: t.base.tx?.hex })) })),
    }, null, 2);
}
