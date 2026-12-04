/* WCAG contrast audit of the main text/background pairs for every theme. Usage: node tools/contrast.js */
const fs = require("fs"), path = require("path");
const css = fs.readFileSync(path.join(__dirname, "../css/styles.css"), "utf8");
function vars(sel) {
  const out = {}; const re = new RegExp("(?:^|\\n)" + sel.replace(/[[\]"=]/g, m => "\\" + m) + "\\{([^}]*)\\}", "g"); let m;
  while ((m = re.exec(css))) m[1].replace(/--([\w-]+):\s*([^;]+);/g, (_, k, v) => { out[k] = v.trim(); });
  return out;
}
const base = vars(":root");
const themes = { paper: base, sepia: { ...base, ...vars('[data-theme="sepia"]') }, gray: { ...base, ...vars('[data-theme="gray"]') }, night: { ...base, ...vars('[data-theme="night"]') } };
const hex = h => { h = h.replace("#", ""); if (h.length === 3) h = h.split("").map(c => c + c).join(""); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); };
const lum = ([r, g, b]) => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(r) + .7152 * f(g) + .0722 * f(b); };
const ratio = (a, b) => { const la = lum(hex(a)), lb = lum(hex(b)); return (Math.max(la, lb) + .05) / (Math.min(la, lb) + .05); };
const pairs = [["ink", "paper", "body text on page / cards"], ["ink", "desk2", "text on desk background"], ["ink", "desk1", "text on desk top glow"], ["muted", "paper", "grey text on page"], ["muted", "desk2", "grey text on desk"], ["accent", "paper", "links / eyebrow"], ["on", "accent", "button text"], ["on", "c-g", "TAKE / done button"], ["on", "c-r", "SKIP button"], ["ink", "paper2", "text on tinted boxes"], ["muted", "paper2", "grey text on tinted boxes"], ["c-g", "paper", "green text"], ["c-r", "paper", "red text"], ["accent2", "paper", "gold text"]];
let bad = 0;
Object.keys(themes).forEach(t => {
  const v = themes[t]; console.log("\n" + t);
  pairs.forEach(([fg, bg, label]) => {
    if (!v[fg] || !v[bg] || !/^#/.test(v[fg]) || !/^#/.test(v[bg])) { console.log("  (skip) " + label); return; }
    const r = ratio(v[fg], v[bg]); const flag = r < 3 ? "  <<< UNREADABLE" : r < 4.5 ? "  < low" : "";
    if (r < 4.5) bad++; console.log("  " + r.toFixed(1).padStart(5) + "  " + label + flag);
  });
});
console.log("\npairs below 4.5:1 → " + bad);
