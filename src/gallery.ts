// gallery.ts
//
// The site's home page: a searchable, tag-filterable list of the examples,
// most interesting first, or in a beginner-friendly order to learn from.
// Built with excitejs itself. Every card, tag chip and the result count has
// its own auto-tracking Reactor, so a keystroke only touches what changed.

import { Observable, Reactor } from "./core/index";
import "./gallery.css";

interface Example {
    slug: string; // folder name under src/examples/
    title: string;
    description: string;
    tags: string[];
    level: 1 | 2 | 3; // 1 beginner, 2 intermediate, 3 advanced: the "Beginner friendly" order
    // For `npm run thumbnails`: "selector@fraction" scrolls the page so that
    // element's top sits that far down the frame before capturing
    thumbnail_scroll?: string;
    thumbnail_width?: number; // capture window width (default 960), height at 16:10
    thumbnail_full?: boolean; // capture the whole window, no crop to the content (canvas pages)
}

// src/examples/<slug>/thumbnail.webp, written by `npm run thumbnails`
const THUMBNAILS = import.meta.glob<string>("./examples/*/thumbnail.webp", { eager: true, query: "?url", import: "default" });

// Most interesting first: the default order
const EXAMPLES: Example[] = [
    {
        slug: "particle-physics",
        title: "Particle Physics",
        description: "An introduction to the Standard Model: a pannable, zoomable map of the particles and forces drawn on the Pan & Zoom canvas, a history of the elementary particles from the electron to the Higgs (with a thought-bubble index that follows you), and explainers on color and the eight gluons, forces, neutrinos, the Higgs mechanism, spin and what lies beyond, plus a guide to particle names that follows one collision from the protons to the detector.",
        tags: ["app", "guide", "scheduler", "explicit deps"],
        level: 3,
        thumbnail_full: true,
    },
    {
        slug: "color-palettes",
        title: "Color Palettes",
        description: "A field guide to twelve calm color schemes: every theme and shade, color theory with a live OKLCH picker, measured metrics, a custom ranking, and a palette editor with export.",
        tags: ["app", "explicit deps", "preaction"],
        level: 3,
        thumbnail_scroll: "#theory@0.88",
        thumbnail_width: 1440,
    },
    {
        slug: "from-the-ground-up",
        title: "From the Ground Up",
        description: "A guide to ExciteJS in which every code block is running and can be edited, with its result under it: Observables and Reactors, Schedulers, a small app built file by file, a pan and zoom canvas built by hand, and the Ising model from one arrow. With exercises, solutions and a separate docs page.",
        tags: ["guide", "auto deps", "explicit deps", "preaction", "scheduler"],
        level: 1,
        thumbnail_width: 1440,
    },
    {
        slug: "ising-model",
        title: "Ising Model",
        description: "A live 2D Ising magnet you can pan and zoom from the whole lattice down to single spins, with a thermometer to drag through the critical point, and an illustrated explainer of the Markov step, Boltzmann odds and Onsager's T_c.",
        tags: ["app", "scheduler", "explicit deps", "performance"],
        level: 3,
        thumbnail_width: 1440,
    },
    {
        slug: "pan-zoom",
        title: "Pan & Zoom",
        description: "A reusable canvas camera for mouse, trackpad, touch, pen and keyboard: eased zoom about the cursor, flings, pinch, bounds, and a layer that blits on pans and repaints only the exposed strips.",
        tags: ["app", "scheduler", "performance", "explicit deps"],
        level: 3,
        thumbnail_width: 1440,
    },
    {
        slug: "typography",
        title: "Typography",
        description: "A font playground: load every font in a GitHub folder (or drop files), then try families, sizes and colours on a rich-text sheet with markdown shortcuts.",
        tags: ["app", "scheduler", "preaction"],
        level: 3,
    },
    {
        slug: "functional-decomposition",
        title: "Functional Decomposition",
        description: "Sample a function (or draw one) and recover it from the points alone as a least-squares sum of k basis functions: powers, Legendre polynomials, Fourier series, splines (B-spline, natural, Catmull-Rom) or exponentials.",
        tags: ["scheduler", "derived state"],
        level: 3,
    },
    {
        slug: "bezier",
        title: "Bezier & Circular Note",
        description: "A multi-curve Bezier editor with smooth pan and zoom, and a markdown note whose text wraps into an octagon inside a circle.",
        tags: ["app", "explicit deps", "scheduler"],
        level: 3,
    },
    {
        slug: "pomodoro",
        title: "Pomodoro Timer",
        description: "A complete focus timer: configurable sessions, a dial, a live favicon and a completion chime.",
        tags: ["app", "scheduler"],
        level: 3,
    },
    {
        slug: "ripple",
        title: "Ripple Matrix",
        description: "A 50×50 grid of 2,500 cells redrawn from a handful of wave Observables.",
        tags: ["scheduler", "performance"],
        level: 2,
    },
    {
        slug: "theme-workbench",
        title: "Theme Workbench",
        description: "Raw controls feed derived style values that restyle live previews, split across compute and render schedules.",
        tags: ["scheduler", "derived state"],
        level: 2,
    },
    {
        slug: "cascades-and-schedules",
        title: "Cascades & Schedules",
        description: "The same chain of reactors side by side, with and without a Scheduler, to show how schedules order work.",
        tags: ["explicit deps", "scheduler", "trigger"],
        level: 2,
    },
    {
        slug: "directory",
        title: "Team Directory",
        description: "Search and filter a list. Filtering runs on a compute schedule, DOM updates on a render schedule.",
        tags: ["auto deps", "scheduler", "derived state"],
        level: 2,
    },
    {
        slug: "component-toggle",
        title: "Component Toggle",
        description: "Cycles through UI components. Each is removed by the reaction's cleanup before the next one mounts.",
        tags: ["preaction", "components"],
        level: 1,
    },
    {
        slug: "themed-page",
        title: "Themed Page",
        description: "A light/dark switch driving the page theme from a single Observable.",
        tags: ["components"],
        level: 1,
    },
    {
        slug: "click_counter",
        title: "Click Counter",
        description: "A click counter, and an interval whose returned cleanup restarts it whenever its speed changes.",
        tags: ["auto deps", "preaction"],
        level: 1,
    },
];

const ALL_TAGS = [...new Set(EXAMPLES.flatMap(example => example.tags))].sort();

const LEVEL_NAMES = { 1: "beginner", 2: "intermediate", 3: "advanced" };

// By level; within a level the plainer ones first (the reverse of the interest order)
const BEGINNER_ORDER = [...EXAMPLES].sort((a, b) => a.level - b.level || EXAMPLES.indexOf(b) - EXAMPLES.indexOf(a));

type SortMode = "interesting" | "beginner";
const SORT_MODES: [SortMode, string][] = [["interesting", "Most interesting"], ["beginner", "Beginner friendly"]];

function el<K extends keyof HTMLElementTagNameMap>(tag: K, class_name?: string, text?: string): HTMLElementTagNameMap[K] {
    const node = document.createElement(tag);
    if (class_name) node.className = class_name;
    if (text) node.textContent = text;
    return node;
}

export function Gallery(): HTMLElement {
    //// State
    const search_query = Observable("");
    const active_tag = Observable<string | null>(null);
    const sort_mode = Observable<SortMode>("interesting");

    // Reads both observables, so any Reactor that calls it tracks both
    function matches(example: Example): boolean {
        const query = search_query.value.trim().toLowerCase();
        const tag = active_tag.value;

        const matches_tag = tag === null || example.tags.includes(tag);
        const haystack = `${example.title} ${example.description} ${example.tags.join(" ")}`.toLowerCase();
        return matches_tag && haystack.includes(query);
    }

    //// Header
    const page = el("main", "gallery");

    const header = el("header", "gallery-header");
    const logo = el("img", "gallery-logo");
    logo.src = "logo.svg";
    logo.alt = "";
    const links = el("nav", "gallery-links");
    for (const [label, href] of [
        ["GitHub", "https://github.com/AlmostAPhysicist/excitejs"],
        ["npm", "https://www.npmjs.com/package/excitejs"],
    ]) {
        const link = el("a", undefined, label);
        link.href = href;
        links.appendChild(link);
    }
    header.append(
        logo,
        el("h1", undefined, "ExciteJS"),
        el("p", "gallery-tagline", "A lightweight reactive framework built on Observables and Reactors. Every example below, and this page, runs on it."),
        links,
    );

    //// Controls
    const controls = el("div", "gallery-controls");

    const search_input = el("input", "gallery-search");
    search_input.type = "search";
    search_input.placeholder = "Search examples…";
    search_input.setAttribute("aria-label", "Search examples");
    search_input.oninput = () => { search_query.value = search_input.value; };

    const chips = el("div", "gallery-chips");
    for (const tag of [null, ...ALL_TAGS]) {
        const chip = el("button", "chip", tag ?? "all");
        chip.type = "button";
        chip.onclick = () => {
            active_tag.value = active_tag.value === tag ? null : tag;
        };
        Reactor(() => {
            const is_active = active_tag.value === tag;
            chip.classList.toggle("active", is_active);
            chip.setAttribute("aria-pressed", String(is_active));
        });
        chips.appendChild(chip);
    }

    const status = el("p", "gallery-status");
    status.setAttribute("aria-live", "polite");

    const sort = el("div", "gallery-sort");
    sort.setAttribute("role", "group");
    sort.setAttribute("aria-label", "Order");
    sort.appendChild(el("span", undefined, "Order"));
    for (const [mode, label] of SORT_MODES) {
        const button = el("button", "chip", label);
        button.type = "button";
        button.onclick = () => { sort_mode.value = mode; };
        Reactor(() => {
            const is_active = sort_mode.value === mode;
            button.classList.toggle("active", is_active);
            button.setAttribute("aria-pressed", String(is_active));
        });
        sort.appendChild(button);
    }

    const bar = el("div", "gallery-bar");
    bar.append(status, sort);
    controls.append(search_input, chips, bar);

    //// Cards
    const grid = el("div", "gallery-grid");
    const cards = new Map<Example, HTMLAnchorElement>();
    for (const example of EXAMPLES) {
        const card = el("a", "card");
        card.href = `src/examples/${example.slug}/index.html`;

        // The example's thumbnail; the card stays text-only without one
        const thumb_url = THUMBNAILS[`./examples/${example.slug}/thumbnail.webp`];
        const thumb = el("img", "card-thumb");
        if (thumb_url) {
            thumb.src = thumb_url;
            thumb.alt = "";
            thumb.loading = "lazy";
            thumb.decoding = "async";
            thumb.width = 480;
            thumb.height = 300;
        }

        const tags = el("div", "card-tags");
        tags.appendChild(el("span", `card-level level-${example.level}`, LEVEL_NAMES[example.level]));
        for (const tag of example.tags) tags.appendChild(el("span", "card-tag", tag));

        if (thumb_url) card.append(thumb);
        card.append(
            el("h2", undefined, example.title),
            el("p", undefined, example.description),
            tags,
        );

        Reactor(() => { card.hidden = !matches(example); });
        cards.set(example, card);
    }

    // Appending an existing card moves it, so this reorders without rebuilding
    Reactor(() => {
        for (const example of sort_mode.value === "beginner" ? BEGINNER_ORDER : EXAMPLES) grid.appendChild(cards.get(example)!);
    });

    const empty = el("p", "gallery-empty", "No examples match.");

    Reactor(() => {
        const count = EXAMPLES.filter(matches).length;
        status.textContent = count === EXAMPLES.length
            ? `${count} examples`
            : `${count} of ${EXAMPLES.length} examples`;
        empty.hidden = count !== 0;
    });

    page.append(header, controls, grid, empty);
    return page;
}
