const BC = require("../js/charts.js");
require("../js/presets.js");
let bad = 0;
BC.ids().forEach(id => {
  try {
    const s = BC.render(id);
    if (/NaN|undefined|Infinity/.test(s)) { console.log("BAD output", id, (s.match(/.{20}(NaN|undefined|Infinity).{20}/) || [])[0]); bad++; }
  } catch (e) { console.log("ERR", id, e.message); bad++; }
});
console.log(BC.ids().length, "presets, problems:", bad);
if (process.argv[2] === "catalog") BC.ids().forEach(id => console.log(id.padEnd(26), "|", BC.PRESETS[id].d));
