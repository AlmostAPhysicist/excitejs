// scene.ts
//
// The poster: the whole landing page, drawn on the Pan & Zoom canvas. It
// follows the classic Standard Model poster: fermions framed on the left,
// bosons on the right, hadrons and the forces between them in the middle,
// unification below, and notes running down the edges. The site's links are
// part of it: the row along the top, the headings, words in the notes.
//
// World units are poster pixels; the poster is 2400 × 1800. Every item has a
// bounding rect (for the SpatialGrid), a hit test, a draw function (in world
// units, through the Layer's Brush), and the links it drew last time (so a
// tap can find them).
//
//   lines        one bundle of colored strands per force, subway-map style:
//                a stub from each row of fermions that feels it, a collector,
//                and a run across to its boson(s)
//   notes        plain text with **bold** and [links](page.html)

import type { Rect } from "../../pan-zoom/camera.ts";
import type { Brush } from "../../pan-zoom/layer.ts";
import type { Colors } from "../../pan-zoom/palette.ts";
import { PARTICLES, byId, type Force } from "../data/particles.ts";

export const WORLD: Rect = { x0: 0, y0: 0, x1: 2400, y1: 1800 };

//// Types

export interface Focus { id: string | null; related: Set<string>; forces: Set<Force> | null }
export const NO_FOCUS: Focus = { id: null, related: new Set(), forces: null };

export interface Link { rect: Rect; href: string }
export interface MapBrush extends Brush { colors: Colors; ink: Ink; focus: Focus; choice?: "light" | "system" | "dark" }

export interface Item {
    id: string;
    kind: "decor" | "particle" | "hadron" | "note";
    name: string;
    rect: Rect;
    hit(x: number, y: number): boolean;
    draw(b: MapBrush): void;
    links: Link[];          // filled in by draw()
}

//// The poster's inks, picked from the Hubble palette for each theme

function rgb(c: string): [number, number, number] {
    const h = c.trim().replace("#", "");
    const s = h.length === 3 ? h.split("").map(x => x + x).join("") : h.slice(0, 6);
    const n = parseInt(s, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
/** t parts of a, 1 − t parts of b */
export function mix(a: string, b: string, t: number): string {
    const A = rgb(a), B = rgb(b);
    return `rgb(${A.map((v, i) => Math.round(v * t + B[i] * (1 - t))).join(",")})`;
}
const lum = (c: string) => { const [r, g, b] = rgb(c); return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255; };

export interface Ink {
    dark: boolean;
    paper: string; ink: string; ink2: string; faint: string; rule: string; tint: string; frame: string; link: string;
    quark: string; quarkInk: string; quarkBand: string;
    lepton: string; leptonInk: string; leptonBand: string;
    gluon: string; pill: string; pillInk: string;
    strands: Record<Force, string[]>;
}

export function inks(c: Colors): Ink {
    const dark = lum(c.bg) < 0.5;
    const paper = dark ? c.ui2 : c.bg;
    const quark = dark ? mix(c.cyan, c.bg, 0.62) : mix(c.cyan, c.tx, 0.72);
    const lepton = dark ? c.bg : c.tx;
    return {
        dark, paper,
        ink: c.tx, ink2: c.tx2, faint: dark ? mix(c.tx2, paper, 0.7) : c.tx3,
        rule: dark ? mix(c.tx, paper, 0.22) : mix(c.tx, paper, 0.18),
        tint: mix(c.tx, paper, dark ? 0.07 : 0.05),
        frame: mix(c.tx, paper, dark ? 0.8 : 0.85),
        link: dark ? mix(c.blue, c.tx, 0.75) : c.blue,
        quark, quarkInk: dark ? c.tx : c.bg, quarkBand: mix(quark, paper, dark ? 0.42 : 0.16),
        lepton, leptonInk: dark ? c.tx : c.bg, leptonBand: dark ? mix(c.bg, paper, 0.6) : mix(c.tx, paper, 0.09),
        gluon: c.red, pill: c.tx, pillInk: dark ? c.ui2 : c.bg,
        strands: { strong: [c.red, c.green, c.blue], em: [c.yellow, c.orange], weak: [c.cyan, c.tx2] },
    };
}

//// Text (world units)

export const FONT = (size: number, weight = 400, style = "normal") => `${style} ${weight} ${size}px Libron, Georgia, serif`;
type Word = { w: string; bold: boolean; href?: string; x: number; width: number };
type Line = { words: Word[]; gap: boolean };
const wrap_cache = new Map<string, Line[]>();
export function clearTextCache(): void { wrap_cache.clear(); }

// **bold**, [label](href)
function runsOf(par: string): { text: string; bold: boolean; href?: string }[] {
    const out: { text: string; bold: boolean; href?: string }[] = [];
    const re = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g;
    let last = 0, m: RegExpExecArray | null;
    while ((m = re.exec(par))) {
        if (m.index > last) out.push({ text: par.slice(last, m.index), bold: false });
        if (m[1]) out.push({ text: m[1], bold: true });
        else out.push({ text: m[2], bold: false, href: m[3] });
        last = re.lastIndex;
    }
    if (last < par.length) out.push({ text: par.slice(last), bold: false });
    return out;
}

export function layout(ctx: CanvasRenderingContext2D, text: string, size: number, width: number): Line[] {
    const key = `${size}|${width}|${text}`;
    const hit = wrap_cache.get(key);
    if (hit) return hit;
    const lines: Line[] = [];
    text.split("\n").forEach((par, pi) => {
        if (pi > 0) lines.push({ words: [], gap: true });
        let line: Word[] = [], x = 0;
        for (const run of runsOf(par)) {
            ctx.font = FONT(size, run.bold ? 700 : 400);
            const space = ctx.measureText(" ").width;
            const parts = run.text.split(/( +)/);
            for (const part of parts) {
                if (!part) continue;
                if (part.startsWith(" ")) { x += space * part.length; continue; }
                const ww = ctx.measureText(part).width;
                if (x > 0 && x + ww > width && line.length) { lines.push({ words: line, gap: false }); line = []; x = 0; }
                line.push({ w: part, bold: run.bold, href: run.href, x, width: ww });
                x += ww;
            }
        }
        if (line.length) lines.push({ words: line, gap: false });
    });
    wrap_cache.set(key, lines);
    return lines;
}

/** Draws wrapped text and returns the y below it. Links are drawn in the link
 *  ink, underlined, and recorded in `links`. Text under ~3 screen px becomes
 *  gray bars (cheaper, and calmer to look at). */
export function textBlock(b: MapBrush, text: string, x: number, y: number, width: number, size: number, lh: number, color: string, links?: Link[]): number {
    const { ctx, ink } = b;
    const lines = layout(ctx, text, size, width);
    const tiny = size * b.scale < 3.2;
    ctx.textBaseline = "alphabetic";
    ctx.textAlign = "left";
    let yy = y;
    for (const line of lines) {
        if (line.gap) { yy += lh * 0.4; continue; }
        yy += lh;
        if (tiny) {
            const last = line.words[line.words.length - 1];
            ctx.globalAlpha *= 0.3; ctx.fillStyle = color;
            ctx.fillRect(x, yy - size * 0.7, last.x + last.width, size * 0.5);
            ctx.globalAlpha /= 0.3;
            continue;
        }
        for (const w of line.words) {
            ctx.font = FONT(size, w.bold ? 700 : 400);
            ctx.fillStyle = w.href ? ink.link : w.bold ? ink.ink : color;
            ctx.fillText(w.w, x + w.x, yy);
            if (w.href) {
                ctx.fillRect(x + w.x, yy + size * 0.16, w.width, Math.max(1, size * 0.06));
                links?.push({ rect: { x0: x + w.x - 2, y0: yy - size * 0.95, x1: x + w.x + w.width + 2, y1: yy + size * 0.35 }, href: w.href });
            }
        }
    }
    return yy;
}

interface LabelOpts { weight?: number; style?: string; color?: string; align?: CanvasTextAlign; spacing?: number; href?: string; links?: Link[] }

/** One line of text; with href, it is a link (and is recorded in opts.links) */
export function label(b: MapBrush, text: string, x: number, y: number, size: number, o: LabelOpts = {}): number {
    const { ctx } = b;
    ctx.font = FONT(size, o.weight ?? 400, o.style ?? "normal");
    ctx.textAlign = o.align ?? "left";
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = o.color ?? b.ink.ink;
    const sp = o.spacing ?? 0;
    if (sp && "letterSpacing" in ctx) (ctx as any).letterSpacing = `${sp}px`;
    const w = ctx.measureText(text).width;
    ctx.fillText(text, x, y);
    if (sp && "letterSpacing" in ctx) (ctx as any).letterSpacing = "0px";
    if (o.href) {
        const x0 = o.align === "center" ? x - w / 2 : o.align === "right" ? x - w : x;
        o.links?.push({ rect: { x0: x0 - 4, y0: y - size * 0.9, x1: x0 + w + 4, y1: y + size * 0.3 }, href: o.href });
    }
    return w;
}

// Text in which a character followed by U+0304 (combining macron) gets a
// drawn bar: canvas fonts place the combining mark badly
function overlined(b: MapBrush, text: string, cx: number, y: number, size: number, color: string, weight = 400, style = "italic"): void {
    const { ctx } = b;
    const chars: { ch: string; bar: boolean }[] = [];
    for (const ch of text) {
        if (ch === "̄" && chars.length) chars[chars.length - 1].bar = true;
        else chars.push({ ch, bar: false });
    }
    ctx.font = FONT(size, weight, style);
    ctx.textAlign = "left"; ctx.textBaseline = "alphabetic"; ctx.fillStyle = color;
    const widths = chars.map(c => ctx.measureText(c.ch).width);
    let x = cx - widths.reduce((a, w) => a + w, 0) / 2;
    chars.forEach((c, i) => {
        ctx.fillText(c.ch, x, y);
        if (c.bar) ctx.fillRect(x + widths[i] * 0.12, y - size * 0.8, widths[i] * 0.8, Math.max(1, size * 0.07));
        x += widths[i];
    });
}

// A polyline with rounded corners
function poly(ctx: CanvasRenderingContext2D, pts: [number, number][], rad = 16): void {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length - 1; i++) ctx.arcTo(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], rad);
    ctx.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]);
}

// The same axis-aligned polyline, shifted sideways by d (strands of a bundle)
function offset(pts: [number, number][], d: number): [number, number][] {
    const n = (a: [number, number], b: [number, number]): [number, number] => {
        const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1;
        return [-dy / l, dx / l];
    };
    return pts.map((p, i) => {
        const n1 = i > 0 ? n(pts[i - 1], p) : n(p, pts[i + 1]);
        const n2 = i < pts.length - 1 ? n(p, pts[i + 1]) : n1;
        const sx = n1[0] === n2[0] && n1[1] === n2[1] ? n1[0] : n1[0] + n2[0];
        const sy = n1[0] === n2[0] && n1[1] === n2[1] ? n1[1] : n1[1] + n2[1];
        return [p[0] + sx * d, p[1] + sy * d];
    });
}

const inRect = (r: Rect, x: number, y: number) => x >= r.x0 && x <= r.x1 && y >= r.y0 && y <= r.y1;
const pretty = (s: string) => s.replace("1/2", "½").replace("2/3", "⅔").replace("1/3", "⅓").replace("-", "−");
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

//// Who is related to whom (for highlighting a selection)

const FORCE_BOSONS: Record<Force, string[]> = { strong: ["g"], em: ["gamma"], weak: ["W", "Z"] };
const BOSON_FORCE: Record<string, Force> = { g: "strong", gamma: "em", W: "weak", Z: "weak" };
const MASSIVE = ["u", "d", "c", "s", "t", "b", "e", "mu", "tau", "W", "Z"];

export function focusOn(id: string | null): Focus {
    if (!id) return NO_FOCUS;
    const p = byId(id);
    const related = new Set<string>([id]);
    let forces: Set<Force> | null = new Set(p.forces);
    if (p.family === "quark" || p.family === "lepton" || p.family === "hadron") {
        for (const f of p.forces) FORCE_BOSONS[f].forEach(x => related.add(x));
        if (MASSIVE.includes(id)) related.add("H");
        if (p.content) for (const ch of p.content.replace("̄", "")) related.add(ch);
        if (p.family === "quark") ["p", "n", "pi"].forEach(h => { if (byId(h).content!.includes(id)) related.add(h); });
    } else if (BOSON_FORCE[id]) {
        const f = BOSON_FORCE[id];
        forces = new Set([f]);
        for (const q of PARTICLES) if (q.forces.includes(f) && (q.family === "quark" || q.family === "lepton" || q.family === "hadron")) related.add(q.id);
        FORCE_BOSONS[f].forEach(x => related.add(x));
        if (f === "weak") related.add("H");
    } else if (id === "H") {
        MASSIVE.forEach(x => related.add(x));
        forces = new Set();
    } else forces = new Set();
    return { id, related, forces };
}

const dimmed = (b: MapBrush, id: string) => b.focus.id !== null && !b.focus.related.has(id);
const forceLit = (b: MapBrush, f: Force) => !b.focus.forces || b.focus.forces.has(f);

//// Layout

const R = 56;
const COL = [630, 790, 950];
const ROW = { up: 410, down: 680, e: 910, nu: 1180 };
const BAND = 60;           // band top, below the disc center
const BAND_H = 92;
const FX0 = 440, FX1 = 1100;               // fermions frame
const BX0 = 1620, BX1 = 2010;              // bosons frame
const FY0 = 290, FY1 = 1350;
const CX = 1400;                           // middle column center
const PILL_X0 = 1640, PILL_X1 = 1990;
const BY = { H: 420, g: 656, gamma: 820, W: 990, Z: 1150 };
const COLLECT: Record<Force, number> = { strong: 1118, em: 1140, weak: 1162 };
const FORCE_Y: Record<Force, number> = { strong: BY.g, em: BY.gamma, weak: BY.W };
const STUB: Record<Force, number> = { strong: -24, em: 0, weak: 24 };

const FERMIONS: [string, number, number][] = [
    ["u", COL[0], ROW.up], ["c", COL[1], ROW.up], ["t", COL[2], ROW.up],
    ["d", COL[0], ROW.down], ["s", COL[1], ROW.down], ["b", COL[2], ROW.down],
    ["e", COL[0], ROW.e], ["mu", COL[1], ROW.e], ["tau", COL[2], ROW.e],
    ["ve", COL[0], ROW.nu], ["vmu", COL[1], ROW.nu], ["vtau", COL[2], ROW.nu],
];

//// Items

function decor(id: string, rect: Rect, draw: (b: MapBrush, links: Link[]) => void): Item {
    const it: Item = { id, kind: "decor", name: id, rect, hit: () => false, links: [], draw(b) { it.links.length = 0; draw(b, it.links); } };
    return it;
}

function drawSymbol(b: MapBrush, sym: string, x: number, y: number, size: number, color: string, style = "normal"): void {
    const { ctx } = b;
    const [main, sub] = sym.split("_");
    ctx.fillStyle = color;
    ctx.textBaseline = "middle";
    ctx.font = FONT(size, 400, style);
    if (!sub) { ctx.textAlign = "center"; ctx.fillText(main, x, y + size * 0.03); return; }
    ctx.textAlign = "left";
    const mw = ctx.measureText(main).width;
    ctx.font = FONT(size * 0.5, 400, style);
    const sw = ctx.measureText(sub).width;
    const x0 = x - (mw + sw) / 2;
    ctx.font = FONT(size, 400, style);
    ctx.fillText(main, x0, y - size * 0.05);
    ctx.font = FONT(size * 0.5, 400, style);
    ctx.fillText(sub, x0 + mw, y + size * 0.28);
}

// a fermion: its disc, and its column of the data band below
function fermionItem(id: string, cx: number, cy: number): Item {
    const p = byId(id);
    const rect = { x0: cx - 78, y0: cy - R - 4, x1: cx + 78, y1: cy + BAND + BAND_H };
    const it: Item = {
        id, kind: "particle", name: p.name, rect, links: [],
        hit: (x, y) => inRect(rect, x, y),
        draw(b) {
            const { ctx, ink } = b;
            it.links.length = 0;
            ctx.globalAlpha = dimmed(b, id) ? 0.28 : 1;
            const q = p.family === "quark";
            ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2);
            ctx.fillStyle = q ? ink.quark : ink.lepton; ctx.fill();
            if (!ink.dark && !q) { /* black discs read fine on cream */ }
            drawSymbol(b, p.symbol, cx, cy, R * 1.12, q ? ink.quarkInk : ink.leptonInk);
            const y0 = cy + BAND;
            const nm = cap(p.name);
            label(b, nm, cx, y0 + 24, nm.length > 12 ? 15 : 18, { weight: 700, align: "center" });
            const c2 = ink.ink2;
            label(b, p.mass, cx, y0 + 46, 15.5, { align: "center", color: c2 });
            label(b, pretty(p.charge), cx, y0 + 66, 15.5, { align: "center", color: c2 });
            label(b, pretty(p.spin), cx, y0 + 86, 15.5, { align: "center", color: c2 });
            ctx.globalAlpha = 1;
        },
    };
    return it;
}

// the band behind a row of fermions, with its row labels
function bandItem(id: string, y: number, quark: boolean): Item {
    const y0 = y + BAND - 6;
    return decor(id, { x0: FX0 + 10, y0, x1: FX1 - 10, y1: y0 + BAND_H + 8 }, b => {
        const { ctx, ink } = b;
        ctx.fillStyle = quark ? ink.quarkBand : ink.leptonBand;
        ctx.fillRect(FX0 + 10, y0, FX1 - FX0 - 20, BAND_H + 8);
        for (const [t, dy] of [["mass", 52], ["charge", 72], ["spin", 92]] as [string, number][])
            label(b, t, FX0 + 24, y0 + dy, 14, { style: "italic", color: ink.faint });
    });
}

// a boson: a pill (the Higgs: a box) with the data inside, as on the poster
function bosonItem(id: string, cy: number, tagline: string): Item {
    const p = byId(id);
    const rect = { x0: PILL_X0, y0: cy - 48, x1: PILL_X1, y1: cy + 48 };
    const it: Item = {
        id, kind: "particle", name: p.name, rect, links: [],
        hit: (x, y) => inRect(rect, x, y),
        draw(b) {
            const { ctx, ink } = b;
            it.links.length = 0;
            ctx.globalAlpha = dimmed(b, id) ? 0.28 : 1;
            const fill = id === "g" ? ink.gluon : ink.pill;
            const txt = id === "g" ? (ink.dark ? b.colors.tx : b.colors.bg) : ink.pillInk;
            ctx.beginPath(); ctx.roundRect(rect.x0, rect.y0, rect.x1 - rect.x0, rect.y1 - rect.y0, id === "H" ? 10 : 48);
            ctx.fillStyle = fill; ctx.fill();
            drawSymbol(b, p.symbol, PILL_X0 + 58, cy, 66, txt);
            const x = PILL_X0 + 118;
            label(b, cap(p.name), x, cy - 14, 20, { weight: 700, color: txt });
            label(b, `${p.mass} · charge ${pretty(p.charge)} · spin ${pretty(p.spin)}`, x, cy + 9, 14, { color: txt });
            label(b, tagline, x, cy + 29, 14, { style: "italic", color: txt });
            ctx.globalAlpha = 1;
        },
    };
    return it;
}

function gravitonItem(cx: number, cy: number): Item {
    const p = byId("G");
    const rect = { x0: cx - 40, y0: cy - 40, x1: cx + 220, y1: cy + 40 };
    const it: Item = {
        id: "G", kind: "particle", name: p.name, rect, links: [],
        hit: (x, y) => inRect(rect, x, y),
        draw(b) {
            const { ctx, ink } = b;
            it.links.length = 0;
            ctx.globalAlpha = dimmed(b, "G") ? 0.28 : 1;
            ctx.beginPath(); ctx.arc(cx, cy, 36, 0, Math.PI * 2);
            ctx.setLineDash([7, 6]); ctx.lineWidth = 2.5; ctx.strokeStyle = ink.faint; ctx.stroke(); ctx.setLineDash([]);
            drawSymbol(b, "G", cx, cy, 40, ink.ink2);
            label(b, "graviton?", cx + 52, cy - 4, 18, { weight: 700, color: ink.ink2 });
            label(b, "spin 2 · never observed", cx + 52, cy + 18, 14, { style: "italic", color: ink.faint });
            ctx.globalAlpha = 1;
        },
    };
    return it;
}

// a hadron: its quarks, colored by their color charge (antiquarks hollow)
function hadronItem(id: string, cx: number, cy: number, quarks: { q: string; color: "red" | "green" | "blue"; anti?: boolean }[]): Item {
    const p = byId(id);
    const rr = 38;
    const rect = { x0: cx - 50, y0: cy - rr - 4, x1: cx + 50, y1: cy + rr + 50 };
    const it: Item = {
        id, kind: "hadron", name: p.name, rect, links: [],
        hit: (x, y) => inRect(rect, x, y),
        draw(b) {
            const { ctx, ink, colors: c } = b;
            it.links.length = 0;
            ctx.globalAlpha = dimmed(b, id) ? 0.28 : 1;
            ctx.beginPath(); ctx.arc(cx, cy, rr, 0, Math.PI * 2);
            ctx.fillStyle = ink.paper; ctx.fill();
            ctx.lineWidth = 2; ctx.strokeStyle = ink.rule; ctx.stroke();
            const n = quarks.length;
            quarks.forEach((q, k) => {
                const a = -Math.PI / 2 + (k * 2 * Math.PI) / n + (n === 2 ? Math.PI / 2 : 0);
                const x = cx + Math.cos(a) * rr * 0.47, y = cy + Math.sin(a) * rr * 0.47;
                ctx.beginPath(); ctx.arc(x, y, 14, 0, Math.PI * 2);
                if (q.anti) { ctx.fillStyle = ink.paper; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = c[q.color]; ctx.stroke(); }
                else { ctx.fillStyle = c[q.color]; ctx.fill(); }
                ctx.font = FONT(16, 700, "italic");
                ctx.textAlign = "center"; ctx.textBaseline = "middle";
                ctx.fillStyle = q.anti ? ink.ink : "#fff";
                ctx.fillText(q.q, x, y + 1);
                if (q.anti) ctx.fillRect(x - 5, y - 10, 10, 1.8);
            });
            label(b, cap(p.name), cx, cy + rr + 24, 17, { weight: 700, align: "center" });
            overlined(b, p.content!, cx, cy + rr + 44, 15, ink.ink2);
            ctx.globalAlpha = 1;
        },
    };
    return it;
}

// a note: a heading (a link), a rule, and flowing text; `extra` draws below
interface NoteSpec { id: string; x: number; y: number; w: number; title: string; href?: string; body: string; extra?: (b: MapBrush, x: number, y: number, w: number) => number; h: number }

function noteItem(s: NoteSpec): Item {
    const rect = { x0: s.x, y0: s.y - 30, x1: s.x + s.w, y1: s.y + s.h };
    const it: Item = {
        id: s.id, kind: "note", name: s.title, rect, links: [],
        hit: (x, y) => inRect(rect, x, y),
        draw(b) {
            const { ctx, ink } = b;
            it.links.length = 0;
            ctx.globalAlpha = b.focus.id ? 0.4 : 1;
            const w = label(b, s.title.toUpperCase(), s.x, s.y, 21, { weight: 700, spacing: 1.5, href: s.href, links: it.links, color: ink.ink });
            if (s.href) label(b, "→", s.x + w + 10, s.y, 21, { color: ink.link, href: s.href, links: it.links });
            ctx.fillStyle = ink.rule; ctx.fillRect(s.x, s.y + 10, s.w, 1.5);
            let y = textBlock(b, s.body, s.x, s.y + 14, s.w, 16, 23, ink.ink2, it.links);
            if (s.extra) y = s.extra(b, s.x, y + 18, s.w);
            ctx.globalAlpha = 1;
        },
    };
    return it;
}

//// The force bundles

function bundle(ctx: CanvasRenderingContext2D, pts: [number, number][], strands: string[], casing: string, alpha: number): void {
    const gap = 7, n = strands.length;
    ctx.lineCap = "butt"; ctx.lineJoin = "round";
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = casing; ctx.lineWidth = n * gap + 6;
    poly(ctx, pts, 18); ctx.stroke();
    strands.forEach((s, i) => {
        const d = (i - (n - 1) / 2) * gap;
        ctx.strokeStyle = s; ctx.lineWidth = 5;
        poly(ctx, offset(pts, d), Math.max(4, 18 - d)); ctx.stroke();
    });
    ctx.globalAlpha = 1;
}

function forceLines(): Item {
    const rows: [number, Force[]][] = [[ROW.up, ["strong", "em", "weak"]], [ROW.down, ["strong", "em", "weak"]], [ROW.e, ["em", "weak"]], [ROW.nu, ["weak"]]];
    return decor("lines", { x0: 940, y0: 360, x1: PILL_X0 + 10, y1: 1230 }, b => {
        const { ctx, ink } = b;
        for (const f of ["weak", "em", "strong"] as Force[]) {
            const a = forceLit(b, f) ? 1 : 0.1;
            for (const [y, fs] of rows) {
                if (!fs.includes(f)) continue;
                const sy = y + (y === ROW.nu ? 0 : STUB[f]);
                const pts: [number, number][] = Math.abs(sy - FORCE_Y[f]) < 2
                    ? [[960, sy], [PILL_X0 + 4, sy]]
                    : [[960, sy], [COLLECT[f], sy], [COLLECT[f], FORCE_Y[f]], [PILL_X0 + 4, FORCE_Y[f]]];
                bundle(ctx, pts, ink.strands[f], ink.paper, a);
            }
            if (f === "weak") bundle(ctx, [[1590, BY.W], [1600, BY.W], [1600, BY.Z], [PILL_X0 + 4, BY.Z]], ink.strands.weak, ink.paper, a);
        }
        // gluons couple to gluons: a loop on the strong bundle
        const a = forceLit(b, "strong") ? 1 : 0.1;
        ctx.globalAlpha = a;
        ink.strands.strong.forEach((s, i) => {
            ctx.beginPath(); ctx.arc(1585, BY.g - 40, 16 + (i - 1) * 7, 0, Math.PI * 2);
            ctx.strokeStyle = s; ctx.lineWidth = 5; ctx.stroke();
        });
        ctx.globalAlpha = 1;
    });
}

//// The middle: hadrons, the force names, unification

function middle(): Item {
    return decor("middle", { x0: 1180, y0: 290, x1: 1620, y1: 1700 }, (b, links) => {
        const { ctx, ink } = b;
        // hadrons panel: flat, no border
        ctx.fillStyle = ink.tint; ctx.fillRect(1190, 300, 400, 290);
        label(b, "HADRONS", CX, 352, 40, { weight: 700, align: "center", spacing: 3, href: "hadrons.html", links });
        label(b, "quarks bound by gluons · always colorless", CX, 380, 15, { style: "italic", align: "center", color: ink.ink2 });
        label(b, "Baryons · qqq", 1288, 424, 17, { weight: 700, align: "center", color: ink.ink2, href: "hadrons.html#combinations", links });
        overlined(b, "Mesons · qq̄", 1490, 424, 17, ink.ink2, 700, "normal");
        links.push({ rect: { x0: 1430, y0: 405, x1: 1552, y1: 430 }, href: "hadrons.html#combinations" });
        ctx.fillStyle = ink.rule; ctx.fillRect(1395, 404, 1.5, 160);

        // residual strong force: from the hadrons to the strong bundle
        const sl = forceLit(b, "strong") ? 1 : 0.15, el = forceLit(b, "em") ? 1 : 0.15, wl = forceLit(b, "weak") ? 1 : 0.15;
        ctx.globalAlpha = sl;
        ctx.strokeStyle = ink.ink2; ctx.lineWidth = 3; ctx.setLineDash([9, 8]);
        ctx.beginPath(); ctx.moveTo(1212, 590); ctx.lineTo(1212, BY.g - 14); ctx.stroke(); ctx.setLineDash([]);
        label(b, "residual: the nuclear force", 1226, 628, 15, { style: "italic", color: ink.ink2, href: "hadrons.html#residual", links });

        label(b, "STRONG INTERACTION", CX, BY.g + 44, 26, { weight: 700, align: "center", spacing: 1, href: "forces.html#strong", links });
        label(b, "fundamental: gluons between colored quarks", CX, BY.g + 68, 15, { style: "italic", align: "center", color: ink.ink2 });
        ctx.globalAlpha = el;
        label(b, "ELECTROMAGNETISM", CX, BY.gamma + 44, 26, { weight: 700, align: "center", spacing: 1, href: "forces.html#em", links });
        label(b, "photons · electric charge · infinite range", CX, BY.gamma + 68, 15, { style: "italic", align: "center", color: ink.ink2 });
        ctx.globalAlpha = Math.max(el, wl) < 1 ? 0.15 : 1;
        // electroweak: the two headings either side of it are its halves
        label(b, "ELECTROWEAK INTERACTION", CX, BY.gamma + 114, 20, { weight: 700, align: "center", spacing: 1, href: "forces.html#electroweak", links });
        label(b, "↑ and ↓ are one force above ≈ 100 GeV", CX, BY.gamma + 136, 14, { style: "italic", align: "center", color: ink.ink2 });
        ctx.globalAlpha = wl;
        label(b, "WEAK INTERACTION", CX, BY.W + 44, 26, { weight: 700, align: "center", spacing: 1, href: "forces.html#weak", links });
        label(b, "W and Z · every fermion · changes flavor", CX, BY.W + 68, 15, { style: "italic", align: "center", color: ink.ink2 });
        ctx.globalAlpha = b.focus.id ? 0.3 : 1;

        // unification, in big gray type as on the poster
        const g = ink.faint;
        label(b, "GRAND UNIFIED", CX, 1132, 36, { weight: 700, align: "center", spacing: 2, color: g, href: "beyond.html#unification", links });
        label(b, "THEORY?", CX, 1200, 70, { weight: 700, align: "center", spacing: 3, color: g, href: "beyond.html#unification", links });
        label(b, "strong + electroweak near 10¹⁶ GeV · hypothetical", CX, 1230, 15, { style: "italic", align: "center", color: ink.ink2 });
        ctx.strokeStyle = g; ctx.lineWidth = 2; ctx.setLineDash([6, 7]);
        ctx.beginPath(); ctx.moveTo(CX, 1244); ctx.lineTo(CX, 1286); ctx.stroke(); ctx.setLineDash([]);
        // between the two frames, clear of the notes below
        label(b, "THEORY OF", CX, 1328, 34, { weight: 700, align: "center", spacing: 3, color: g, href: "beyond.html", links });
        label(b, "EVERYTHING?", CX, 1376, 44, { weight: 700, align: "center", spacing: 3, color: g, href: "beyond.html", links });
        label(b, "+ QUANTUM GRAVITY", CX, 1416, 21, { weight: 700, align: "center", spacing: 2, color: ink.ink2, href: "beyond.html#gravity", links });
        ctx.globalAlpha = 1;
    });
}

//// Frames, headings, the top row and the foot

function frames(): Item {
    return decor("frames", { x0: FX0 - 4, y0: FY0 - 30, x1: BX1 + 4, y1: FY1 + 4 }, (b, links) => {
        const { ctx, ink } = b;
        ctx.globalAlpha = b.focus.id ? 0.6 : 1;
        ctx.strokeStyle = ink.frame; ctx.lineWidth = 3;
        for (const [x0, x1, title, href] of [[FX0, FX1, "FERMIONS", "spin.html#statistics"], [BX0, BX1, "BOSONS", "spin.html#statistics"]] as [number, number, string, string][]) {
            ctx.font = FONT(30, 700);
            if ("letterSpacing" in ctx) (ctx as any).letterSpacing = "3px";
            const tw = ctx.measureText(title).width;
            if ("letterSpacing" in ctx) (ctx as any).letterSpacing = "0px";
            const mid = (x0 + x1) / 2;
            ctx.beginPath(); ctx.roundRect(x0, FY0, x1 - x0, FY1 - FY0, 18); ctx.stroke();
            ctx.fillStyle = ink.paper; ctx.fillRect(mid - tw / 2 - 16, FY0 - 6, tw + 32, 12);
            label(b, title, mid, FY0 + 11, 30, { weight: 700, align: "center", spacing: 3, href, links });
        }
        // fermion headings
        label(b, "Generation", FX0 + 24, 336, 17, { style: "italic", color: ink.ink2, href: "leptons.html#generations", links });
        COL.forEach((x, i) => label(b, ["I", "II", "III"][i], x, 338, 26, { weight: 700, align: "center" }));
        label(b, "QUARKS", (COL[0] + COL[2]) / 2, ROW.up + BAND + BAND_H + 52, 40, { weight: 700, align: "center", spacing: 4, href: "hadrons.html", links });
        label(b, "LEPTONS", (COL[0] + COL[2]) / 2, ROW.e + BAND + BAND_H + 50, 40, { weight: 700, align: "center", spacing: 4, href: "leptons.html", links });
        // boson headings
        label(b, "SCALAR BOSON", PILL_X0, 350, 26, { weight: 700, spacing: 1.5, href: "higgs.html", links });
        label(b, "GAUGE BOSONS", PILL_X0, 560, 26, { weight: 700, spacing: 1.5, href: "forces.html", links });
        label(b, "spin 1 · they carry the forces", PILL_X0, 586, 15, { style: "italic", color: ink.ink2 });
        ctx.globalAlpha = 1;
    });
}

export const PAGES: [string, string, string][] = [
    ["Poster", "index.html", "landing"], ["Overview", "overview.html", "overview"], ["History", "history.html", "history"],
    ["Hadrons & Color", "hadrons.html", "hadrons"], ["Forces", "forces.html", "forces"], ["Leptons & Neutrinos", "leptons.html", "leptons"],
    ["The Higgs", "higgs.html", "higgs"], ["Spin", "spin.html", "spin"], ["Beyond", "beyond.html", "beyond"], ["Names", "names.html", "names"], ["References", "references.html", "references"],
];

function topRow(): Item {
    return decor("top", { x0: 0, y0: 0, x1: WORLD.x1, y1: 250 }, (b, links) => {
        const { ctx, ink } = b;
        const size = 22, gap = 34;
        ctx.font = FONT(size);
        const widths = PAGES.map(([t]) => ctx.measureText(t).width);
        let x = 60;
        // the mark: three quarks in a ring
        ctx.beginPath(); ctx.arc(x + 16, 46, 15, 0, Math.PI * 2); ctx.strokeStyle = ink.faint; ctx.lineWidth = 2; ctx.stroke();
        (["red", "green", "blue"] as const).forEach((k, i) => {
            const a = -Math.PI / 2 + i * 2 * Math.PI / 3;
            ctx.beginPath(); ctx.arc(x + 16 + Math.cos(a) * 8, 46 + Math.sin(a) * 8, 5, 0, Math.PI * 2); ctx.fillStyle = b.colors[k]; ctx.fill();
        });
        x += 52;
        PAGES.forEach(([t, href], i) => {
            const here = i === 0;
            label(b, t, x, 54, size, { weight: here ? 700 : 400, color: here ? ink.ink : ink.ink2, href: here ? undefined : href, links });
            if (here) { ctx.fillStyle = ink.ink; ctx.fillRect(x, 62, widths[i], 2); }
            x += widths[i] + gap;
        });
        // actions, on the right
        const t2 = "Export PNG";
        const w2 = ctx.measureText(t2).width;
        const xe = WORLD.x1 - 60 - w2;
        label(b, t2, xe, 54, size, { color: ink.link, href: "action:export", links });
        ctx.fillStyle = ink.link; ctx.fillRect(xe, 62, w2, 1.5);
        // the theme, in color charge (as in shared/color_toggle.css):
        // light = a red quark, dark = an antired antiquark (hollow),
        // system = red + antired, colorless
        const red = b.colors.red, opts = ["light", "system", "dark"] as const;
        const ow = 74, ox = xe - gap - opts.length * ow;
        opts.forEach((k, i) => {
            const cx = ox + i * ow + ow / 2, cy = 38, r = 10;
            const on = (b.choice ?? "system") === k;
            ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
            if (k === "light") { ctx.fillStyle = red; ctx.fill(); }
            else if (k === "dark") { ctx.lineWidth = 3.5; ctx.strokeStyle = red; ctx.beginPath(); ctx.arc(cx, cy, r - 1.75, 0, Math.PI * 2); ctx.stroke(); }
            else {
                ctx.fillStyle = on ? "#fff" : ink.paper; ctx.fill();
                ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI / 2, Math.PI * 1.5); ctx.fillStyle = on ? "#fff" : red; ctx.fill();
                ctx.lineWidth = 3; ctx.strokeStyle = red; ctx.beginPath(); ctx.arc(cx, cy, r - 1.5, 0, Math.PI * 2); ctx.stroke();
            }
            if (on) { ctx.lineWidth = 1.8; ctx.strokeStyle = ink.ink; ctx.beginPath(); ctx.arc(cx, cy, r + 5, 0, Math.PI * 2); ctx.stroke(); }
            label(b, k, cx, 70, 15, { align: "center", weight: on ? 700 : 400, color: on ? ink.ink : ink.faint });
            links.push({ rect: { x0: cx - ow / 2 + 4, y0: 22, x1: cx + ow / 2 - 4, y1: 76 }, href: `action:theme-${k}` });
        });
        ctx.fillStyle = ink.rule; ctx.fillRect(60, 82, WORLD.x1 - 120, 1.5);

        // the title
        label(b, "THE STANDARD MODEL OF PARTICLE PHYSICS", WORLD.x1 / 2, 176, 78, { weight: 700, align: "center", spacing: 3, href: "overview.html", links });
        label(b, "Seventeen particles, three forces, and the field that gives them mass. Tap a particle to see what it talks to; every heading is a link.", WORLD.x1 / 2, 222, 22, { style: "italic", align: "center", color: ink.ink2 });
    });
}

function foot(): Item {
    return decor("foot", { x0: 0, y0: 1730, x1: WORLD.x1, y1: WORLD.y1 }, (b, links) => {
        const { ctx, ink } = b;
        ctx.fillStyle = ink.rule; ctx.fillRect(60, 1736, WORLD.x1 - 120, 1.5);
        textBlock(b, "Masses, charges and spins from the [Particle Data Group, 2024](references.html#pdg2024). Laid out after the classic Standard Model poster. Colors: the Hubble palette. Type: Libron. Drawn with the [ExciteJS](../../../index.html) Pan & Zoom canvas. Every quotation on this site links to its source on the [references page](references.html).",
            60, 1742, WORLD.x1 - 120, 16, 24, ink.faint, links);
    });
}

//// Drawings inside notes

function colorDrawing(b: MapBrush, x: number, y: number, w: number): number {
    const { ctx, ink, colors: c } = b;
    const cy = y + 46;
    // baryon: r + g + b overlapping
    (["red", "green", "blue"] as const).forEach((k, i) => {
        const a = -Math.PI / 2 + i * 2 * Math.PI / 3;
        ctx.beginPath(); ctx.arc(x + 56 + Math.cos(a) * 15, cy + Math.sin(a) * 15, 22, 0, Math.PI * 2);
        ctx.globalAlpha *= 0.8; ctx.fillStyle = c[k]; ctx.fill(); ctx.globalAlpha /= 0.8;
    });
    label(b, "r + g + b", x + 56, cy + 62, 15, { align: "center", color: ink.ink2 });
    // meson: red + antired
    const mx = x + w - 80;
    ctx.beginPath(); ctx.arc(mx - 18, cy, 18, 0, Math.PI * 2); ctx.fillStyle = c.red; ctx.fill();
    ctx.beginPath(); ctx.arc(mx + 22, cy, 16, 0, Math.PI * 2); ctx.fillStyle = ink.paper; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = c.red; ctx.stroke();
    overlined(b, "r + r̄", mx + 2, cy + 62, 15, ink.ink2, 400, "normal");
    label(b, "both colorless", x + w / 2, cy + 88, 15, { style: "italic", align: "center", color: ink.faint });

    // the 3 × 3 table of gluon color–anticolor pairs, minus the singlet
    const cell = 30, gx = x + 30, gy = cy + 122;
    const cols = ["red", "green", "blue"] as const;
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
        const px = gx + j * cell + cell / 2, py = gy + i * cell + cell / 2;
        ctx.beginPath(); ctx.arc(px - 5, py, 7, 0, Math.PI * 2); ctx.fillStyle = c[cols[i]]; ctx.fill();
        ctx.beginPath(); ctx.arc(px + 6, py, 6, 0, Math.PI * 2); ctx.fillStyle = ink.paper; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = c[cols[j]]; ctx.stroke();
    }
    ctx.strokeStyle = ink.ink2; ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(gx + 2, gy + 2); ctx.lineTo(gx + 3 * cell - 2, gy + 3 * cell - 2); ctx.stroke(); ctx.setLineDash([]);
    const lx = gx + 3 * cell + 24;
    label(b, "3 × 3 = 9 pairs", lx, gy + 24, 16, { weight: 700 });
    label(b, "− 1 colorless mix", lx, gy + 48, 16, { color: ink.ink2 });
    label(b, "= 8 gluons", lx, gy + 72, 16, { weight: 700, color: c.red });
    return gy + 3 * cell;
}

function scaleDrawing(b: MapBrush, x: number, y: number, w: number): number {
    const { ctx, ink } = b;
    // a log ruler, 10⁻¹⁰ to 10⁻¹⁸ m. Nucleus and proton are a decade apart, too
    // close for two labels on one side: the proton, the subject of the note, is
    // labelled above the line.
    const sup = (e: number) => `10⁻${String(-e).split("").map(d => "⁰¹²³⁴⁵⁶⁷⁸⁹"[+d]).join("")} m`;
    const marks: [number, string, string, CanvasTextAlign, boolean][] = [
        [-10, "atom", sup(-10), "left", false],
        [-14, "nucleus", sup(-14), "center", false],
        [-15, "proton", sup(-15), "center", true],
        [-18, "pointlike", `< ${sup(-18)}`, "right", false],
    ];
    const sx = (e: number) => x + (e + 10) / -8 * (w - 4);
    const line = y + 40;
    ctx.fillStyle = ink.ink2; ctx.fillRect(x, line, w - 4, 2);
    for (const [e, name, size, al, above] of marks) {
        const px = sx(e);
        ctx.fillStyle = ink.ink2;
        ctx.fillRect(px - 1, line - 7, 2, 16);
        if (above) {
            // mirrored: name nearest the line, size above it in faint grey
            label(b, name, px, line - 13, 14, { align: al, color: ink.ink2 });
            label(b, size, px, line - 29, 13, { align: al, color: ink.faint });
        } else {
            label(b, name, px, line + 25, 14, { align: al, color: ink.ink2 });
            label(b, size, px, line + 41, 13, { align: al, color: ink.faint });
        }
    }
    return line + 46;
}

//// The scene

export function buildScene(): Item[] {
    const items: Item[] = [];
    items.push(topRow());
    items.push(bandItem("band-up", ROW.up, true), bandItem("band-down", ROW.down, true), bandItem("band-e", ROW.e, false), bandItem("band-nu", ROW.nu, false));
    items.push(forceLines());
    items.push(frames());
    items.push(middle());

    for (const [id, x, y] of FERMIONS) items.push(fermionItem(id, x, y));
    items.push(bosonItem("H", BY.H, "its field gives mass"));
    items.push(bosonItem("g", BY.g, "carries color itself"));
    items.push(bosonItem("gamma", BY.gamma, "light; reaches forever"));
    items.push(bosonItem("W", BY.W, "changes one flavor into another"));
    items.push(bosonItem("Z", BY.Z, "the neutral weak current"));
    items.push(gravitonItem(CX - 90, 1500));

    items.push(hadronItem("p", 1245, 495, [{ q: "u", color: "red" }, { q: "u", color: "green" }, { q: "d", color: "blue" }]));
    items.push(hadronItem("n", 1340, 495, [{ q: "u", color: "red" }, { q: "d", color: "green" }, { q: "d", color: "blue" }]));
    items.push(hadronItem("pi", 1490, 495, [{ q: "u", color: "green" }, { q: "d", color: "green", anti: true }]));

    // notes, left
    const L = 50, LW = 350;
    items.push(noteItem({
        id: "ev", x: L, y: 320, w: LW, h: 190, title: "Electron volt", href: "forces.html#units",
        body: "The energy an electron gains across one volt: **1 eV = 1.602 × 10⁻¹⁹ J**. Since E = mc², masses are written as energies: 1 GeV/c² is about a proton's mass. With c = 1, just GeV. [Units and scales](forces.html#units)",
    }));
    items.push(noteItem({
        id: "spin", x: L, y: 560, w: LW, h: 270, title: "Spin", href: "spin.html",
        body: "Angular momentum a particle carries as if it spun, though nothing turns, in units of **ħ = 1.055 × 10⁻³⁴ J s**.\n**Fermions** have spin ½ and obey [Pauli's exclusion principle](spin.html#statistics): no two in one state, which is why atoms have shells and matter is solid. **Bosons** have whole-number spin and crowd into one state: lasers, superconductors.",
    }));
    items.push(noteItem({
        id: "scales", x: L, y: 880, w: LW, h: 200, title: "How small?", href: "overview.html#scales",
        body: "A proton is about 0.84 fm across (1 fm = 10⁻¹⁵ m). Quarks and electrons show no size at all, down to 10⁻¹⁸ m.",
        extra: scaleDrawing,
    }));
    items.push(noteItem({
        id: "beta", x: L, y: 1120, w: LW, h: 280, title: "Beta decay", href: "history.html#neutrinos",
        body: "A free neutron lives about 15 minutes, then **n → p + e⁻ + ν̄ₑ**: a down quark turns into an up by emitting a W⁻. The electron's energy varies, so in 1930 Pauli guessed an unseen particle took the rest. The [neutrino](leptons.html) was caught in 1956.",
    }));

    // notes, right
    const RX = 2050, RW = 300;
    items.push(noteItem({
        id: "gravity", x: RX, y: 320, w: RW, h: 280, title: "Gravity", href: "beyond.html#gravity",
        body: "The fourth force, and **not in the Standard Model**. Between two protons it is about 10³⁶ times weaker than their electric repulsion, so particle physics can ignore it. A quantum theory of it would have a spin-2 **graviton**. [What is missing](beyond.html)",
    }));
    items.push(noteItem({
        id: "color", x: RX, y: 660, w: RW, h: 650, title: "Color charge", href: "hadrons.html#color",
        body: "The strong force's charge: three kinds, called red, green and blue, nothing to do with real color. Antiquarks carry anticolors. Only **colorless** groups exist alone: three quarks of three colors, or a quark with its anticolor ([why](hadrons.html#combinations)).\nA gluon carries one color and one anticolor; one mix of the nine is colorless and absent, leaving [eight gluons](hadrons.html#gluons).",
        extra: colorDrawing,
    }));

    // notes, bottom
    items.push(noteItem({
        id: "electroweak", x: L, y: 1440, w: 520, h: 270, title: "Electroweak interaction", href: "forces.html#electroweak",
        body: "Electromagnetism and the weak force are two faces of one interaction (Glashow, Weinberg, Salam). Above about 100 GeV they act alike; below, the [Higgs field](higgs.html) gives the W and Z large masses and leaves the photon massless.\n**Weak:** every fermion; the only force that [changes flavor](forces.html#weak) and tells left from right; range ≈ 10⁻¹⁸ m. **Electromagnetic:** electric charge; infinite range; α ≈ 1/137.",
    }));
    items.push(noteItem({
        id: "antimatter", x: 620, y: 1440, w: 480, h: 270, title: "Antimatter", href: "history.html#antiparticles",
        body: "Each particle has an antiparticle with the same mass and opposite charges: the [positron](history.html#positron) (1932), the [antiproton](history.html#antiproton) (1955). The photon, Z and Higgs are their own. Particle and antiparticle can annihilate into energy. Why the universe kept matter is [unexplained](beyond.html#antimatter).",
    }));
    items.push(noteItem({
        id: "strong", x: 1640, y: 1440, w: 370, h: 290, title: "Strong interaction", href: "forces.html#strong",
        body: "**Fundamental:** gluons between quarks; α_s ≈ 0.118 at 91 GeV and weaker still at shorter range ([asymptotic freedom](history.html#freedom)), strong enough at long range to [confine](hadrons.html#confinement) quarks. **Residual:** what leaks out of protons and neutrons, the [nuclear force](hadrons.html#residual). About 99% of a proton's [mass](hadrons.html#mass) is this field's energy.",
    }));
    items.push(noteItem({
        id: "open", x: RX, y: 1440, w: RW, h: 290, title: "Not explained", href: "beyond.html",
        body: "**Gravity.** [Dark matter](beyond.html#darkmatter), five times the ordinary kind. **Dark energy.** Why [matter beat antimatter](beyond.html#antimatter). Why [neutrinos have mass](leptons.html#oscillations). Why [three generations](leptons.html#generations), with masses spread over 10¹¹.",
    }));

    items.push(foot());
    return items;
}
