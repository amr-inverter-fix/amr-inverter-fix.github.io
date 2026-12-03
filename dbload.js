/* Inverter Fix - loads the fault database (inverterfix.db, SQLite) with sql.js and rebuilds window.KB / window.VER
   exactly as the old data*.js files did, then starts the app. If the database cannot be loaded it falls back to the
   old data*.js files; if that fails too it says so on screen (it never shows a made-up result). */
(function () {
  function js(src) { return new Promise(function (ok, no) { var s = document.createElement('script'); s.src = src; s.async = false; s.onload = ok; s.onerror = function () { no(new Error('load ' + src)) }; document.head.appendChild(s) }) }
  function VERH(s) { var x = 5381; for (var i = 0; i < s.length; i++) x = ((x * 33) ^ s.charCodeAt(i)) >>> 0; return x.toString(36) }
  function fromDb() {
    var dbp = fetch('inverterfix.db', { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error('db ' + r.status); return r.arrayBuffer() });
    dbp.catch(function () {});
    return js('sqljs.js').then(function () { return Promise.all([initSqlJs({ locateFile: function () { return 'sqljs.wasm' } }), dbp]) })
      .then(function (a) {
        var db = new a[0].Database(new Uint8Array(a[1]));
        function all(q) { var st = db.prepare(q), o = []; while (st.step()) o.push(st.get()); st.free(); return o }
        var src = {};
        all('SELECT source_id,name,doc,url,extra FROM sources ORDER BY rowid').forEach(function (r) { var s = { name: r[1], doc: r[2], url: r[3] }; if (r[4]) { var e = JSON.parse(r[4]); for (var k in e) s[k] = e[k] } src[r[0]] = s });
        var steps = {}, ali = {};
        all('SELECT fault_id,text FROM steps ORDER BY fault_id,pos').forEach(function (r) { (steps[r[0]] = steps[r[0]] || []).push(r[1]) });
        all('SELECT fault_id,alias FROM aliases ORDER BY fault_id,pos').forEach(function (r) { (ali[r[0]] = ali[r[0]] || []).push(r[1]) });
        var faults = [], VER = {};
        all('SELECT id,source_id,code,name,category,verification,has_aliases,cause,source_page,model FROM faults ORDER BY id').forEach(function (r) {
          var f = { b: r[1], c: r[2], n: r[3], k: r[4], s: steps[r[0]] || [] };
          if (r[7]) f.cy = r[7];
          if (r[8]) f.pg = String(r[8]);
          if (r[9]) f.md = r[9];
          if (r[6]) f.a = ali[r[0]] || [];
          faults.push(f);
          if (r[5] !== 'N') VER[VERH(f.b + '|' + f.c + '|' + f.n)] = r[5];
        });
        db.close();
        window.KB = { src: src, faults: faults }; window.VER = VER; window.VERH = VERH; window.DBSRC = 'sqlite';
      });
  }
  function fromJs() { window.DBSRC = 'js-fallback'; return ['data.js', 'data2.js', 'data3.js', 'data4.js', 'data5.js', 'data6.js', 'data7.js', 'data8.js', 'data9.js', 'data10.js', 'data11.js', 'data12.js', 'data13.js', 'data14.js', 'data15.js', 'data16.js', 'data17.js', 'data18.js', 'data19.js', 'data20.js', 'data21.js', 'data22.js', 'data23.js', 'data24.js', 'data25.js', 'verif.js'].reduce(function (p, f) { return p.then(function () { return js(f) }) }, Promise.resolve()) }
  function fail(e) {
    var m = document.createElement('div'); m.style.cssText = 'padding:16px;margin:12px;border:2px solid #b00;border-radius:10px;background:#fff;color:#000;font:16px sans-serif;direction:rtl';
    m.textContent = 'مقدرتش أحمّل قاعدة الأعطال. اتأكد إنك فاتح الصفحة من الموقع الأصلي ثم حدّث الصفحة. مفيش نتيجة هتظهر لحد ما القاعدة تتحمّل. (' + (e && e.message) + ')';
    (document.body || document.documentElement).insertBefore(m, (document.body || document.documentElement).firstChild);
  }
  fromDb().catch(function () { return fromJs() }).then(function () { return js('steps-ar.js') }).then(function () { return js('app.js') }).catch(fail);
})();
