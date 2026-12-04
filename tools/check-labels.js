/* Flags chart presets whose text labels overlap each other (approximate boxes). Usage: node tools/check-labels.js */
const BC = require("../js/charts.js"); require("../js/presets.js");
let total = 0;
BC.ids().forEach(id => {
  const svg = BC.render(id), boxes = [];
  const re = /<text class="t a-txt"([^>]*)>([^<]*)<\/text>/g; let m;
  while ((m = re.exec(svg))) {
    const a = m[1], t = m[2].replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
    const x = +/ x="([-\d.]+)"/.exec(a)[1], y = +/ y="([-\d.]+)"/.exec(a)[1], anc = (/text-anchor="(\w+)"/.exec(a) || [0, "start"])[1];
    const w = t.length * 7.9; const x0 = anc === "middle" ? x - w / 2 : anc === "end" ? x - w : x;
    boxes.push({ t, x0, x1: x0 + w, y0: y - 14, y1: y + 3 });
  }
  const hits = [];
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
    const a = boxes[i], b = boxes[j];
    if (a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1) hits.push(a.t + " ⟷ " + b.t);
  }
  const out = boxes.filter(b => b.x0 < 0 || b.x1 > 690);
  if (hits.length || out.length) { total++; console.log(id.padEnd(26), hits.slice(0, 3).join(" | "), out.length ? " [off-edge: " + out.map(o => o.t).join(", ") + "]" : ""); }
});
console.log(total + " presets with label overlaps/off-edge");
