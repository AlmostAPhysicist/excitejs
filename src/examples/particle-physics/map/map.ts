// map.ts
//
// The poster as the whole page: the scene (scene.ts) seen through the Pan &
// Zoom example's reusable Camera, painted by its Layer and hit-tested through
// its SpatialGrid. There is no page around it: the links, the theme switch and
// the export are drawn into the poster, and the few controls that must stay
// put while you zoom (zoom buttons, the caption of a selected particle) are
// drawn on an overlay canvas in screen space.
//
//   Camera ──► view, screen, hover, tap
//                 │
//   [compute]     ├─► hovered: a link, a particle, or nothing
//                 └─► tap: follow a link, run an action, or select ──► focus
//                 │
//   [render]      ├─► scene layer: the poster, its paper filling any margin
//                 │                (blits on pure pans)
//                 └─► overlay layer: hover marks, selection brackets,
//                                    zoom buttons, the caption

import { Observable, Reactor, Scheduler } from "../../../core/index";
import { Camera, type Rect, type Screen, type View } from "../../pan-zoom/camera.ts";
import { Layer, type Brush } from "../../pan-zoom/layer.ts";
import { SpatialGrid } from "../../pan-zoom/spatial_grid.ts";
import { chooseThemeChoice, colors, theme, theme_choice, type Colors, type ThemeChoice } from "../../pan-zoom/palette.ts";
import { byId } from "../data/particles.ts";
import { FONT, NO_FOCUS, PAGES, WORLD, buildScene, clearTextCache, focusOn, inks, layout, type Focus, type Item, type Link, type MapBrush } from "./scene.ts";
import "./map.css";

type Hovered = { kind: "link"; link: Link } | { kind: "item"; item: Item } | { kind: "ui"; i: number } | null;
interface UiHit { x0: number; y0: number; x1: number; y1: number; run(): void; tip?: string }

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, html?: string): HTMLElementTagNameMap[K] {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html) n.innerHTML = html;
    return n;
}

export function Poster(host: HTMLElement): void {
    const stage = el("div", "poster");
    stage.tabIndex = 0;
    stage.setAttribute("role", "application");
    stage.setAttribute("aria-label", "The Standard Model of particle physics, as a poster you can pan and zoom. Drag to pan, scroll or pinch to zoom, arrow keys pan, plus and minus zoom, 0 fits.");
    const scene_canvas = el("canvas", "poster-canvas");
    const overlay_canvas = el("canvas", "poster-canvas");
    stage.append(scene_canvas, overlay_canvas);
    // for screen readers and keyboards: the same links, out of sight
    const sr = el("nav", "sr-only", `<h1>The Standard Model of Particle Physics</h1><ul>${PAGES.slice(1).map(([t, h]) => `<li><a href="${h}">${t}</a></li>`).join("")}</ul>`);
    sr.setAttribute("aria-label", "Pages");
    host.append(sr, stage);

    //// Camera

    // Zoomed all the way out you see the whole poster, and no further. When
    // the screen's shape differs from the poster's, the leftover margin is
    // painted in the poster's paper (see the scene layer), but it may take at
    // most MAX_MARGIN of the screen: on a tall phone the zoom stops sooner and
    // you pan across instead.
    const PW = WORLD.x1 - WORLD.x0, PH = WORLD.y1 - WORLD.y0, MAX_MARGIN = 0.3;
    const outmost = (vp: Screen): View => {
        const contain = Math.min(vp.w / PW, vp.h / PH), cover = Math.max(vp.w / PW, vp.h / PH);
        return { x: (WORLD.x0 + WORLD.x1) / 2, y: (WORLD.y0 + WORLD.y1) / 2, scale: Math.max(contain, cover * (1 - MAX_MARGIN)) };
    };
    const camera: Camera = Camera(stage, {
        world_bounds: WORLD,
        min_scale: 0.01,
        max_scale: 8,
        overscroll: 0.15,
        home_view: () => outmost(camera.screen._value),
    });
    Reactor(() => {
        const min = outmost(camera.screen.value).scale;
        camera.zoom_limits.value = { min, max: Math.max(5, min * 28) };
    });
    camera.goHome(false);
    let last_w = camera.screen._value.w;
    Reactor(() => { // a rotated phone or resized window starts over from home
        const vp = camera.screen.value;
        if (Math.abs(vp.w - last_w) > 40) camera.goHome(false);
        last_w = vp.w;
    }, { deps: [camera.screen] });

    //// State

    const items = buildScene();
    const index = SpatialGrid(items, 200);
    const hovered = Observable<Hovered>(null);
    const selected = Observable<Item | null>(null);
    const focus = Observable<Focus>(NO_FOCUS);
    const fonts = Observable(0);
    const selection_t = Observable(1);
    let ui: UiHit[] = [];

    const scheduler = Scheduler();
    const render_s = scheduler.getOrCreate("render");

    const toWorld = (sx: number, sy: number) => {
        const cam = camera.view._value, { w, h } = camera.screen._value;
        return { x: cam.x + (sx - w / 2) / cam.scale, y: cam.y + (sy - h / 2) / cam.scale };
    };
    const at = (sx: number, sy: number): Hovered => {
        const u = ui.findIndex(r => sx >= r.x0 && sx <= r.x1 && sy >= r.y0 && sy <= r.y1);
        if (u >= 0) return { kind: "ui", i: u };
        const { x, y } = toWorld(sx, sy);
        const near = index.at(x, y);
        for (const it of near) for (const l of it.links) if (x >= l.rect.x0 && x <= l.rect.x1 && y >= l.rect.y0 && y <= l.rect.y1) return { kind: "link", link: l };
        for (let k = near.length - 1; k >= 0; k--) if ((near[k].kind === "particle" || near[k].kind === "hadron") && near[k].hit(x, y)) return { kind: "item", item: near[k] };
        return null;
    };

    Promise.all(["400 16px Libron", "700 16px Libron", "italic 400 16px Libron"].map(f => document.fonts.load(f)))
        .then(() => { clearTextCache(); fonts.value++; }).catch(() => { });

    //// Actions

    function follow(href: string): void {
        if (href.startsWith("action:theme-")) chooseThemeChoice(href.slice(13) as ThemeChoice);
        else if (href === "action:export") exportPNG();
        else location.href = href;
    }

    function paintPoster(b: MapBrush, world: Rect): void {
        const { ctx } = b;
        b.useWorld();
        ctx.fillStyle = b.ink.paper;
        ctx.fillRect(WORLD.x0, WORLD.y0, WORLD.x1 - WORLD.x0, WORLD.y1 - WORLD.y0);
        for (const item of index.within(world)) { ctx.save(); item.draw(b); ctx.restore(); }
    }

    // the whole poster, unfocused, at k px per unit, on its own canvas
    function renderPoster(k: number, c: Colors): HTMLCanvasElement {
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(PW * k); canvas.height = Math.round(PH * k);
        const ctx = canvas.getContext("2d")!;
        const brush: Brush = {
            ctx, scale: k, dpr: 1, ox: 0, oy: 0,
            toScreen: (x, y) => ({ x: (x - WORLD.x0) * k, y: (y - WORLD.y0) * k }),
            useWorld: () => ctx.setTransform(k, 0, 0, k, -WORLD.x0 * k, -WORLD.y0 * k),
            useScreen: () => ctx.setTransform(1, 0, 0, 1, 0, 0),
        };
        paintPoster({ ...brush, colors: c, ink: inks(c), focus: NO_FOCUS }, WORLD);
        return canvas;
    }

    // the whole poster at 2 px per unit (4800 × 3600), as a PNG download
    function exportPNG(): void {
        const canvas = renderPoster(2, colors._value);
        canvas.toBlob(blob => {
            if (!blob) return;
            const a = document.createElement("a");
            a.href = URL.createObjectURL(blob);
            a.download = `standard-model-poster-${theme._value}.png`;
            a.click();
            setTimeout(() => URL.revokeObjectURL(a.href), 4000);
        }, "image/png");
        // the scene drew its links into the export's coordinates: repaint the live one
        fonts.value++;
    }

    (window as any).smPoster = { camera, exportPNG }; // for poking at in the console

    //// Compute

    Reactor(() => {
        const h = camera.hover.value;
        camera.view.value; camera.screen.value;
        const next = h && !camera.pointer_down.value ? at(h.sx, h.sy) : null;
        const prev = hovered._value;
        const same = next?.kind === prev?.kind && (next === null || (next.kind === "link" ? next.link === (prev as any).link : next.kind === "item" ? next.item === (prev as any).item : next.i === (prev as any).i));
        if (!same) hovered.value = next;
    });

    Reactor(() => {
        const t = camera.tap.value;
        if (!t || t.count > 1) return;
        const hit = at(t.sx, t.sy);
        if (hit?.kind === "ui") ui[hit.i].run();
        else if (hit?.kind === "link") follow(hit.link.href);
        else if (hit?.kind === "item") selected.value = hit.item === selected._value ? null : hit.item;
        else selected.value = null;
    }, { deps: [camera.tap] });

    Reactor(() => { focus.value = focusOn(selected.value?.id ?? null); }, { deps: [selected] });

    Reactor(() => {
        stage.style.cursor = camera.pointer_down.value ? "grabbing" : hovered.value ? "pointer" : "grab";
    });

    stage.addEventListener("keydown", e => { if (e.key === "Escape") selected.value = null; });

    const reduce_motion = matchMedia("(prefers-reduced-motion: reduce)");
    Reactor(() => {
        if (!selected.value || reduce_motion.matches) { selection_t.value = 1; return; }
        const start = performance.now();
        let frame = 0;
        const step = (now: number) => {
            selection_t.value = Math.min(1, (now - start) / 380);
            if (selection_t._value < 1) frame = requestAnimationFrame(step);
        };
        selection_t.value = 0;
        frame = requestAnimationFrame(step);
        return () => cancelAnimationFrame(frame);
    }, { deps: [selected] });

    //// Render

    Layer(camera, scene_canvas, {
        deps: [colors, focus, fonts, theme_choice],
        schedule: render_s,
        paint(p, world, screen) {
            const c = colors._value, ink = inks(c);
            const { ctx } = p;
            // the poster's own paper, edge to edge: no dead space around it
            ctx.fillStyle = ink.paper;
            ctx.fillRect(screen.x0, screen.y0, screen.x1 - screen.x0, screen.y1 - screen.y0);
            paintPoster({ ...p, colors: c, ink, focus: focus._value, choice: theme_choice._value }, world);
        },
    });

    Layer(camera, overlay_canvas, {
        deps: [hovered, selected, colors, selection_t, fonts],
        schedule: render_s,
        transparent: true,
        blit: false,
        paint(p) {
            const { ctx } = p, c = colors._value, ink = inks(c), hov = hovered._value, sel = selected._value;
            const { w, h } = camera.screen._value;
            p.useScreen();
            const box = (r: Rect, pad: number) => {
                const a = p.toScreen(r.x0, r.y0), b = p.toScreen(r.x1, r.y1);
                return { x: a.x - pad, y: a.y - pad, w: b.x - a.x + 2 * pad, h: b.y - a.y + 2 * pad };
            };
            // hover: links get a wash, particles a thin outline
            if (hov?.kind === "link") {
                const r = box(hov.link.rect, 2);
                ctx.fillStyle = ink.link; ctx.globalAlpha = 0.16; ctx.fillRect(r.x, r.y, r.w, r.h); ctx.globalAlpha = 1;
            } else if (hov?.kind === "item" && hov.item !== sel) {
                const r = box(hov.item.rect, 4);
                ctx.strokeStyle = ink.ink2; ctx.lineWidth = 1.5; ctx.setLineDash([5, 5]);
                ctx.strokeRect(r.x, r.y, r.w, r.h); ctx.setLineDash([]);
            }
            if (sel) {
                const t = selection_t._value;
                const e = 1 - Math.pow(1 - t, 3) * Math.cos(t * Math.PI * 1.1);
                const r = box(sel.rect, 6 + 22 * (1 - e));
                ctx.globalAlpha = Math.min(1, t * 2.5);
                const arm = Math.min(18, r.w / 3, r.h / 3);
                ctx.strokeStyle = ink.ink; ctx.lineWidth = 2.5; ctx.lineCap = "square";
                ctx.beginPath();
                for (const [x, y, dx, dy] of [[r.x, r.y, 1, 1], [r.x + r.w, r.y, -1, 1], [r.x, r.y + r.h, 1, -1], [r.x + r.w, r.y + r.h, -1, -1]]) {
                    ctx.moveTo(x + dx * arm, y); ctx.lineTo(x, y); ctx.lineTo(x, y + dy * arm);
                }
                ctx.stroke();
                ctx.globalAlpha = 1;
            }

            ui = [];
            // zoom buttons, bottom right: plain glyphs on a paper chip
            const zb: [string, string, () => void][] = [["−", "Zoom out", () => camera.zoomAt(1 / 1.6)], ["+", "Zoom in", () => camera.zoomAt(1.6)], ["⤢", "Whole poster", () => camera.goHome()]];
            const s = 38, x0 = w - 12 - zb.length * s, y0 = h - 12 - s;
            ctx.fillStyle = ink.paper; ctx.globalAlpha = 0.92; ctx.fillRect(x0, y0, zb.length * s, s); ctx.globalAlpha = 1;
            ctx.strokeStyle = ink.rule; ctx.lineWidth = 1; ctx.strokeRect(x0 + 0.5, y0 + 0.5, zb.length * s - 1, s - 1);
            zb.forEach(([g, tip, run], i) => {
                const x = x0 + i * s;
                if (hov?.kind === "ui" && hov.i === i) { ctx.fillStyle = ink.tint; ctx.fillRect(x + 1, y0 + 1, s - 2, s - 2); }
                ctx.font = FONT(22); ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = ink.ink;
                ctx.fillText(g, x + s / 2, y0 + s / 2 + 1);
                ui.push({ x0: x, y0, x1: x + s, y1: y0 + s, run, tip });
            });

            // the caption of the selected particle, along the bottom
            if (sel && (sel.kind === "particle" || sel.kind === "hadron")) {
                const pp = byId(sel.id);
                const cw = Math.min(w - 24, 660), cx = (w - cw) / 2, pad = 16;
                const fam = { quark: "Quark", lepton: "Lepton", gauge: "Gauge boson", scalar: "Scalar boson", graviton: "Hypothetical boson", hadron: "Hadron" }[pp.family];
                const kicker = `${fam}${pp.generation ? ` · generation ${["I", "II", "III"][pp.generation - 1]}` : ""}${pp.content ? ` · ${pp.content.replace("̄", "")}${pp.content.includes("̄") ? " (with an antiquark)" : ""}` : ""} · ${pp.mass} · charge ${pp.charge.replace("-", "−")} · spin ${pp.spin}`;
                const feels = pp.forces.length ? `Feels: ${pp.forces.map(f => ({ strong: "strong", em: "electromagnetic", weak: "weak" })[f]).join(", ")}.` : "Feels no Standard Model force.";
                const body = `${pp.blurb} ${feels}`;
                const lines = layout(ctx, body, 16, cw - 2 * pad);
                const ch = pad + 26 + 22 + lines.filter(l => !l.gap).length * 22 + 34 + pad;
                const cy = h - ch - (cw > w - 160 ? 62 : 12);
                ctx.globalAlpha = 0.97; ctx.fillStyle = ink.paper; ctx.fillRect(cx, cy, cw, ch); ctx.globalAlpha = 1;
                ctx.fillStyle = ink.ink; ctx.fillRect(cx, cy, cw, 2);
                ctx.textAlign = "left"; ctx.textBaseline = "alphabetic";
                ctx.font = FONT(22, 700); ctx.fillStyle = ink.ink;
                ctx.fillText(pp.name[0].toUpperCase() + pp.name.slice(1), cx + pad, cy + pad + 20);
                ctx.font = FONT(14, 400, "italic"); ctx.fillStyle = ink.ink2;
                ctx.fillText(kicker, cx + pad, cy + pad + 42, cw - 2 * pad);
                let y = cy + pad + 48;
                for (const l of lines) {
                    if (l.gap) continue;
                    y += 22;
                    for (const wd of l.words) { ctx.font = FONT(16, wd.bold ? 700 : 400); ctx.fillStyle = ink.ink2; ctx.fillText(wd.w, cx + pad + wd.x, y); }
                }
                ctx.font = FONT(16, 700); ctx.fillStyle = ink.link;
                const more = "Read more →", mw = ctx.measureText(more).width, my = y + 30;
                ctx.fillText(more, cx + pad, my);
                ctx.fillRect(cx + pad, my + 4, mw, 1.5);
                ui.push({ x0: cx + pad - 4, y0: my - 20, x1: cx + pad + mw + 4, y1: my + 8, run: () => follow(pp.page) });
                // close
                ctx.font = FONT(26); ctx.textAlign = "center"; ctx.fillStyle = ink.ink2;
                ctx.fillText("×", cx + cw - 22, cy + 30);
                ui.push({ x0: cx + cw - 42, y0: cy + 4, x1: cx + cw - 2, y1: cy + 44, run: () => selected.value = null });
                // a tap on the caption's body should not fall through to the poster
                ui.push({ x0: cx, y0: cy, x1: cx + cw, y1: cy + ch, run: () => { } });
            }
            stage.title = hov?.kind === "ui" ? ui[hov.i]?.tip ?? "" : "";
        },
    });
}
