// Evaluates the JS data files exactly like the site does and writes a canonical JSON snapshot.
// Usage: node db_export_js.js OUT.json   (run from the repo root)
const fs = require('fs'), vm = require('vm');
const c = { window: {} }; c.window.window = c.window; vm.createContext(c);
for (const f of ['data.js', 'data2.js', 'data3.js', 'data4.js', 'data5.js', 'data6.js', 'data7.js', 'data8.js', 'data9.js', 'data10.js', 'data11.js', 'data12.js', 'data13.js', 'data14.js', 'data15.js', 'data16.js', 'data17.js', 'data18.js', 'data19.js', 'data20.js', 'data21.js', 'data22.js', 'data23.js', 'data24.js', 'data25.js', 'verif.js'])
  vm.runInContext('var window=this.window;' + fs.readFileSync(f, 'utf8'), c);
const KB = c.window.KB, VER = c.window.VER, H = c.window.VERH;
const out = { src: KB.src, faults: KB.faults.map(f => ({ b: f.b, c: f.c, n: f.n, k: f.k, s: f.s, a: f.a === undefined ? null : f.a, v: VER[H(f.b + '|' + f.c + '|' + f.n)] || 'N' })) };
fs.writeFileSync(process.argv[2], JSON.stringify(out));
console.log('exported', out.faults.length, 'faults,', Object.keys(out.src).length, 'sources');
