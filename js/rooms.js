/* =========================================================
   Sample room illustrations (The Little Brass Book)
   Draws a soft, editorial "after" room and a dated "before" room for any
   portfolio item that has no photo yet. Once a member adds
   photo: "images/after.jpg" (and before: "images/before.jpg"), the real
   photos are used instead and these drawings are never shown.
   ========================================================= */
(function () {
  const STYLE = {
    "Warm Minimal":     { wall: "#E9DFD1", wall2: "#DDD0BE", floor: "#C7A47A", sofa: "#E6DCCB", wood: "#A57E55", accent: "#B9A58C", metal: "#9C8460", art: "#C9B497" },
    "Modern":           { wall: "#ECE8E2", wall2: "#DCD6CE", floor: "#8E7258", sofa: "#CFC7BC", wood: "#5B4636", accent: "#2F2B28", metal: "#2F2B28", art: "#3A3430" },
    "Transitional":     { wall: "#E0D8CC", wall2: "#D0C6B8", floor: "#9B7B5A", sofa: "#CBC1B2", wood: "#7A5D44", accent: "#6A6A66", metal: "#B08D57", art: "#8C8478" },
    "Traditional":      { wall: "#DACBB3", wall2: "#C9B89D", floor: "#6E4E36", sofa: "#8A5A3C", wood: "#5A3C28", accent: "#7A3E2A", metal: "#B08D57", art: "#6B5440" },
    "Coastal":          { wall: "#EEEBE5", wall2: "#E0DBD2", floor: "#CDB79A", sofa: "#E8E3D8", wood: "#C2A67F", accent: "#A2AAAA", metal: "#A89F92", art: "#B9C0BE" },
    "Eclectic":         { wall: "#D9BA8A", wall2: "#C9A673", floor: "#8C6440", sofa: "#6F6A3A", wood: "#6B4A30", accent: "#7A4A2A", metal: "#B08D57", art: "#8A4A2E" },
    "Mediterranean":    { wall: "#EADFCC", wall2: "#DCCDB5", floor: "#B0704A", sofa: "#E3D5BF", wood: "#5E4130", accent: "#8A5A3A", metal: "#3A3027", art: "#A26B47" },
    "Modern Farmhouse": { wall: "#EFEBE4", wall2: "#E1DBD1", floor: "#B89366", sofa: "#D9D1C4", wood: "#7E5E40", accent: "#2E2A26", metal: "#2E2A26", art: "#9C8E7A" }
  };
  const BEFORE = { wall: "#D5CA9F", wall2: "#C8BC8E", floor: "#B5A88A", sofa: "#7D7760", wood: "#B07A3E", accent: "#8E9183", metal: "#C9C2A8", art: "#9A9A86" };

  function hash(s) { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { let s = seed || 1; return () => ((s = Math.imul(s ^ (s >>> 15), 2246822507) ^ Math.imul(s ^ (s >>> 13), 3266489909)) >>> 0) / 4294967296; }

  const R = (x, y, w, h, f, rx = 0, extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${extra}/>`;
  const shade = (hex, k) => { const n = parseInt(hex.slice(1), 16); const c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.max(0, Math.min(255, Math.round(v * k)))); return "#" + c.map((v) => v.toString(16).padStart(2, "0")).join(""); };

  function windowEl(x, y, w, h, c, after, arched, id) {
    let s = "";
    const top = arched ? `M${x},${y + w / 2} A${w / 2},${w / 2} 0 0 1 ${x + w},${y + w / 2} L${x + w},${y + h} L${x},${y + h} Z` : `M${x},${y} h${w} v${h} h-${w} Z`;
    s += `<path d="${top}" fill="${after ? "#F7F1E6" : "#E4E6DF"}"/>`;
    if (after) s += `<path d="${top}" fill="url(#sky${id})" opacity=".9"/>`;
    // muntins
    s += `<path d="M${x + w / 2},${y + (arched ? 0 : 0)} V${y + h} M${x},${y + h * 0.55} H${x + w}" stroke="${after ? c.metal : "#F2F2EE"}" stroke-width="${after ? 2 : 3}" fill="none"/>`;
    s += `<path d="${top}" fill="none" stroke="${after ? shade(c.wall2, 0.8) : "#F5F5F0"}" stroke-width="5"/>`;
    if (!after) for (let i = y + 8; i < y + h - 4; i += 7) s += `<line x1="${x + 2}" y1="${i}" x2="${x + w - 2}" y2="${i}" stroke="#D8D6CB" stroke-width="3"/>`;
    if (after) {
      // linen curtains
      s += R(x - 22, y - 10, 18, h + 40, "#EFE7DA", 3, `opacity=".9"`) + R(x + w + 4, y - 10, 18, h + 40, "#EFE7DA", 3, `opacity=".9"`);
      s += `<line x1="${x - 30}" y1="${y - 12}" x2="${x + w + 30}" y2="${y - 12}" stroke="${c.metal}" stroke-width="2.5"/>`;
    }
    return s;
  }
  function lightShaft(x, y, w, h, id) {
    return `<polygon points="${x},${y} ${x + w},${y} ${x + w - 70},400 ${x - 150},400" fill="url(#shaft${id})"/>`;
  }
  function plant(x, y, s, c) {
    let g = R(x - 14 * s, y, 28 * s, 30 * s, shade(c.wall2, 0.75), 4 * s);
    const leaf = "#6E6B45";
    for (let i = 0; i < 9; i++) {
      const a = -Math.PI / 2 + (i - 4) * 0.32, len = (40 + (i % 3) * 12) * s;
      const ex = x + Math.cos(a) * len, ey = y + Math.sin(a) * len;
      g += `<line x1="${x}" y1="${y}" x2="${ex}" y2="${ey}" stroke="${shade(leaf, 0.85)}" stroke-width="${1.4 * s}"/>`;
      g += `<ellipse cx="${ex}" cy="${ey}" rx="${9 * s}" ry="${4.5 * s}" fill="${leaf}" transform="rotate(${(a * 180) / Math.PI} ${ex} ${ey})" opacity=".9"/>`;
    }
    return g;
  }
  function frame(x, y, w, h, c, after) {
    if (!after) return R(x, y, w * 0.45, h * 0.55, BEFORE.art, 0, `stroke="#7C6A48" stroke-width="3" transform="rotate(-3 ${x} ${y})"`) + R(x + w * 0.55, y + 8, w * 0.4, h * 0.45, "#A8A890", 0, `stroke="#7C6A48" stroke-width="3"`);
    return R(x, y, w, h, "#F4EEE4", 1, `stroke="${shade(c.wood, 0.9)}" stroke-width="3"`) + `<path d="M${x + 10},${y + h - 14} C${x + w * 0.35},${y + h * 0.3} ${x + w * 0.6},${y + h * 0.9} ${x + w - 10},${y + h * 0.35}" stroke="${c.art}" stroke-width="5" fill="none" opacity=".75"/>`;
  }

  function living(c, a, r, extras) {
    let s = "";
    if (a && extras.beams) for (const bx of [70, 200, 330]) s += `<polygon points="${bx - 12},0 ${bx + 12},0 ${bx + 8},28 ${bx - 8},28" fill="${c.wood}"/>`;
    if (a && extras.fireplace) { s += `<polygon points="30,60 120,60 130,250 20,250" fill="${shade(c.wall, 1.02)}"/>` + R(48, 200, 64, 50, "#2B231D") + `<ellipse cx="80" cy="238" rx="18" ry="6" fill="#C98B4A" opacity=".6"/>`; }
    s += frame(a && extras.fireplace ? 150 : 90, 95, 110, 75, c, a);
    s += `<ellipse cx="185" cy="345" rx="${a ? 165 : 120}" ry="${a ? 34 : 26}" fill="${a ? shade(c.floor, 1.18) : "#8E8466"}" opacity="${a ? 0.75 : 0.6}"/>`;
    const sofa = a ? c.sofa : c.sofa;
    s += R(70, 228, 230, 52, shade(sofa, 0.92), a ? 18 : 6) + R(62, 262, 246, 46, sofa, a ? 14 : 4) + R(56, 250, 26, 58, shade(sofa, 0.95), 10) + R(288, 250, 26, 58, shade(sofa, 0.95), 10);
    if (a) s += R(96, 238, 50, 30, shade(sofa, 1.05), 10) + R(150, 240, 46, 28, c.accent, 10, `opacity=".55"`) + R(232, 238, 46, 30, shade(sofa, 1.04), 10);
    else s += R(100, 240, 40, 28, "#9C8B5E", 4) + R(230, 240, 40, 28, "#857E62", 4);
    s += R(120, 318, 130, a ? 14 : 18, c.wood, a ? 7 : 2) + R(130, 332, 6, 18, shade(c.wood, 0.8)) + R(234, 332, 6, 18, shade(c.wood, 0.8));
    if (a) s += `<ellipse cx="168" cy="316" rx="16" ry="5" fill="#E7DED0"/>` + R(196, 308, 26, 8, shade(c.accent, 1.3), 1);
    else s += R(150, 300, 22, 18, "#C9C2A8") + R(178, 304, 30, 14, "#A9AE9C") + R(214, 296, 14, 22, "#D7CDB0");
    // floor lamp
    s += `<line x1="335" y1="300" x2="335" y2="190" stroke="${c.metal}" stroke-width="3"/>` + `<polygon points="318,190 352,190 346,166 324,166" fill="${a ? "#F1E6D3" : "#E9E3C8"}"/>`;
    if (a) s += plant(30, 270, 1.15, c);
    return s;
  }
  function kitchen(c, a, r) {
    let s = "";
    if (a) {
      s += `<polygon points="160,40 240,40 262,150 138,150" fill="${shade(c.wall, 1.03)}" stroke="${shade(c.wall2, 0.92)}" stroke-width="1.5"/>`;
      for (const sx of [40, 280]) { s += R(sx, 110, 80, 4, c.wood) + R(sx, 150, 80, 4, c.wood); for (let i = 0; i < 4; i++) s += `<ellipse cx="${sx + 12 + i * 18}" cy="${105 - (i % 2) * 2}" rx="7" ry="5" fill="#EEE6D8"/>` + R(sx + 10 + i * 17, 136, 10, 14, i % 2 ? "#D8CCB8" : "#E9E2D6", 2); }
      for (let y = 160; y < 228; y += 9) for (let x = 30; x < 370; x += 14) s += R(x, y, 13, 8, (x + y) % 3 ? shade(c.wall, 0.97) : shade(c.wall, 0.93), 1);
    } else {
      for (let i = 0; i < 6; i++) s += R(30 + i * 57, 60, 52, 100, c.wood, 2, `stroke="${shade(c.wood, 0.75)}" stroke-width="2"`) + R(38 + i * 57, 70, 36, 80, "none", 6, `stroke="${shade(c.wood, 0.8)}" stroke-width="2"`);
      for (let y = 165; y < 228; y += 16) for (let x = 30; x < 370; x += 16) s += R(x, y, 15, 15, "#D9CFA9", 0, `stroke="#BFB48C" stroke-width="1"`);
      s += R(150, 8, 100, 14, "#F4F4EE", 2) + R(150, 22, 100, 4, "#CFCFC6");
    }
    s += R(26, 228, 348, 8, a ? "#EFE9DF" : "#A79C78") + R(30, 236, 340, 64, a ? c.accent === "#2F2B28" ? "#3A332E" : shade(c.wall2, 0.9) : c.wood, 1);
    for (let x = 30; x < 370; x += 57) s += `<line x1="${x}" y1="236" x2="${x}" y2="300" stroke="${a ? shade(c.wall2, 0.75) : shade(c.wood, 0.7)}" stroke-width="1.5"/>`;
    if (a) {
      s += R(80, 296, 240, 10, "#EFE9DF") + R(86, 306, 228, 60, c.wood, 2);
      for (const x of [118, 198, 278]) s += `<line x1="${x}" y1="0" x2="${x}" y2="70" stroke="${c.metal}" stroke-width="1.5"/>` + `<path d="M${x - 16},84 Q${x},58 ${x + 16},84 Z" fill="${c.metal}"/>`;
      for (const x of [112, 172, 232, 292]) s += R(x - 12, 338, 24, 6, c.metal, 2) + `<line x1="${x - 8}" y1="344" x2="${x - 10}" y2="392" stroke="${c.metal}" stroke-width="2.5"/><line x1="${x + 8}" y1="344" x2="${x + 10}" y2="392" stroke="${c.metal}" stroke-width="2.5"/>`;
    }
    return s;
  }
  function bath(c, a, r) {
    let s = "";
    if (a) {
      for (let y = 150; y < 300; y += 10) for (let x = 0; x < 400; x += 16) s += R(x + ((y / 10) % 2) * 8, y, 15, 9, ((x * 7 + y) % 5) ? shade(c.wall, 0.96) : shade(c.wall, 0.9), 1);
      s += `<path d="M150,160 V95 A50,50 0 0 1 250,95 V160 Z" fill="#E9E4DB" stroke="${c.metal}" stroke-width="3"/>`;
      for (const x of [128, 272]) s += R(x - 3, 98, 6, 34, c.metal, 2) + `<ellipse cx="${x}" cy="96" rx="9" ry="12" fill="#F3E6CC"/>`;
      s += R(110, 250, 180, 62, c.wood, 3) + R(104, 242, 192, 10, "#EDE7DC", 2) + `<ellipse cx="200" cy="241" rx="34" ry="7" fill="#F5F1EA" stroke="#D8D0C2"/>` + `<path d="M200,226 v-14 h14" stroke="${c.metal}" stroke-width="3" fill="none"/>`;
      s += plant(330, 300, 0.9, c);
    } else {
      for (let y = 160; y < 300; y += 20) for (let x = 0; x < 400; x += 20) s += R(x, y, 19, 19, y < 180 ? "#8C9C8E" : "#D6D0B8", 0, `stroke="#B8B19A" stroke-width="1"`);
      s += R(120, 70, 160, 90, "#D9DED9", 0, `stroke="#A7A08A" stroke-width="3"`);
      for (let i = 0; i < 5; i++) s += `<circle cx="${136 + i * 32}" cy="58" r="8" fill="#F4F0DC" stroke="#C9C2A8"/>`;
      s += R(110, 250, 180, 62, c.wood, 0, `stroke="${shade(c.wood, 0.7)}" stroke-width="2"`) + R(104, 242, 192, 10, "#D5CBA6") + `<ellipse cx="200" cy="241" rx="30" ry="6" fill="#ECEBE2"/>`;
    }
    return s;
  }
  function bedroom(c, a, r) {
    let s = frame(150, 90, 100, 60, c, a);
    s += R(110, 170, 180, a ? 85 : 70, a ? c.wood === "#5A3C28" ? "#6E4A33" : shade(c.sofa, 0.85) : "#A87A45", a ? 8 : 2);
    s += R(90, 245, 220, 80, a ? "#F2ECE2" : "#9F8F6A", a ? 10 : 2) + R(90, 290, 220, 35, a ? c.sofa : "#7E6E4C", a ? 8 : 2);
    if (a) s += R(120, 228, 70, 26, "#FBF7F0", 10) + R(210, 228, 70, 26, "#FBF7F0", 10) + R(160, 240, 80, 22, c.accent, 10, `opacity=".45"`);
    else s += R(125, 232, 60, 20, "#C7BC97", 3) + R(215, 232, 60, 20, "#C7BC97", 3);
    for (const x of [40, 316]) s += R(x, 255, 44, 46, c.wood, 3) + `<line x1="${x + 22}" y1="255" x2="${x + 22}" y2="225" stroke="${c.metal}" stroke-width="2.5"/>` + `<polygon points="${x + 8},225 ${x + 36},225 ${x + 31},205 ${x + 13},205" fill="${a ? "#F1E6D3" : "#E6DDB8"}"/>`;
    s += `<ellipse cx="200" cy="360" rx="${a ? 170 : 120}" ry="22" fill="${a ? shade(c.floor, 1.15) : "#8E8466"}" opacity=".6"/>`;
    return s;
  }
  function office(c, a, r) {
    let s = R(20, 40, 360, 220, a ? shade(c.wood, 0.95) : c.wood, 2);
    for (let row = 0; row < 4; row++) {
      const y = 50 + row * 52; s += R(26, y + 44, 348, 5, shade(c.wood, 0.75));
      let x = 32;
      while (x < 360) { const w = 6 + Math.floor(r() * 8), h = 26 + Math.floor(r() * 16); const col = a ? ["#C9B497", "#8A5A3C", "#E6DCCB", "#6E6B45", "#B48C56", "#3A2817"][Math.floor(r() * 6)] : ["#C94F3D", "#3D6FB0", "#E2C34A", "#5C8A4A", "#EEEEE6"][Math.floor(r() * 5)]; if (r() > (a ? 0.85 : 0.97)) { x += 18; continue; } s += R(x, y + 44 - h, w, h, col, 1); x += w + 1; }
    }
    s += R(110, 280, 180, 12, c.wood, 2) + R(120, 292, 8, 70, shade(c.wood, 0.8)) + R(272, 292, 8, 70, shade(c.wood, 0.8));
    s += a ? `<path d="M175,272 l18,-26 l4,3 l-14,23 Z" fill="${c.metal}"/><ellipse cx="200" cy="246" rx="20" ry="8" fill="#F1E6D3"/>` : R(170, 250, 60, 30, "#2B2B2B", 2);
    s += R(178, 300, 44, 50, a ? c.sofa : "#3D3D3D", a ? 10 : 2);
    return s;
  }
  function outdoor(c, a, r, id) {
    let s = `<rect width="400" height="230" fill="url(#out${id})"/>`;
    s += R(0, 120, 400, 110, a ? shade(c.wall, 0.98) : "#CDBF96") + R(150, 140, 100, 90, a ? "#3A3027" : "#7E7A6A", a ? 2 : 0);
    if (a) {
      for (let x = 10; x < 400; x += 48) s += R(x, 58, 10, 180, c.wood);
      s += R(0, 52, 400, 10, c.wood);
      s += `<polygon points="0,230 400,230 400,400 0,400" fill="${shade(c.floor, 1.08)}"/>`;
      for (let y = 240; y < 400; y += 26) for (let x = -20; x < 420; x += 52) s += R(x + ((y / 26) % 2) * 26, y, 50, 24, shade(c.floor, 1 - ((x + y) % 4) * 0.02), 2);
      s += plant(40, 250, 1.4, c) + plant(360, 250, 1.4, c) + plant(320, 260, 1, c);
      s += R(140, 300, 120, 12, c.wood, 6) + R(150, 270, 36, 34, "#EEE6D8", 8) + R(214, 270, 36, 34, "#EEE6D8", 8);
    } else {
      s += `<polygon points="0,230 400,230 400,400 0,400" fill="#A9A06B"/>`;
      for (let i = 0; i < 40; i++) s += `<ellipse cx="${r() * 400}" cy="${240 + r() * 160}" rx="${14 + r() * 26}" ry="${5 + r() * 8}" fill="#B8A880" opacity=".7"/>`;
      for (let x = 0; x < 400; x += 22) s += `<line x1="${x}" y1="200" x2="${x}" y2="250" stroke="#9A9A92" stroke-width="2"/>`;
      s += `<line x1="0" y1="205" x2="400" y2="205" stroke="#9A9A92" stroke-width="2"/>`;
    }
    return s;
  }

  NSD.roomArt = function (p, variant) {
    const after = variant !== "before";
    const c = after ? (STYLE[p.style] || STYLE["Warm Minimal"]) : BEFORE;
    const id = (hash(p.title + variant) % 1e6).toString(36);
    const r = rng(hash(p.title));
    const room = p.room || "Living Room";
    const extras = { beams: ["Mediterranean", "Modern Farmhouse", "Traditional"].includes(p.style) || room === "Whole Home", fireplace: room === "Whole Home" };
    const out = room === "Outdoor";
    let body = "";
    if (!out) {
      body += R(0, 0, 400, 270, c.wall);
      if (after && p.style === "Traditional") for (let x = 0; x < 400; x += 80) body += R(x + 8, 150, 64, 100, "none", 0, `stroke="${c.wall2}" stroke-width="3"`);
      body += `<polygon points="0,270 400,270 400,400 0,400" fill="${c.floor}"/>`;
      if (after) for (let x = -200; x < 600; x += 46) body += `<line x1="${200 + (x - 200) * 0.45}" y1="270" x2="${x}" y2="400" stroke="${shade(c.floor, 0.9)}" stroke-width="1"/>`;
      else if (room !== "Kitchen") body += `<rect x="0" y="270" width="400" height="130" fill="url(#carpet${id})" opacity=".35"/>`;
      body += R(0, 266, 400, 6, after ? shade(c.wall2, 0.95) : "#EFEBDA");
      const arched = after && ["Mediterranean", "Traditional", "Warm Minimal", "Coastal"].includes(p.style);
      if (room === "Kitchen") body += windowEl(160, 160, 80, 62, c, after, false, id);
      else if (room === "Bathroom") body += windowEl(318, 40, 56, 100, c, after, arched, id);
      else if (room !== "Office & Library") body += windowEl(room === "Bedroom" ? 316 : 228, 48, 74, 170, c, after, arched, id);
      if (room === "Kitchen") body += kitchen(c, after, r);
      else if (room === "Bathroom") body += bath(c, after, r);
      else if (room === "Bedroom") body += bedroom(c, after, r);
      else if (room === "Office & Library") body += office(c, after, r);
      else body += living(c, after, r, extras);
      if (after && room !== "Office & Library") body += lightShaft(room === "Kitchen" ? 160 : room === "Bedroom" ? 316 : 228, 60, 74, 0, id);
      if (!after) body += `<rect width="400" height="400" fill="#E8EEF0" opacity=".14"/>` + (room === "Living Room" || room === "Whole Home" || room === "Multifamily" ? `<g stroke="#8A7A58" stroke-width="3"><line x1="160" y1="6" x2="240" y2="10"/><line x1="200" y1="0" x2="200" y2="10"/><line x1="170" y1="12" x2="230" y2="4"/></g>` : "");
    } else body += outdoor(c, after, r, id);
    const defs = `<defs>
      <linearGradient id="sky${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6E6"/><stop offset="1" stop-color="#E9DCC6"/></linearGradient>
      <linearGradient id="shaft${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF3DC" stop-opacity=".32"/><stop offset="1" stop-color="#FFF3DC" stop-opacity="0"/></linearGradient>
      <linearGradient id="out${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${after ? "#E9DCC8" : "#C9D3D6"}"/><stop offset="1" stop-color="${after ? "#F4ECDF" : "#E1E3DC"}"/></linearGradient>
      <pattern id="carpet${id}" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.2" fill="#8E8466"/></pattern>
      <radialGradient id="vig${id}" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#1E140C" stop-opacity="0"/><stop offset="1" stop-color="#1E140C" stop-opacity="${after ? 0.42 : 0.18}"/></radialGradient>
      <radialGradient id="glow${id}" cx=".72" cy=".25" r=".6"><stop offset="0" stop-color="#FFF1D6" stop-opacity="${after ? 0.25 : 0}"/><stop offset="1" stop-color="#FFF1D6" stop-opacity="0"/></radialGradient>
    </defs>`;
    return `<svg class="room-art" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration: ${after ? "after" : "before"}, ${String(p.title).replace(/[<>&"]/g, "")}">${defs}${body}<rect width="400" height="400" fill="url(#glow${id})"/><rect width="400" height="400" fill="url(#vig${id})"/></svg>`;
  };
})();
