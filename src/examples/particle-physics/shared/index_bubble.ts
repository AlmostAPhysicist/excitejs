// index_bubble.ts
//
// The "thought bubble": an index of a long page that follows the reader.
// Wide screens get a sticky cloud beside the text; narrow ones a floating
// bubble (with a progress ring) that opens into the same cloud.
//
//   scroll / resize / math typeset / images loading
//        │  (one measurement per frame)
//        ▼
//   active ─────────► the pill slides to its entry, its sub-list unfolds,
//   sub_active ─────► the sub-entry lights up
//   thought ────────► the cloud "thinks" the section's question (retyped)
//   progress ───────► the thread down the list and the ring fill
//   open ───────────► (narrow screens) the cloud opens and closes
//
// Sections are discovered from the page: every <section class="sec"
// data-title="…" data-years="…" data-thought="…" id="…">, and inside each,
// every <h3 id="…"> as a sub-entry.

import { Observable, Reactor } from "../../../core/index";
import { math_ready } from "./math.ts";
import "./index_bubble.css";

interface Entry { id: string; title: string; years: string; thought: string; el: HTMLElement; subs: { id: string; title: string; el: HTMLElement }[] }

export function IndexBubble(content: HTMLElement, heading = "Thinking about…"): HTMLElement {
    const entries: Entry[] = [...content.querySelectorAll<HTMLElement>("section.sec[id][data-title]")].map(el => ({
        id: el.id,
        title: el.dataset.title!,
        years: el.dataset.years ?? "",
        thought: el.dataset.thought ?? el.dataset.title!,
        el,
        subs: [...el.querySelectorAll<HTMLElement>("h3[id]")].map(h => ({ id: h.id, title: h.dataset.short ?? h.textContent!.trim(), el: h })),
    }));

    const active = Observable(0);
    const sub_active = Observable<string | null>(null);
    const progress = Observable(0);       // through the whole page, 0..1
    const local = Observable(0);          // through the active section, 0..1
    const open = Observable(false);       // narrow screens: the cloud is showing

    //// DOM

    const aside = document.createElement("aside");
    aside.className = "tb";
    aside.setAttribute("aria-label", "On this page");
    aside.innerHTML = `
      <button class="tb-fab" type="button" aria-expanded="false" aria-controls="tb-cloud" title="On this page">
        <svg viewBox="0 0 44 44" aria-hidden="true"><circle class="trk" cx="22" cy="22" r="19"/><circle class="ring" cx="22" cy="22" r="19"/></svg>
        <span class="tb-fab-n">1</span>
      </button>
      <div class="tb-cloud" id="tb-cloud">
        <p class="tb-head">${heading}</p>
        <p class="tb-thought" aria-live="polite"></p>
        <div class="tb-list-wrap">
          <span class="tb-thread"><span></span></span>
          <span class="tb-pill" aria-hidden="true"></span>
          <ol class="tb-list">
            ${entries.map((e, i) => `
              <li data-i="${i}">
                <a href="#${e.id}"><span class="n">${i + 1}</span><span class="t">${e.title}</span>${e.years ? `<span class="y">${e.years}</span>` : ""}</a>
                ${e.subs.length ? `<div class="tb-sub"><ol>${e.subs.map(s => `<li><a href="#${s.id}" data-sub="${s.id}">${s.title}</a></li>`).join("")}</ol></div>` : ""}
              </li>`).join("")}
          </ol>
        </div>
        <div class="tb-meter"><span></span></div>
      </div>
      <span class="tb-dot d1" aria-hidden="true"></span><span class="tb-dot d2" aria-hidden="true"></span><span class="tb-dot d3" aria-hidden="true"></span>`;

    const cloud = aside.querySelector<HTMLElement>(".tb-cloud")!;
    const items = [...aside.querySelectorAll<HTMLElement>(".tb-list > li")];
    const pill = aside.querySelector<HTMLElement>(".tb-pill")!;
    const thread = aside.querySelector<HTMLElement>(".tb-thread > span")!;
    const thought = aside.querySelector<HTMLElement>(".tb-thought")!;
    const fab = aside.querySelector<HTMLButtonElement>(".tb-fab")!;
    const meter = aside.querySelector<HTMLElement>(".tb-meter > span")!;
    const ring = aside.querySelector<SVGCircleElement>(".ring")!;
    const RING = 2 * Math.PI * 19;
    ring.style.strokeDasharray = `${RING}`;

    //// Measure: where each section and sub-heading starts, in page coordinates

    let tops: number[] = [], sub_tops: { id: string; top: number }[][] = [], end = 1;
    function measure(): void {
        const y = window.scrollY;
        tops = entries.map(e => e.el.getBoundingClientRect().top + y);
        sub_tops = entries.map(e => e.subs.map(s => ({ id: s.id, top: s.el.getBoundingClientRect().top + y })));
        const last = entries[entries.length - 1]?.el;
        end = last ? last.getBoundingClientRect().bottom + y : document.documentElement.scrollHeight;
        update();
    }

    function update(): void {
        if (!tops.length) return;
        const probe = window.scrollY + window.innerHeight * 0.3;
        let i = 0;
        while (i + 1 < tops.length && tops[i + 1] <= probe) i++;
        if (active._value !== i) active.value = i;
        const s0 = tops[i], s1 = i + 1 < tops.length ? tops[i + 1] : end;
        local.value = Math.min(1, Math.max(0, (probe - s0) / Math.max(1, s1 - s0)));
        const first = tops[0], total = Math.max(1, end - window.innerHeight * 0.7 - first);
        progress.value = Math.min(1, Math.max(0, (window.scrollY + window.innerHeight * 0.3 - first) / total));
        let sub: string | null = null;
        for (const s of sub_tops[i] ?? []) if (s.top <= probe) sub = s.id;
        if (sub_active._value !== sub) sub_active.value = sub;
    }

    let frame = 0;
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(() => { frame = 0; update(); }); };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", () => requestAnimationFrame(measure));
    new ResizeObserver(() => requestAnimationFrame(measure)).observe(content);
    Reactor(() => { if (math_ready.value) requestAnimationFrame(measure); }, { deps: [math_ready] });
    requestAnimationFrame(measure);

    //// React

    // the pill slides to the active entry (after its sub-list has unfolded)
    function placePill(): void {
        const li = items[active._value];
        if (!li) return;
        const a = li.querySelector<HTMLElement>(":scope > a")!;
        pill.style.transform = `translateY(${a.offsetTop}px)`;
        pill.style.height = `${a.offsetHeight}px`;
    }
    Reactor(() => {
        const i = active.value;
        items.forEach((li, k) => {
            li.classList.toggle("on", k === i);
            li.classList.toggle("past", k < i);
            const a = li.querySelector(":scope > a")!;
            if (k === i) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
        });
        fab.querySelector(".tb-fab-n")!.textContent = String(i + 1);
        placePill();
        // re-place while the sub-lists animate open and closed
        const t0 = performance.now();
        const follow = (now: number) => { placePill(); if (now - t0 < 450) requestAnimationFrame(follow); };
        requestAnimationFrame(follow);
        // the trailing dots puff
        aside.classList.remove("puff"); void aside.offsetWidth; aside.classList.add("puff");
        // keep the active entry in view inside a scrolling cloud
        const list = cloud;
        const a = items[i]?.querySelector<HTMLElement>(":scope > a");
        if (a && list.scrollHeight > list.clientHeight) {
            const top = a.offsetTop - list.clientHeight / 3;
            list.scrollTo({ top, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
        }
    }, { deps: [active], initFn: true });

    // the thought is retyped for each section
    Reactor(() => {
        const text = entries[active.value]?.thought ?? "";
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) { thought.textContent = text; return; }
        let n = 0, timer = 0;
        const tick = () => {
            n = Math.min(text.length, n + 2);
            thought.textContent = text.slice(0, n);
            thought.classList.toggle("typing", n < text.length);
            if (n < text.length) timer = window.setTimeout(tick, 16);
        };
        tick();
        return () => clearTimeout(timer);
    }, { deps: [active], initFn: true });

    Reactor(() => {
        const id = sub_active.value;
        aside.querySelectorAll<HTMLElement>("[data-sub]").forEach(a => a.classList.toggle("on", a.dataset.sub === id));
    }, { deps: [sub_active] });

    // the thread down the list: past sections full, the active one partly
    Reactor(() => {
        const i = active.value, f = local.value;
        const li = items[i];
        if (!li) return;
        const a = li.querySelector<HTMLElement>(":scope > a")!;
        thread.style.height = `${a.offsetTop + a.offsetHeight * f}px`;
    }, { deps: [active, local] });

    Reactor(() => {
        const p = progress.value;
        meter.style.transform = `scaleX(${p})`;
        ring.style.strokeDashoffset = `${RING * (1 - p)}`;
    }, { deps: [progress], initFn: true });

    //// Narrow screens: the floating bubble opens the cloud

    fab.addEventListener("click", () => open.value = !open._value);
    aside.addEventListener("click", e => { if ((e.target as HTMLElement).closest("a")) open.value = false; });
    document.addEventListener("keydown", e => { if (e.key === "Escape") open.value = false; });
    document.addEventListener("pointerdown", e => { if (open._value && !aside.contains(e.target as Node)) open.value = false; });
    Reactor(() => {
        aside.classList.toggle("open", open.value);
        fab.setAttribute("aria-expanded", String(open.value));
        if (open.value) requestAnimationFrame(placePill);
    }, { deps: [open], initFn: true });

    return aside;
}
