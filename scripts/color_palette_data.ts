// scripts/color_palette_data.ts
//
// A Vite plugin that publishes every palette's colors as static files next to
// the page (src/examples/color-palettes/colors/…), so the colors are there for
// anyone with the link, including scripts and AI agents that don't run the
// page's JavaScript. The files come from layout/published_files.ts there, built from
// the same palette files the page shows, so they never drift.
//
// dev:   served from memory at /src/examples/color-palettes/colors/<file>
// build: written to dist-site/src/examples/color-palettes/colors/<file>

import { runnerImport, type Plugin } from "vite";

const DIR = "src/examples/color-palettes";
const ENTRY = `/${DIR}/layout/published_files.ts`;
const TYPES: Record<string, string> = { json: "application/json", txt: "text/plain" };

type Files = { publishedFiles: () => Record<string, string> };

export function colorPaletteData(): Plugin {
    return {
        name: "color-palette-data",
        configureServer(server) {
            server.middlewares.use(`/${DIR}/colors/`, async (req, res, next) => {
                try {
                    const name = decodeURIComponent((req.url || "").split("?")[0].replace(/^\//, ""));
                    const files = ((await server.ssrLoadModule(ENTRY)) as Files).publishedFiles();
                    if (!(name in files)) return next();
                    res.setHeader("Content-Type", `${TYPES[name.split(".").pop()!] || "text/plain"}; charset=utf-8`);
                    res.setHeader("Access-Control-Allow-Origin", "*");
                    res.end(files[name]);
                } catch (e) { next(e); }
            });
        },
        async generateBundle() {
            const { module } = await runnerImport<Files>(ENTRY, { configFile: false, logLevel: "silent" });
            for (const [name, source] of Object.entries(module.publishedFiles()))
                this.emitFile({ type: "asset", fileName: `${DIR}/colors/${name}`, source });
        },
    };
}
