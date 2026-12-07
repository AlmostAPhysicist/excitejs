import { defineConfig } from "vite";
import { resolve } from "node:path";
import { colorPaletteData } from "./scripts/color_palette_data";

export default defineConfig({
    // 1. If you want the site to be at the root of your repo
    // leave root as "./"
    root: "./",

    // 2. Use "./" for base. This is the "magic" fix that solves
    // the ERR_FILE_NOT_FOUND issue locally and on GH Pages.
    base: "./",

    // publishes the color palettes as JSON / text next to their page
    plugins: [colorPaletteData()],

    build: {
        outDir: resolve(__dirname, "dist-site"),
        emptyOutDir: true,
        rollupOptions: {
            // Point this to whatever file should be the "Home" page
            input: {
                main: resolve(__dirname, "index.html"),
                click_counter: resolve(__dirname, "src/examples/click_counter/index.html"),
                toggle: resolve(__dirname, "src/examples/component-toggle/index.html"),
                schdulers: resolve(__dirname, "src/examples/cascades-and-schedules/index.html"),

                pomodoro: resolve(__dirname, "src/examples/pomodoro/index.html"),
                ripple: resolve(__dirname, "src/examples/ripple/index.html"),
                directory: resolve(__dirname, "src/examples/directory/index.html"),
                "themed-page": resolve(__dirname, "src/examples/themed-page/index.html"),
                "theme-workbench": resolve(__dirname, "src/examples/theme-workbench/index.html"),
                bezier: resolve(__dirname, "src/examples/bezier/index.html"),
                "functional-decomposition": resolve(__dirname, "src/examples/functional-decomposition/index.html"),
                typography: resolve(__dirname, "src/examples/typography/index.html"),
                "color-palettes": resolve(__dirname, "src/examples/color-palettes/index.html"),
                "pan-zoom": resolve(__dirname, "src/examples/pan-zoom/index.html"),
                "ising-model": resolve(__dirname, "src/examples/ising-model/index.html"),
                "from-the-ground-up": resolve(__dirname, "src/examples/from-the-ground-up/index.html"),
                "from-the-ground-up-docs": resolve(__dirname, "src/examples/from-the-ground-up/docs.html"),
                "particle-physics": resolve(__dirname, "src/examples/particle-physics/index.html"),
                "particle-physics-overview": resolve(__dirname, "src/examples/particle-physics/overview.html"),
                "particle-physics-history": resolve(__dirname, "src/examples/particle-physics/history.html"),
                "particle-physics-references": resolve(__dirname, "src/examples/particle-physics/references.html"),
                "particle-physics-hadrons": resolve(__dirname, "src/examples/particle-physics/hadrons.html"),
                "particle-physics-forces": resolve(__dirname, "src/examples/particle-physics/forces.html"),
                "particle-physics-leptons": resolve(__dirname, "src/examples/particle-physics/leptons.html"),
                "particle-physics-higgs": resolve(__dirname, "src/examples/particle-physics/higgs.html"),
                "particle-physics-spin": resolve(__dirname, "src/examples/particle-physics/spin.html"),
                "particle-physics-beyond": resolve(__dirname, "src/examples/particle-physics/beyond.html"),
                "particle-physics-names": resolve(__dirname, "src/examples/particle-physics/names.html"),
            }
        }
    }
});