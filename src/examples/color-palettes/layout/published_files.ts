// published_files.ts
//
// The files the site publishes next to the palette page, in colors/:
//   colors/index.json   every palette, with links
//   colors/<id>.json    one palette: every color its page shows
//   colors/llms.txt     a plain-text overview for AI agents
// scripts/color_palette_data.ts serves these in dev and writes them into the build.

import { PALETTES } from "./palette_list.ts";
import { paletteData, toIndex, toJSON, toLlmsText } from "./palette_data.ts";

export function publishedFiles(): Record<string, string> {
    const all = PALETTES.map(paletteData);
    return {
        "index.json": toIndex(all),
        "llms.txt": toLlmsText(all, "."),
        ...Object.fromEntries(all.map(d => [`${d.id}.json`, toJSON(d)])),
    };
}
