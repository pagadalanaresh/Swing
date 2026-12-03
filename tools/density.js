/* Reports page density of the spreads (words per page) so over-full pages can be split. Usage: node tools/density.js */
const fs = require("fs"), vm = require("vm"), path = require("path");
const root = path.resolve(__dirname, "..");
const sb = { console }; sb.window = sb; vm.createContext(sb);
sb.BOOK = { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };
["js/charts.js", "js/presets.js", "js/render.js", "js/spreads.js"].forEach(f => vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), sb));
fs.readdirSync(path.join(root, "js/data")).forEach(f => vm.runInContext(fs.readFileSync(path.join(root, "js/data", f), "utf8"), sb));
const B = sb.BOOK, R = sb.BookRender;
const w = h => String(h).replace(/<svg[\s\S]*?<\/svg>/g, " ").replace(/<template[\s\S]*?<\/template>/g, " ").replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length;
const all = [];
Object.keys(B.days).forEach(d => R.daySpreads(B.days[d], +d, "p").forEach((s, i) => all.push(["Day " + d + " s" + (i + 1), w(s.l), w(s.r)])));
Object.keys(B.checkpoints).forEach(k => R.cpSpreads(B.checkpoints[k]).forEach((s, i) => all.push(["CP" + k + " s" + (i + 1), w(s.l), w(s.r)])));
B.chapters.forEach(c => R.chapSpreads(c).forEach((s, i) => all.push([c.id + " s" + (i + 1), w(s.l), w(s.r)])));
const over = all.filter(a => a[1] > 260 || a[2] > 260).sort((a, b) => Math.max(b[1], b[2]) - Math.max(a[1], a[2]));
console.log("spreads:", all.length, "· over 260 words on a page:", over.length);
over.slice(0, 15).forEach(a => console.log(a.join("  ")));
const avg = all.reduce((s, a) => s + a[1] + a[2], 0) / all.length;
console.log("average words per spread:", Math.round(avg));
