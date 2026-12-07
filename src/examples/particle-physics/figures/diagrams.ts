// diagrams.ts
//
// Figures drawn for this site as SVG (crisp at any size, and in the page's
// palette in both themes). Each returns a <figure> string. Colors go through
// style="…: var(--…)" so they follow the theme.

const S = (o: Record<string, string | number>) => Object.entries(o).map(([k, v]) => `${k}:${v}`).join(";");
const fig = (svg: string, caption: string, cls = "") => `<figure class="fig ${cls}">${svg}<figcaption>${caption}</figcaption></figure>`;

//// Rutherford: alpha particles through Thomson's "plum pudding" vs a nucleus

export function rutherfordFigure(): string {
    const W = 640, H = 300;
    // left: plum pudding (alphas pass nearly straight); right: nucleus (hyperbolic deflections)
    const pudding: string[] = [];
    for (let k = 0; k < 9; k++) {
        const y = 40 + k * 26;
        pudding.push(`<path d="M10 ${y} L150 ${y} Q 170 ${y + (k % 2 ? 1.5 : -1.5)} 300 ${y + (k % 2 ? 3 : -3)}" style="${S({ fill: "none", stroke: "var(--orange)", "stroke-width": 1.6 })}"/>`);
    }
    // Coulomb trajectories: deflection angle θ with tan(θ/2) = d / b (d: half the distance of closest approach)
    // Coulomb orbits, integrated (velocity Verlet). U = K/r per unit mass, speed 1 far away:
    // closest head-on approach 2K, deflection tan(θ/2) = K/b
    const nx = 500, ny = 150, K = 9;
    const paths: string[] = [];
    for (const b of [-70, -44, -26, -14, -6, 0, 6, 14, 26, 44, 70]) {
        const pts: string[] = [];
        let x = 300, y = ny + b, vx = 1, vy = 0;
        const acc = (x: number, y: number) => { const rx = x - nx, ry = y - ny, r = Math.hypot(rx, ry); const f = K / (r * r * r); return [f * rx, f * ry]; };
        let [ax, ay] = acc(x, y);
        const dt = 0.25;
        for (let i = 0; i < 8000; i++) {
            x += vx * dt + 0.5 * ax * dt * dt; y += vy * dt + 0.5 * ay * dt * dt;
            const [bx, by] = acc(x, y);
            vx += 0.5 * (ax + bx) * dt; vy += 0.5 * (ay + by) * dt; ax = bx; ay = by;
            if (i % 12 === 0 && x > 334) pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
            if ((x < 330 && vx < 0) || x > W - 4 || y < 34 || y > H - 26) break;
        }
        paths.push(`<polyline points="${pts.join(" ")}" style="${S({ fill: "none", stroke: "var(--orange)", "stroke-width": 1.6 })}"/>`);
    }
    const svg = `<svg class="diagram" viewBox="0 0 ${W} ${H}" role="img" aria-label="Alpha particles pass straight through a diffuse atom but scatter sharply from a small nucleus">
      <rect x="0" y="0" width="${W}" height="${H}" style="fill:var(--bg-2)"/>
      <circle cx="160" cy="150" r="118" style="${S({ fill: "color-mix(in oklab, var(--red) 18%, transparent)", stroke: "var(--red)", "stroke-width": 1.2, "stroke-dasharray": "4 4" })}"/>
      ${[[120, 90], [190, 80], [140, 160], [205, 170], [110, 215], [175, 230], [230, 120], [90, 140]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" style="fill:var(--blue)"/><text x="${x}" y="${y + 3.5}" text-anchor="middle" style="font-size:9px;fill:var(--bg)">−</text>`).join("")}
      ${pudding.join("")}
      ${paths.join("")}
      <circle cx="${nx}" cy="${ny}" r="7" style="fill:var(--red)"/>
      <line x1="320" y1="14" x2="320" y2="${H - 14}" style="stroke:var(--ui-3);stroke-width:1"/>
      <text x="160" y="22" text-anchor="middle" style="font-size:15px;font-weight:700">Thomson's atom (expected)</text>
      <text x="160" y="${H - 10}" text-anchor="middle" class="mut" style="font-size:12.5px">positive charge spread out: tiny deflections</text>
      <text x="490" y="22" text-anchor="middle" style="font-size:15px;font-weight:700">Rutherford's nucleus (observed)</text>
      <text x="490" y="${H - 10}" text-anchor="middle" class="mut" style="font-size:12.5px">charge in a tiny core: a few bounce back</text>
    </svg>`;
    return fig(svg, "Geiger and Marsden fired alpha particles at gold foil. If the atom's positive charge were spread out (left), every alpha would go almost straight through. About 1 in 8000 bounced back by more than 90°, which needs a tiny, heavy, charged core (right). Trajectories on the right are computed hyperbolas for a repulsive inverse-square force.");
}

//// Beta decay: the expected line vs the observed continuous spectrum

export function betaSpectrumFigure(): string {
    const W = 560, H = 250, x0 = 50, y0 = 205, xw = 470, yh = 160;
    // allowed spectrum shape (no Coulomb correction): N(T) ∝ p E (Q − T)²
    const me = 0.511, Q = 1.0;
    const pts: [number, number][] = [];
    let max = 0;
    for (let i = 0; i <= 120; i++) {
        const T = Q * i / 120, E = T + me, p = Math.sqrt(Math.max(0, E * E - me * me));
        const n = p * E * (Q - T) ** 2;
        pts.push([T, n]); max = Math.max(max, n);
    }
    const sx = (t: number) => x0 + t / Q * xw, sy = (n: number) => y0 - n / max * yh;
    const curve = pts.map(([t, n], i) => `${i ? "L" : "M"}${sx(t).toFixed(1)} ${sy(n).toFixed(1)}`).join(" ");
    const svg = `<svg class="diagram" viewBox="0 0 ${W} ${H}" role="img" aria-label="Expected: one electron energy. Observed: a continuous spread up to a maximum.">
      <rect width="${W}" height="${H}" style="fill:var(--bg-2)"/>
      <path d="${curve} L ${sx(Q)} ${y0} L ${x0} ${y0} Z" style="fill:color-mix(in oklab, var(--blue) 22%, transparent)"/>
      <path d="${curve}" style="fill:none;stroke:var(--blue);stroke-width:2.2"/>
      <line x1="${sx(Q)}" y1="${y0}" x2="${sx(Q)}" y2="${y0 - yh - 10}" style="stroke:var(--red);stroke-width:3"/>
      <circle cx="${sx(Q)}" cy="${y0 - yh - 10}" r="4" style="fill:var(--red)"/>
      <line x1="${x0}" y1="${y0}" x2="${x0 + xw + 10}" y2="${y0}" style="stroke:var(--tx-2);stroke-width:1.2"/>
      <line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0 - yh - 20}" style="stroke:var(--tx-2);stroke-width:1.2"/>
      <text x="${x0 + xw / 2}" y="${y0 + 32}" text-anchor="middle" class="mut" style="font-size:13px">electron kinetic energy →</text>
      <text x="${x0 - 12}" y="${y0 - yh / 2}" text-anchor="middle" class="mut" style="font-size:13px" transform="rotate(-90 ${x0 - 12} ${y0 - yh / 2})">number of electrons</text>
      <text x="${sx(Q) - 10}" y="${y0 - yh * 0.62}" text-anchor="end" style="font-size:13.5px;fill:var(--red)">expected: every electron</text>
      <text x="${sx(Q) - 10}" y="${y0 - yh * 0.62 + 17}" text-anchor="end" style="font-size:13.5px;fill:var(--red)">gets the full energy</text>
      <text x="${sx(0.3)}" y="${sy(max) - 10}" text-anchor="middle" style="font-size:13.5px;fill:var(--blue)">observed: a spread</text>
      <text x="${sx(Q)}" y="${y0 + 16}" text-anchor="middle" class="mut" style="font-size:12px">endpoint</text>
    </svg>`;
    return fig(svg, "If a nucleus split into just two pieces, momentum conservation would give the electron one fixed energy (red). Experiment found a continuous spectrum (blue), as if energy went missing. The shape drawn is the standard allowed-decay spectrum, \\( N(T) \\propto p\\,E\\,(Q-T)^2 \\); the missing share is the neutrino's.");
}

//// Yukawa: the potential of a massive exchanged particle vs Coulomb

export function yukawaFigure(): string {
    const W = 560, H = 250, x0 = 50, y0 = 30, xw = 480, yh = 180;
    const rmax = 4, vmax = 1.6; // fm; top of the plot
    const sx = (r: number) => x0 + r / rmax * xw, sy = (v: number) => y0 + (1 - v / vmax) * yh;
    const line = (f: (r: number) => number) => {
        const p: string[] = [];
        for (let i = 1; i <= 400; i++) {
            const r = rmax * i / 400, v = f(r);
            if (v > vmax) continue;
            p.push(`${p.length ? "L" : "M"}${sx(r).toFixed(1)} ${sy(v).toFixed(1)}`);
        }
        return p.join(" ");
    };
    const a = 1.41; // ħ/(m_π c) in fm
    const sub = (t: string) => `<tspan dy="4" style="font-size:10px">${t}</tspan><tspan dy="-4"> </tspan>`;
    const lx = sx(2.15);
    const svg = `<svg class="diagram" viewBox="0 0 ${W} ${H}" role="img" aria-label="The Yukawa potential falls off exponentially beyond about 1.4 femtometres; the Coulomb potential does not">
      <rect width="${W}" height="${H}" style="fill:var(--bg-2)"/>
      <path d="${line(r => 0.5 / r)}" style="fill:none;stroke:var(--cyan);stroke-width:2.2"/>
      <path d="${line(r => 0.5 * Math.exp(-r / a) / r)}" style="fill:none;stroke:var(--red);stroke-width:2.6"/>
      <line x1="${sx(a)}" y1="${y0}" x2="${sx(a)}" y2="${y0 + yh}" style="stroke:var(--tx-3);stroke-dasharray:4 4"/>
      <text x="${sx(a) + 6}" y="${y0 + 12}" class="mut" style="font-size:13px">range a = ħ/(m${sub("π")}c) ≈ 1.4 fm</text>
      <line x1="${x0}" y1="${y0 + yh}" x2="${x0 + xw}" y2="${y0 + yh}" style="stroke:var(--tx-2)"/>
      ${[0, 1, 2, 3, 4].map(r => `<text x="${sx(r)}" y="${y0 + yh + 16}" text-anchor="middle" class="mut" style="font-size:12px">${r}</text>`).join("")}
      <text x="${x0 + xw}" y="${y0 + yh + 34}" text-anchor="end" class="mut" style="font-size:13px">distance r (fm)</text>
      <text x="${x0 - 14}" y="${y0 + yh / 2}" text-anchor="middle" class="mut" style="font-size:13px" transform="rotate(-90 ${x0 - 14} ${y0 + yh / 2})">strength of the pull</text>
      <line x1="${lx}" y1="${y0 + 46}" x2="${lx + 26}" y2="${y0 + 46}" style="stroke:var(--cyan);stroke-width:2.6"/>
      <text x="${lx + 34}" y="${y0 + 50}" style="font-size:13.5px">1/r: massless carrier (photon)</text>
      <line x1="${lx}" y1="${y0 + 70}" x2="${lx + 26}" y2="${y0 + 70}" style="stroke:var(--red);stroke-width:2.6"/>
      <text x="${lx + 34}" y="${y0 + 74}" style="font-size:13.5px">e<tspan dy="-6" style="font-size:10px">−r/a</tspan><tspan dy="6">/r: massive carrier (pion)</tspan></text>
    </svg>`;
    return fig(svg, "Exchanging a particle of mass m gives a force that dies off beyond about \\( a = \\hbar/(mc) \\). Yukawa ran the argument backwards: a nuclear force of range ≈ 1.4 fm needs a carrier of about 140 MeV. Both curves have the same strength at short range; drawn with the measured pion mass.");
}

//// The Eightfold Way: weight diagrams

interface Dot { name: string; i3: number; s: number; mass?: string; ring?: number; predicted?: boolean }

function multiplet(title: string, dots: Dot[], sLabels: [number, string][], opts: { w?: number; h?: number; accent?: string } = {}): string {
    const W = opts.w ?? 300, H = opts.h ?? 280;
    const smax = Math.max(...dots.map(d => d.s)), smin = Math.min(...dots.map(d => d.s));
    const rows = smax - smin + 1;
    const cx = W / 2 + 18, top = 52, dy = (H - top - 30) / Math.max(1, rows - 1 || 1), dx = 64;
    const X = (i3: number) => cx + i3 * dx, Y = (s: number) => top + (smax - s) * (rows > 1 ? dy : 0);
    const accent = opts.accent ?? "var(--purple)";
    // outline of the multiplet
    const hull = (() => {
        const pts = dots.map(d => [X(d.i3), Y(d.s)] as [number, number]);
        const c = [pts.reduce((a, p) => a + p[0], 0) / pts.length, pts.reduce((a, p) => a + p[1], 0) / pts.length];
        const outer = pts.filter(p => Math.hypot(p[0] - c[0], p[1] - c[1]) > 8);
        outer.sort((a, b) => Math.atan2(a[1] - c[1], a[0] - c[0]) - Math.atan2(b[1] - c[1], b[0] - c[0]));
        return outer.map(p => p.join(",")).join(" ");
    })();
    const body = dots.map(d => {
        const x = X(d.i3) + (d.ring ?? 0) * 0, y = Y(d.s);
        const r = d.ring ? 22 : 15;
        if (d.ring) return `<circle cx="${x}" cy="${y}" r="${r}" style="fill:none;stroke:${accent};stroke-width:1.6"/><text x="${x}" y="${y - 25}" text-anchor="middle" style="font-size:13px;font-style:italic">${d.name}</text>`;
        return `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${d.predicted ? "var(--bg-2)" : accent};stroke:${accent};stroke-width:${d.predicted ? 2.5 : 0}${d.predicted ? ";stroke-dasharray:4 3" : ""}"/>
          <text x="${x}" y="${y + 4.5}" text-anchor="middle" style="font-size:13px;font-style:italic;${d.predicted ? "" : "fill:var(--bg)"}">${d.name}</text>`;
    }).join("");
    const labels = sLabels.map(([s, t]) => `<text x="12" y="${Y(s) + 4}" class="mut" style="font-size:12px">${t}</text>`).join("");
    const svg = `<svg class="diagram" viewBox="0 0 ${W} ${H}" role="img" aria-label="${title}">
      <rect width="${W}" height="${H}" style="fill:var(--bg-2)"/>
      <text x="${W / 2}" y="24" text-anchor="middle" style="font-size:15px;font-weight:700">${title}</text>
      <polygon points="${hull}" style="fill:none;stroke:var(--ui-3);stroke-width:1.4"/>
      ${labels}${body}
      <text x="${W - 10}" y="${H - 8}" text-anchor="end" class="faint" style="font-size:11.5px">isospin I₃ →</text>
    </svg>`;
    return svg;
}

export function mesonOctetSVG(): string {
    return multiplet("Mesons, spin 0", [
        { name: "K⁰", i3: -0.5, s: 1 }, { name: "K⁺", i3: 0.5, s: 1 },
        { name: "π⁻", i3: -1, s: 0 }, { name: "π⁰", i3: 0, s: 0 }, { name: "η", i3: 0, s: 0, ring: 1 }, { name: "π⁺", i3: 1, s: 0 },
        { name: "K⁻", i3: -0.5, s: -1 }, { name: "K̄⁰", i3: 0.5, s: -1 },
    ], [[1, "S = +1"], [0, "S = 0"], [-1, "S = −1"]], { accent: "var(--green)" });
}

export function baryonOctetSVG(): string {
    return multiplet("Baryons, spin ½", [
        { name: "n", i3: -0.5, s: 0 }, { name: "p", i3: 0.5, s: 0 },
        { name: "Σ⁻", i3: -1, s: -1 }, { name: "Σ⁰", i3: 0, s: -1 }, { name: "Λ", i3: 0, s: -1, ring: 1 }, { name: "Σ⁺", i3: 1, s: -1 },
        { name: "Ξ⁻", i3: -0.5, s: -2 }, { name: "Ξ⁰", i3: 0.5, s: -2 },
    ], [[0, "S = 0"], [-1, "S = −1"], [-2, "S = −2"]], { accent: "var(--purple)" });
}

export function decupletSVG(): string {
    const svg = multiplet("Baryons, spin 3/2", [
        { name: "Δ⁻", i3: -1.5, s: 0 }, { name: "Δ⁰", i3: -0.5, s: 0 }, { name: "Δ⁺", i3: 0.5, s: 0 }, { name: "Δ⁺⁺", i3: 1.5, s: 0 },
        { name: "Σ*⁻", i3: -1, s: -1 }, { name: "Σ*⁰", i3: 0, s: -1 }, { name: "Σ*⁺", i3: 1, s: -1 },
        { name: "Ξ*⁻", i3: -0.5, s: -2 }, { name: "Ξ*⁰", i3: 0.5, s: -2 },
        { name: "Ω⁻", i3: 0, s: -3, predicted: true },
    ], [[0, "1232 MeV"], [-1, "1385 MeV"], [-2, "1533 MeV"], [-3, "? → 1672"]], { w: 360, h: 300, accent: "var(--orange)" });
    return svg;
}

export function eightfoldFigure(): string {
    return `<figure class="fig"><div class="multiplets">${mesonOctetSVG()}${baryonOctetSVG()}</div>
      <figcaption>Gell-Mann's and Ne'eman's octets: plot each particle by its isospin component \\( I_3 \\) (across) and strangeness \\( S \\) (down), and eight particles of the same spin fall into a hexagon with two at the center. Masses within a row are nearly equal.</figcaption></figure>`;
}

export function decupletFigure(): string {
    return `<figure class="fig narrow-fig">${decupletSVG()}<figcaption>The spin-3/2 baryons formed a triangle with one corner empty. Each row was about 150 MeV heavier than the one above, so the missing particle should have strangeness −3, charge −1 and a mass near 1680 MeV. The Ω⁻ was found at Brookhaven in 1964 at 1672 MeV.</figcaption></figure>`;
}

// ── a Chew–Frautschi plot: spin against mass squared for the ρ family.
// Masses from the Particle Data Group: ρ(770), a₂(1320), ρ₃(1690), a₄(1970).
export function chewFrautschiFigure(): string {
    const pts: [string, number, number][] = [["ρ(770)", 0.7753, 1], ["a₂(1320)", 1.3182, 2], ["ρ₃(1690)", 1.6888, 3], ["a₄(1970)", 1.967, 4]];
    const X0 = 60, X1 = 540, Y0 = 20, Y1 = 250, M2MAX = 5, JMAX = 5;
    const xOf = (m2: number) => X0 + m2 / M2MAX * (X1 - X0), yOf = (j: number) => Y1 - j / JMAX * (Y1 - Y0);
    // least-squares line J = a + b M²
    const xs = pts.map(p => p[1] ** 2), ys = pts.map(p => p[2]), n = xs.length;
    const mx = xs.reduce((s, v) => s + v, 0) / n, my = ys.reduce((s, v) => s + v, 0) / n;
    const b = xs.reduce((s, v, i) => s + (v - mx) * (ys[i] - my), 0) / xs.reduce((s, v) => s + (v - mx) ** 2, 0), a = my - b * mx;
    let g = "";
    for (let m2 = 0; m2 <= M2MAX; m2++) g += `<line x1="${xOf(m2)}" y1="${Y0}" x2="${xOf(m2)}" y2="${Y1}" style="stroke:var(--line)"/><text x="${xOf(m2)}" y="${Y1 + 20}" text-anchor="middle" class="faint" style="font-size:15px">${m2}</text>`;
    for (let j = 0; j <= JMAX; j++) g += `<line x1="${X0}" y1="${yOf(j)}" x2="${X1}" y2="${yOf(j)}" style="stroke:var(--line)"/><text x="${X0 - 10}" y="${yOf(j) + 5}" text-anchor="end" class="faint" style="font-size:15px">${j}</text>`;
    const line = `<line x1="${xOf(0)}" y1="${yOf(a)}" x2="${xOf((JMAX - a) / b)}" y2="${yOf(JMAX)}" style="stroke:var(--red);stroke-width:2;stroke-dasharray:6 5"/>`;
    const dots = pts.map(([s, m, j]) => `<circle cx="${xOf(m * m)}" cy="${yOf(j)}" r="7" style="fill:var(--red)"/><text x="${xOf(m * m) + 12}" y="${yOf(j) + 20}" style="font-size:16px">${s}</text>`).join("");
    const svg = `<svg class="diagram" viewBox="0 0 580 300" role="img" aria-label="Spin against mass squared for four mesons, on a straight line">
      ${g}${line}${dots}
      <text x="${X1}" y="${Y1 + 42}" text-anchor="end" class="mut" style="font-size:16px">mass² (GeV²)</text>
      <text x="${X0 + 8}" y="${Y0 + 16}" class="mut" style="font-size:16px">spin J</text>
      <text x="${xOf(4.9)}" y="${yOf(0.9)}" text-anchor="end" class="mut" style="font-size:15px;font-style:italic">slope ${b.toFixed(2)} per GeV²</text>
    </svg>`;
    const next = Math.sqrt((5 - a) / b);
    return fig(svg, String.raw`A Chew–Frautschi plot. Four mesons alike in everything but spin lie on one straight line, \( J \approx ${a.toFixed(1)} + ${b.toFixed(2)}\,M^2 \) with \( M \) in GeV: the pattern of the excitations of one system, spinning faster and weighing more. The line puts the next member, spin 5, near ${next.toFixed(1)} GeV. Masses from the Particle Data Group.`, "narrow-fig");
}
