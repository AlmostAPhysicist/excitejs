// landing.ts: the home page is the poster, and nothing else. Everything on
// it, including the links to the other pages, is drawn on the canvas.
//
//   map/scene.ts   what the poster draws
//   map/map.ts     Camera + Layer + SpatialGrid wiring, links, export

import "../../pan-zoom/palette.ts"; // Hubble colors + the `theme` Observable
import "../shared/site.css";        // Libron
import { Poster } from "../map/map.ts";

document.body.classList.add("poster-page");
Poster(document.body);
