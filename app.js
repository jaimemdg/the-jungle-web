var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
var _a, _b;
{
  let avatar2 = function(m) {
    if (m.img) return '<img src="'.concat(m.img, '" alt="Avatar de ').concat(m.name, '" width="76" height="76" loading="lazy">');
    const a = m.av, id = "g" + m.id, skin = "#e9c3a1", sk2 = "#d9ab86";
    const hair = {
      grey: '<path d="M18 30c-1-12 8-19 14-19s16 5 14 19c-2-6-6-9-14-9s-12 3-14 9z" fill="#b5b5b5"/>',
      dark: '<path d="M17 31c-2-14 7-21 15-21 9 0 17 7 15 21-2-5-4-7-6-8 0 0-3 3-9 3s-11-2-12-4c-2 2-3 5-3 9z" fill="#2c2c2e"/>',
      short: '<path d="M19 27c0-10 7-15 13-15s13 5 13 15c-3-5-5-6-7-6l-6 2-6-2c-3 0-5 2-7 6z" fill="#6d5a4a"/>',
      bald: '<ellipse cx="27" cy="20" rx="6" ry="3" fill="#fff" opacity=".35"/>',
      cap: '<path d="M17 26c0-10 7-15 15-15s15 5 15 15z" fill="#1c1c1e"/><path d="M15 26h34c0 2-1 3-3 3H18c-2 0-3-1-3-3z" fill="#111"/><circle cx="32" cy="19" r="3" fill="#c7c7cc"/>',
      kid: '<path d="M19 31c-2-12 5-19 13-19s15 7 13 19c-1-5-4-9-7-9-2 2-6 3-10 2-3 0-6 2-9 7z" fill="#7a5c43"/>'
    }[a.hair];
    const beard = a.beard ? '<path d="M20 36c1 9 6 15 12 15s11-6 12-15c-2 3-5 4-7 4-2-2-8-2-10 0-2 0-5-1-7-4z" fill="'.concat(a.beard, '"/>') : "";
    const mouth = a.smile ? '<path d="M27 42c3 3 7 3 10 0" stroke="#3a1d10" stroke-width="2" fill="#fff" stroke-linecap="round"/>' : '<path d="M28 42.5c2.5 1.2 5.5 1.2 8 0" stroke="#3a1d10" stroke-width="1.8" fill="none" stroke-linecap="round"/>';
    const fy = a.kid ? 2 : 0;
    return '<svg viewBox="0 0 64 64" role="img" aria-label="Avatar de '.concat(m.name, '"><defs><linearGradient id="').concat(id, '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="').concat(a.bg[0], '"/><stop offset="1" stop-color="').concat(a.bg[1], '"/></linearGradient></defs>\n<circle cx="32" cy="32" r="32" fill="url(#').concat(id, ')"/>\n<path d="M10 64c2-10 10-15 22-15s20 5 22 15z" fill="#1c1c1e"/><circle cx="32" cy="58" r="3.2" fill="#e5e5ea"/><circle cx="32" cy="58" r="1.6" fill="#1c1c1e"/>\n<g transform="translate(0 ').concat(fy, ')"><rect x="28" y="43" width="8" height="8" fill="').concat(sk2, '"/>\n<ellipse cx="19" cy="33" rx="3" ry="4" fill="').concat(sk2, '"/><ellipse cx="45" cy="33" rx="3" ry="4" fill="').concat(sk2, '"/>\n<ellipse cx="32" cy="32" rx="').concat(a.kid ? 12 : 13, '" ry="').concat(a.kid ? 14 : 16, '" fill="').concat(skin, '"/>').concat(beard).concat(hair, '\n<circle cx="27.5" cy="32" r="1.7" fill="#1c1c1e"/><circle cx="36.5" cy="32" r="1.7" fill="#1c1c1e"/>\n<path d="M25 28.5h5M34 28.5h5" stroke="').concat(a.hair === "grey" ? "#9a9a9a" : "#4a4a4a", '" stroke-width="1.6" stroke-linecap="round"/>').concat(mouth, "</g></svg>");
  }, nextEns2 = function() {
    try {
      const now = Date.now() - 6 * 36e5;
      return ensList().filter((e) => e && e.date && ensDate(e) >= now).sort((a, b) => ensDate(a) - ensDate(b))[0] || null;
    } catch (e) {
      return null;
    }
  }, seedSongs2 = function() {
    const out = [];
    NEW.forEach(([id, title, artist]) => out.push({ id, title, artist, key: "", capo: 0, bpm: null, ver: "", chart: "", group: "actual" }));
    SONGS.forEach((s) => {
      if (s.id === "with-a-little-help") return;
      const o = __spreadProps(__spreadValues({}, s), { group: ACTUAL.includes(s.id) ? "actual" : "anterior" });
      out.push(o);
    });
    out.push(__spreadProps(__spreadValues({}, WALH), { group: "actual" }));
    OLD2.forEach(([id, title, artist]) => out.push({ id, title, artist, key: "", capo: 0, bpm: null, ver: "", chart: "", group: "anterior" }));
    [SIMPLE, BIRTHDAY].forEach((x) => Object.assign(out.find((s) => s.id === x.id), x, { ver: "Borrador propio de la banda." }));
    return out;
  }, toast2 = function(t) {
    let d = $("#toast");
    if (!d) {
      d = document.createElement("div");
      d.id = "toast";
      d.style.cssText = "position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:rgba(28,28,30,.86);color:#fff;padding:10px 16px;border-radius:999px;font-size:14px;z-index:200;backdrop-filter:blur(12px);transition:opacity .3s";
      document.body.append(d);
    }
    d.textContent = t;
    d.style.opacity = 1;
    clearTimeout(d._t);
    d._t = setTimeout(() => d.style.opacity = 0, 2400);
  }, ctx2 = function(sg, extra) {
    var _a2, _b2, _c, _d, _e, _f, _g, _h;
    const k = parseCh(sg.key || "C") || { r: 0, q: "" };
    const minor = /^m(?!aj)/.test(k.q);
    const t = (_c = (_b2 = (_a2 = S.view.tr) == null ? void 0 : _a2[sg.id]) != null ? _b2 : sg.tr) != null ? _c : 0, capo = (_f = (_e = (_d = S.view.capo) == null ? void 0 : _d[sg.id]) != null ? _e : sg.capo) != null ? _f : 0;
    const lc = S.local[sg.id] && ((_g = S.view.src) == null ? void 0 : _g[sg.id]) !== "draft" ? ((_h = S.localCapo) == null ? void 0 : _h[sg.id]) || 0 : 0;
    const shapeShift = t - capo + lc + (extra || 0);
    const kr = (k.r + t - capo + 120) % 12;
    const flats = S.prefs.acc === "b" ? true : S.prefs.acc === "#" ? false : flatKey(kr, minor, sg.key);
    return { shift: shapeShift, flats, t, capo, soundKey: nm2((k.r + t + 120) % 12, S.prefs.acc === "b" || S.prefs.acc === "auto" && flatKey((k.r + t + 120) % 12, minor, sg.key)) + (minor ? "m" : "") };
  }, nm2 = function(i, flats) {
    const n = (flats ? FL : SH)[(i % 12 + 12) % 12];
    if (S.prefs.notation !== "lat") return n;
    return LAT[n[0]] + (n[1] || "");
  }, chName2 = function(p, c) {
    if (p.nc) return "N.C.";
    return nm2(p.r + c.shift, c.flats) + p.q + (p.b != null ? "/" + nm2(p.b + c.shift, c.flats) : "");
  }, shape2 = function(r, q) {
    if (OPEN[r + q]) return OPEN[r + q];
    let qq = q;
    if (!ESH[q] && !ASH[q]) {
      qq = q === "add9" || q === "9" ? q === "9" ? "7" : "maj" : null;
    }
    if (!qq) return null;
    const c = [];
    if (ESH[qq]) c.push(ESH[qq].map((f) => f === X ? X : f + (r - 4 + 12) % 12));
    if (ASH[qq]) {
      let o = (r - 9 + 12) % 12;
      c.push(ASH[qq].map((f) => f === X ? X : f + o));
    }
    c.forEach((a) => {
      if (a.some((f) => f !== X && f < 0)) a.forEach((f, i) => {
        if (f !== X) a[i] = f + 12;
      });
    });
    c.sort((a, b) => Math.max(...a.filter((f) => f !== X)) - Math.max(...b.filter((f) => f !== X)));
    return c[0];
  }, guitarSVG2 = function(fr) {
    const w = 92, h = 112, nums = fr.filter((f) => f !== X && f > 0), mx = Math.max(0, ...nums), mn = Math.min(...nums, 99);
    const base = mx > 4 ? mn : 1;
    let s = '<svg width="'.concat(w, '" height="').concat(h, '" viewBox="0 0 ').concat(w, " ").concat(h, '" aria-hidden="true">');
    const x0 = 14, dx = 13, y0 = 22, dy = 17;
    if (base === 1) s += '<rect x="'.concat(x0, '" y="').concat(y0 - 3, '" width="').concat(dx * 5, '" height="3" fill="currentColor"/>');
    else s += '<text x="2" y="'.concat(y0 + 12, '" font-size="10" fill="currentColor">').concat(base, "</text>");
    for (let i = 0; i < 6; i++) s += '<line x1="'.concat(x0 + i * dx, '" y1="').concat(y0, '" x2="').concat(x0 + i * dx, '" y2="').concat(y0 + dy * 5, '" stroke="currentColor" stroke-width="1"/>');
    for (let j = 0; j <= 5; j++) s += '<line x1="'.concat(x0, '" y1="').concat(y0 + j * dy, '" x2="').concat(x0 + dx * 5, '" y2="').concat(y0 + j * dy, '" stroke="currentColor" stroke-width="1" opacity=".6"/>');
    fr.forEach((f, i) => {
      const x = x0 + i * dx;
      if (f === X) s += '<text x="'.concat(x, '" y="').concat(y0 - 7, '" font-size="10" text-anchor="middle" fill="currentColor">\xD7</text>');
      else if (f === 0) s += '<circle cx="'.concat(x, '" cy="').concat(y0 - 10, '" r="3.5" fill="none" stroke="currentColor"/>');
      else s += '<circle cx="'.concat(x, '" cy="').concat(y0 + (f - base + 0.5) * dy, '" r="5.5" fill="var(--acc)"/>');
    });
    return s + "</svg>";
  }, pianoSVG2 = function(r, q, b) {
    const iv = IV[q] || [0, 4, 7], notes = new Set(iv.map((i) => r + i));
    const W = 11, H = 46, wk = [0, 2, 4, 5, 7, 9, 11];
    let s = '<svg width="'.concat(W * 14, '" height="').concat(H + 2, '" viewBox="0 0 ').concat(W * 14, " ").concat(H + 2, '" aria-hidden="true">');
    for (let o = 0; o < 2; o++) wk.forEach((n, i) => {
      const p = o * 12 + n, on = notes.has(p) || b != null && p === b;
      s += '<rect x="'.concat((o * 7 + i) * W, '" y="0" width="').concat(W, '" height="').concat(H, '" fill="').concat(on ? "var(--acc)" : "#fffaf0", '" stroke="#555"/>');
    });
    for (let o = 0; o < 2; o++) [1, 3, 6, 8, 10].forEach((n) => {
      const p = o * 12 + n, pos = { 1: 1, 3: 2, 6: 4, 8: 5, 10: 6 }[n], on = notes.has(p) || b != null && p === b;
      s += '<rect x="'.concat((o * 7 + pos) * W - 3.5, '" y="0" width="7" height="').concat(H * 0.6, '" fill="').concat(on ? "var(--acc)" : "#222", '"/>');
    });
    return s + "</svg>";
  }, diagram2 = function(p, name, inst) {
    const q = QN[p.q];
    if (q === void 0) return '<figure title="Tipo de acorde sin diagrama"><div class="small" style="width:92px;padding:30px 0">Sin diagrama</div><figcaption>'.concat(esc(name), "</figcaption></figure>");
    if (inst === "piano") return "<figure>".concat(pianoSVG2(p.r, q, p.b), "<figcaption>").concat(esc(name), "</figcaption></figure>");
    const f = shape2(p.r, q);
    return "<figure>".concat(f ? guitarSVG2(f) : '<div class="small" style="width:92px;padding:30px 0">\u2014</div>', "<figcaption>").concat(esc(name), "</figcaption></figure>");
  }, chartText2 = function(sg) {
    var _a2;
    const v = (_a2 = S.view.src) == null ? void 0 : _a2[sg.id];
    if (S.local[sg.id] && v !== "draft") return { txt: S.local[sg.id], k: "local" };
    return { txt: sinDuda(sg.chart) || "", k: "draft" };
  }, renderChart2 = function(sg, c, opt = {}) {
    const { txt, k } = chartText2(sg);
    if (!txt.trim()) return null;
    const notes = S.notes[sg.id + ":" + k] || {};
    const used = /* @__PURE__ */ new Map();
    const chSpan = (t) => {
      const p = parseCh(t);
      if (!p) return '<span class="bad" title="S\xEDmbolo no reconocido: no se transpone">'.concat(esc(t), "</span>");
      const n = chName2(p, c);
      if (!p.nc) used.set(n, { p: { r: ((p.r + c.shift) % 12 + 12) % 12, q: p.q, b: p.b == null ? null : ((p.b + c.shift) % 12 + 12) % 12 }, n });
      return '<span class="ch" data-ch="'.concat(esc(n), '">').concat(esc(n), "</span>");
    };
    const noteHtml = (i) => {
      const n = notes[i];
      return n ? '<div class="lnote'.concat(n.imp ? " imp" : "", '" data-i="').concat(i, '"><b>').concat(n.imp ? "\u26A0\uFE0E" : "\u270E", "</b><span>").concat(esc(n.t), "</span>").concat(opt.stage ? "" : '<button data-dn="'.concat(i, '" aria-label="Borrar nota">Borrar</button>'), "</div>") : "";
    };
    const add = (i) => opt.stage ? "" : '<button class="addn" data-an="'.concat(i, '" aria-label="A\xF1adir nota a esta l\xEDnea">\uFF0B</button>');
    const out = txt.split("\n").map((line, i) => {
      const L = line.replace(/\s+$/, "");
      let body;
      let m = L.match(SECRX);
      if (m) return '<div class="sec ln" data-l="'.concat(i, '">').concat(esc(m[1])).concat(add(i), "</div>").concat(noteHtml(i));
      if (/^#/.test(L)) return '<div class="cm">'.concat(esc(L.replace(/^#\s?/, "")), "</div>");
      if (!L.trim()) return '<div class="ln">&nbsp;</div>';
      if (/^[eEBGDA]\|/.test(L.trim())) return '<div class="ln tab">'.concat(esc(L), "</div>");
      if (/\[[^\]]+\]/.test(L)) {
        const parts = L.split(/(\[[^\]]+\])/);
        let h = "", pend = null;
        parts.forEach((pt) => {
          const mm = pt.match(/^\[(.+)\]$/);
          if (mm) {
            if (pend !== null) h += '<span class="seg">'.concat(chSpan(pend), "<span> </span></span>");
            pend = mm[1];
          } else if (pend !== null) {
            const sp = pt.match(new RegExp("^(\\S*)(.*)$", "s"));
            h += '<span class="seg">'.concat(chSpan(pend), "<span>").concat(esc(sp[1]) || " ", '</span></span><span class="txt">').concat(esc(sp[2]), "</span>");
            pend = null;
          } else h += '<span class="txt">'.concat(esc(pt), "</span>");
        });
        if (pend !== null) h += '<span class="seg">'.concat(chSpan(pend), "<span> </span></span>");
        body = '<div class="ln lyr" data-l="'.concat(i, '">').concat(h).concat(add(i), "</div>");
      } else {
        const toks = L.trim().split(/\s+/);
        if (isChordLine(toks)) body = '<div class="ln" data-l="'.concat(i, '">').concat(L.split(/(?=\|)/).map((bar) => '<span class="br">'.concat(bar.split(/(\s+)/).map((t) => !t.trim() ? t : parseCh(t) ? chSpan(t) : esc(t)).join(""), "</span>")).join("")).concat(add(i), "</div>");
        else body = '<div class="ln" data-l="'.concat(i, '"><span class="txt">').concat(esc(L), "</span>").concat(add(i), "</div>");
      }
      return body + noteHtml(i);
    }).join("");
    return { html: out, used: [...used.values()], k };
  }, mergeRows2 = function(rows) {
    const out = [];
    for (let i = 0; i < rows.length; i++) {
      const r = rows[i], T = r.text.replace(/\s+$/, "");
      if (!T.trim()) {
        out.push("");
        continue;
      }
      if (JUNK.test(T.trim())) continue;
      const tm = T.trim().match(/^(Tono|Afinaci[oó]n|Capo|Capotraste)\s*:?\s*(.*)$/i);
      if (tm) {
        out.push("# " + T.trim());
        continue;
      }
      const sm = isSecLine(T);
      if (sm) {
        out.push("{" + sm[1] + "}");
        if (sm[2] && isChordLine(sm[2].trim().split(/\s+/))) out.push(sm[2].trim());
        continue;
      }
      const toks = T.trim().split(/\s+/);
      const nx = rows[i + 1], NT = nx ? nx.text.replace(/\s+$/, "") : "";
      if (isChordLine(toks) && NT.trim() && !isChordLine(NT.trim().split(/\s+/)) && !isSecLine(NT) && !/^[eEBGDA]\|/.test(NT.trim()) && !JUNK.test(NT)) {
        const chs = [];
        T.replace(/\S+/g, (t, ix) => {
          if (parseCh(t)) chs.push({ t, ix: r.x ? r.x(ix) : ix });
        });
        let lyr = NT;
        const pos = chs.map((c) => nx.at ? nx.at(c.ix) : c.ix);
        const maxp = Math.max(...pos);
        if (lyr.length < maxp) lyr = lyr.padEnd(maxp, " ");
        for (let j = chs.length - 1; j >= 0; j--) {
          const p = Math.max(0, Math.min(pos[j], lyr.length));
          lyr = lyr.slice(0, p) + "[" + chs[j].t + "]" + lyr.slice(p);
        }
        out.push(lyr.replace(/\s+$/, ""));
        i++;
        continue;
      }
      out.push(/^[eEBGDA]\|/.test(T.trim()) || isChordLine(toks) ? T : T.replace(/(\S) {2,}(?=\S)/g, "$1 "));
    }
    return out.join("\n").replace(/\n{3,}/g, "\n\n").trim();
  }, loadPdfJs2 = function() {
    return pdfP || (pdfP = new Promise((ok, ko) => {
      const base = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/";
      const a = document.createElement("script");
      a.src = base + "pdf.worker.min.js";
      a.onload = () => {
        const b = document.createElement("script");
        b.src = base + "pdf.min.js";
        b.onload = () => ok(window.pdfjsLib);
        b.onerror = ko;
        document.head.append(b);
      };
      a.onerror = ko;
      document.head.append(a);
    }));
  }, links2 = function(sg) {
    const a = sg.artist.replace(/ & The Silver Bullet Band| y Los Trogloditas/, "").replace(/^The Jimi Hendrix Experience$/, "Jimi Hendrix"), t = sg.title.split(" / ")[0];
    return { cc: "https://www.cifraclub.com/" + (CC[sg.id] || sl2(a, "-") + "/" + sl2(t, "-")) + "/", lc: "https://acordes.lacuerda.net/" + sl2(a, "_") + "/" + sl2(t, "_"), ug: "https://www.ultimate-guitar.com/search.php?search_type=title&value=" + encodeURIComponent(a + " " + t) };
  }, refCard2 = function(sg, c, inst, noChart) {
    var _a2;
    const R = REF[sg.id];
    if (!R) return "";
    const op = (_a2 = S.view.refOpen) != null ? _a2 : noChart;
    return '<details class="card" style="margin-top:16px" '.concat(op ? "open" : "", ' id="refc"><summary style="cursor:pointer;font-weight:600">Referencia de la cifra publicada').concat(R.length > 1 ? " \xB7 medley de " + R.length + " temas" : "", "</summary>\n  ").concat(R.map((x) => '<div style="margin-top:14px">'.concat(R.length > 1 ? '<h3 style="font-size:17px;margin:0 0 6px">'.concat(esc(x.t), "</h3>") : "", '\n  <div class="meta" style="margin:0 0 8px">').concat(x.k ? "<span><b>Tono en la fuente</b> ".concat(esc(x.k), "</span>") : "").concat(x.sh ? "<span><b>Formas</b> ".concat(esc(x.sh), "</span>") : "").concat(x.capo ? "<span><b>Capo</b> ".concat(x.capo, "</span>") : "").concat(x.tun && x.tun !== "standard" ? "<span><b>Afinaci\xF3n</b> ".concat(esc(x.tun), "</span>") : "", "</div>\n  ").concat(x.v.length ? '<div class="small mut" style="margin-bottom:4px">Acordes que aparecen en la cifra (sin orden; pulsa para ver el diagrama)</div><div class="diag">'.concat(x.v.map((s) => {
      const p = parseCh(s.replace(/7M/, "maj7"));
      return p ? diagram2(p, s, inst) : '<figure><div class="small" style="width:92px;padding:30px 0">Sin diagrama</div><figcaption>'.concat(esc(s), "</figcaption></figure>");
    }).join(""), "</div>") : '<p class="small mut">La cifra es sobre todo riffs y tablatura: no hay lista de acordes fiable.</p>', "\n  ").concat(x.n ? '<p class="small" style="margin:10px 0 6px">'.concat(esc(x.n), "</p>") : "", '\n  <div class="row small" style="gap:6px">').concat(x.s.map((s) => '<a class="pill '.concat(s.st === "ok" ? "acc" : "", '" href="').concat(esc(s.u), '" target="_blank" rel="noopener noreferrer" title="').concat(esc(STL[s.st]), '">').concat(esc(s.p)).concat(/simplificada/.test(s.u) ? " (simplificada)" : "", " \u2197 \xB7 ").concat(esc(STL[s.st]), "</a>")).join(""), "</div></div>")).join(""), '\n  <p class="small mut" style="margin:12px 0 0">Datos de referencia de la cifra publicada. No cambian el tono ni el arreglo de la banda.</p></details>');
  }, nxSub2 = function(v) {
    const g = NX_SUB.find((g2) => g2.some(([k]) => k === v));
    if (!g) return;
    app.insertAdjacentHTML("afterbegin", '<nav class="nx-sub'.concat(v === "historia" ? " dark" : "", '" aria-label="Dentro de este bloque">').concat(g.map(([k, l]) => '<a href="#'.concat(k, '"').concat(k === v ? ' aria-current="page"' : "", ">").concat(l, "</a>")).join(""), "</nav>"));
  }, route2 = function() {
    const h = (location.hash || "#historia").slice(1);
    let [v, ...rest] = h.split("-");
    let id = rest.join("-");
    if (NX_OLD[v]) {
      [v, id] = NX_OLD[v](id);
      rest = id ? id.split("-") : [];
      history.replaceState(null, "", "#" + v + (id ? "-" + id : ""));
    }
    if (!V[v]) {
      v = "historia";
      id = "";
    }
    if (v === "chords" && !id) id = S.view.last || "";
    const go = () => {
      try {
        app.innerHTML = V[v](id);
        typeof viewHead2 === "function" && viewHead2(v);
        nxSub2(v);
        document.querySelectorAll("#tabs a").forEach((a) => a.setAttribute("aria-current", a.getAttribute("href") === "#" + (NX_IN[v] || v) ? "page" : "false"));
        stopScroll2();
        B[v] && B[v](id);
        reveal2();
      } catch (err) {
        console.error(err);
        app.innerHTML = '<section class="band"><div class="wrap"><h2>Algo ha fallado</h2><p class="lead">Esta secci\xF3n no se ha podido mostrar ('.concat(esc(String(err && err.message || err)), ').</p><p><a class="btn" href="#historia">Ir al inicio</a> <button class="btn" onclick="if(confirm(\'\xBFBorrar los datos guardados en este navegador y recargar?\')){localStorage.removeItem(\'primates.v2\');location.reload()}">Reiniciar datos locales</button></p></div></section>');
      }
    };
    const first = route2.last === void 0, same = route2.last === v, prev = route2.last;
    route2.last = v;
    const morph = vnMorph2(prev, v, id), up = () => {
      const y = v === "chords" && rest.length ? songTop() : 0;
      if (!same || y) window.scrollTo(0, morph ? morph.y() : y);
      if (!same) vxInd2();
    };
    if (document.startViewTransition && !first && !same && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      let done = 0;
      const g = () => {
        if (!done) {
          done = 1;
          go();
          up();
        }
      };
      try {
        const t = document.startViewTransition(g);
        t.ready.catch(() => {
        });
        t.finished.catch(() => {
        }).then(() => morph && morph.end());
      } catch (e) {
        morph && morph.end();
      }
      setTimeout(g, 400);
    } else {
      go();
      up();
      morph && morph.end();
    }
  }, reveal2 = function() {
    io && io.disconnect();
    const els = app.querySelectorAll(".rv");
    if (!("IntersectionObserver" in window)) {
      els.forEach((e) => e.classList.add("in"));
      return;
    }
    io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    }), { rootMargin: "0px 0px -8% 0px" });
    els.forEach((e) => io.observe(e));
  }, stopScroll2 = function() {
    clearInterval(scrT);
    scrT = null;
    const b = $("#scr");
    if (b) b.textContent = "\u25B6 Autoscroll";
    const s = $("#stScroll");
    if (s) s.textContent = "\u25B6 Scroll";
  }, startScroll2 = function(el, btn) {
    scrT = setInterval(() => {
      const sp = +(S.view.spd || 3);
      if (el === window) scrollBy(0, sp * 0.6);
      else el.scrollTop += sp * 0.6;
    }, 50);
    btn.textContent = "\u275A\u275A Pausa";
  }, songDialog2 = function(sg) {
    const d = $("#dlg"), isNew = !sg;
    sg = sg || { title: "", artist: "", key: "", capo: 0, bpm: null, ver: "", chart: "" };
    d.innerHTML = '<form method="dialog" id="sf" class="grid" style="gap:12px"><h3>'.concat(isNew ? "A\xF1adir tema" : "Editar tema", '</h3>\n<label class="f">T\xEDtulo (idioma original)<input type="text" name="title" required value="').concat(esc(sg.title), '"></label>\n<label class="f">Artista / versi\xF3n<input type="text" name="artist" required value="').concat(esc(sg.artist), '"></label>\n<div class="row"><label class="f">Tono original<input type="text" name="key" value="').concat(esc(sg.key), '" style="width:96px"></label><label class="f">Capo<input type="number" name="capo" min="0" max="11" value="').concat(sg.capo || 0, '" style="width:84px"></label><label class="f">BPM<input type="number" name="bpm" min="30" max="260" value="').concat(sg.bpm || "", '" style="width:96px"></label></div>\n<label class="f">Nota de versi\xF3n<input type="text" name="ver" value="').concat(esc(sg.ver), '"></label>\n<label class="f">Borrador de acordes (ChordPro: {Estrofa}, [Am] sobre la letra, o | Am . C . |)<textarea name="chart" style="min-height:200px">').concat(esc(sg.chart), '</textarea></label>\n<div class="row" style="justify-content:flex-end"><button class="btn" value="cancel" formnovalidate>Cancelar</button><button class="btn pri" value="ok">Guardar</button></div></form>');
    d.showModal();
    d.querySelector("#sf").onsubmit = (e) => {
      if (e.submitter && e.submitter.value === "cancel") return;
      const o = Object.fromEntries(new FormData(e.target));
      const data = { title: o.title.trim(), artist: o.artist.trim(), key: o.key.trim(), capo: +o.capo || 0, bpm: +o.bpm || null, ver: o.ver, chart: o.chart };
      if (!data.key) data.key = keyGuess(data.chart);
      if (isNew) {
        const dup = S.songs.find((s) => slug(s.title) === slug(data.title) && slug(s.artist) === slug(data.artist));
        if (dup) {
          Object.assign(dup, data);
        } else {
          let id = slug(data.title), n = 2;
          while (song(id)) id = slug(data.title) + "-" + n++;
          S.songs.push(__spreadProps(__spreadValues({ id }, data), { group: "actual" }));
          S.setlist.push(id);
        }
      } else Object.assign(sg, data);
      save();
      rerender();
    };
  }, setLocal2 = function(id, txt) {
    S.local[id] = txt;
    S.localCapo = S.localCapo || {};
    S.localCapo[id] = capoOf(txt);
    S.view.src = S.view.src || {};
    S.view.src[id] = "local";
  }, importBundle2 = function(t) {
    const o = JSON.parse(t);
    if (o.type !== "primates-letras" || !o.songs) throw 0;
    let n = 0;
    S.view.src = S.view.src || {};
    for (const [id, txt] of Object.entries(o.songs)) {
      if (song(id) && typeof txt === "string") {
        setLocal2(id, txt);
        n++;
      }
    }
    save();
    return n;
  }, importDialog2 = function(sg) {
    const d = $("#dlg");
    d.innerHTML = '<form method="dialog" id="if" class="grid" style="gap:12px"><h3>Importar letra y acordes \xB7 '.concat(esc(sg.title), '</h3>\n<p class="small mut" style="margin:0">Suelta el PDF de Cifra Club que ten\xE9is en la carpeta SGT PRIMATES (o el paquete letras-primates.json con todas), o pega la cifra en texto (acordes en la l\xEDnea de encima de la letra). Se guarda solo en este navegador.</p>\n<div class="drop" id="idrop"><label class="btn pri">Elegir PDF o .txt<input type="file" id="ifile" accept=".pdf,.txt,.json,application/pdf,text/plain,application/json" hidden></label><p class="small mut" style="margin:10px 0 0">o arr\xE1stralo aqu\xED</p></div>\n<label class="f">Texto (pod\xE9is retocarlo antes de guardar)<textarea name="t" id="it" style="min-height:240px" placeholder="        G             C&#10;Well my temperature\'s rising"></textarea></label>\n<span id="imsg" class="small mut" aria-live="polite"></span>\n<div class="row" style="justify-content:flex-end"><button class="btn" value="cancel" formnovalidate>Cancelar</button><button class="btn pri" value="ok">Convertir y guardar</button></div></form>');
    d.showModal();
    const ta = $("#it"), msg = (t) => $("#imsg").textContent = t;
    const take = async (f) => {
      if (!f) return;
      try {
        if (/\.json$/i.test(f.name)) {
          const n = importBundle2(await f.text());
          d.close();
          rerender();
          toast2(n + " canciones con letra importadas");
          return;
        }
        if (/pdf$/i.test(f.type) || /\.pdf$/i.test(f.name)) {
          msg("Leyendo el PDF\u2026");
          ta.value = await pdfToChordPro(await f.arrayBuffer());
          ta.dataset.cp = "1";
          msg("Listo. Revisa y guarda.");
        } else {
          ta.value = await f.text();
          delete ta.dataset.cp;
          msg("Texto cargado.");
        }
      } catch (e) {
        msg("No he podido leer ese archivo. Prueba a pegar el texto.");
      }
    };
    $("#ifile").onchange = (e) => take(e.target.files[0]);
    const dz = $("#idrop");
    dz.ondragover = (e) => {
      e.preventDefault();
      dz.classList.add("hot");
    };
    dz.ondragleave = () => dz.classList.remove("hot");
    dz.ondrop = (e) => {
      e.preventDefault();
      dz.classList.remove("hot");
      take(e.dataTransfer.files[0]);
    };
    ta.oninput = () => delete ta.dataset.cp;
    $("#if").onsubmit = (e) => {
      if (e.submitter && e.submitter.value === "cancel") return;
      const t = ta.value.trim();
      if (!t) {
        e.preventDefault();
        msg("No hay texto.");
        return;
      }
      const cp = ta.dataset.cp || /\[[A-G][^\]]*\]/.test(t) ? t : textToChordPro(t);
      const km = cp.match(/^#\s*Tono\s*:?\s*([A-G][#b]?m?)/mi);
      if (!sg.key) sg.key = km ? km[1] : keyGuess(cp);
      setLocal2(sg.id, cp);
      save();
      rerender();
      toast2("Letra y acordes guardados en este navegador");
    };
  }, noteEditor2 = function(sg, k, i) {
    const key = sg.id + ":" + k, cur = (S.notes[key] || {})[i] || { t: "", imp: false }, d = $("#dlg");
    d.innerHTML = '<form method="dialog" id="nf" class="grid" style="gap:12px"><h3>Nota en esta l\xEDnea</h3>\n<label class="f">Arreglo, aviso o cambio importante<textarea name="t" style="min-height:100px;font-family:inherit;font-size:16px" placeholder="Ej.: aqu\xED entra el \xF3rgano \xB7 corte seco en el 4 \xB7 \xC1lex dobla la voz">'.concat(esc(cur.t), '</textarea></label>\n<label class="row" style="gap:8px;font-size:15px"><input type="checkbox" name="imp" ').concat(cur.imp ? "checked" : "", ' style="width:20px;height:20px;accent-color:var(--warn)"> Marcar como cambio importante</label>\n<div class="row" style="justify-content:flex-end"><button class="btn" value="cancel" formnovalidate>Cancelar</button><button class="btn pri" value="ok">Guardar nota</button></div></form>');
    d.showModal();
    d.querySelector("textarea").focus();
    $("#nf").onsubmit = (e) => {
      if (e.submitter && e.submitter.value === "cancel") return;
      const o = Object.fromEntries(new FormData(e.target));
      S.notes[key] = S.notes[key] || {};
      if (o.t.trim()) S.notes[key][i] = { t: o.t.trim(), imp: !!o.imp, at: Date.now() };
      else delete S.notes[key][i];
      save();
      rerender();
    };
  }, stageList2 = function() {
    const l = S.setlist.filter((id) => song(id));
    return l.includes(stId) ? l : [stId, ...l];
  }, drawStage2 = function() {
    const sg = song(stId), l = stageList2(), i = l.indexOf(stId), c = ctx2(sg), r = renderChart2(sg, c, { stage: 1 });
    $("#stTtl").innerHTML = "".concat(esc(sg.title), " <small>").concat(esc(sg.artist), " \xB7 ").concat(i + 1, "/").concat(l.length).concat(sg.key ? " \xB7 suena en " + esc(c.soundKey) : "").concat(c.capo ? " \xB7 capo " + c.capo : "", "</small>");
    $("#stLy").textContent = S.prefs.stLy ? "Acordes" : "Letra";
    $("#stage").classList.toggle("lyr", !!S.prefs.stLy);
    if (S.prefs.stLy) {
      $("#stBody").scrollTop = 0;
      lyDraw(sg);
      return;
    }
    $("#stBody").innerHTML = r ? '<div class="sheet'.concat(S.view.only ? " chords-only" : "", '" style="--fs:').concat(S.prefs.fs + 8, 'px">').concat(r.html, "</div>") : '<p style="font-size:22px">Sin cifrado todav\xEDa.</p>';
    $("#stBody").scrollTop = 0;
  }, openStage2 = function(id) {
    stId = id;
    stopScroll2();
    $("#stage").classList.add("on");
    $("#stage").setAttribute("aria-hidden", "false");
    drawStage2();
    try {
      document.documentElement.requestFullscreen && document.documentElement.requestFullscreen().catch(() => {
      });
    } catch (e) {
    }
    try {
      navigator.wakeLock && navigator.wakeLock.request("screen").then((w) => wake = w).catch(() => {
      });
    } catch (e) {
    }
    $("#stX").focus();
  }, closeStage2 = function() {
    stopScroll2();
    $("#stage").classList.remove("on");
    $("#stage").setAttribute("aria-hidden", "true");
    try {
      document.fullscreenElement && document.exitFullscreen();
    } catch (e) {
    }
    try {
      wake && wake.release();
    } catch (e) {
    }
    wake = null;
    rerender();
  }, labDialog2 = function(l) {
    const d = $("#dlg"), isNew = !l;
    l = l || { title: "", type: "Tema nuevo", status: "Idea", songs: "", notes: "", by: cxMe() };
    d.innerHTML = '<form method="dialog" id="lf" class="grid" style="gap:12px"><h3>'.concat(isNew ? "Tema para tocar" : "Editar tema para tocar", '</h3>\n<label class="f">T\xEDtulo<input type="text" name="title" required value="').concat(esc(l.title), '"></label>\n<div class="row"><label class="f">Tipo <select name="type">').concat(["Tema nuevo", "Medley", "Arreglo", "Intro / transici\xF3n"].map((o) => "<option ".concat(l.type === o ? "selected" : "", ">").concat(o, "</option>")).join(""), '</select></label>\n<label class="f">Estado <select name="status">').concat(Object.entries(NX_ST).map(([k, o]) => '<option value="'.concat(k, '" ').concat(nxSt(l) === k ? "selected" : "", ">").concat(o, "</option>")).join(""), '</select></label></div>\n<label class="f">Propone <select name="by"><option value="">\u2014</option>').concat(MEMBERS.map((m) => '<option value="'.concat(m.id, '" ').concat(l.by === m.id ? "selected" : "", ">").concat(esc(m.name), "</option>")).join(""), '</select></label>\n<label class="f">Canciones (separadas por ; en orden)<input type="text" name="songs" value="').concat(esc(l.songs), '" placeholder="Ej.: Get Back; Come Together"></label>\n<label class="f">Notas (tono, enlaces, qui\xE9n lo propone\u2026)<textarea name="notes" style="font-family:inherit;font-size:16px">').concat(esc(l.notes), '</textarea></label>\n<div class="row" style="justify-content:space-between">').concat(isNew ? "<span></span>" : '<button class="btn" value="del" formnovalidate>Borrar</button>', '<div class="row"><button class="btn" value="cancel" formnovalidate>Cancelar</button><button class="btn pri" value="ok">Guardar</button></div></div></form>');
    d.showModal();
    d.querySelector("#lf").onsubmit = (e) => {
      const v = e.submitter && e.submitter.value;
      if (v === "cancel") return;
      if (v === "del") {
        S.lab = S.lab.filter((x) => x !== l);
        save();
        rerender();
        return;
      }
      const o = Object.fromEntries(new FormData(e.target));
      if (isNew) S.lab.push(__spreadValues({ id: "l" + Date.now() }, o));
      else Object.assign(l, o);
      save();
      rerender();
    };
  }, fxMap2 = function(id) {
    var _a2;
    if ((_a2 = S.maps) == null ? void 0 : _a2[id]) return S.maps[id];
    const s = FX_SEED[id];
    if (!s) return null;
    return { key: s.key, secs: s.secs.map(([type, label, pat, note], i) => ({ id: "s" + i, type, label, pat, note, bars: "", rep: "", dyn: "", cue: "", ok: false })) };
  }, fxCtx2 = function(sg, m) {
    var _a2, _b2, _c;
    const k = parseCh(m.key || sg.key || "C") || { r: 0, q: "" }, minor = /^m(?!aj)/.test(k.q);
    const t = trOf(sg), capo = (_c = (_b2 = (_a2 = S.view.capo) == null ? void 0 : _a2[sg.id]) != null ? _b2 : sg.capo) != null ? _c : 0, shift = t - capo, kr = (k.r + shift + 120) % 12;
    const kk = m.key || sg.key;
    const flats = S.prefs.acc === "b" ? true : S.prefs.acc === "#" ? false : flatKey(kr, minor, kk);
    const sf = S.prefs.acc === "b" || S.prefs.acc === "auto" && flatKey((k.r + t + 120) % 12, minor, kk);
    return { k, minor, t, capo, shift, flats, orig: nm2(k.r, flatKey(k.r, minor, kk)) + (minor ? "m" : ""), sound: nm2((k.r + t + 120) % 12, sf) + (minor ? "m" : ""), shapes: nm2(kr, flats) + (minor ? "m" : "") };
  }, fxRoman2 = function(p, k) {
    if (p.nc) return "";
    const d = FX_DEG[(p.r - k.r + 12) % 12], mi = /^m(?!aj)/.test(p.q), dim = /dim|°|m7b5|ø/.test(p.q);
    return (mi || dim ? d.toLowerCase() : d) + (dim ? "\xB0" : "") + (/maj7|7M/.test(p.q) ? "maj7" : /7/.test(p.q) ? "7" : "");
  }, fxVocab2 = function(id) {
    const fam = /* @__PURE__ */ new Set(), roots = /* @__PURE__ */ new Set(), src = [];
    (REF[id] || []).forEach((x) => {
      const off = (x.sh && x.capo ? x.capo : 0) + (x.up || 0);
      if (x.v.length) src.push("Cifra Club");
      x.v.forEach((v) => {
        const p = parseCh(v.replace(/7M/, "maj7").replace(/\(.*\)/, ""));
        if (p && !p.nc) {
          const q = { r: (p.r + off) % 12, q: p.q };
          fam.add(fxFam(q));
          roots.add(q.r);
        }
      });
    });
    const cf = FX_CF[id];
    if (cf) {
      src.push("Chordify");
      cf.ch.forEach((v) => {
        const p = parseCh(v);
        if (p) {
          fam.add(fxFam(p));
          roots.add(p.r);
        }
      });
    }
    return { fam, roots, src: [...new Set(src)] };
  }, fxChords2 = function(s, sg, c, voc) {
    const toks = (s.pat || "").trim().split(/\s+/).filter(Boolean);
    if (!toks.length) return '<div class="fx-chords"><span class="fx-empty">Sin acordes en esta parte</span></div>';
    return '<div class="fx-chords">'.concat(toks.map((t) => {
      if (t === "|") return '<span class="fx-sep">|</span>';
      const p = parseCh(t);
      if (!p) return '<span class="fx-ch"><b>'.concat(esc(t), "</b><small>?</small></span>");
      const miss = voc.src.length && !p.nc && !fxIn(voc, p);
      return '<span class="fx-ch'.concat(miss ? " miss" : "", '" ').concat(miss ? 'title="Este acorde no aparece en las fuentes consultadas"' : "", "><b>").concat(esc(chName2(p, c)), "</b><small>").concat(esc(fxRoman2(p, c.k)), "</small></span>");
    }).join(""), "</div>");
  }, fxCheck2 = function(s, voc) {
    const toks = (s.pat || "").trim().split(/\s+/).filter(Boolean).map(parseCh).filter((p) => p && !p.nc);
    if (!toks.length) return "";
    const miss = toks.filter((p) => !fxIn(voc, p));
    const own = s.ok ? ' <span class="fx-badge ok">Confirmado por la banda</span>' : "";
    if (!voc.src.length) return '<span class="fx-badge pend">An\xE1lisis propio: comprobar en el ensayo</span>' + own;
    return (miss.length ? '<span class="fx-badge pend">Revisar: no est\xE1 en las fuentes</span>' : '<span class="fx-badge ok">\u2713 '.concat(esc(voc.src.join(" + ")), "</span>")) + (s.ok ? ' <span class="fx-badge ok">Confirmado por la banda</span>' : "");
  }, fxMus2 = function(sg, s) {
    var _a2, _b2;
    const mx = ((_b2 = (_a2 = S.studio[sg.id]) == null ? void 0 : _a2.mx) == null ? void 0 : _b2[s.label]) || {};
    const l = MEMBERS.filter((m) => (mx[m.id] || "").trim());
    return l.length ? '<div class="fx-mus">'.concat(l.map((m) => "<span>".concat(mav(m), "<b>").concat(esc(m.name), "</b> ").concat(esc(mx[m.id]), "</span>")).join(""), "</div>") : "";
  }, fxCard2 = function(sg, s, c, voc, stage) {
    const [tn, col] = FX_TYPES[s.type] || FX_TYPES.inst;
    return '<article class="fx-sec" style="--c:'.concat(col, '" data-fxs="').concat(esc(s.id), '"><div class="t"><span>').concat(esc(s.label), "</span><i>").concat(esc(tn), "</i></div>\n  ").concat(fxChords2(s, sg, c, voc), "\n  ").concat(s.bars || s.rep || s.dyn || s.cue ? '<dl class="fx-dl">'.concat([["Compases", s.bars], ["Repeticiones", s.rep], ["Din\xE1mica", s.dyn], ["Entradas y cortes", s.cue]].map(([k, v]) => v ? "<dt>".concat(k, "</dt>").concat(fxDD(v)) : "").join(""), "</dl>") : "", "\n  ").concat(s.note ? '<p class="fx-note">'.concat(esc(sinDuda(s.note)), "</p>") : "", "\n  ").concat(fxMus2(sg, s), "\n  ").concat(stage ? "" : "<div>".concat(fxCheck2(s, voc), "</div>"), "</article>");
  }, fxEditCard2 = function(s, i, n) {
    const opt = Object.entries(FX_TYPES).map(([k, [l]]) => '<option value="'.concat(k, '" ').concat(s.type === k ? "selected" : "", ">").concat(l, "</option>")).join("");
    const f = (k, l, ph) => "<label>".concat(l, '<input data-fxe="').concat(k, '" data-i="').concat(i, '" value="').concat(esc(s[k] || ""), '" placeholder="').concat(esc(ph || ""), '"></label>');
    return '<article class="fx-sec" style="--c:'.concat((FX_TYPES[s.type] || FX_TYPES.inst)[1], '"><div class="ed">\n  <label>Secci\xF3n<select data-fxe="type" data-i="').concat(i, '">').concat(opt, "</select></label>").concat(f("label", "Nombre"), "\n  ").concat(f("pat", "Acordes (en tono original, separados por espacios)", "Ej.: Dm Bb C"), "\n  ").concat(f("bars", "Compases", "Solo si est\xE1 comprobado")).concat(f("rep", "Repeticiones", "Ej.: x2"), "\n  ").concat(f("dyn", "Din\xE1mica", "Ej.: suave \xB7 crescendo \xB7 f")).concat(f("cue", "Entradas, salidas, silencios y solos", "Ej.: entra el bajo \xB7 corte en seco"), '\n  <label>An\xE1lisis o nota<textarea data-fxe="note" data-i="').concat(i, '">').concat(esc(s.note || ""), '</textarea></label>\n  <label style="display:flex;gap:6px;align-items:center;color:var(--ink)"><input type="checkbox" data-fxe="ok" data-i="').concat(i, '" ').concat(s.ok ? "checked" : "", ' style="width:auto"> Confirmado por la banda</label>\n  <div class="mv"><button class="btn" data-fxmv="-1" data-i="').concat(i, '" ').concat(i ? "" : "disabled", '>\u2190</button><button class="btn" data-fxmv="1" data-i="').concat(i, '" ').concat(i < n - 1 ? "" : "disabled", '>\u2192</button><button class="btn" data-fxdel="').concat(i, '">Quitar</button></div></div></article>');
  }, fxMapPanel2 = function(sg) {
    var _a2;
    const m = fxMap2(sg.id), c = fxCtx2(sg, m), voc = fxVocab2(sg.id), R = (REF[sg.id] || [])[0] || {}, st = S.studio[sg.id] || {}, inst = S.view.inst || "guitar", ed = !!S.view.medit;
    const used = /* @__PURE__ */ new Map();
    m.secs.forEach((s) => (s.pat || "").split(/\s+/).forEach((t) => {
      const p = parseCh(t);
      if (p && !p.nc) {
        const n = chName2(p, c);
        used.set(n, { r: ((p.r + c.shift) % 12 + 12) % 12, q: p.q, b: p.b == null ? null : ((p.b + c.shift) % 12 + 12) % 12 });
      }
    }));
    return '<div class="fx-keys">\n   <div><b>Tonalidad original</b><span>'.concat(esc(c.orig), "</span><small>Grabaci\xF3n de referencia</small></div>\n   <div><b>Tonalidad de ensayo</b><span>").concat(esc(st.tono || c.sound), "</span><small>").concat(st.tono ? "Fijada en Arreglo" : c.t ? "Por la transposici\xF3n guardada" : "La original; c\xE1mbiala con \u2212\xBD y +\xBD", "</small></div>\n   <div><b>Capo de la banda</b><span>").concat(c.capo || "Sin capo", "</span><small>").concat(c.capo ? "Formas en " + esc(c.shapes) : "Se cambia aqu\xED abajo", '</small></div>\n   <div><b>Afinaci\xF3n</b><span style="font-size:16px">').concat(R.tun && R.tun !== "standard" ? esc(R.tun) : "Est\xE1ndar", "</span><small>").concat(R.tun ? "Seg\xFAn la cifra publicada" : "La habitual").concat(R.sh ? " \xB7 formas " + esc(R.sh) + (R.capo ? " con capo " + R.capo : "") : "", '</small></div>\n  </div>\n  <div class="tools" role="toolbar" aria-label="Herramientas del mapa">\n   <div class="grp"><span class="lbl">Tono</span><button class="btn" data-fxt="-1" aria-label="Bajar medio tono">\u2212\xBD</button><span class="val">').concat(c.t > 0 ? "+" : "").concat(c.t, '</span><button class="btn" data-fxt="1" aria-label="Subir medio tono">+\xBD</button><button class="btn" data-fxt="0" title="Volver al tono guardado">\u21BA</button></div>\n   <div class="grp"><span class="lbl">Capo</span><button class="btn" data-fxc="-1" aria-label="Capo abajo">\u2212</button><span class="val">').concat(c.capo, '</span><button class="btn" data-fxc="1" aria-label="Capo arriba">+</button></div>\n   <div class="seg2"><button class="btn ').concat(S.prefs.notation === "en" ? "on" : "", '" data-fxn="en">C D E</button><button class="btn ').concat(S.prefs.notation === "lat" ? "on" : "", '" data-fxn="lat">Do Re Mi</button></div>\n   <div class="seg2"><button class="btn ').concat(inst === "guitar" ? "on" : "", '" data-fxi="guitar">Guitarra</button><button class="btn ').concat(inst === "piano" ? "on" : "", '" data-fxi="piano">Teclado</button></div>\n   <div class="grp"><button class="btn ').concat(ed ? "on" : "", '" id="fxEdit">').concat(ed ? "\u2713 Terminar edici\xF3n" : "\u270E Editar mapa", '</button><button class="btn" id="fxStageBtn">Mapa en grande</button></div>\n  </div>\n  ').concat(ed ? '<p class="small" style="margin:12px 0 0">Escribe los acordes en el tono original: la transposici\xF3n se aplica sola. Rellena compases, repeticiones y din\xE1mica solo cuando la banda los haya decidido. Se guarda al escribir.</p>' : "", '\n  <div class="fx-map" id="fxMap">').concat(ed ? m.secs.map((s, i) => fxEditCard2(s, i, m.secs.length)).join("") + '<article class="fx-sec" style="--c:#8e8e93;justify-content:center;align-items:center"><button class="btn pri" id="fxAdd">\uFF0B A\xF1adir secci\xF3n</button>'.concat(((_a2 = S.maps) == null ? void 0 : _a2[sg.id]) ? '<button class="btn" id="fxReset" style="margin-top:8px">Volver al mapa inicial</button>' : "", "</article>") : m.secs.map((s) => fxCard2(sg, s, c, voc)).join(""), '</div>\n  <div class="fx-legend">').concat(Object.values(FX_TYPES).map(([l, col]) => '<span style="--c:'.concat(col, '">').concat(l, "</span>")).join(""), '</div>\n  <div class="diag">').concat([...used].map(([n, p]) => diagram2(p, n, inst)).join(""), '</div>\n  <p class="small mut" style="margin-top:12px">An\xE1lisis arm\xF3nico resumido y propio, sin letra ni tablatura. Los acordes se contrastan con ').concat(voc.src.length ? esc(voc.src.join(" y ")) : "las fuentes", ": los subrayados en naranja no aparecen all\xED y conviene revisarlos. Compases, repeticiones, din\xE1mica y entradas aparecen cuando la banda los escribe en \xABEditar mapa\xBB. Los n\xFAmeros romanos indican la funci\xF3n de cada acorde en la tonalidad.</p>");
  }, fxCfUrl2 = function(id) {
    var _a2;
    const o = (_a2 = S.chordify) == null ? void 0 : _a2[id];
    const cf = FX_CF[id];
    return { page: (o == null ? void 0 : o.page) || (cf ? "https://chordify.net/chords/" + cf.p : null) || ((o == null ? void 0 : o.embed) || null), embed: (o == null ? void 0 : o.embed) || (cf ? "https://chordify.net/embed/" + cf.p : null), own: !!(o == null ? void 0 : o.embed) };
  }, fxPlayPanel2 = function(sg) {
    const cf = FX_CF[sg.id], u = fxCfUrl2(sg.id), q = encodeURIComponent(sg.artist + " " + sg.title);
    if (!u.page) return '<div class="card"><h3 style="margin-top:0">Chordify: versi\xF3n por elegir</h3><p class="small">Para este tema a\xFAn no hay una versi\xF3n de Chordify comprobada. B\xFAscala, elige la grabaci\xF3n original y pega aqu\xED su c\xF3digo de inserci\xF3n oficial (\xAB\u2026\xBB \u2192 <b>Embed</b>). Solo se aceptan direcciones de chordify.net.</p>\n   <a class="btn pri" href="https://chordify.net/search/'.concat(q, '" target="_blank" rel="noopener noreferrer">Buscar \xAB').concat(esc(sg.title), '\xBB en Chordify \u2197</a>\n   <textarea id="fxEmbed" rows="3" style="width:100%;margin-top:12px" placeholder="&lt;iframe src=&quot;https://chordify.net/\u2026&quot;&gt;&lt;/iframe&gt;"></textarea>\n   <div class="row" style="margin-top:8px;gap:6px"><button class="btn pri" id="fxEmbedOk">Guardar c\xF3digo</button></div></div>');
    return '<div class="row" style="justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px">\n   <div><b>Chordify</b> <span class="fx-badge '.concat((cf == null ? void 0 : cf.st) === "ok" ? "ok" : "pend", '">').concat((cf == null ? void 0 : cf.st) === "ok" ? "Versi\xF3n comprobada" : "Comprobar la versi\xF3n", '</span><div class="small mut">').concat(esc((cf == null ? void 0 : cf.ver) || ""), '</div></div>\n   <div class="row" style="gap:6px"><button class="btn" id="fxFs">\u2922 Pantalla completa</button><a class="btn pri" href="').concat(esc(u.page), '" target="_blank" rel="noopener noreferrer">Abrir en Chordify \u2197</a></div></div>\n  <div class="fx-player').concat(CAN_EMBED ? "" : " nofr", '" id="fxPlayer"><div class="fb"><b>Reproductor de Chordify</b><span class="small mut" style="max-width:44ch">Si no aparece aqu\xED, este navegador o la p\xE1gina donde est\xE1 alojado el site no permite insertar reproductores de otras webs. \xC1brelo directamente en Chordify.</span><a class="btn pri" href="').concat(esc(u.page), '" target="_blank" rel="noopener noreferrer">Abrir \xAB').concat(esc(sg.title), "\xBB en Chordify \u2197</a></div>\n   ").concat(CAN_EMBED ? '<iframe src="'.concat(esc(u.embed), '" title="Chordify: ').concat(esc(sg.title), " de ").concat(esc(sg.artist), '" loading="lazy" allow="autoplay; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>') : "", '</div>\n  <div class="fx-feat">\n   <div><b>Acordes sincronizados</b>S\xED, en la p\xE1gina p\xFAblica (reproducci\xF3n con el audio original).</div>\n   <div><b>Diagramas de guitarra y piano</b>S\xED, seg\xFAn la p\xE1gina p\xFAblica del tema. Dentro del reproductor insertado: por comprobar.</div>\n   <div><b>Cuadr\xEDcula arm\xF3nica</b>No figura en la p\xE1gina p\xFAblica; por comprobar dentro del reproductor.</div>\n   <div><b>Datos de Chordify</b>Tono ').concat(esc((cf == null ? void 0 : cf.k) || "\u2014"), " \xB7 ").concat((cf == null ? void 0 : cf.bpm) || "\u2014", " BPM \xB7 ").concat(esc(((cf == null ? void 0 : cf.ch) || []).join(", ")), "</div>\n  </div>\n  ").concat((cf == null ? void 0 : cf.alt) ? '<p class="small mut">'.concat(esc(cf.alt), "</p>") : "", '\n  <details class="card" style="margin-top:8px"><summary style="cursor:pointer;font-weight:600">C\xF3digo de inserci\xF3n oficial</summary>\n   <p class="small">En Chordify, abre el tema, pulsa el men\xFA \xAB\u2026\xBB y elige <b>Embed</b>. Pega aqu\xED el c\xF3digo que te da: solo se acepta si apunta a chordify.net. ').concat(u.own ? "<b>Usando el c\xF3digo pegado.</b>" : "Ahora se usa la ruta de inserci\xF3n del propio Chordify para este tema.", '</p>\n   <textarea id="fxEmbed" rows="3" style="width:100%" placeholder="&lt;iframe src=&quot;https://chordify.net/\u2026&quot;&gt;&lt;/iframe&gt;"></textarea>\n   <div class="row" style="margin-top:8px;gap:6px"><button class="btn pri" id="fxEmbedOk">Guardar c\xF3digo</button>').concat(u.own ? '<button class="btn" id="fxEmbedDel">Quitar c\xF3digo pegado</button>' : "", "</div></details>");
  }, fxLetraCard2 = function(sg) {
    const R = (REF[sg.id] || [])[0], L = links2(sg), cf = FX_CF[sg.id], u = fxCfUrl2(sg.id), q = encodeURIComponent(sg.artist + " " + sg.title);
    const pick = (p) => R == null ? void 0 : R.s.find((s) => s.p === p);
    const cc = pick("Cifra Club"), lc = pick("LaCuerda");
    const items = [
      ["Cifra Club", (cc == null ? void 0 : cc.u) || L.cc, (cc == null ? void 0 : cc.st) || "unv", "Letra con acordes"],
      ["LaCuerda", (lc == null ? void 0 : lc.u) || L.lc, (lc == null ? void 0 : lc.st) || "unv", "Letra con acordes"],
      ["Ultimate Guitar", L.ug, "search", "Letra con acordes y tablaturas"],
      ["Musixmatch", "https://www.musixmatch.com/search?query=" + q, "search", "Letra con licencia"],
      ["Spotify", spLink(sg), spOf(sg) ? "ok" : "search", "Escuchar la grabaci\xF3n"],
      ...u.page ? [["Chordify", u.page, (cf == null ? void 0 : cf.st) || "unv", (cf == null ? void 0 : cf.lyr) ? "Acordes y letra sincronizados" : "Acordes sincronizados \xB7 letra no comprobada"]] : []
    ];
    return '<div class="card" style="margin-bottom:16px"><h3 style="margin-top:0">Letra y referencias</h3>\n  <p class="small mut" style="margin:0">\xABLetra y acordes\xBB la busca en LRCLIB, una base abierta que escriben sus usuarios, y la guarda solo en este dispositivo. Tambi\xE9n pod\xE9is abrirla en estos sitios:</p>\n  <div class="fx-src">'.concat(items.map(([p, url, st, d]) => {
      var _a2, _b2;
      return '<a href="'.concat(esc(url), '" target="_blank" rel="noopener noreferrer"><b>').concat(esc(p), ' \u2197</b><span class="small mut">').concat(esc(d), '</span><span><span class="fx-badge ').concat(((_a2 = FX_LST[st]) == null ? void 0 : _a2[1]) || "", '">').concat(esc(((_b2 = FX_LST[st]) == null ? void 0 : _b2[0]) || st), "</span></span></a>");
    }).join(""), '</div>\n  <p class="small mut" style="margin:0">\xABComprobado\xBB = el enlace lleva al artista, el t\xEDtulo y la versi\xF3n correctos. Las b\xFAsquedas abren la lista de resultados para elegir la versi\xF3n buena.</p></div>');
  }, fxArrPanel2 = function(sg) {
    const m = fxMap2(sg.id), st = S.studio[sg.id] || {}, mx = st.mx || {};
    const rows = [.../* @__PURE__ */ new Set([...m.secs.map((s) => s.label), ...Object.keys(mx)])];
    const ph = { tono: sg.key ? sg.tr ? nm2(parseCh(sg.key).r + sg.tr, false) : sg.key : "", bpm: String(tempoOf(sg) || "") };
    return '<p class="small mut" style="margin:0 0 14px">Lo que decid\xEDs para este tema. Se guarda al escribir y lo ve toda la banda.</p>\n  <div class="grid g3" style="margin-bottom:16px"><label class="f">Estado <select data-k="estado">'.concat(["Por empezar", "Sac\xE1ndolo", "Casi", "Listo para directo"].map((o) => "<option ".concat(st.estado === o ? "selected" : "", ">").concat(o, "</option>")).join(""), "</select></label>\n  ").concat([["voz", "Voz principal"], ["coros", "Coros"], ["solo", "Solo(s)"], ["inicio", "Qui\xE9n cuenta / arranca"], ["bpm", "BPM de ensayo"], ["tono", "Tono de la banda"]].map(([k, l]) => '<label class="f">'.concat(l, '<input type="text" data-k="').concat(k, '" value="').concat(esc(st[k] || ""), '" placeholder="').concat(esc(ph[k] || "Escr\xEDbelo aqu\xED"), '"></label>')).join(""), '</div>\n  <div class="card"><h3 style="margin-top:0">Qui\xE9n toca qu\xE9 en cada secci\xF3n</h3>\n  <div class="scroll"><table class="mx fx-mx"><thead><tr><th>Secci\xF3n</th>').concat(MEMBERS.map((mb) => '<th title="'.concat(esc(mb.role), '">').concat(mnm(mb), "</th>")).join(""), "</tr></thead>\n  <tbody>").concat(rows.map((sec) => "<tr><th>".concat(esc(sec), "</th>").concat(MEMBERS.map((mb) => {
      var _a2;
      return '<td><input type="text" data-fxsec="'.concat(esc(sec), '" data-fxm="').concat(mb.id, '" value="').concat(esc(((_a2 = mx[sec]) == null ? void 0 : _a2[mb.id]) || ""), '" aria-label="').concat(esc(sec), " \xB7 ").concat(esc(mb.name), '" placeholder="\u2014"></td>');
    }).join(""), "</tr>")).join(""), '</tbody></table></div>\n  <p class="small mut" style="margin-bottom:0">Lo que escribas aqu\xED aparece tambi\xE9n en las tarjetas del mapa. Vac\xEDo significa sin decidir.</p></div>\n  <div class="grid g2" style="margin-top:16px"><label class="f">Sonidos de Jimmy (CK61: Live Set, capas, split, efectos)<textarea data-k="ck61" placeholder="Ej.: Live Set y capa por confirmar en ensayo">').concat(esc(st.ck61 || ""), '</textarea></label>\n  <label class="f">Notas de ensayo<textarea data-k="notas" placeholder="Cortes, finales, entradas, cosas a repasar\u2026">').concat(esc(st.notas || ""), "</textarea></label></div>");
  }, fxStageDraw2 = function() {
    const sg = song(fxStId), m = fxMap2(fxStId), c = fxCtx2(sg, m), voc = fxVocab2(fxStId), d = $("#fxStage");
    d.innerHTML = '<div class="bar"><div class="ttl">'.concat(esc(sg.title), "<small>").concat(esc(sg.artist), " \xB7 suena en ").concat(esc(c.sound)).concat(c.capo ? " \xB7 capo " + c.capo : "", '</small></div>\n  <button data-fxg="-1" aria-label="Secci\xF3n anterior">\u2039</button><button data-fxg="1" aria-label="Secci\xF3n siguiente">\u203A</button>\n  <button data-fxst="-1" aria-label="Bajar medio tono">\u2212\xBD</button><button data-fxst="1" aria-label="Subir medio tono">+\xBD</button>\n  <button id="fxStLy">Letra y acordes</button><button id="fxStClose" style="margin-left:auto">Cerrar</button></div>\n  <div class="fx-map" id="fxStMap">').concat(m.secs.map((s, i) => fxCard2(sg, s, c, voc, true).replace('class="fx-sec"', 'class="fx-sec'.concat(i === fxCur ? " cur" : "", '"'))).join(""), "</div>");
    const el = d.querySelectorAll("#fxStMap .fx-sec")[fxCur];
    el && el.scrollIntoView({ inline: "center", block: "nearest" });
    d.onclick = (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.id === "fxStClose") return fxStageClose2();
      if (b.id === "fxStLy") {
        const id = fxStId;
        fxStageClose2();
        return lyOpen2(id);
      }
      if (b.dataset.fxg) {
        fxCur = Math.max(0, Math.min(m.secs.length - 1, fxCur + +b.dataset.fxg));
        fxStageDraw2();
      }
      if (b.dataset.fxst) {
        S.view.tr = S.view.tr || {};
        let n = trOf(sg) + +b.dataset.fxst;
        if (n > 11) n -= 12;
        if (n < -11) n += 12;
        S.view.tr[sg.id] = n;
        save();
        fxStageDraw2();
      }
    };
  }, fxStageOpen2 = function(id) {
    var _a2, _b2, _c;
    let d = $("#fxStage");
    if (!d) {
      d = document.createElement("div");
      d.id = "fxStage";
      d.setAttribute("role", "dialog");
      d.setAttribute("aria-label", "Mapa en modo escenario");
      document.body.append(d);
    }
    fxStId = id;
    fxCur = 0;
    fxStageDraw2();
    d.classList.add("on");
    try {
      (_b2 = (_a2 = document.documentElement).requestFullscreen) == null ? void 0 : _b2.call(_a2).catch(() => {
      });
    } catch (e) {
    }
    try {
      (_c = navigator.wakeLock) == null ? void 0 : _c.request("screen").then((w) => fxWake = w).catch(() => {
      });
    } catch (e) {
    }
    document.addEventListener("keydown", fxKey2);
  }, fxStageClose2 = function() {
    const d = $("#fxStage");
    d && d.classList.remove("on");
    document.removeEventListener("keydown", fxKey2);
    try {
      document.fullscreenElement && document.exitFullscreen();
    } catch (e) {
    }
    try {
      fxWake && fxWake.release();
    } catch (e) {
    }
    fxWake = null;
    rerender();
  }, fxKey2 = function(e) {
    if (e.key === "Escape") fxStageClose2();
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      const m = fxMap2(fxStId);
      fxCur = Math.max(0, Math.min(m.secs.length - 1, fxCur + (e.key === "ArrowRight" ? 1 : -1)));
      fxStageDraw2();
    }
  }, fxMount2 = function(id) {
    var _a2;
    const sg = song(id) || song(S.setlist[0]) || S.songs[0];
    if (!sg || !fxOn(sg.id)) return;
    const h2 = app.querySelector(".cl > div:last-child > h2");
    if (!h2) return;
    const col = h2.parentElement;
    const keep = [...col.children].slice(0, [...col.children].findIndex((e) => e.classList.contains("meta")) + 1);
    const letra = document.createElement("div");
    letra.className = "fx-panel";
    letra.id = "fxp-letra";
    [...col.children].filter((e) => !keep.includes(e)).forEach((e) => letra.append(e));
    letra.querySelectorAll(":scope > .row").forEach((r) => {
      if (!r.querySelector("button") && r.querySelector("a.pill")) r.remove();
    });
    letra.querySelectorAll(".srcs a").forEach((a) => a.remove());
    const srcs = letra.querySelector(".srcs");
    if (srcs && !srcs.querySelector("button")) srcs.remove();
    else if (srcs) (_a2 = srcs.querySelector(".mut")) == null ? void 0 : _a2.remove();
    letra.insertAdjacentHTML("afterbegin", fxLetraCard2(sg));
    const tabs = [["letra", "Letra"], ["mapa", "Mapa"], ["tocar", "Tocar"], ["arreglo", "Arreglo"], ["practicar", "Practicar"]];
    S.view.ftab = S.view.ftab || {};
    const cur = S.view.ftab[sg.id] || "letra";
    keep[keep.length - 1].insertAdjacentHTML("afterend", '<div class="ly-top">'.concat(lyGo2(sg.id, ' id="lyBtn"'), '<span class="small mut">Modo escenario, a pantalla completa</span></div>'));
    col.insertAdjacentHTML("beforeend", fxSpCard2(sg));
    col.insertAdjacentHTML("beforeend", '<div class="fx-tabs" role="tablist" aria-label="Ficha de la canci\xF3n">'.concat(tabs.map(([k, l]) => '<button role="tab" id="fxt-'.concat(k, '" aria-controls="fxp-').concat(k, '" aria-selected="').concat(k === cur, '" data-fxtab="').concat(k, '">').concat(l, "</button>")).join(""), '</div>\n   <div class="fx-panel" id="fxp-mapa" role="tabpanel" aria-labelledby="fxt-mapa" ').concat(cur === "mapa" ? "" : "hidden", ">").concat(cur === "mapa" ? fxMapPanel2(sg) : "", '</div>\n   <div class="fx-panel" id="fxp-tocar" role="tabpanel" aria-labelledby="fxt-tocar" ').concat(cur === "tocar" ? "" : "hidden", ">").concat(cur === "tocar" ? fxPlayPanel2(sg) : "", "</div>"));
    letra.setAttribute("role", "tabpanel");
    letra.setAttribute("aria-labelledby", "fxt-letra");
    if (cur !== "letra") letra.hidden = true;
    col.append(letra);
    col.insertAdjacentHTML("beforeend", '<div class="fx-panel" id="fxp-arreglo" role="tabpanel" aria-labelledby="fxt-arreglo" '.concat(cur === "arreglo" ? "" : "hidden", ">").concat(cur === "arreglo" ? fxArrPanel2(sg) : "", '</div>\n   <div class="fx-panel" id="fxp-practicar" role="tabpanel" aria-labelledby="fxt-practicar" ').concat(cur === "practicar" ? "" : "hidden", ">").concat(cur === "practicar" ? axPanel2(sg) : "", "</div>"));
    if (cur === "practicar") axBind2(sg);
    col.querySelector(".fx-tabs").onclick = (e) => {
      const b = e.target.closest("[data-fxtab]");
      if (!b) return;
      S.view.ftab[sg.id] = b.dataset.fxtab;
      axStop2();
      save();
      stopScroll2();
      rerender();
      setTimeout(() => {
        var _a3;
        return (_a3 = $("#fxt-" + b.dataset.fxtab)) == null ? void 0 : _a3.focus();
      }, 0);
    };
    col.querySelector(".fx-tabs").onkeydown = (e) => {
      if (!/Arrow(Left|Right)/.test(e.key)) return;
      const i = tabs.findIndex((t) => t[0] === cur), n = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length][0];
      S.view.ftab[sg.id] = n;
      axStop2();
      save();
      rerender();
      setTimeout(() => {
        var _a3;
        return (_a3 = $("#fxt-" + n)) == null ? void 0 : _a3.focus();
      }, 0);
    };
    fxBind2(sg, col);
  }, fxBind2 = function(sg, col) {
    const setV = (k, v) => {
      S.view[k] = S.view[k] || {};
      S.view[k][sg.id] = v;
      save();
      rerender();
    };
    const own = () => {
      S.maps = S.maps || {};
      if (!S.maps[sg.id]) S.maps[sg.id] = fxClone(fxMap2(sg.id));
      return S.maps[sg.id];
    };
    col.querySelectorAll("[data-fxt]").forEach((b) => b.onclick = () => {
      const v = +b.dataset.fxt;
      let n = v === 0 ? sg.tr || 0 : trOf(sg) + v;
      if (n > 11) n -= 12;
      if (n < -11) n += 12;
      setV("tr", n);
    });
    col.querySelectorAll("[data-fxc]").forEach((b) => b.onclick = () => {
      var _a2, _b2, _c;
      const c = ((_c = (_b2 = (_a2 = S.view.capo) == null ? void 0 : _a2[sg.id]) != null ? _b2 : sg.capo) != null ? _c : 0) + +b.dataset.fxc;
      if (c >= 0 && c <= 11) setV("capo", c);
    });
    col.querySelectorAll("[data-fxn]").forEach((b) => b.onclick = () => {
      S.prefs.notation = b.dataset.fxn;
      save();
      rerender();
    });
    col.querySelectorAll("[data-fxi]").forEach((b) => b.onclick = () => {
      S.view.inst = b.dataset.fxi;
      save();
      rerender();
    });
    const e = $("#fxEdit");
    if (e) e.onclick = () => {
      S.view.medit = !S.view.medit;
      save();
      rerender();
    };
    const sb = $("#fxStageBtn");
    if (sb) sb.onclick = () => fxStageOpen2(sg.id);
    col.querySelectorAll("[data-fxe]").forEach((el) => el.addEventListener(el.type === "checkbox" || el.tagName === "SELECT" ? "change" : "input", () => {
      const m = own(), s = m.secs[+el.dataset.i];
      s[el.dataset.fxe] = el.type === "checkbox" ? el.checked : el.value;
      save();
      if (el.tagName === "SELECT") rerender();
    }));
    col.querySelectorAll("[data-fxmv]").forEach((b) => b.onclick = () => {
      const m = own(), i = +b.dataset.i, j = i + +b.dataset.fxmv;
      [m.secs[i], m.secs[j]] = [m.secs[j], m.secs[i]];
      save();
      rerender();
    });
    col.querySelectorAll("[data-fxdel]").forEach((b) => b.onclick = () => {
      const m = own();
      m.secs.splice(+b.dataset.fxdel, 1);
      save();
      rerender();
    });
    const a = $("#fxAdd");
    if (a) a.onclick = () => {
      const m = own();
      m.secs.push({ id: "s" + Date.now(), type: "estrofa", label: "Nueva secci\xF3n", pat: "", note: "", bars: "", rep: "", dyn: "", cue: "", ok: false });
      save();
      rerender();
    };
    const r = $("#fxReset");
    if (r) r.onclick = () => {
      if (S.maps) delete S.maps[sg.id];
      save();
      rerender();
    };
    const fs = $("#fxFs");
    if (fs) fs.onclick = () => {
      const p = $("#fxPlayer");
      if (p.requestFullscreen && !p.classList.contains("fs")) p.requestFullscreen().catch(() => p.classList.toggle("fs"));
      else if (document.fullscreenElement) document.exitFullscreen();
      else p.classList.toggle("fs");
      if (p.classList.contains("fs") && !p.querySelector(".fxx")) {
        p.insertAdjacentHTML("beforeend", '<button class="btn fxx" style="position:absolute;top:12px;right:12px;z-index:3">Cerrar</button>');
        p.querySelector(".fxx").onclick = () => {
          p.classList.remove("fs");
          p.querySelector(".fxx").remove();
        };
      }
    };
    const eo = $("#fxEmbedOk");
    if (eo) eo.onclick = () => {
      const t = $("#fxEmbed").value.trim(), m = t.match(/src=["']([^"']+)["']/i), url = (m ? m[1] : t).trim();
      let ok = false;
      try {
        const u = new URL(url);
        ok = u.protocol === "https:" && /(^|\.)chordify\.net$/.test(u.hostname);
      } catch (e2) {
      }
      if (!ok) return toast2("El c\xF3digo debe apuntar a https://chordify.net");
      S.chordify = S.chordify || {};
      S.chordify[sg.id] = { embed: url };
      save();
      toast2("C\xF3digo de Chordify guardado");
      rerender();
    };
    const ed = $("#fxEmbedDel");
    if (ed) ed.onclick = () => {
      delete S.chordify[sg.id];
      save();
      rerender();
    };
    col.querySelectorAll("[data-k]").forEach((el) => el.addEventListener(el.tagName === "SELECT" ? "change" : "input", () => {
      const st = S.studio[sg.id] = S.studio[sg.id] || {};
      st[el.dataset.k] = el.value;
      save();
    }));
    col.querySelectorAll("[data-fxsec]").forEach((el) => el.addEventListener("input", () => {
      const st = S.studio[sg.id] = S.studio[sg.id] || {};
      st.mx = st.mx || {};
      st.mx[el.dataset.fxsec] = st.mx[el.dataset.fxsec] || {};
      st.mx[el.dataset.fxsec][el.dataset.fxm] = el.value;
      save();
    }));
  }, fxFromChart2 = function(sg) {
    const txt = sg.chart || "";
    if (!txt.trim()) return null;
    const secs = [];
    let cur = null;
    const typ = (l) => /intro/i.test(l) ? "intro" : /pre/i.test(l) ? "pre" : /estribillo/i.test(l) ? "estribillo" : /puente/i.test(l) ? "puente" : /solo/i.test(l) ? "solo" : /final|outro/i.test(l) ? "final" : /estrofa|verso/i.test(l) ? "estrofa" : "inst";
    txt.split("\n").forEach((L) => {
      const m = L.trim().match(/^\{(.*)\}$/);
      if (m) {
        cur = { id: "s" + secs.length, type: typ(m[1]), label: m[1].replace(/\s*·.*$/, ""), pat: "", note: "Del borrador de acordes de la banda.", bars: "", rep: "", dyn: "", cue: "", ok: false, _c: [] };
        secs.push(cur);
        return;
      }
      if (!cur || /^#/.test(L.trim())) return;
      L.split(/\s+/).forEach((t) => {
        const p = parseCh(t);
        if (p && !p.nc && cur._c.at(-1) !== t) cur._c.push(t);
      });
    });
    secs.forEach((s) => {
      s.pat = s._c.join(" ");
      delete s._c;
    });
    return secs.length ? { key: sg.key, secs } : null;
  }, spParse2 = function(t) {
    const m = String(t).match(/open\.spotify\.com\/(?:intl-[a-z]{2}\/)?(?:embed\/)?(track|album|playlist)\/([A-Za-z0-9]{22})/) || String(t).match(/^spotify:(track|album|playlist):([A-Za-z0-9]{22})$/);
    return m ? { type: m[1], id: m[2], url: "https://open.spotify.com/".concat(m[1], "/").concat(m[2]) } : null;
  }, ytParse2 = function(t) {
    const m = String(t).match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
    return m ? m[1] : null;
  }, metTick2 = function() {
    const c = actx();
    while (MET.next < c.currentTime + 0.12) {
      const o = c.createOscillator(), g = c.createGain(), first = MET.beat === 0 && MET.acc;
      o.frequency.value = first ? 1600 : 1e3;
      g.gain.setValueAtTime(1e-4, MET.next);
      g.gain.exponentialRampToValueAtTime(first ? 0.9 : 0.55, MET.next + 2e-3);
      g.gain.exponentialRampToValueAtTime(1e-4, MET.next + 0.06);
      o.connect(g).connect(c.destination);
      o.start(MET.next);
      o.stop(MET.next + 0.08);
      const b = MET.beat;
      setTimeout(() => metDot2(b), Math.max(0, (MET.next - c.currentTime) * 1e3));
      MET.next += 60 / MET.bpm;
      MET.beat = (MET.beat + 1) % MET.beats;
    }
  }, metDot2 = function(b) {
    document.querySelectorAll("#metDots i").forEach((d, i) => d.classList.toggle("on", i === b && MET.on));
  }, metStart2 = function() {
    var _a2;
    const c = actx();
    (_a2 = c.resume) == null ? void 0 : _a2.call(c);
    MET.on = true;
    MET.beat = 0;
    MET.next = c.currentTime + 0.06;
    clearInterval(MET.timer);
    MET.timer = setInterval(metTick2, 25);
    metTick2();
    const b = $("#metGo");
    if (b) {
      b.textContent = "\u25A0 Parar";
      b.classList.add("on");
    }
  }, metStop2 = function() {
    MET.on = false;
    clearInterval(MET.timer);
    MET.timer = null;
    metDot2(-1);
    const b = $("#metGo");
    if (b) {
      b.textContent = "\u25B6 Empezar";
      b.classList.remove("on");
    }
  }, acf2 = function(buf, sr) {
    let n = buf.length, rms = 0;
    for (let i = 0; i < n; i++) rms += buf[i] * buf[i];
    if (Math.sqrt(rms / n) < 0.01) return -1;
    let a = 0, b = n - 1;
    const th = 0.2;
    for (let i = 0; i < n / 2; i++) if (Math.abs(buf[i]) < th) {
      a = i;
      break;
    }
    for (let i = 1; i < n / 2; i++) if (Math.abs(buf[n - i]) < th) {
      b = n - i;
      break;
    }
    const x = buf.slice(a, b), m = x.length, c = new Float32Array(m);
    for (let i = 0; i < m; i++) for (let j = 0; j < m - i; j++) c[i] += x[j] * x[j + i];
    let d = 0;
    while (d < m - 1 && c[d] > c[d + 1]) d++;
    let mx = -1, p = -1;
    for (let i = d; i < m; i++) if (c[i] > mx) {
      mx = c[i];
      p = i;
    }
    if (p < 1 || p >= m - 1) return -1;
    const x1 = c[p - 1], x2 = c[p], x3 = c[p + 1], A = (x1 + x3 - 2 * x2) / 2, B2 = (x3 - x1) / 2;
    if (A) p = p - B2 / (2 * A);
    return sr / p;
  }, tunStop2 = function() {
    TUN.on = false;
    cancelAnimationFrame(TUN.raf);
    TUN.stream && TUN.stream.getTracks().forEach((t) => t.stop());
    TUN.stream = null;
    const b = $("#tunGo");
    if (b) {
      b.textContent = "\u{1F3A4} Activar afinador";
      b.classList.remove("on");
    }
  }, tunLoop2 = function() {
    if (!TUN.on) return;
    TUN.an.getFloatTimeDomainData(TUN.buf);
    const f = acf2(TUN.buf, actx().sampleRate);
    if (f > 25 && f < 1500) {
      tunSm = tunSm ? tunSm * 0.6 + f * 0.4 : f;
      const midi = 69 + 12 * Math.log2(tunSm / 440), tg = AXT.target(midi), cents = Math.round((midi - tg) * 100);
      const el = $("#tunNote");
      if (el) {
        el.innerHTML = "<b>".concat(esc(mName(tg)), "</b><span>").concat(cents > 0 ? "+" : "").concat(cents, " cents \xB7 ").concat(tunSm.toFixed(1), " Hz</span>");
        el.className = Math.abs(cents) <= 5 ? "ok" : "";
      }
      const nd = $("#tunNeedle");
      if (nd) nd.style.transform = "rotate(".concat(Math.max(-50, Math.min(50, cents)) * 0.9, "deg)");
      document.querySelectorAll("[data-str]").forEach((b) => b.classList.toggle("on", +b.dataset.str === tg));
    }
    TUN.raf = requestAnimationFrame(tunLoop2);
  }, refTone2 = function(m) {
    var _a2;
    const c = actx();
    (_a2 = c.resume) == null ? void 0 : _a2.call(c);
    try {
      TUN.osc && TUN.osc.stop();
    } catch (e) {
    }
    const o = c.createOscillator(), g = c.createGain();
    o.type = "triangle";
    o.frequency.value = mFreq(m);
    g.gain.setValueAtTime(1e-4, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.4, c.currentTime + 0.02);
    g.gain.exponentialRampToValueAtTime(1e-4, c.currentTime + 2.2);
    o.connect(g).connect(c.destination);
    o.start();
    o.stop(c.currentTime + 2.3);
    TUN.osc = o;
  }, ytLoad2 = function() {
    return ytApi || (ytApi = new Promise((ok, ko) => {
      if (window.YT && YT.Player) return ok(YT);
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prev && prev();
        ok(YT);
      };
      const s = document.createElement("script");
      s.src = "https://www.youtube.com/iframe_api";
      s.onerror = () => {
        ytApi = null;
        ko();
      };
      document.head.append(s);
      setTimeout(() => ko(), 9e3);
    }));
  }, ytOpen2 = function(v, start) {
    var _a2, _b2;
    const host = $("#ytHost");
    if (!host) return;
    ytStop2();
    if (!CAN_EMBED) {
      host.innerHTML = '<div class="card" style="text-align:center"><p class="small">En esta vista previa los v\xEDdeos se abren en YouTube; en la web alojada se ven aqu\xED, con velocidad y bucle A-B.</p><a class="btn pri" href="https://www.youtube.com/watch?v='.concat(encodeURIComponent(v.v)).concat(v.start ? "&t=" + Math.floor(v.start) + "s" : "", '" target="_blank" rel="noopener noreferrer">\u25B6 Ver \xAB').concat(esc(v.t || "v\xEDdeo"), "\xBB en YouTube \u2197</a></div>");
      return;
    }
    host.innerHTML = '<div class="ax-yt"><div id="ytP"></div></div>';
    ytLoad2().then((YT2) => {
      ytPlayer = new YT2.Player("ytP", { host: "https://www.youtube-nocookie.com", videoId: v.v, playerVars: { rel: 0, playsinline: 1, start: Math.floor(v.start || start || 0) }, events: { onReady: () => {
        var _a3;
        (_a3 = $("#ytCtl")) == null ? void 0 : _a3.removeAttribute("hidden");
      } } });
    }).catch(() => {
      host.innerHTML = '<div class="ax-yt"><iframe src="https://www.youtube-nocookie.com/embed/'.concat(encodeURIComponent(v.v), "?rel=0&playsinline=1").concat(v.start ? "&start=" + Math.floor(v.start) : "", '" title="').concat(esc(v.t || "V\xEDdeo de YouTube"), '" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>');
    });
    ytAB = { a: (_a2 = v.start) != null ? _a2 : null, b: (_b2 = v.end) != null ? _b2 : null, on: false };
    axAB2();
    const t = $("#ytTitle");
    if (t) t.innerHTML = "<b>".concat(esc(v.t || "V\xEDdeo"), '</b> <a class="small" href="https://www.youtube.com/watch?v=').concat(encodeURIComponent(v.v), '" target="_blank" rel="noopener noreferrer">Abrir en YouTube \u2197</a>');
  }, ytStop2 = function() {
    clearInterval(ytLoop);
    ytLoop = null;
    try {
      ytPlayer && ytPlayer.destroy();
    } catch (e) {
    }
    ytPlayer = null;
  }, axAB2 = function() {
    const e = $("#ytAB");
    if (e) e.textContent = "A ".concat(ytAB.a == null ? "\u2014" : fmtT(ytAB.a), " \xB7 B ").concat(ytAB.b == null ? "\u2014" : fmtT(ytAB.b));
    const l = $("#ytLoopBtn");
    if (l) {
      l.classList.toggle("on", ytAB.on);
      l.textContent = ytAB.on ? "Bucle activado" : "Activar bucle";
    }
  }, axPanel2 = function(sg) {
    var _a2, _b2, _c, _d, _e, _f;
    const vids = ((_a2 = S.aula) == null ? void 0 : _a2[sg.id]) || [], st = S.studio[sg.id] || {};
    const bpm = +st.bpm || ((_b2 = spOf(sg)) == null ? void 0 : _b2.bpm) || ((_c = FX_CF == null ? void 0 : FX_CF[sg.id]) == null ? void 0 : _c.bpm) || MET.bpm;
    MET.bpm = MET.on ? MET.bpm : bpm;
    AXT.cur = ((_d = S.view.tun) == null ? void 0 : _d[sg.id]) || tunOfSong(sg);
    const T = TUNINGS.find((t) => t.id === AXT.cur);
    const ytQ = [["tutorial", "Tutorial"], ["guitar lesson", "Guitarra"], ["bass lesson", "Bajo"], ["drum lesson", "Bater\xEDa"], ["piano tutorial", "Teclado"], ["live", "En directo"]];
    return '<div class="card"><h3 style="margin-top:0">Metr\xF3nomo</h3>\n<div class="ax-met"><div class="ax-bpm"><button class="btn" data-mb="-5" aria-label="Menos 5">\u22125</button><button class="btn" data-mb="-1" aria-label="Menos 1">\u22121</button><output id="metBpm" aria-live="polite">'.concat(MET.bpm, '</output><button class="btn" data-mb="1" aria-label="M\xE1s 1">+1</button><button class="btn" data-mb="5" aria-label="M\xE1s 5">+5</button></div>\n<input type="range" id="metR" min="30" max="250" value="').concat(MET.bpm, '" aria-label="Tempo" style="width:100%;accent-color:var(--acc)">\n<div id="metDots" class="ax-dots">').concat(Array.from({ length: MET.beats }, (_, i) => '<i class="'.concat(i === 0 && MET.acc ? "a" : "", '"></i>')).join(""), '</div>\n<div class="row" style="gap:6px;justify-content:center"><button class="btn pri ').concat(MET.on ? "on" : "", '" id="metGo">').concat(MET.on ? "\u25A0 Parar" : "\u25B6 Empezar", '</button><button class="btn" id="metTap">Tap</button>\n<label class="f" style="display:flex;align-items:center;gap:6px">Comp\xE1s <select id="metBeats">').concat([2, 3, 4, 5, 6, 7].map((n) => "<option ".concat(n === MET.beats ? "selected" : "", ">").concat(n, "</option>")).join(""), '</select></label>\n<label class="f" style="display:flex;align-items:center;gap:6px"><input type="checkbox" id="metAcc" ').concat(MET.acc ? "checked" : "", '> Acentuar el 1</label></div>\n<p class="small mut" style="margin:10px 0 0">').concat(st.bpm ? "BPM de ensayo fijado en Arreglo: ".concat(esc(st.bpm), ".") : ((_e = spOf(sg)) == null ? void 0 : _e.bpm) ? "Tempo de la grabaci\xF3n seg\xFAn Spotify: ".concat(spOf(sg).bpm, ".") : (FX_CF == null ? void 0 : FX_CF[sg.id]) ? "Tempo de la grabaci\xF3n seg\xFAn Chordify: ".concat(FX_CF[sg.id].bpm, ".") : "Ajusta el tempo y gu\xE1rdalo para toda la banda.", ' <button class="btn" id="metSave" style="min-height:30px;font-size:13px;margin-left:4px">Guardar como BPM de ensayo</button></p></div></div>\n\n<div class="card" style="margin-top:16px"><div class="row" style="justify-content:space-between"><h3 style="margin:0">Tutoriales y v\xEDdeos</h3>\n<div class="row" style="gap:6px">').concat(ytQ.map(([q, l]) => '<a class="pill acc" href="'.concat(esc(AX_URL.ytSearch(sg, q)), '" target="_blank" rel="noopener noreferrer">').concat(l, " \u2197</a>")).join(""), '</div></div>\n<p class="small mut">Busca en YouTube con los botones, copia el enlace del v\xEDdeo que os sirva y a\xF1\xE1delo. Para cada v\xEDdeo pod\xE9is marcar desde d\xF3nde empieza y un bucle A-B, y bajar la velocidad.</p>\n<form id="ytF" class="ax-ytf"><input type="url" name="u" required placeholder="Enlace de YouTube"><input type="text" name="t" placeholder="T\xEDtulo (ej.: Solo de guitarra)"><select name="inst"><option value="">Para todos</option>').concat(MEMBERS.map((m) => '<option value="'.concat(m.id, '">').concat(esc(m.name), "</option>")).join(""), '</select><input type="text" name="s" placeholder="Desde (m:ss)" inputmode="numeric" style="max-width:110px"><button class="btn pri">A\xF1adir</button></form>\n<div class="ax-vids">').concat(vids.length ? vids.map((v, i) => '<div class="ax-vid"><button class="ax-th" data-yp="'.concat(i, '" aria-label="Reproducir ').concat(esc(v.t || "v\xEDdeo"), '"><img src="https://i.ytimg.com/vi/').concat(encodeURIComponent(v.v), '/mqdefault.jpg" alt="" loading="lazy" onerror="this.remove()"><span>\u25B6</span></button><div><b>').concat(esc(v.t || "V\xEDdeo de YouTube"), '</b><div class="small mut">').concat(v.inst ? mnm(v.inst) : "Para todos").concat(v.start ? " \xB7 desde " + fmtT(v.start) : "").concat(v.end ? " \xB7 bucle hasta " + fmtT(v.end) : "", '</div><button class="btn" data-yd="').concat(i, '" style="min-height:28px;font-size:12px;margin-top:4px">Quitar</button></div></div>')).join("") : '<p class="mut small">A\xFAn no hay v\xEDdeos para este tema.</p>', '</div>\n<div id="ytTitle" style="margin-top:12px"></div><div id="ytHost"></div>\n<div class="row" id="ytCtl" hidden style="gap:6px;margin-top:10px"><span class="small mut">Velocidad</span><div class="seg2">').concat([0.5, 0.75, 1].map((r) => '<button class="btn '.concat(r === 1 ? "on" : "", '" data-yr="').concat(r, '">').concat(String(r).replace(".", ","), "\xD7</button>")).join(""), '</div>\n<button class="btn" id="ytA">Marcar A</button><button class="btn" id="ytB">Marcar B</button><span class="small" id="ytAB">A \u2014 \xB7 B \u2014</span><button class="btn" id="ytLoopBtn">Activar bucle</button><button class="btn" id="ytSaveAB">Guardar bucle en el v\xEDdeo</button></div>\n</div>\n\n<div class="card" style="margin-top:16px"><h3 style="margin-top:0">Afinador</h3>\n<div class="row" style="gap:10px;align-items:flex-end"><label class="f">Afinaci\xF3n <select id="tunSel">').concat(TUNINGS.map((t) => '<option value="'.concat(t.id, '" ').concat(t.id === AXT.cur ? "selected" : "", ">").concat(esc(t.n), "</option>")).join(""), '</select></label>\n<button class="btn pri ').concat(TUN.on ? "on" : "", '" id="tunGo">').concat(TUN.on ? "\u25A0 Parar afinador" : "\u{1F3A4} Activar afinador", "</button></div>\n").concat(((_f = (REF[sg.id] || [])[0]) == null ? void 0 : _f.tun) && REF[sg.id][0].tun !== "standard" ? '<p class="small" style="margin:8px 0 0">Seg\xFAn la cifra publicada, este tema va en <b>'.concat(esc(REF[sg.id][0].tun), "</b>. Confirmad en el ensayo si lo toc\xE1is as\xED.</p>") : "", '\n<div class="ax-tun"><div class="ax-gauge"><i id="tunNeedle"></i><span>\u221250</span><span>0</span><span>+50</span></div><div id="tunNote"><b>\u2014</b><span>Toca una cuerda</span></div></div>\n<div class="row" style="gap:6px;justify-content:center">').concat(T.s.map((m) => '<button class="btn ax-str" data-str="'.concat(m, '" title="Escuchar ').concat(esc(mName(m)), '">').concat(esc(mName(m)), "</button>")).join(""), '</div>\n<p class="small mut" style="margin:10px 0 0">Pulsa una cuerda para o\xEDr su nota de referencia. El afinador usa el micr\xF3fono del dispositivo y no graba nada.</p></div>');
  }, axBind2 = function(sg) {
    const setB = (v) => {
      MET.bpm = Math.max(30, Math.min(250, Math.round(v)));
      $("#metBpm").textContent = MET.bpm;
      $("#metR").value = MET.bpm;
    };
    app.querySelectorAll("[data-mb]").forEach((b) => b.onclick = () => setB(MET.bpm + +b.dataset.mb));
    $("#metR").oninput = (e) => setB(+e.target.value);
    $("#metGo").onclick = () => MET.on ? metStop2() : metStart2();
    $("#metTap").onclick = () => {
      const n = performance.now();
      taps = taps.filter((t) => n - t < 2500);
      taps.push(n);
      if (taps.length > 1) {
        const d = (taps.at(-1) - taps[0]) / (taps.length - 1);
        setB(6e4 / d);
      }
    };
    $("#metBeats").onchange = (e) => {
      MET.beats = +e.target.value;
      MET.beat = 0;
      $("#metDots").innerHTML = Array.from({ length: MET.beats }, (_, i) => '<i class="'.concat(i === 0 && MET.acc ? "a" : "", '"></i>')).join("");
    };
    $("#metAcc").onchange = (e) => {
      MET.acc = e.target.checked;
    };
    $("#metSave").onclick = () => {
      const st = S.studio[sg.id] = S.studio[sg.id] || {};
      if (st.bpm && st.bpm != String(MET.bpm) && !confirmSoft()) return;
      st.bpm = String(MET.bpm);
      save();
      toast2("BPM de ensayo guardado: " + MET.bpm);
      rerender();
    };
    $("#ytF").onsubmit = (e) => {
      e.preventDefault();
      const f = e.target, v = ytParse2(f.u.value);
      if (!v) return toast2("Ese enlace no es de un v\xEDdeo de YouTube");
      S.aula = S.aula || {};
      (S.aula[sg.id] = S.aula[sg.id] || []).push({ v, t: f.t.value.trim(), inst: f.inst.value, start: parseT(f.s.value) });
      save();
      rerender();
    };
    app.querySelectorAll("[data-yd]").forEach((b) => b.onclick = () => {
      S.aula[sg.id].splice(+b.dataset.yd, 1);
      save();
      rerender();
    });
    let curV = null;
    app.querySelectorAll("[data-yp]").forEach((b) => b.onclick = () => {
      curV = S.aula[sg.id][+b.dataset.yp];
      ytOpen2(curV);
      $("#ytHost").scrollIntoView({ behavior: "smooth", block: "center" });
    });
    app.querySelectorAll("[data-yr]").forEach((b) => b.onclick = () => {
      try {
        ytPlayer.setPlaybackRate(+b.dataset.yr);
      } catch (e) {
      }
      app.querySelectorAll("[data-yr]").forEach((x) => x.classList.toggle("on", x === b));
    });
    $("#ytA").onclick = () => {
      try {
        ytAB.a = ytPlayer.getCurrentTime();
      } catch (e) {
      }
      axAB2();
    };
    $("#ytB").onclick = () => {
      try {
        ytAB.b = ytPlayer.getCurrentTime();
      } catch (e) {
      }
      axAB2();
    };
    $("#ytLoopBtn").onclick = () => {
      if (ytAB.a == null || ytAB.b == null || ytAB.b <= ytAB.a) return toast2("Marca primero A y despu\xE9s B");
      ytAB.on = !ytAB.on;
      axAB2();
      clearInterval(ytLoop);
      if (ytAB.on) {
        try {
          ytPlayer.seekTo(ytAB.a, true);
          ytPlayer.playVideo();
        } catch (e) {
        }
        ytLoop = setInterval(() => {
          try {
            if (ytPlayer.getCurrentTime() >= ytAB.b) ytPlayer.seekTo(ytAB.a, true);
          } catch (e) {
          }
        }, 200);
      }
    };
    $("#ytSaveAB").onclick = () => {
      if (!curV) return;
      curV.start = ytAB.a == null ? null : Math.floor(ytAB.a);
      curV.end = ytAB.b == null ? null : Math.ceil(ytAB.b);
      save();
      toast2("Bucle guardado en el v\xEDdeo");
    };
    $("#tunSel").onchange = (e) => {
      AXT.cur = e.target.value;
      S.view.tun = S.view.tun || {};
      S.view.tun[sg.id] = AXT.cur;
      save();
      const on = TUN.on;
      rerender();
      if (on) tunStart();
    };
    $("#tunGo").onclick = () => TUN.on ? tunStop2() : tunStart();
    app.querySelectorAll("[data-str]").forEach((b) => b.onclick = () => refTone2(+b.dataset.str));
  }, axStop2 = function() {
    metStop2();
    tunStop2();
    ytStop2();
  }, gcalUrl2 = function(e) {
    const d = ensDate(e), end = new Date(d.getTime() + (+e.dur || 3) * 36e5), f = (x) => x.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    const songs = (e.songs || []).map((id) => {
      var _a2;
      return (_a2 = song(id)) == null ? void 0 : _a2.title;
    }).filter(Boolean).join(", ");
    return "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent("Ensayo The Primates") + "&dates=" + f(d) + "/" + f(end) + "&location=" + encodeURIComponent(e.place || "") + "&details=" + encodeURIComponent((songs ? "Temas: " + songs + "\n" : "") + (e.notes || ""));
  }, icsText2 = function(e) {
    const d = ensDate(e), end = new Date(d.getTime() + (+e.dur || 3) * 36e5), f = (x) => x.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    const songs = (e.songs || []).map((id) => {
      var _a2;
      return (_a2 = song(id)) == null ? void 0 : _a2.title;
    }).filter(Boolean).join(", ");
    const t = (s) => String(s || "").replace(/[\\;,]/g, (m) => "\\" + m).replace(/\n/g, "\\n");
    return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//The Primates//Ensayos//ES", "BEGIN:VEVENT", "UID:" + e.id + "@theprimates", "DTSTAMP:" + f(/* @__PURE__ */ new Date()), "DTSTART:" + f(d), "DTEND:" + f(end), "SUMMARY:Ensayo The Primates", "LOCATION:" + t(e.place), "DESCRIPTION:" + t((songs ? "Temas: " + songs + "\n" : "") + (e.notes || "")), "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  }, ensDialog2 = function(e) {
    const d = $("#dlg"), isNew = !e;
    e = e || { id: "e" + Date.now(), date: "", time: "20:00", dur: 3, place: "Sonic Boom \xB7 C. de Albasanz 79, Madrid", songs: [], att: {}, notes: "" };
    d.innerHTML = '<form method="dialog" id="ef" class="grid" style="gap:12px"><h3>'.concat(isNew ? "Nuevo ensayo" : "Editar ensayo", '</h3>\n  <div class="row"><label class="f">Fecha<input type="date" name="date" required value="').concat(esc(e.date), '"></label><label class="f">Hora<input type="time" name="time" value="').concat(esc(e.time), '"></label><label class="f">Horas<input type="number" name="dur" min="1" max="8" step="0.5" value="').concat(esc(e.dur), '" style="width:80px"></label></div>\n  <label class="f">Lugar<input type="text" name="place" value="').concat(esc(e.place), '"></label>\n  <div class="f">Temas<div class="ax-pick">').concat(S.setlist.map(song).filter(Boolean).map((s) => '<label><input type="checkbox" name="songs" value="'.concat(esc(s.id), '" ').concat((e.songs || []).includes(s.id) ? "checked" : "", "> ").concat(esc(s.title), "</label>")).join(""), '</div></div>\n  <label class="f">Notas<textarea name="notes" style="font-family:inherit;font-size:16px">').concat(esc(e.notes), '</textarea></label>\n  <div class="row" style="justify-content:space-between">').concat(isNew ? "<span></span>" : '<button class="btn" value="del" formnovalidate>Borrar</button>', '<div class="row"><button class="btn" value="cancel" formnovalidate>Cancelar</button><button class="btn pri" value="ok">Guardar</button></div></div></form>');
    d.showModal();
    d.querySelector("#ef").onsubmit = (ev) => {
      const v = ev.submitter && ev.submitter.value;
      if (v === "cancel") return;
      if (v === "del") {
        S.ensayos = S.ensayos.filter((x) => x.id !== e.id);
        save();
        rerender();
        return;
      }
      const fd = new FormData(ev.target);
      Object.assign(e, { date: fd.get("date"), time: fd.get("time"), dur: fd.get("dur"), place: fd.get("place"), notes: fd.get("notes"), songs: fd.getAll("songs") });
      if (isNew) S.ensayos.push(e);
      S.view.ensM = e.date.slice(0, 7);
      save();
      rerender();
    };
  }, fxSpFake2 = function(sg, sp) {
    return '<div class="fx-spf"><div class="fx-spart" aria-hidden="true">'.concat(esc((sg.title.match(/[A-Za-z0-9]/) || ["\u266A"])[0]), '</div>\n  <div class="fx-spmeta"><div class="fx-sptop">').concat(SP_GLYPH, "<span>Spotify</span></div><b>").concat(esc(sg.title), "</b><span>").concat(esc(sg.artist)).concat(sp.alb ? " \xB7 " + esc(sp.alb) : "").concat(sp.bpm ? " \xB7 " + sp.bpm + " BPM" : "", '</span></div>\n  <a class="fx-spgo" href="').concat(esc(sp.url), '" target="_blank" rel="noopener noreferrer" aria-label="Escuchar ').concat(esc(sg.title), ' en Spotify">\u25B6</a></div>');
  }, fxSpCard2 = function(sg) {
    const sp = spOf(sg);
    if (!sp) return '<div class="fx-sp card"><div class="row" style="gap:10px;align-items:center">'.concat(SP_GLYPH, '<b>Escuchar en Spotify</b></div>\n   <p class="small mut" style="margin:6px 0 10px">A\xFAn no est\xE1 fijada la grabaci\xF3n de este tema. B\xFAscala, copia su enlace (\xABCompartir\xBB \u2192 \xABCopiar enlace\xBB) y p\xE9galo: desde entonces suena aqu\xED.</p>\n   <div class="row" style="gap:6px"><a class="btn" href="').concat(esc(AX_URL.spSearch(sg)), '" target="_blank" rel="noopener noreferrer">Buscar en Spotify \u2197</a><input type="url" id="fxSpIn" placeholder="https://open.spotify.com/track/\u2026" style="flex:1;min-width:180px"><button class="btn pri" id="fxSpOk">Guardar</button></div></div>');
    return '<div class="fx-sp">'.concat(CAN_EMBED ? '<iframe class="fx-spi" src="https://open.spotify.com/embed/'.concat(sp.type, "/").concat(sp.id, '?utm_source=generator" title="Spotify: ').concat(esc(sg.title), '" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>') : fxSpFake2(sg, sp), '\n   <div class="small mut fx-spn">').concat(CAN_EMBED ? "" : "En esta vista previa el reproductor se abre en Spotify; en la web alojada suena aqu\xED mismo. ", '<button class="lnk" id="fxSpChg">Cambiar grabaci\xF3n</button></div></div>');
  }, labCard2 = function(l) {
    const sg = nxSong(l), inS = sg && S.setlist.includes(sg.id);
    return '<article class="card cx-card" style="--c:#0a84ff" id="cx-'.concat(esc(l.id), '">').concat(nxHead(l, l.type || "Tema nuevo"), "\n<h3>").concat(esc(l.title), '</h3>\n<div class="small mut cx-by">').concat(mnm(l.by) ? "Propone " + mnm(l.by) : "Sin firmar", "</div>\n").concat(inS ? '<div><span class="pill acc">Ya est\xE1 en el setlist</span></div>' : "", "\n").concat(l.songs ? '<div class="small">'.concat(esc(l.songs).split(";").map((x) => x.trim()).filter(Boolean).join(" \u2192 "), "</div>") : "", "\n").concat(l.notes ? '<p class="cx-notes">'.concat(esc(l.notes).replace(/\n/g, "<br>"), "</p>") : "", "\n").concat(nxVote(l, 1), "\n").concat(nxCom(l), '\n<div class="row" style="gap:6px;margin-top:auto">').concat(sg ? "".concat(lyGo2(sg.id), '<a class="btn" href="#chords-').concat(esc(sg.id), '">Ficha</a>') : nxSt(l) === "Listo" ? '<button class="btn pri" data-lp="'.concat(esc(l.id), '">Pasar al repertorio</button>') : "", '<button class="btn" data-le="').concat(esc(l.id), '">Editar</button></div>\n</article>');
  }, cxCard2 = function(c) {
    var _a2;
    const T = CX_T[c.type] || CX_T.riff, link = cxSafeUrl(c.link || "");
    return '<article class="card cx-card" style="--c:'.concat(T[1], '" id="cx-').concat(esc(c.id), '">\n').concat(nxHead(c, T[0]), "\n<h3>").concat(esc(c.title), '</h3>\n<div class="small mut cx-by">').concat(mnm(c.by) || "Sin firmar", " \xB7 ").concat(cxDate(c.at)).concat(c.song ? ' \xB7 para <a href="#chords-'.concat(esc(c.song), '">').concat(esc(((_a2 = song(c.song)) == null ? void 0 : _a2.title) || ""), "</a>") : "", "</div>\n").concat(c.key || c.bpm || c.sig ? '<div class="cx-tags">'.concat(c.key ? "<span>Tono ".concat(esc(c.key), "</span>") : "").concat(c.bpm ? "<span>".concat(esc(c.bpm), " BPM</span>") : "").concat(c.sig ? "<span>".concat(esc(c.sig), "</span>") : "", "</div>") : "", "\n").concat(c.chords ? '<div class="cx-chords">'.concat(cxChords(c.chords).replace(/\n/g, "<br>"), "</div>") : "", "\n").concat(c.notes ? '<p class="cx-notes">'.concat(esc(c.notes).replace(/\n/g, "<br>"), "</p>") : "", "\n").concat(c.audioUrl && cxBlobUrl(c.audioUrl) ? c.vid ? '<video controls playsinline preload="metadata" src="'.concat(esc(cxBlobUrl(c.audioUrl)), '" style="width:100%;border-radius:12px;max-height:60vh;background:#000"></video>') : '<audio controls preload="none" src="'.concat(esc(cxBlobUrl(c.audioUrl)), '" style="width:100%"></audio>') : c.audio ? '<audio controls preload="none" data-cxa="'.concat(esc(c.id), '" style="width:100%"></audio>') : "", "\n").concat((c.files || []).length ? '<div class="cx-files">'.concat(c.files.map((f, i) => {
      const u = f.url ? cxBlobUrl(f.url) : "";
      return u && /^image\//.test(f.type) ? '<a href="'.concat(esc(u), '" target="_blank" rel="noopener"><img src="').concat(esc(u), '" alt="').concat(esc(f.name), '" loading="lazy"></a>') : u ? '<a class="cx-f" href="'.concat(esc(u), '" target="_blank" rel="noopener">').concat(cxIcon(f.type), " ").concat(esc(f.name), "</a>") : '<button class="cx-f" type="button" data-cxlf="'.concat(esc(c.id), '" data-i="').concat(i, '">').concat(cxIcon(f.type), " ").concat(esc(f.name), "</button>");
    }).join(""), "</div>") : "", "\n").concat(link ? '<a class="btn" href="'.concat(esc(link), '" target="_blank" rel="noopener noreferrer" style="align-self:flex-start">Abrir enlace \u2197</a>') : "", "\n").concat(nxVote(c, 0), "\n").concat(nxCom(c), '\n<div class="row" style="gap:6px;margin-top:auto"><button class="btn" data-cxe="').concat(esc(c.id), '">Editar</button></div>\n</article>');
  }, cxDialog2 = function(c) {
    const d = $("#dlg"), isNew = !c;
    c = c || { title: "", type: "riff", by: cxMe(), key: "", bpm: "", sig: "", chords: "", notes: "", link: "", song: "" };
    d.innerHTML = '<form method="dialog" id="cxf" class="grid" style="gap:12px"><h3>'.concat(isNew ? "Composici\xF3n propia" : "Editar composici\xF3n", '</h3>\n<label class="f">T\xEDtulo<input type="text" name="title" required value="').concat(esc(c.title), '" placeholder="Ej.: Riff en Mi para abrir el concierto"></label>\n<div class="row"><label class="f">Tipo <select name="type">').concat(Object.entries(CX_T).map(([k, [l]]) => '<option value="'.concat(k, '" ').concat(c.type === k ? "selected" : "", ">").concat(l, "</option>")).join(""), '</select></label>\n<label class="f">Qui\xE9n la cuelga <select name="by" required><option value="">\u2014</option>').concat(MEMBERS.map((m) => '<option value="'.concat(m.id, '" ').concat(c.by === m.id ? "selected" : "", ">").concat(esc(m.name), "</option>")).join(""), '</select></label></div>\n<div class="row"><label class="f">Tono<input type="text" name="key" value="').concat(esc(c.key), '" placeholder="Em" style="max-width:90px"></label><label class="f">BPM<input type="text" name="bpm" inputmode="numeric" value="').concat(esc(c.bpm), '" placeholder="120" style="max-width:90px"></label><label class="f">Comp\xE1s<input type="text" name="sig" value="').concat(esc(c.sig), '" placeholder="4/4" style="max-width:90px"></label>\n<label class="f">Para un tema (opcional) <select name="song"><option value="">Tema nuevo</option>').concat(S.songs.map((s) => '<option value="'.concat(esc(s.id), '" ').concat(c.song === s.id ? "selected" : "", ">").concat(esc(s.title), "</option>")).join(""), '</select></label></div>\n<label class="f">Acordes / progresi\xF3n<textarea name="chords" rows="2" style="font-family:ui-monospace,Menlo,monospace;font-size:16px" placeholder="Em G D A | Em G D C">').concat(esc(c.chords), '</textarea></label>\n<label class="f">Notas, letra propia o c\xF3mo se toca<textarea name="notes" rows="3" style="font-family:inherit;font-size:16px">').concat(esc(c.notes), '</textarea></label>\n<label class="f">Enlace (BandLab, Drive, Dropbox, YouTube\u2026)<input type="url" name="link" value="').concat(esc(c.link), '" placeholder="https://\u2026"></label>\n<div class="card" style="padding:12px 14px"><b class="small">Audio</b> <span class="small mut">').concat(c.audio ? "Hay un audio guardado. Uno nuevo lo sustituye." : "Opcional: nota de voz, v\xEDdeo o maqueta (m\xE1x. 32 MB).", '</span>\n<div class="row" style="gap:6px;margin-top:8px"><button type="button" class="btn pri" id="cxRec">\u25CF Grabar nota de voz</button><label class="btn cx-pick">\u{1F3A5} Grabar v\xEDdeo<input type="file" name="vid" accept="video/*" capture="environment" hidden></label><label class="btn cx-pick">Subir audio<input type="file" name="file" accept="audio/*,.m4a,.mp3,.wav,.aac,.caf" hidden></label><span class="small" id="cxRecS"></span></div><audio id="cxPrev" controls playsinline preload="none" hidden style="width:100%;margin-top:8px"></audio><p class="small muted" style="margin:6px 0 0">En iPhone, la primera vez Safari pide permiso de micr\xF3fono: pulsa \xABPermitir\xBB. Si lo denegaste: Ajustes \u203A Apps \u203A Safari \u203A Micr\xF3fono \u203A Preguntar.</p>\n').concat(c.audio || c.audioUrl ? '<label class="small" style="display:flex;gap:6px;align-items:center;margin-top:6px"><input type="checkbox" name="noaudio"> Quitar el audio</label>' : "", '</div>\n<div class="card" style="padding:12px 14px"><b class="small">Archivos</b> <span class="small mut">Partitura, foto de la libreta, PDF, v\xEDdeo o texto (m\xE1x. 32 MB cada uno).</span>\n<input type="file" name="att" multiple accept="image/*,application/pdf,video/*,audio/*,text/plain,.txt,.md,.pdf" style="margin-top:8px;width:100%">\n').concat((c.files || []).length ? '<div class="small" style="margin-top:6px">'.concat(c.files.map((f, i) => '<label style="display:flex;gap:6px;align-items:center"><input type="checkbox" name="rmf" value="'.concat(i, '"> Quitar ').concat(esc(f.name), "</label>")).join(""), "</div>") : "", '</div>\n<div class="row" style="justify-content:space-between">').concat(isNew ? "<span></span>" : '<button class="btn" value="del" formnovalidate>Borrar</button>', '<div class="row"><button class="btn" value="cancel" formnovalidate>Cancelar</button><button class="btn pri" value="ok">Guardar</button></div></div></form>');
    d.showModal();
    let rec = null, recBlob = null, chunks = [];
    const cxMime = () => {
      if (!window.MediaRecorder || !MediaRecorder.isTypeSupported) return "";
      return ["audio/mp4;codecs=mp4a.40.2", "audio/mp4", "audio/webm;codecs=opus", "audio/webm", "audio/ogg;codecs=opus"].find((t) => MediaRecorder.isTypeSupported(t)) || "";
    };
    const prev = d.querySelector("#cxPrev"), showPrev = (b) => {
      try {
        prev.src = URL.createObjectURL(b);
        prev.hidden = false;
      } catch (e) {
      }
    };
    d.querySelectorAll(".cx-pick input").forEach((inp) => inp.onchange = () => {
      const f = inp.files[0];
      if (!f) return;
      recBlob = null;
      d.querySelector("#cxRecS").textContent = "".concat(f.name, " (").concat(Math.round(f.size / 1024), " KB)");
      if (/^audio/.test(f.type)) showPrev(f);
      else prev.hidden = true;
    });
    let t0 = 0, tick = null;
    d.querySelector("#cxRec").onclick = async (e) => {
      var _a2;
      const b = e.currentTarget, s = d.querySelector("#cxRecS");
      if (rec && rec.state === "recording") {
        rec.stop();
        return;
      }
      try {
        if (!((_a2 = navigator.mediaDevices) == null ? void 0 : _a2.getUserMedia) || !window.MediaRecorder) throw { name: "NoSupport" };
        const st = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
        const mt = cxMime();
        rec = mt ? new MediaRecorder(st, { mimeType: mt, audioBitsPerSecond: 128e3 }) : new MediaRecorder(st);
        chunks = [];
        rec.ondataavailable = (x) => {
          if (x.data && x.data.size) chunks.push(x.data);
        };
        rec.onstop = () => {
          clearInterval(tick);
          st.getTracks().forEach((t) => t.stop());
          const ty = (rec.mimeType || mt || "audio/mp4").split(";")[0];
          recBlob = new Blob(chunks, { type: ty });
          b.textContent = "\u25CF Grabar otra vez";
          b.classList.remove("rec");
          s.textContent = "Grabado ".concat(Math.round((Date.now() - t0) / 1e3), " s (").concat(Math.round(recBlob.size / 1024), " KB)");
          showPrev(recBlob);
        };
        rec.start(1e3);
        t0 = Date.now();
        b.textContent = "\u25A0 Parar";
        b.classList.add("rec");
        s.textContent = "Grabando\u2026 0 s";
        tick = setInterval(() => s.textContent = "Grabando\u2026 ".concat(Math.round((Date.now() - t0) / 1e3), " s"), 500);
      } catch (err) {
        s.textContent = err && err.name === "NotAllowedError" ? "Micr\xF3fono bloqueado. En iPhone: Ajustes \u203A Apps \u203A Safari \u203A Micr\xF3fono \u203A Preguntar, y recarga la p\xE1gina." : "Aqu\xED no se puede grabar directamente (pasa dentro de Claude). Usa \xABGrabar v\xEDdeo\xBB o \xABSubir audio\xBB, o abre la web en Safari.";
      }
    };
    d.querySelector("#cxf").onsubmit = async (e) => {
      const v = e.submitter && e.submitter.value;
      if (rec && rec.state === "recording") rec.stop();
      if (v === "cancel") return;
      if (v === "del") {
        S.comp = S.comp.filter((x) => x !== c);
        if (c.audio) cxDel(c.id);
        if (c.audioN && typeof SX !== "undefined" && SX.db) for (let i = 0; i < c.audioN; i++) SX.db.collection("aud").doc(c.id + "_" + i).delete().catch(() => {
        });
        save();
        rerender();
        return;
      }
      const fd = new FormData(e.target), o = Object.fromEntries(["title", "type", "by", "key", "bpm", "sig", "chords", "notes", "link", "song"].map((k) => [k, String(fd.get(k) || "").trim()]));
      if (o.link && !cxSafeUrl(o.link)) o.link = "";
      const file = fd.get("file"), vid = fd.get("vid");
      let blob = recBlob || (vid && vid.size ? vid : null) || (file && file.size ? file : null);
      if (blob && blob.size > 31 * 1024 * 1024) {
        toast2("El archivo supera 31 MB: graba un trozo m\xE1s corto");
        blob = null;
      }
      if (isNew) {
        c = __spreadValues({ id: "cx" + Date.now(), at: Date.now(), status: "Idea", likes: {}, com: [] }, o);
        S.comp.push(c);
      } else Object.assign(c, o);
      if (fd.get("noaudio")) {
        c.audio = false;
        cxDel(c.id);
      }
      if (fd.get("noaudio")) delete c.audioUrl;
      if (fd.get("noaudio") && c.audioN) {
        const n = c.audioN;
        delete c.audioN;
        if (typeof SX !== "undefined" && SX.db) for (let i = 0; i < n; i++) SX.db.collection("aud").doc(c.id + "_" + i).delete().catch(() => {
        });
      }
      if (blob) {
        c.vid = /^video/.test(blob.type || "");
        try {
          await cxPut(c.id, blob);
          c.audio = true;
        } catch (err) {
        }
        const up = await cxUp(blob instanceof File ? blob : new File([blob], "nota-de-voz." + (/mp4|aac/.test(blob.type) ? "m4a" : /ogg/.test(blob.type) ? "ogg" : "webm"), { type: blob.type || "audio/mp4" }));
        if (up) {
          c.audioUrl = up.url;
          c.audio = true;
        } else if (await cxShare(c, blob)) c.audio = true;
        else if (!c.audio) toast2("No se pudo guardar el audio");
      }
      const rm = fd.getAll("rmf").map(Number);
      if (rm.length) c.files = (c.files || []).filter((f, i) => !rm.includes(i));
      for (const f of fd.getAll("att")) {
        if (!f || !f.size) continue;
        if (f.size > 31 * 1024 * 1024) {
          toast2(f.name + ": supera 31 MB");
          continue;
        }
        const up = await cxUp(f);
        c.files = c.files || [];
        if (up) c.files.push(up);
        else {
          const k = c.id + ":f:" + Date.now() + Math.random().toString(36).slice(2, 6);
          try {
            await cxPut(k, f);
            c.files.push({ local: k, name: f.name, type: f.type, size: f.size });
          } catch (e2) {
            toast2("No se pudo guardar " + f.name);
          }
        }
      }
      if (o.by && !S.prefs.me) S.prefs.me = o.by;
      save();
      rerender();
    };
  }, nxWho2 = function(then) {
    const d = $("#dlg"), me = cxMe();
    d.innerHTML = '<form method="dialog" class="grid" style="gap:14px"><h3>\xBFQui\xE9n eres?</h3><p class="small mut" style="margin:0">Sirve para firmar tus ideas, votos y comentarios. Se recuerda en este dispositivo.</p>\n<div class="cx-who">'.concat(MEMBERS.map((m) => '<button class="cx-mb '.concat(me === m.id ? "on" : "", '" value="').concat(m.id, '">').concat(mav(m), "<span>").concat(esc(m.name), "</span></button>")).join(""), '</div><div class="row" style="justify-content:flex-end"><button class="btn" value="">Cancelar</button></div></form>');
    d.showModal();
    d.querySelector("form").onsubmit = (e) => {
      const v = e.submitter && e.submitter.value;
      if (!v) return;
      S.prefs.me = v;
      then && then(v);
      save();
      rerender();
    };
  }, gxCard2 = function(g) {
    const T = GX_T[g.type] || GX_T.enlace, link = gxSafe(g.link || ""), yt = link && gxYT(link), sg = g.song && song(g.song);
    return '<article class="card gx-card" style="--c:'.concat(T[2], '" id="gx-').concat(esc(g.id), '">\n<div class="row" style="justify-content:space-between;gap:6px"><span class="gx-type">').concat(T[1], " ").concat(T[0], '</span><span class="small mut">').concat(esc(gxDate(g.date)), "</span></div>\n<h3>").concat(esc(g.title), "</h3>\n").concat(g.text ? '<p class="gx-text">'.concat(esc(g.text).replace(/\n/g, "<br>"), "</p>") : "", "\n").concat(yt ? '<button class="gx-yt" type="button" data-gxyt="'.concat(esc(yt), '" aria-label="Ver el v\xEDdeo: ').concat(esc(g.title), '"><img src="https://i.ytimg.com/vi/').concat(esc(yt), '/hqdefault.jpg" alt="" loading="lazy" referrerpolicy="no-referrer"><span>\u25B6</span></button>') : "", '\n<div class="row" style="gap:6px;margin-top:auto">').concat(sg ? "".concat(lyGo2(sg.id), '<a class="btn" href="#chords-').concat(esc(sg.id), '">Ficha</a>') : "").concat(link ? '<a class="btn" href="'.concat(esc(link), '" target="_blank" rel="noopener noreferrer">').concat(yt ? "Abrir en YouTube" : "Abrir enlace", " \u2197</a>") : "").concat(g.seed ? "" : '<button class="btn" data-gxe="'.concat(esc(g.id), '">Editar</button><button class="btn" data-gxw="').concat(esc(g.id), '" title="Para que Jimmy lo deje fijo en la web">Enviar a Jimmy</button>'), "</div>\n</article>");
  }, gxDialog2 = function(g) {
    const d = $("#dlg"), isNew = !g;
    g = g || { type: "ahora", title: "", date: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10), text: "", link: "", song: "" };
    d.innerHTML = '<form method="dialog" id="gxf" class="grid" style="gap:12px"><h3>'.concat(isNew ? "Plantar algo nuevo" : "Editar", '</h3>\n<div class="row"><label class="f">Tipo <select name="type">').concat(Object.entries(GX_T).map(([k, [l, i]]) => '<option value="'.concat(k, '" ').concat(g.type === k ? "selected" : "", ">").concat(i, " ").concat(l, "</option>")).join(""), '</select></label>\n<label class="f">Fecha<input type="date" name="date" value="').concat(esc(g.date || ""), '"></label></div>\n<label class="f">T\xEDtulo<input type="text" name="title" required value="').concat(esc(g.title), '" placeholder="Ej.: Bohemian Rhapsody al piano"></label>\n<label class="f">Cu\xE9ntalo<textarea name="text" rows="3" style="font-family:inherit;font-size:16px" placeholder="Qu\xE9 es, d\xF3nde fue, c\xF3mo va\u2026">').concat(esc(g.text || ""), '</textarea></label>\n<label class="f">Enlace (YouTube, Instagram, Drive, BandLab\u2026)<input type="url" name="link" value="').concat(esc(g.link || ""), '" placeholder="https://\u2026"></label>\n<label class="f">Tema del repertorio (opcional) <select name="song"><option value="">\u2014</option>').concat(S.songs.map((s) => '<option value="'.concat(esc(s.id), '" ').concat(g.song === s.id ? "selected" : "", ">").concat(esc(s.title), "</option>")).join(""), '</select></label>\n<div class="row" style="justify-content:space-between">').concat(isNew ? "<span></span>" : '<button class="btn" value="del" formnovalidate>Borrar</button>', '<div class="row"><button class="btn" value="cancel" formnovalidate>Cancelar</button><button class="btn pri" value="ok">Guardar</button></div></div></form>');
    d.showModal();
    d.querySelector("#gxf").onsubmit = (e) => {
      const v = e.submitter && e.submitter.value;
      if (v === "cancel") return;
      S.garden = S.garden || [];
      if (v === "del") {
        S.garden = S.garden.filter((x) => x.id !== g.id);
        save();
        rerender();
        return;
      }
      const fd = new FormData(e.target), o = Object.fromEntries(["type", "date", "title", "text", "link", "song"].map((k) => [k, String(fd.get(k) || "").trim()]));
      if (o.link && !gxSafe(o.link)) o.link = "";
      if (isNew) S.garden.push(__spreadValues({ id: "g" + Date.now(), at: Date.now() }, o));
      else Object.assign(S.garden.find((x) => x.id === g.id) || {}, o);
      S.view.gx = "";
      save();
      rerender();
    };
  }, kxSong2 = function(t) {
    if (!t) return null;
    const s0 = song(t);
    if (s0) return s0;
    const k = kxNorm(t);
    if (!k) return null;
    return S.songs.find((s) => kxNorm(s.title) === k) || (k.length >= 6 ? S.songs.find((s) => kxNorm(s.title).startsWith(k)) : null) || null;
  }, kxStats2 = function() {
    const m = {};
    for (const c of conList()) for (const x of c.set || []) {
      const p = kxParse(x);
      if (p.brk || !p.t) continue;
      const s = kxSong2(p.t), k = s ? s.id : "~" + kxNorm(p.t);
      const e = m[k] = m[k] || { s, t: p.t, n: 0, last: null };
      e.n++;
      if (!e.last || kxDate(c) > kxDate(e.last)) e.last = c;
    }
    return m;
  }, kxDialog2 = function(c) {
    const d = $("#dlg"), isNew = !c;
    c = c || { id: "k" + Date.now().toString(36), date: "", title: "", place: "Sonic Boom \xB7 C. de Albasanz 79, Madrid", notes: "", set: [], src: "", videos: [] };
    d.innerHTML = '<form method="dialog" id="kf" class="grid" style="gap:12px"><h3>'.concat(isNew ? "Nuevo concierto" : "Editar concierto", '</h3>\n<div class="row"><label class="f">Fecha<input type="date" name="date" required value="').concat(esc(c.date), '"></label><label class="f" style="flex:1">Nombre<input type="text" name="title" required value="').concat(esc(c.title), '" placeholder="Ej.: Sala Caravan"></label></div>\n<label class="f">Lugar<input type="text" name="place" value="').concat(esc(c.place), '"></label>\n<label class="f">Setlist (un tema por l\xEDnea; \xAB\u2014 Bis\xBB para un separador; \xAB \xB7 voz Manu\xBB detr\xE1s para una nota)<textarea name="set" style="min-height:220px">').concat(esc((c.set || []).join("\n")), '</textarea></label>\n<label class="f">C\xF3mo fue<textarea name="notes" style="font-family:inherit;font-size:16px">').concat(esc(c.notes), '</textarea></label>\n<label class="f">V\xEDdeos o \xE1lbumes (un enlace por l\xEDnea)<textarea name="videos" style="min-height:70px">').concat(esc((c.videos || []).join("\n")), '</textarea></label>\n<label class="f">Fuente<input type="text" name="src" value="').concat(esc(c.src), '"></label>\n<div class="row" style="justify-content:space-between"><span>').concat(isNew ? "" : '<button class="btn" value="del" formnovalidate id="kDel">Borrar</button>', '</span><span class="row"><button class="btn" value="cancel" formnovalidate>Cancelar</button><button class="btn pri" value="ok">Guardar</button></span></div></form>');
    d.showModal();
    const del = $("#kDel");
    if (del) del.onclick = (e) => {
      if (!del.dataset.sure) {
        e.preventDefault();
        del.dataset.sure = 1;
        del.textContent = "\xBFSeguro? Pulsa otra vez";
      }
    };
    $("#kf").onsubmit = (e) => {
      const v = e.submitter && e.submitter.value;
      if (v === "cancel") return;
      if (v === "del") {
        S.conciertos = conList().filter((x) => x.id !== c.id);
        save();
        rerender();
        return;
      }
      const o = Object.fromEntries(new FormData(e.target)), lines = (t) => String(t || "").split("\n").map((x) => x.trim()).filter(Boolean);
      const data = { date: o.date, title: o.title.trim(), place: o.place.trim(), notes: o.notes.trim(), set: lines(o.set), videos: lines(o.videos).map(kxVid).filter(Boolean), src: o.src.trim() };
      if (isNew) conList().push(__spreadValues({ id: c.id }, data));
      else Object.assign(conList().find((x) => x.id === c.id) || c, data);
      save();
      rerender();
    };
  }, rxNet2 = function(ok) {
    const was = RX.down;
    RX.down = !ok;
    if (was !== RX.down && typeof sxNet2 === "function") sxNet2(ok);
  }, rxView2 = function(c) {
    const m = new Map(RX.cols[c] || []);
    for (const o of RX.q) if (o.c === c) {
      if (o.d) m.delete(o.id);
      else m.set(o.id, o.b);
    }
    return m;
  }, rxEmit2 = function(c) {
    const m = rxView2(c);
    const snap = { docs: [...m].map(([id, b]) => ({ id, exists: true, data: () => b })), metadata: { fromCache: false } };
    (RX.subs[c] || []).forEach((s) => {
      try {
        s.cb(snap);
      } catch (e) {
        console.warn(e);
      }
    });
  }, rxEnq2 = function(op) {
    const i = RX.q.findIndex((o) => !o._f && o.c === op.c && o.id === op.id);
    if (i >= 0) RX.q.splice(i, 1);
    RX.q.push(op);
    rxSaveQ();
    clearTimeout(RX.ft);
    RX.ft = setTimeout(rxFlush, 400);
  }, rxLoop2 = function() {
    clearTimeout(RX.t);
    const ms = document.hidden ? 6e4 : RX.down ? 15e3 : 8e3;
    RX.t = setTimeout(() => {
      rxPull().then(() => {
        if (RX.q.length) rxFlush();
      }).finally(rxLoop2);
    }, ms);
  }, sxLocal2 = function(c) {
    const [k, sh] = SX_DEF[c], m = /* @__PURE__ */ new Map();
    if (sh === "list") {
      for (const it of S[k] || []) if (it && it.id && SX_ID.test(it.id)) m.set(it.id, it);
    } else if (sh === "map") {
      for (const [id, v] of Object.entries(S[k] || {})) if (v !== void 0 && SX_ID.test(id)) m.set(id, { v });
    } else for (const id of SX_ONE) if (S[id] !== void 0) m.set(id, { v: S[id] });
    return m;
  }, sxSeedIds2 = function(c) {
    const [k] = SX_DEF[c];
    if (!k) return null;
    let v;
    try {
      v = k === "ensayos" ? typeof ENS_SEED === "function" ? ENS_SEED() : [] : k === "conciertos" ? typeof KX_SEED === "function" ? KX_SEED() : [] : blank()[k];
    } catch (e) {
      return null;
    }
    return new Set(Array.isArray(v) ? v.map((x) => x && x.id) : Object.keys(v || {}));
  }, sxSet2 = function(c, m) {
    const [k, sh] = SX_DEF[c];
    if (sh === "list") {
      const cur = S[k] || [], ord = new Map(cur.map((x, i) => [x && x.id, i]));
      const list = [...m].map(([id, b]) => __spreadProps(__spreadValues({}, b), { id }));
      list.sort((a, b) => (ord.has(a.id) ? ord.get(a.id) : 1e9) - (ord.has(b.id) ? ord.get(b.id) : 1e9));
      S[k] = list.concat(cur.filter((x) => x && !(x.id && SX_ID.test(x.id))));
    } else if (sh === "map") {
      const keep = {};
      for (const [id, v] of Object.entries(S[k] || {})) if (!SX_ID.test(id)) keep[id] = v;
      for (const [id, b] of m) keep[id] = b ? b.v : void 0;
      S[k] = keep;
    } else for (const [id, b] of m) if (SX_ONE.includes(id) && b && b.v !== void 0) S[id] = b.v;
  }, sxDirty2 = function() {
    try {
      if (!SX.db || SX.ro) return;
    } catch (e) {
      return;
    }
    clearTimeout(SX.t);
    SX.t = setTimeout(sxPush2, 700);
  }, sxBaseLater2 = function() {
    clearTimeout(SX.bt);
    SX.bt = setTimeout(() => {
      for (const c of Object.keys(SX.last)) {
        if (!SX.ready[c]) continue;
        const b = {};
        for (const [id, j] of Object.entries(SX.last[c])) b[id] = sxH(j);
        SX.base[c] = b;
      }
      try {
        localStorage.setItem("primates.sxh", JSON.stringify(SX.base));
      } catch (e) {
      }
    }, 1500);
  }, sxPush2 = function() {
    clearTimeout(SX.t);
    if (!SX.db || SX.ro) return;
    for (const c of Object.keys(SX_DEF)) {
      if (!SX.ready[c]) continue;
      const cur = sxLocal2(c), last = SX.last[c] = SX.last[c] || {};
      for (const [id, b] of cur) {
        const j = JSON.stringify(b);
        if (last[id] !== j) {
          last[id] = j;
          const body = JSON.parse(j), k = c + "/" + id;
          SX_P.set(k, { op: "set", body });
          sxQ2(() => SX.db.collection(c).doc(id).set(body), k);
        }
      }
      for (const id of Object.keys(last)) if (!cur.has(id)) {
        delete last[id];
        const k = c + "/" + id;
        SX_P.set(k, { op: "del" });
        sxQ2(() => SX.db.collection(c).doc(id).delete(), k);
      }
    }
    sxBaseLater2();
  }, sxQ2 = function(fn, k) {
    const done = () => {
      if (k) SX_P.delete(k);
    };
    SX.q = SX.q.then(fn).then(done).catch((e) => {
      done();
      if ((e == null ? void 0 : e.code) === "invalid_argument" && !(window.claude && window.claude.band)) {
        if (!SX.ro) {
          SX.ro = true;
          SX.state = "ro";
          sxBadge2();
          toast2("Puedes ver lo compartido, pero no tienes permiso para escribir");
        }
      } else if ((e == null ? void 0 : e.code) === "quota_exceeded") toast2("La base de datos compartida est\xE1 llena");
      else if ((e == null ? void 0 : e.code) === "unavailable") return new Promise((r) => setTimeout(r, 800 + Math.random() * 800)).then(fn).catch(() => {
      });
      else console.warn("db", e);
    });
  }, sxRefresh2 = function(c) {
    const v = sxView();
    if (v === "datos") {
      const t = $("#js");
      if (!t || t.value !== t.defaultValue) return;
    }
    if (sxBusy()) sxPend = true;
    else rerender();
  }, sxApply2 = function(c, snap) {
    const R = new Map(snap.docs.map((d) => [d.id, sxClean(d.data())]));
    const last = SX.last[c] = SX.last[c] || {};
    if (!SX.ready[c]) {
      SX.ready[c] = true;
      const L = sxLocal2(c), base = SX.base[c] || null, M = /* @__PURE__ */ new Map();
      for (const [id, r] of R) {
        const rj = JSON.stringify(r);
        last[id] = rj;
        const l = L.get(id), bh = base && base[id];
        if (!l) {
          if (!(bh && bh === sxH(rj))) M.set(id, r);
          continue;
        }
        const lj = JSON.stringify(l);
        M.set(id, lj !== rj && bh && bh === sxH(rj) && sxH(lj) !== bh ? sxClean(l) : r);
      }
      const seeds = !base && R.size ? sxSeedIds2(c) : null;
      for (const [id, l] of L) if (!R.has(id)) {
        const bh = base && base[id];
        if (bh && bh === sxH(JSON.stringify(l))) continue;
        if (seeds && seeds.has(id)) continue;
        M.set(id, sxClean(l));
      }
      if (c === "ens" && !M.size && typeof ENS_SEED === "function") ENS_SEED().forEach((x) => M.set(x.id, x));
      S.prefs.sx = S.prefs.sx || {};
      S.prefs.sx[c] = 1;
      sxSet2(c, M);
      save();
      sxPush2();
    } else {
      sxPush2();
      const M = /* @__PURE__ */ new Map();
      for (const [id, r] of R) {
        const p = SX_P.get(c + "/" + id);
        if (p && p.op === "del") continue;
        if (p) M.set(id, sxClean(p.body));
        else {
          last[id] = JSON.stringify(r);
          M.set(id, r);
        }
      }
      for (const [k, p] of SX_P) if (k.startsWith(c + "/") && p.op === "set") {
        const id = k.slice(c.length + 1);
        if (!M.has(id)) M.set(id, sxClean(p.body));
      }
      for (const id of Object.keys(last)) if (!M.has(id) && !SX_P.has(c + "/" + id)) delete last[id];
      const before = JSON.stringify([...sxLocal2(c)]);
      sxSet2(c, M);
      if (JSON.stringify([...sxLocal2(c)]) === before) {
        sxBaseLater2();
        return;
      }
      save();
      sxBaseLater2();
    }
    sxRefresh2(c);
    sxBadge2();
  }, sxNet2 = function(ok) {
    if (!SX.db) return;
    if (ok) {
      if (SX.state === "slow" && Object.keys(SX_DEF).every((k) => SX.ready[k])) SX.state = SX.ro ? "ro" : "on";
    } else if (SX.state === "on" || SX.state === "wait") SX.state = "slow";
    sxBadge2();
  }, sxBadge2 = function() {
    const txt = SX.state === "on" ? "\u25CF Compartido con la banda" : SX.state === "ro" ? "\u25CF Compartido (solo lectura)" : SX.state === "wait" ? "\u25CB Conectando con los datos de la banda\u2026" : SX.state === "slow" ? "\u25CB Sin conexi\xF3n con los datos de la banda: lo que hagas se guarda aqu\xED y se enviar\xE1 al volver" : "\u25CB Guardado solo en este navegador";
    document.querySelectorAll(".sx-st").forEach((e) => {
      e.textContent = txt;
      e.dataset.s = SX.state;
    });
  }, viewHead2 = function(v) {
    const h = VH[v];
    if (!h) return;
    app.insertAdjacentHTML("afterbegin", '<header class="vh" style="--vh:'.concat(h[1], '" aria-hidden="true"><div class="vh-glow"></div><img class="').concat(VH_INK.includes(h[0]) ? "ink" : "", '" src="img/head/').concat(h[0], '.webp" alt="" width="320" height="320" decoding="async" fetchpriority="high"></header>'));
  }, vxInd2 = function() {
    const nav = document.getElementById("tabs");
    if (!nav) return;
    let ind = nav.querySelector(".ind");
    if (!ind) {
      ind = document.createElement("span");
      ind.className = "ind";
      ind.setAttribute("aria-hidden", "true");
      nav.prepend(ind);
    }
    const a = nav.querySelector("a[aria-current=page]");
    if (!a) {
      ind.style.width = "0";
      return;
    }
    ind.style.width = a.offsetWidth + "px";
    ind.style.transform = "translateX(".concat(a.offsetLeft, "px)");
    const l = a.offsetLeft - nav.scrollLeft, r = l + a.offsetWidth;
    if (l < 0 || r > nav.clientWidth) nav.scrollTo({ left: a.offsetLeft - nav.clientWidth / 2 + a.offsetWidth / 2, behavior: "smooth" });
  }, vxReveal2 = function() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    vxIO && vxIO.disconnect();
    const els = [...app.querySelectorAll(".card:not(.rv),.ph figure,ol.sl>li,.cx-card,.fx-sec,.ax-vid,.mem:not(.rv)")].filter((e) => !e.closest(".rv") && !e.closest("#fxStage"));
    if (!("IntersectionObserver" in window)) return;
    vxIO = new IntersectionObserver((es) => es.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add("in");
        vxIO.unobserve(en.target);
      }
    }), { rootMargin: "0px 0px -6% 0px" });
    let i = 0;
    els.forEach((e) => {
      if (e.classList.contains("in")) return;
      e.classList.add("rvx");
      e.style.setProperty("--d", Math.min(i++ % 8, 7) * 0.05 + "s");
      vxIO.observe(e);
    });
  }, vxAfter2 = function() {
    requestAnimationFrame(() => {
      vxInd2();
      vxReveal2();
    });
  }, vnSeg2 = function() {
    const v = vnOn();
    return '<div class="seg2 vn-seg" role="group" aria-label="Ver el repertorio como"><button class="btn '.concat(v ? "on" : "", '" data-vista="vinilos" aria-pressed="').concat(v, '">Portadas</button><button class="btn ').concat(v ? "" : "on", '" data-vista="lista" aria-pressed="').concat(!v, '">Lista</button></div>');
  }, vnSleeve2 = function(sg) {
    const al = vnAlb(sg), p = vnPal(sg), t = sg.title, w = Math.max(...t.split(/\s+/).map((x) => x.length), 1), f = Math.min(t.length <= 11 ? 0.15 : t.length <= 20 ? 0.115 : t.length <= 30 ? 0.092 : 0.074, 0.86 / (w * 0.62));
    return '<span class="vn-t" style="--a:'.concat(p[0], ";--b:").concat(p[1], ";--c:").concat(p[2], '"><span class="vn-sp"></span><span class="vn-f"><svg viewBox="0 0 100 100" aria-hidden="true">').concat(VN_ART[vnHash(sg.id) % VN_ART.length](p[2]), '</svg><span class="vn-top"><span>THE PRIMATES</span><span>').concat(esc(sg.key || ""), '</span></span><span class="vn-tt" style="font-size:calc(var(--s)*').concat(f.toFixed(3), ')">').concat(esc(t), "<small>").concat(esc(sg.artist), "</small></span>").concat(al ? '<img class="vn-cov'.concat((window.vnSeen || {})[al[0]] ? " in" : "", '" src="').concat(vnArt(al), '" data-k="').concat(al[0], '" alt="" width="400" height="400" decoding="sync" referrerpolicy="no-referrer" onload="this.classList.add(\'in\');(window.vnSeen=window.vnSeen||{})[this.dataset.k]=1" onerror="this.remove()">') : "", "</span></span>");
  }, vnMorph2 = function(prev, v, id) {
    if (prev === "setlist") VN.y = scrollY;
    if (!vnOn()) return null;
    const out = prev === "setlist" && v === "chords" && VN.id === id, back = prev === "chords" && v === "setlist" && song(S.view.last);
    if (!out && !back) return null;
    if (back) {
      if (VN.id !== S.view.last) VN.open = VN.play = false;
      VN.id = S.view.last;
      VN.box = S.setlist.includes(VN.id) ? "setlist" : "anterior";
    }
    const h = document.documentElement;
    h.classList.add("vn-morph");
    return { y: () => {
      if (back) return VN.y;
      const m = app.querySelector(".vn-mini");
      return m ? Math.max(0, m.getBoundingClientRect().top + scrollY - document.querySelector("header.top").offsetHeight - 16) : 0;
    }, end: () => h.classList.remove("vn-morph") };
  }, vnShelf2 = function() {
    const L = vnList(), sw = VN.swap;
    VN.swap = false;
    const tabs = '<div class="vn-box"><div class="seg2" role="group" aria-label="Caj\xF3n de temas">'.concat(Object.keys(VN_BOX).map((k) => '<button class="btn '.concat(k === VN.box ? "on" : "", '" type="button" data-box="').concat(k, '" aria-pressed="').concat(k === VN.box, '">').concat(VN_BOX[k][0], ' <span class="mut">').concat(VN_BOX[k][1]().length, "</span></button>")).join(""), "</div></div>");
    if (!L.length) return tabs + '<p class="mut" style="text-align:center;margin:28px 0 40px">Este caj\xF3n est\xE1 vac\xEDo.'.concat(VN.box === "lab" ? ' <a href="#ideas">Cuelga una en Ideas</a>.' : "", "</p>");
    return tabs + '<div class="vn'.concat(sw ? " swap" : "", '" id="vn" role="group" aria-label="Colecci\xF3n de portadas: ').concat(VN_BOX[VN.box][0], '"><ul class="vn-rail" id="vnRail">').concat(L.map((s, i) => '<li><button class="vn-d" type="button" data-i="'.concat(i, '" tabindex="-1" aria-label="').concat(esc("Portada ".concat(i + 1, " de ").concat(L.length, ": ").concat(s.title, ", ").concat(s.artist)), '"></button></li>')).join(""), '</ul>\n<div class="vn-info"><div id="vnNow" aria-live="polite"></div><div id="vnMore"></div></div>\n<div class="vn-nav"><button class="btn" id="vnPrev" type="button" aria-label="Portada anterior">\u2039</button><input type="range" id="vnBar" min="1" max="').concat(L.length, '" value="1" aria-label="Recorrer la colecci\xF3n"><button class="btn" id="vnNext" type="button" aria-label="Portada siguiente">\u203A</button></div></div>');
  }, vnBind2 = function() {
    app.querySelectorAll("[data-vista]").forEach((b) => b.onclick = () => {
      S.prefs.vista = b.dataset.vista;
      VN.open = VN.play = false;
      save();
      rerender();
      const n = app.querySelector('[data-vista="'.concat(S.prefs.vista, '"]'));
      n && n.focus({ preventScroll: true });
    });
    app.querySelectorAll("[data-box]").forEach((b) => b.onclick = () => {
      if (VN.box === b.dataset.box) return;
      VN.box = b.dataset.box;
      VN.id = null;
      VN.open = VN.play = false;
      VN.swap = true;
      rerender();
      const n = app.querySelector('[data-box="'.concat(VN.box, '"]'));
      n && n.focus({ preventScroll: true });
    });
    const box = $("#vn");
    if (!box) return;
    const L = vnList(), rail = $("#vnRail"), li = [...rail.children], D = li.map((x) => x.firstElementChild), bar = $("#vnBar"), drawn = /* @__PURE__ */ new Set();
    let cur = -1, pitch = 1, tick = 0;
    const infoMore = () => {
      const sg = L[cur], m = $("#vnMore");
      if (!VN.open) {
        m.innerHTML = sg.lab ? "" : '<div class="vn-ly">'.concat(lyGo2(sg.id), '<a class="btn" href="#chords-').concat(esc(sg.id), '">Ficha</a></div>');
        return;
      }
      const al = vnAlb(sg), by = al ? '<p class="small mut" style="margin:0">Portada: \xAB'.concat(esc(al[2]), "\xBB (").concat(al[3], ') \xB7 <a href="https://music.apple.com/es/album/').concat(al[1], '" target="_blank" rel="noopener noreferrer">Apple Music \u2197</a></p>') : "";
      if (sg.lab) {
        const l = sg.lab, vt = Object.values(l.votes || {}).filter(Boolean).length;
        m.innerHTML = '<div class="vn-more"><div class="row"><span class="pill">'.concat(esc(l.type || "Idea"), '</span><span class="pill">').concat(esc(NX_ST[nxSt(l)]), '</span><span class="pill">').concat(vt, " ").concat(vt === 1 ? "voto" : "votos", "</span></div>").concat(l.songs ? '<div class="small">'.concat(esc(l.songs).split(";").map((x) => x.trim()).filter(Boolean).join(" \u2192 "), "</div>") : "", '<div class="row"><a class="btn pri" href="#ideas">Ver en Ideas</a><button class="btn" type="button" id="vnShut">Cerrar</button></div>').concat(by, "</div>");
        $("#vnShut").onclick = () => {
          open2(false);
          D[cur].focus({ preventScroll: true });
        };
        return;
      }
      const n = S.setlist.indexOf(sg.id), sp = spOf(sg), k = vnKey(sg), tr = sg.tr || 0;
      m.innerHTML = '<div class="vn-more"><div class="row">'.concat(sg.key ? '<span class="pill">Tono '.concat(esc(sg.key)).concat(tr && k ? " \u2192 " + esc(nm2(k.r + tr, flatKey((k.r + tr + 12) % 12, false))) : "", "</span>") : "", '<span class="pill">').concat(n >= 0 ? "Setlist \xB7 n\xBA " + (n + 1) : "Repertorio anterior", "</span>").concat(S.local[sg.id] ? '<span class="pill">Letra y acordes</span>' : sg.chart ? '<span class="pill">Acordes</span>' : '<span class="pill warn">Sin cifrado</span>', '</div>\n<div class="row">').concat(lyGo2(sg.id), '<a class="btn" href="#chords-').concat(esc(sg.id), '">Ficha</a>').concat(sp && CAN_EMBED ? '<button class="btn" type="button" id="vnPlay" aria-expanded="'.concat(VN.play, '">').concat(VN.play ? "Cerrar reproductor" : "Escuchar aqu\xED", "</button>") : "", '<a class="btn" href="').concat(esc(spLink(sg)), '" target="_blank" rel="noopener noreferrer">').concat(sp ? "Spotify" : "Buscar en Spotify", ' \u2197</a><button class="btn" type="button" id="vnShut">Cerrar</button></div>\n').concat(VN.play && sp && CAN_EMBED ? '<div class="vn-play"><iframe src="https://open.spotify.com/embed/'.concat(esc(sp.type), "/").concat(esc(sp.id), '?utm_source=generator" title="Spotify: ').concat(esc(sg.title), '" allow="autoplay; clipboard-write; encrypted-media; fullscreen" loading="lazy"></iframe></div>') : "").concat(by, "</div>");
      $("#vnShut").onclick = () => {
        open2(false);
        D[cur].focus({ preventScroll: true });
      };
      const pl = $("#vnPlay");
      if (pl) pl.onclick = () => {
        VN.play = !VN.play;
        infoMore();
        $("#vnPlay").focus({ preventScroll: true });
      };
    };
    const open2 = (on) => {
      const d = D[cur];
      if (!d.firstElementChild) return;
      VN.open = on;
      if (!on) VN.play = false;
      d.classList.toggle("open", on);
      d.setAttribute("aria-expanded", on);
      box.classList.toggle("has-open", on);
      infoMore();
    };
    const select = (i) => {
      if (i === cur) return;
      if (cur >= 0) {
        if (VN.open) open2(false);
        D[cur].tabIndex = -1;
        D[cur].removeAttribute("aria-expanded");
        D[cur].removeAttribute("aria-current");
        li[cur].classList.remove("cur");
      }
      cur = i;
      const sg = L[i];
      VN.id = sg.id;
      D[i].tabIndex = 0;
      D[i].setAttribute("aria-current", "true");
      D[i].setAttribute("aria-expanded", "false");
      li[i].classList.add("cur");
      bar.value = i + 1;
      bar.setAttribute("aria-valuetext", "".concat(i + 1, " de ").concat(L.length, ": ").concat(sg.title));
      $("#vnNow").innerHTML = "<h3>".concat(esc(sg.title), '</h3><div class="mut">').concat(esc(sg.artist), ' \xB7 <span class="small">').concat(i + 1, " de ").concat(L.length, "</span></div>");
      $("#vnPrev").disabled = i === 0;
      $("#vnNext").disabled = i === L.length - 1;
      infoMore();
    };
    const paint = () => {
      tick = 0;
      if (!rail.isConnected) return;
      const c = rail.scrollLeft / pitch, s = D[0].offsetWidth, calm = vnCalm(), mid = Math.max(0, Math.min(L.length - 1, Math.round(c)));
      drawn.forEach((i) => {
        if (Math.abs(i - mid) > VN_NEAR && D[i] !== document.activeElement) {
          D[i].textContent = "";
          D[i].style.transform = "";
          drawn.delete(i);
        }
      });
      for (let i = Math.max(0, mid - VN_NEAR); i <= Math.min(L.length - 1, mid + VN_NEAR); i++) {
        if (!drawn.has(i)) {
          D[i].innerHTML = vnSleeve2(L[i]);
          drawn.add(i);
        }
        const d = i - c, e = Math.max(-1, Math.min(1, d)), a = Math.abs(e);
        li[i].style.zIndex = 50 - Math.round(Math.abs(d) * 4);
        D[i].style.transform = "perspective(".concat(Math.round(s * 3.2), "px) translateX(").concat((e * s * 0.36).toFixed(1), "px) scale(").concat((1 - a * 0.14).toFixed(3), ")").concat(calm ? "" : " rotateY(".concat((-e * 50).toFixed(1), "deg)"));
      }
      select(mid);
    };
    const ask = () => {
      if (!tick) tick = requestAnimationFrame(paint);
    };
    const go = (i, now) => {
      i = Math.max(0, Math.min(L.length - 1, i));
      rail.scrollTo({ left: i * pitch, behavior: now || vnCalm() ? "auto" : "smooth" });
    };
    const measure = () => {
      pitch = li.length > 1 ? li[1].offsetLeft - li[0].offsetLeft : li[0].offsetWidth || 1;
    };
    measure();
    const at = Math.max(0, L.findIndex((s) => s.id === VN.id)), was = VN.open && L[at].id === VN.id, play = VN.play;
    VN.open = false;
    rail.scrollLeft = at * pitch;
    paint();
    if (was) {
      VN.play = play;
      open2(true);
    }
    rail.addEventListener("scroll", ask, { passive: true });
    rail.onclick = (e) => {
      const b = e.target.closest(".vn-d");
      if (!b) return;
      const i = +b.dataset.i;
      if (i === cur) open2(!VN.open);
      else go(i);
    };
    rail.onkeydown = (e) => {
      const to = { ArrowRight: cur + 1, ArrowLeft: cur - 1, Home: 0, End: L.length - 1 }[e.key];
      if (to !== void 0) {
        e.preventDefault();
        const i = Math.max(0, Math.min(L.length - 1, to));
        go(i, true);
        paint();
        D[i].focus({ preventScroll: true });
      }
    };
    box.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && VN.open) {
        e.preventDefault();
        open2(false);
        D[cur].focus({ preventScroll: true });
      }
    });
    $("#vnPrev").onclick = () => go(cur - 1);
    $("#vnNext").onclick = () => go(cur + 1);
    bar.oninput = () => go(bar.value - 1, true);
    if ("ResizeObserver" in window) {
      let w = rail.clientWidth;
      new ResizeObserver(() => {
        if (!rail.isConnected || rail.clientWidth === w) return;
        w = rail.clientWidth;
        const i = cur;
        measure();
        rail.scrollLeft = i * pitch;
        paint();
      }).observe(rail);
    }
  }, ptData2 = function() {
    const c = conLast(), L = c ? conSongs(c) : [];
    return L.length ? { c, L } : { c: null, L: S.setlist.map(song).filter(Boolean) };
  }, ptHero2 = function() {
    const { c, L } = ptData2(), i = ptAt(L), k = L[i] ? ptCol(L[i]) : ptCol({ id: "" });
    return '<section class="pt" id="pt" style="--pb:'.concat(k[0], ";--pa:").concat(k[1], '"><div class="hero hero2"><div class="logo"><div class="face"><img fetchpriority="high" src="img/logo.webp" alt="Logo de The Primates: primate con chaqueta de Sgt. Pepper" width="480" height="480"><img class="ceja" src="img/logo-ceja.png" alt="" aria-hidden="true"></div></div>\n<h1>7 primates, una banda.</h1></div>\n<img class="pt-esc" id="ptEsc" src="img/banda-1000.webp" srcset="img/banda-1000.webp 1000w,img/banda-2000.webp 2000w" sizes="(max-width:1100px) 100vw,1100px" width="2000" height="1360" decoding="async" alt="Pap\xE1 Primate, Manu, \xC1lex, Joako, Jimmy, Pablito y Carlitos, siete primates apoyados en una pared de ladrillo">\n').concat(L.length ? '<div class="wrap"><div class="pt-lin"><h2>'.concat(c ? "\xDAltimo concierto" : "Setlist actual", "</h2>").concat(c ? '<a href="#conciertos">'.concat(esc(kxLabel(c)), " \u203A</a>") : '<a href="#setlist">Ver setlist \u203A</a>', '</div></div>\n<div class="pt-cin" aria-hidden="true"><div class="pt-tir" id="ptTir">').concat(L.map((s, j) => '<span data-i="'.concat(j, '">').concat(esc(s.title), "</span>")).join(""), '</div></div>\n<div class="pt-dis" role="group" aria-label="').concat(c ? "Portadas del \xFAltimo concierto" : "Portadas del setlist", '"><ul class="pt-rail" id="ptRail">').concat(L.map((s, j) => '<li><button class="pt-d" type="button" data-i="'.concat(j, '" tabindex="-1" aria-label="').concat(esc("Portada ".concat(j + 1, " de ").concat(L.length, ": ").concat(s.title, ", ").concat(s.artist)), '"></button></li>')).join(""), '</ul></div>\n<div class="wrap"><div class="pt-now" id="ptNow" aria-live="polite"></div>\n<div class="pt-ac"><button class="btn fl" type="button" id="ptPrev" aria-label="Portada anterior">\u2039</button><button class="btn pri" type="button" id="ptAc" data-ly="">Letra y acordes</button><a class="btn" id="ptSp" href="https://open.spotify.com" target="_blank" rel="noopener noreferrer">Spotify \u2197</a><button class="btn fl" type="button" id="ptNext" aria-label="Portada siguiente">\u203A</button></div></div>') : "", "</section>");
  }, lcFromLA2 = function(id, part, text) {
    const P = LA[id] && LA[id].p[part];
    if (!P) return null;
    const L = text.split("\n");
    if (L.length !== P.n || text.split(/\s+/).filter(Boolean).length !== P.w) return null;
    const m = {}, x = new Set(P.x || []);
    for (const e of P.l.split(";")) {
      const i = e.indexOf(":");
      m[e.slice(0, i)] = e.slice(i + 1).split(" ").map((t) => {
        const a = t.lastIndexOf("@");
        return { t: t.slice(0, a), j: +t.slice(a + 1) };
      });
    }
    const s = P.s || LA[id].s;
    return { s, lines: L.map((l, i) => ({ w: l.split(/\s+/).filter(Boolean), c: m[i] || [], x: s !== "pdf" || x.has(i) })) };
  }, lcFromPro2 = function(t) {
    const out = [];
    let any = false;
    for (const l of t.split("\n")) {
      if (/^\s*[#{|]/.test(l) || /-{4,}/.test(l)) continue;
      let plain = "";
      const c = [];
      l.split(/(\[[^\]]*\])/).forEach((s) => {
        const k = s.match(/^\[(.*)\]$/);
        if (k) {
          if (parseCh(k[1])) c.push({ t: k[1], at: plain.length });
        } else plain += s;
      });
      if (l.trim() && !plain.trim()) continue;
      if (!c.length && plain.trim() && isChordLine(plain.trim().split(/\s+/))) continue;
      const sp = [];
      plain.replace(/\S+/g, (w, i) => {
        sp.push([w, i + w.length]);
      });
      any = any || c.length > 0;
      out.push({ w: sp.map((a) => a[0]), c: c.map((o) => {
        const j = sp.findIndex((a) => o.at < a[1]);
        return { t: o.t, j: j < 0 ? sp.length : j };
      }), x: false });
    }
    return any ? { s: "local", lines: out } : null;
  }, lcRender2 = function(sg, parts) {
    var _a2, _b2;
    const key = parseCh(LA[sg.id] && LA[sg.id].k || sg.key || "C") || { r: 0, q: "" }, local = parts[0].s === "local", base = ctx2(sg);
    const c = { shift: base.t - base.capo + (local ? ((_a2 = S.localCapo) == null ? void 0 : _a2[sg.id]) || 0 : 0), flats: base.flats }, off = local ? ((_b2 = S.localCapo) == null ? void 0 : _b2[sg.id]) || 0 : 0;
    const q = {};
    parts.forEach((p) => p.lines.forEach((l) => l.c.forEach((o) => {
      const a = parseCh(o.t);
      if (a && !a.nc) {
        const k = q[a.r] = q[a.r] || [0, 0];
        k[lcMin(a) ? 1 : 0]++;
      }
    })));
    const col = (t) => {
      const a = parseCh(t);
      if (!a || a.nc) return "#f5f5f7";
      const b = LC_COL[(a.r + off - key.r + 24) % 12], k = q[a.r] || [0, 0], m = lcMin(a) ? 1 : 0;
      return k[0] && k[1] && (k[m] < k[1 - m] || k[m] === k[1 - m] && m) ? "#" + [1, 3, 5].map((i) => Math.round(parseInt(b.slice(i, i + 2), 16) * 0.45 + 140).toString(16)).join("") : b;
    };
    const nme = (t) => {
      const a = parseCh(t);
      return a ? chName2(a, c) : t;
    }, used = /* @__PURE__ */ new Map();
    let cur = null, apx = false;
    const chip = (o, x) => {
      const n = nme(o.t);
      if (!used.has(n)) used.set(n, col(o.t));
      if (x) apx = true;
      return '<b class="lc-c'.concat(x ? " x" : "", '" style="color:').concat(col(o.t), '">').concat(esc(n), "</b>");
    };
    const body = parts.map((p) => (p.h ? '<p class="lc-h">'.concat(esc(p.h), "</p>") : "") + p.lines.map((l) => {
      if (!l.w.length) return '<p class="gap"></p>';
      const cs = [...l.c].sort((a, b) => a.j - b.j), W = l.w.length;
      let h = "", i = 0, k = 0;
      const seg = (ch, a, b) => {
        const wd = l.w.slice(a, b), st = cur ? ' style="color:'.concat(col(cur), '"') : "";
        return '<span class="lc-s"><span class="lc-t">'.concat(ch, "</span><span").concat(st, ">").concat(esc(wd[0] || "\xA0"), "</span></span> ").concat(wd.length > 1 ? "<span".concat(st, ">").concat(esc(wd.slice(1).join(" ")), "</span> ") : "");
      };
      while (i < W || k < cs.length) {
        const at = k < cs.length ? Math.min(cs[k].j, W) : W;
        if (at > i) {
          h += cur || cs.length ? "<span".concat(cur ? ' style="color:'.concat(col(cur), '"') : "", ">").concat(esc(l.w.slice(i, at).join(" ")), "</span> ") : esc(l.w.slice(i, at).join(" ")) + " ";
          i = at;
          continue;
        }
        let ch = "";
        while (k < cs.length && Math.min(cs[k].j, W) === at) {
          ch += chip(cs[k], l.x);
          cur = cs[k].t;
          k++;
        }
        const nx = k < cs.length ? Math.min(cs[k].j, W) : W;
        h += seg(ch, i, nx);
        i = Math.max(i, nx);
        if (at >= W) break;
      }
      return '<p class="'.concat(cs.length ? "lc" : "lc0", '">').concat(h, "</p>");
    }).join("")).join('<p class="gap"></p><p class="gap"></p>');
    const srcs = [...new Set(parts.map((p) => p.s))];
    return {
      leg: '<div class="lc-leg" aria-label="Color de cada acorde">'.concat([...used].map(([n, k]) => '<span style="color:'.concat(k, '">').concat(esc(n), "</span>")).join("")).concat(apx ? "<small>- - - aproximado</small>" : "", "</div>"),
      html: body,
      note: srcs.map((s) => LC_SRC[s]).join(" ") + (srcs[0] === "pdf" && apx ? " Lo subrayado a trazos no sale en \xE9l: est\xE1 estimado por las partes que se repiten." : "")
    };
  }, lyLocal2 = function(sg) {
    const t = S.local[sg.id];
    if (!t) return "";
    const out = t.split("\n").filter((l) => !/^\s*[#{|]/.test(l) && !/-{4,}/.test(l)).map((l) => {
      const x = l.replace(/\[[^\]]*\]/g, "").trimEnd();
      return l.trim() && !x.trim() ? null : x;
    }).filter((l) => l != null).join("\n").replace(/\n{3,}/g, "\n\n").trim();
    return out.length > 40 ? out : "";
  }, lyPick2 = function(list, title, artist) {
    const t = lyN(title), a = lyN(artist), seen = /* @__PURE__ */ new Set();
    return list.map((r) => {
      const rt = lyN(r.trackName || r.name), ra = lyN(r.artistName), ok = r.plainLyrics && ra && rt && (ra === a || ra.includes(a) || a.includes(ra)) && (rt === t || rt.startsWith(t + " ") || t.startsWith(rt + " "));
      return ok ? { r, p: (rt === t ? 4 : 0) + (ra === a ? 2 : 0) - (/\blive\b|en vivo|directo|karaoke|remix|demo/i.test((r.trackName || "") + " " + (r.albumName || "")) ? 3 : 0) } : null;
    }).filter(Boolean).sort((x, y) => y.p - x.p).map((x) => x.r).filter((r) => {
      const k = lyN(r.plainLyrics).slice(0, 400);
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
  }, lyHtml2 = function(sg, c) {
    const ps = c.p.map((p) => {
      const a = c.n ? null : lcFromLA2(sg.id, p.k, p.t);
      return a && __spreadProps(__spreadValues({}, a), { h: p.h });
    });
    if (ps.every(Boolean)) {
      const r = lcRender2(sg, ps);
      return [r.html, r.leg, r.note];
    }
    return [c.p.map((p) => (p.h ? '<p class="lc-h">'.concat(esc(p.h), "</p>") : "") + lyPlain(p.t)).join('<p class="gap"></p><p class="gap"></p>'), "", LA[sg.id] ? "Esta versi\xF3n de la letra no tiene los acordes colocados." : "Este tema a\xFAn no tiene los acordes colocados sobre la letra. Si importas su cifra desde la ficha, saldr\xE1n en color."];
  }, lyOpen2 = function(id) {
    S.prefs.stLy = true;
    save();
    openStage2(id);
  }, lyGo2 = function(id, at = "") {
    return '<button class="btn pri" type="button" data-ly="'.concat(esc(id), '"').concat(at, ">Letra y acordes</button>");
  }, ofCount2 = function() {
    const l = S.setlist.map(song).filter(Boolean);
    return [l.filter(ofReady).length, l.length];
  }, ofBtn2 = function() {
    const [a, n] = ofCount2();
    return '<button class="btn" id="ofGo" type="button" aria-describedby="ofSt">Preparar concierto</button><span class="small mut of-st" id="ofSt" role="status">'.concat(ofRun ? "Guardando ".concat(ofDone, "/").concat(ofTot, "\u2026") : a === n ? "Listo para tocar sin cobertura en este dispositivo (".concat(n, " temas).") : "".concat(a, " de ").concat(n, " temas guardados para tocar sin cobertura."), "</span>");
  }, ofPaint2 = function(t) {
    const e = $("#ofSt");
    if (e) e.textContent = t;
  }, ofSw2 = function(now) {
    if (!("serviceWorker" in navigator) || location.protocol === "file:") return;
    const warm = () => {
      try {
        const u = [...new Set(performance.getEntriesByType("resource").map((r) => r.name).filter((n) => {
          try {
            const x = new URL(n);
            return x.origin === location.origin && !/\/(api|_blob)\//.test(x.pathname);
          } catch (e) {
            return false;
          }
        }))];
        caches.open("jungle-v1").then((c) => Promise.all(u.map((x) => c.match(x).then((h) => h || c.add(x).catch(() => {
        }))))).catch(() => {
        });
      } catch (e) {
      }
    };
    const go = () => navigator.serviceWorker.register("sw.js").then(() => navigator.serviceWorker.ready).then(warm).catch(() => {
    });
    if (now || document.readyState === "complete") go();
    else addEventListener("load", go);
  };
  var avatar = avatar2, nextEns = nextEns2, seedSongs = seedSongs2, toast = toast2, ctx = ctx2, nm = nm2, chName = chName2, shape = shape2, guitarSVG = guitarSVG2, pianoSVG = pianoSVG2, diagram = diagram2, chartText = chartText2, renderChart = renderChart2, mergeRows = mergeRows2, loadPdfJs = loadPdfJs2, links = links2, refCard = refCard2, nxSub = nxSub2, route = route2, reveal = reveal2, stopScroll = stopScroll2, startScroll = startScroll2, songDialog = songDialog2, setLocal = setLocal2, importBundle = importBundle2, importDialog = importDialog2, noteEditor = noteEditor2, stageList = stageList2, drawStage = drawStage2, openStage = openStage2, closeStage = closeStage2, labDialog = labDialog2, fxMap = fxMap2, fxCtx = fxCtx2, fxRoman = fxRoman2, fxVocab = fxVocab2, fxChords = fxChords2, fxCheck = fxCheck2, fxMus = fxMus2, fxCard = fxCard2, fxEditCard = fxEditCard2, fxMapPanel = fxMapPanel2, fxCfUrl = fxCfUrl2, fxPlayPanel = fxPlayPanel2, fxLetraCard = fxLetraCard2, fxArrPanel = fxArrPanel2, fxStageDraw = fxStageDraw2, fxStageOpen = fxStageOpen2, fxStageClose = fxStageClose2, fxKey = fxKey2, fxMount = fxMount2, fxBind = fxBind2, fxFromChart = fxFromChart2, spParse = spParse2, ytParse = ytParse2, metTick = metTick2, metDot = metDot2, metStart = metStart2, metStop = metStop2, acf = acf2, tunStop = tunStop2, tunLoop = tunLoop2, refTone = refTone2, ytLoad = ytLoad2, ytOpen = ytOpen2, ytStop = ytStop2, axAB = axAB2, axPanel = axPanel2, axBind = axBind2, axStop = axStop2, gcalUrl = gcalUrl2, icsText = icsText2, ensDialog = ensDialog2, fxSpFake = fxSpFake2, fxSpCard = fxSpCard2, labCard = labCard2, cxCard = cxCard2, cxDialog = cxDialog2, nxWho = nxWho2, gxCard = gxCard2, gxDialog = gxDialog2, kxSong = kxSong2, kxStats = kxStats2, kxDialog = kxDialog2, rxNet = rxNet2, rxView = rxView2, rxEmit = rxEmit2, rxEnq = rxEnq2, rxLoop = rxLoop2, sxLocal = sxLocal2, sxSeedIds = sxSeedIds2, sxSet = sxSet2, sxDirty = sxDirty2, sxBaseLater = sxBaseLater2, sxPush = sxPush2, sxQ = sxQ2, sxRefresh = sxRefresh2, sxApply = sxApply2, sxNet = sxNet2, sxBadge = sxBadge2, viewHead = viewHead2, vxInd = vxInd2, vxReveal = vxReveal2, vxAfter = vxAfter2, vnSeg = vnSeg2, vnSleeve = vnSleeve2, vnMorph = vnMorph2, vnShelf = vnShelf2, vnBind = vnBind2, ptData = ptData2, ptHero = ptHero2, lcFromLA = lcFromLA2, lcFromPro = lcFromPro2, lcRender = lcRender2, lyLocal = lyLocal2, lyPick = lyPick2, lyHtml = lyHtml2, lyOpen = lyOpen2, lyGo = lyGo2, ofCount = ofCount2, ofBtn = ofBtn2, ofPaint = ofPaint2, ofSw = ofSw2;
  const MEMBERS = [
    {
      id: "papa",
      name: "Pap\xE1 Primate",
      role: "Bater\xEDa (y multiinstrumentista)",
      img: "img/papa.webp",
      av: { hair: "grey", beard: "#8e8e8e", bg: ["#c7c7cc", "#8e8e93"] },
      bio: "La presencia tutelar. Llega tarde a los ensayos, pero cuando se sienta convierte \xABel pur\xE9 sonoro en groove\xBB. Escucha el tema con cascos, decodifica la bater\xEDa y la clava. Ya descargaba amplis en los noventa."
    },
    {
      id: "manu",
      name: "Manu",
      role: "Voz",
      img: "img/manu.webp",
      av: { hair: "bald", beard: "#6b6b6b", bg: ["#d1d1d6", "#7c7c80"] },
      bio: "Nuestro Portu, el \xFAltimo en llegar: vino para un fin de semana y se qued\xF3. Anti-postureo, humor punzante y manos de artificiero con todos los cacharros de la sala. Debut\xF3 como vocalista en la Sala Caravan; de su repertorio, \xABLa Matar\xE9\xBB y la empinad\xEDsima \xABCreep\xBB."
    },
    {
      id: "alex",
      name: "\xC1lex",
      role: "Voz y guitarra r\xEDtmica y solista",
      img: "img/alex.webp",
      av: { hair: "dark", beard: "#2c2c2e", bg: ["#aeaeb2", "#48484a"] },
      bio: "El frontman. Cre\xF3 el grupo en 2015, lo toca todo y lo canta con descaro punky. Su Fender va anclada en el 10. Para el bis: Proud Mary, Bobby Jean, Sympathy for the Devil y Knockin\u2019 on Heaven\u2019s Door."
    },
    {
      id: "joako",
      name: "Joako",
      role: "Guitarra mel\xF3dica, arreglos y producci\xF3n",
      img: "img/joako.webp",
      av: { hair: "short", beard: null, bg: ["#e5e5ea", "#8e8e93"] },
      bio: "El verso suelto en el exilio neerland\xE9s. Analista del sonido, cautivo de la s\xEDncopa, compositor y productor. Culpable de la primera p\xFAa y del primer Sol mayor de Jimmy."
    },
    {
      id: "jimmy",
      name: "Jimmy",
      role: "Teclados y sintes (CK61), guitarra y organizaci\xF3n",
      img: "img/jimmy.webp",
      av: { hair: "bald", beard: "#3a3a3c", smile: 1, bg: ["#c7c7cc", "#636366"] },
      bio: "Jaime. Se compr\xF3 una Strato en Wallapop en 2015, aprendi\xF3 Smoke on the Water y ya no par\xF3. Reserva la sala, monta el setlist y escribe la cr\xF3nica. \xABJimmy, t\xFA haces que esto pase\xBB, seg\xFAn Pablo."
    },
    {
      id: "pablito",
      name: "Pablito",
      role: "Bajo",
      img: "img/pablito.webp",
      av: { hair: "cap", beard: "#5a5a5c", bg: ["#d1d1d6", "#636366"] },
      bio: "O\xEDdo irritantemente fino y versatilidad garajera. Si baja la mirada y empieza el baile pendular, \xABest\xE1 sonando\xBB. Su kriptonita: tocar Hotel California por tercera vez. Asignatura pendiente: cantar Don\u2019t Let Me Down."
    },
    {
      id: "carlitos",
      name: "Carlitos",
      role: "Piano, teclados y bater\xEDa \xB7 el primate junior",
      img: "img/carlitos.webp",
      av: { hair: "kid", beard: null, kid: 1, bg: ["#e5e5ea", "#aeaeb2"] },
      bio: "Carlos, hijo de Pablo. Se estren\xF3 con la banda en el verano de 2024 y fue presentado como nuevo miembro en el 10\xBA aniversario: bater\xEDa en Rock and Roll y piano en el resto."
    }
  ];
  const mav = (id, cls) => {
    const m = typeof id === "string" ? MEMBERS.find((x) => x.id === id) : id;
    return m ? '<img class="mav'.concat(cls ? " " + cls : "", '" src="').concat(m.img || "", '" alt="" width="22" height="22" loading="lazy">') : "";
  };
  const mnm = (id, cls) => {
    const m = typeof id === "string" ? MEMBERS.find((x) => x.id === id) : id;
    return m ? '<span class="mnm">'.concat(mav(m, cls)).concat(esc(m.name), "</span>") : "";
  };
  const DRAFT = "Borrador propio de la banda (solo acordes, sin letra). Revisar en ensayo.";
  const SONGS = [
    { id: "with-a-little-help", title: "With a Little Help From My Friends", artist: "Joe Cocker", key: "E", capo: 0, bpm: null, ver: "Versi\xF3n de Joe Cocker (1968), en comp\xE1s ternario lento (6/8). Tono y BPM de la banda por confirmar.", chart: "{Intro \xB7 \xF3rgano y guitarra}\n| E . . | B . . | C#m . . | A . . |\n| E . . | B . . | C#m . . | A . . |\n{Estrofa}\n| E . B | F#m . . | F#m . B7 | E . . |\n| E . B | F#m . . | F#m . B7 | E . . |\n{Estribillo}\n| D . A | E . . | D . A | E . . | D . A | E . . |\n{Puente}\n| C#m7 . . | F#7 . . | E . D | A . . |\n| C#m7 . . | F#7 . . | E . D | A . . |\n{Final \xB7 crescendo con coros}\n| D . A | E . . | D . A | E . . | E . . | N.C. |\n# Borrador sobre la armon\xEDa de base: revisad con la grabaci\xF3n de Cocker la intro, los cortes y el final largo." },
    { id: "roadhouse-blues", title: "Roadhouse Blues", artist: "The Doors", key: "E", capo: 0, bpm: null, ver: "Versi\xF3n de estudio de Morrison Hotel (1970).", chart: "{Intro \xB7 riff}\n| E . . . | E . . . | E . . . | E . . . |\n# Riff de shuffle en E: bajo y guitarra al un\xEDsono.\n{Estrofa (blues de 12)}\n| E7 . . . | E7 . . . | E7 . . . | E7 . . . |\n| A7 . . . | A7 . . . | E7 . . . | E7 . . . |\n| B7 . . . | A7 . . . | E7 . . . | B7 . . . |\n{Estribillo}\n| G . . . | A . . . | E . . . | E . . . |\n# Estribillo: revisar si va G-A-E o con B7 de paso.\n{Solo}\n| E7 . . . | (sobre la estrofa, x2)\n{Final}\n| E7 . . . | B7 . . . | E7 . . . | N.C. |" },
    { id: "go-your-own-way", title: "Go Your Own Way", artist: "Fleetwood Mac", key: "F", capo: 0, bpm: null, ver: "Versi\xF3n de Rumours (1977). Trabajada en diciembre.", chart: "{Intro}\n| F . . . | F . . . |\n{Estrofa}\n| F . . . | C . . . | Bb . . . | Bb . F . |\n| F . . . | C . . . | Bb . . . | Bb . F . |\n{Pre-estribillo}\n| Dm . C . | Bb . . . | Dm . C . | Bb . C . |\n{Estribillo}\n| Dm . . . | Bb . C . | Dm . . . | Bb . C . |\n| Dm . . . | Bb . C . | Dm . . . | Bb . C . |\n{Solo}\n| Dm . . . | Bb . C . | (sobre el estribillo, repetir)\n{Final}\n| Dm . . . | Bb . C . | (repetir y fade o corte)" },
    { id: "come-together", title: "Come Together", artist: "The Beatles", key: "D", capo: 0, bpm: null, ver: "Tono de vuestro PDF: D.", chart: "{Riff}\n| Dm . . . | Dm . . . |\n{Estrofa}\n| Dm . . . | Dm . . . | A . . . | G . A . |\n{Estribillo}\n| Bm . . . | A . . . | G . . . | A . . . |\n{Final}\n| Dm . . . | (riff, repetir)" },
    { id: "get-back", title: "Get Back", artist: "The Beatles", key: "D", capo: 0, bpm: null, ver: "Tono de vuestro PDF: D (el original va en A).", chart: "{Intro}\n| D . . . | D . . . |\n{Estrofa}\n| D . . . | D . . . | G . . . | D . . . |\n{Estribillo}\n| D . . . | D . . . | G . . . | D . . . |\n{Solo}\n| D . . . | (sobre la estrofa)" },
    { id: "born-to-be-wild", title: "Born To Be Wild", artist: "Steppenwolf", key: "Em", capo: 0, bpm: null, ver: "Tono de vuestro PDF: Em.", chart: "{Intro \xB7 riff}\n| E5 . . . | E5 . . . |\n{Estrofa}\n| E5 . . . | E5 . . . | E5 . . . | E5 . . . |\n{Pre-estribillo}\n| G . A . | E5 . . . | G . A . | E5 . . . |\n{Estribillo}\n| G . A . | E5 . . . |\n# Revisar acordes de paso del estribillo." },
    { id: "gimme-some-lovin", title: "Gimme Some Lovin'", artist: "The Spencer Davis Group", key: "G", capo: 0, bpm: null, ver: "Vuestro .txt va en G (el PDF dice C).", chart: "{Intro}\n| G . G . | G . F . | (x4)\n{Estrofa}\n| G . C . | G . C . | G . C . | G . C . |\n{Pre-estribillo}\n| G . Bb . | C . Eb . |\n{Estribillo}\n| G . C . | G . C . |" },
    { id: "house-of-the-rising-sun", title: "House of the Rising Sun", artist: "The Animals", key: "Am", capo: 0, bpm: null, ver: "6/8. Tono de vuestro PDF: Am.", chart: "{Intro}\n| Am . | C . | D . | F . | Am . | E . | Am . | E . |\n{Estrofa}\n| Am . | C . | D . | F . |\n| Am . | C . | E . | E . |\n| Am . | C . | D . | F . |\n| Am . | E . | Am . | E . |\n{\xD3rgano / solo}\n| Am . | C . | D . | F . | Am . | C . | E . | E . |\n{Final}\n| Am . | C . | D . | F . | Am . | E . | Am . | Dm . | Am . |" },
    { id: "have-you-ever-seen-the-rain", title: "Have You Ever Seen The Rain", artist: "Creedence Clearwater Revival", key: "C", capo: 0, bpm: null, ver: "Tono de vuestro PDF: C.", chart: "{Intro}\n| Am . F . | C . G . | C . . . |\n{Estrofa}\n| C . . . | C . . . | G . . . | C . . . |\n| C . . . | C . . . | G . . . | C . . . |\n{Puente}\n| F . G . | C . C/B . | Am . Am/G . | F . G . | C . . . |\n{Estribillo}\n| F . G . | C . C/B . | Am . Am/G . | F . G . | C . . . |" },
    { id: "while-my-guitar", title: "While My Guitar Gently Weeps", artist: "The Beatles", key: "Dm", capo: 5, bpm: null, ver: "Suena en Dm. Vuestro PDF lo toca con capo 5 (formas de Am).", chart: "{Estrofa}\n| Dm . Dm/C . | Dm/B . Bb . |\n| Dm . C . | G . A . |\n{Puente}\n| D . F#m . | Bm . F#m . | Em . . . | A . . . |\n{Solo}\n| Dm . Dm/C . | Dm/B . Bb . | Dm . C . | G . A . |" },
    { id: "oh-pretty-woman", title: "Oh, Pretty Woman", artist: "Roy Orbison", key: "A", capo: 0, bpm: null, ver: "Tono de vuestro PDF: A.", chart: "{Riff}\n| E . . . | E . . . | E . . . | E . . . |\n{Estrofa}\n| A . F#m . | A . F#m . | D . E . | E . . . |\n{Puente}\n| Dm7 . G7 . | C . Am . | Dm7 . G7 . | C . . . |\n| F#m . D . | E . . . |\n{Final}\n| A . F#m . | D . E . | A . . . |\n# Puente: revisar." },
    { id: "burning-love", title: "Burning Love", artist: "Elvis Presley", key: "D", capo: 0, bpm: null, ver: "Tono de vuestro PDF: D.", chart: "{Estrofa}\n| D . G . | A . D . | D . G . | A . D . |\n{Estribillo}\n| D . . . | G . A . | D . . . | G . A . |" },
    { id: "sunshine-of-your-love", title: "Sunshine Of Your Love", artist: "Cream", key: "G", capo: 0, bpm: null, ver: "Tono de vuestro PDF: G.", chart: "" },
    { id: "are-you-gonna-be-my-girl", title: "Are You Gonna Be My Girl", artist: "Jet", key: "G", capo: 0, bpm: null, ver: "Tono de vuestro PDF: G.", chart: "" },
    { id: "another-brick", title: "Another Brick In The Wall, Part 2", artist: "Pink Floyd", key: "C", capo: 0, bpm: null, ver: "Tono de vuestro PDF: C.", chart: "" },
    { id: "town-called-malice", title: "Town Called Malice", artist: "The Jam", key: "D", capo: 0, bpm: null, ver: "Tono de vuestro PDF: D.", chart: "" }
  ];
  const NEW = [
    ["old-time-rock-and-roll", "Old Time Rock and Roll", "Bob Seger & The Silver Bullet Band"],
    ["our-house", "Our House", "Madness"],
    ["simply-irresistible", "Simply Irresistible", "Robert Palmer"],
    ["dont-stop-believin", "Don't Stop Believin'", "Journey"],
    ["back-to-black", "Back to Black", "Amy Winehouse"],
    ["highway-star", "Highway Star", "Deep Purple"],
    ["the-chain", "The Chain", "Fleetwood Mac"],
    ["sunday-bloody-sunday", "Sunday Bloody Sunday", "U2"],
    ["heroes", '"Heroes"', "David Bowie"],
    ["enter-sandman", "Enter Sandman", "Metallica"],
    ["crazy-train", "Crazy Train", "Ozzy Osbourne"],
    ["seven-nation-army", "Seven Nation Army", "The White Stripes"],
    ["living-loving-maid", "Living Loving Maid (She's Just a Woman)", "Led Zeppelin"],
    ["cry-baby-cry", "Cry Baby Cry / Revolution 1", "The Beatles"],
    ["birthday", "Birthday", "The Beatles"],
    ["simple-man", "Simple Man", "Lynyrd Skynyrd"]
  ];
  const OLD2 = [
    ["rock-and-roll", "Rock and Roll", "Led Zeppelin", "led-zeppelin/rock-and-roll"],
    ["dont-look-back", "Don't Look Back in Anger", "Oasis", "oasis/dont-look-back-in-anger-2"],
    ["bobby-jean", "Bobby Jean", "Bruce Springsteen", "bruce-springsteen/bobby-jean"],
    ["sympathy", "Sympathy for the Devil", "The Rolling Stones", "the-rolling-stones/sympathy-for-the-devil"],
    ["knockin", "Knockin' on Heaven's Door", "Bob Dylan", "bob-dylan/knockin-on-heavens-door-2"],
    ["helter-skelter", "Helter Skelter", "The Beatles", "the-beatles/helter-skelter"],
    ["hey-joe", "Hey Joe", "The Jimi Hendrix Experience", "jimi-hendrix/hey-joe"],
    ["summer-of-69", "Summer of \u201969", "Bryan Adams", null],
    ["proud-mary", "Proud Mary", "Creedence Clearwater Revival", null],
    ["la-matare", "La Matar\xE9", "Loquillo y Los Trogloditas", "loquillo/la-matare"],
    ["whole-lotta-love", "Whole Lotta Love", "Led Zeppelin", null]
  ];
  const CC = { "burning-love": "elvis-presley/burnin-love", "gimme-some-lovin": "spencer-davis-group/gimme-some-lovin", "come-together": "the-beatles/come-together", "while-my-guitar": "the-beatles/while-my-guitar-gently-weeps", "oh-pretty-woman": "roy-orbison/oh-pretty-woman", "another-brick": "pink-floyd/another-brick-in-the-wall-part-2", "born-to-be-wild": "steppenwolf/born-to-be-wild" };
  OLD2.forEach((o) => {
    if (o[3]) CC[o[0]] = o[3];
  });
  CC["with-a-little-help"] = "joe-cocker/with-little-help-from-my-friends";
  CC["old-time-rock-and-roll"] = "bob-seger/old-time-rock-roll";
  const WALH = {
    id: "with-a-little-help",
    title: "With a Little Help From My Friends",
    artist: "Joe Cocker",
    key: "E",
    capo: 0,
    bpm: null,
    ver: "Versi\xF3n de Joe Cocker: intro de \xF3rgano, voces en d\xFAo. La banda la toca en E.",
    chart: "{Intro \xB7 \xF3rgano}\n| E . . | B . . | C#m . . | A . . |\n| E . . | B . . | C#m . . | A . . |\n{Estrofa}\n| E . B | F#m . . | F#m . B7 | E . . |\n| E . B | F#m . . | F#m . B7 | E . . |\n{Estribillo}\n| D . A | E . . | D . A | E . . | D . A | E . . |\n{Puente}\n| C#m7 . . | F#7 . . | E . D | A . . |\n| C#m7 . . | F#7 . . | E . D | A . . |\n{Final \xB7 crescendo con coros}\n| D . A | E . . | D . A | E . . | E . . | N.C. |\n# Borrador sobre la armon\xEDa de base: revisad con la grabaci\xF3n de Cocker la intro, los cortes y el final largo."
  };
  const SIMPLE = { id: "simple-man", key: "C", chart: "{Intro \xB7 arpegio}\n| C . . . | G . . . | Am . . . | Am . . . |\n{Estrofa}\n| C . . . | G . . . | Am . . . | Am . . . |\n{Estribillo}\n| C . . . | G . . . | Am . . . | Am . . . |\n{Solo}\n| C . G . | Am . . . | (sobre la misma vuelta)\n# Toda la canci\xF3n gira sobre C\u2013G\u2013Am: cambia la din\xE1mica, no los acordes." };
  const BIRTHDAY = { id: "birthday", key: "A", chart: "{Riff}\n| A7 . . . | (riff en A, guitarra y bajo al un\xEDsono)\n{Estrofa (blues)}\n| A7 . . . | A7 . . . | A7 . . . | A7 . . . |\n| D7 . . . | D7 . . . | A7 . . . | A7 . . . |\n| E7 . . . | E7 . . . | A7 . . . | A7 . . . |\n{Break de bater\xEDa}\n| N.C. |\n{Puente}\n| C . . . | (subida) | E . . . |\n# Puente: revisar las subidas antes del estribillo." };
  const ACTUAL = ["old-time-rock-and-roll", "with-a-little-help", "go-your-own-way", "roadhouse-blues", "our-house", "simply-irresistible", "dont-stop-believin", "back-to-black", "highway-star", "the-chain", "sunday-bloody-sunday", "heroes", "enter-sandman", "crazy-train", "seven-nation-army", "living-loving-maid", "cry-baby-cry", "birthday", "simple-man"];
  const NEXT = ["old-time-rock-and-roll", "with-a-little-help", "go-your-own-way", "roadhouse-blues"];
  const ensShort = (e) => {
    const d = ensDate(e);
    return String(d.getDate()).padStart(2, "0") + "/" + String(d.getMonth() + 1).padStart(2, "0");
  };
  const ANIV = ["burning-love", "gimme-some-lovin", "have-you-ever-seen-the-rain", "oh-pretty-woman", "bobby-jean", "summer-of-69", "|Presentaci\xF3n de Carlos, nuevo miembro", "rock-and-roll", "while-my-guitar", "come-together", "dont-look-back", "la-matare", "|Presentaci\xF3n de la banda y de los ni\xF1os para los coros", "proud-mary", "another-brick", "sympathy", "|Bis, si se tercia", "whole-lotta-love"];
  const LAB_SEED = [
    { id: "lp1", title: "Simply Irresistible", type: "Tema nuevo", status: "Idea", songs: "Simply Irresistible (Robert Palmer)", notes: "", votes: {} },
    { id: "lp2", title: "Old Time Rock and Roll", type: "Tema nuevo", status: "Idea", songs: "Old Time Rock and Roll (Bob Seger)", notes: "", votes: {} },
    { id: "lp3", title: "Revolution 1", type: "Tema nuevo", status: "Idea", songs: "Revolution 1 (The Beatles)", notes: "", votes: {} }
  ];
  const REF = { "old-time-rock-and-roll": [{ "t": "Old Time Rock and Roll", "k": "F#", "sh": null, "capo": 0, "tun": "standard", "v": ["B", "C#", "F#"], "n": "Enlace facilitado corregido: el \xEDndice incluye \xABand\xBB.", "s": [{ "p": "Cifra Club", "u": "https://www.cifraclub.com/bob-seger/old-time-rock-and-roll/", "st": "ok" }, { "p": "LaCuerda", "u": "https://acordes.lacuerda.net/bob_seger/old_time_rock_and_roll", "st": "unv" }, { "p": "Ultimate Guitar", "u": "https://www.ultimate-guitar.com/search.php?search_type=title&value=Bob%20Seger%20Old%20Time%20Rock%20and%20Roll", "st": "search" }] }], "with-a-little-help": [{ "t": "With a Little Help From My Friends", "k": "D", "up": 7, "sh": null, "capo": 0, "tun": "standard", "v": ["A", "Bm", "D", "E", "E7", "F#m", "G"], "n": "La cifra publicada va una quinta por debajo de la banda, que la toca en E.", "s": [{ "p": "Cifra Club", "u": "https://www.cifraclub.com/joe-cocker/with-little-help-from-my-friends/", "st": "ok" }, { "p": "LaCuerda", "u": "https://acordes.lacuerda.net/joe_cocker/with_a_little_help_from_my_friends", "st": "unv" }, { "p": "Ultimate Guitar", "u": "https://www.ultimate-guitar.com/search.php?search_type=title&value=Joe%20Cocker%20With%20a%20Little%20Help%20From%20My%20Friends", "st": "search" }] }], "go-your-own-way": [{ "t": "Go Your Own Way", "k": "F", "sh": null, "capo": null, "tun": null, "v": ["Bb", "C", "Dm", "F", "Fsus9"], "n": "No confundir con versiones en directo o cambios de capo.", "s": [{ "p": "Cifra Club", "u": "https://www.cifraclub.com/fleetwood-mac/go-your-own-way/", "st": "ok" }, { "p": "LaCuerda", "u": "https://acordes.lacuerda.net/fleetwood_mac/go_your_own_way", "st": "unv" }, { "p": "Ultimate Guitar", "u": "https://www.ultimate-guitar.com/search.php?search_type=title&value=Fleetwood%20Mac%20Go%20Your%20Own%20Way", "st": "search" }] }], "roadhouse-blues": [{ "t": "Roadhouse Blues", "k": "E", "sh": null, "capo": null, "tun": null, "v": ["A", "A7", "B7", "C7", "E", "E7"], "n": "El inventario corresponde a la versi\xF3n simplificada, no a una tablatura. Comparar con el arreglo de banda.", "s": [{ "p": "Cifra Club", "u": "https://www.cifraclub.com/the-doors/roadhouse-blues/", "st": "ok" }, { "p": "LaCuerda", "u": "https://acordes.lacuerda.net/the_doors/roadhouse_blues", "st": "unv" }, { "p": "Ultimate Guitar", "u": "https://www.ultimate-guitar.com/search.php?search_type=title&value=The%20Doors%20Roadhouse%20Blues", "st": "search" }, { "p": "Cifra Club", "u": "https://www.cifraclub.com/the-doors/roadhouse-blues/simplificada.html", "st": "ok" }] }], "our-house": [{ "t": "Our House", "k": "G", "sh": null, "capo": null, "tun": null, "v": ["A", "Am", "B", "Bm", "C", "C#m", "D", "Dm", "Em", "F#m", "Fm", "G", "Gm"], "n": "La cifra tiene cambios de centros tonales; el tono mostrado es una etiqueta del proveedor.", "s": [{ "p": "Cifra Club", "u": "https://www.cifraclub.com/madness/our-house/", "st": "ok" }, { "p": "LaCuerda", "u": "https://acordes.lacuerda.net/madness/our_house", "st": "unv" }, { "p": "Ultimate Guitar", "u": "https://www.ultimate-guitar.com/search.php?search_type=title&value=Madness%20Our%20House", "st": "search" }] }], "simply-irresistible": [{ "t": "Simply Irresistible", "k": "Bm", "sh": null, "capo": null, "tun": null, "v": [], "n": "Fuente predominantemente tablatura; falta un inventario de acordes verificable. No convertir riffs en acordes por aproximaci\xF3n.", "s": [{ "p": "Cifra Club", "u": "https://www.cifraclub.com/robert-palmer/simply-irresistible/", "st": "ok" }, { "p": "LaCuerda", "u": "https://acordes.lacuerda.net/robert_palmer/simply_irresistible", "st": "unv" }, { "p": "Ultimate Guitar", "u": "https://www.ultimate-guitar.com/search.php?search_type=title&value=Robert%20Palmer%20Simply%20Irresistible", "st": "search" }] }], "dont-stop-believin": [{ "t": "Don't Stop Believin'", "k": "E", "sh": null, "capo": null, "tun": null, "v": ["A", "A5", "B", "B5", "C#m", "E", "E5", "G#m"], "n": "Conservar separadas las alternativas con capo.", "s": [{ "p": "Cifra Club", "u": "https://www.cifraclub.com/journey/dont-stop-believin/", "st": "ok" }, { "p": "LaCuerda", "u": "https://acordes.lacuerda.net/journey/dont_stop_believin", "st": "unv" }, { "p": "Ultimate Guitar", "u": "https://www.ultimate-guitar.com/search.php?search_type=title&value=Journey%20Don%27t%20Stop%20Believin%27", "st": "search" }, { "p": "Cifra Club", "u": "https://www.cifraclub.com/journey/dont-stop-believin/sjtmhst.html", "st": "ok" }] }], "back-to-black": [{ "t": "Back to Black", "k": "Dm", "sh": null, "capo": null, "tun": null, "v": ["A7", "Bb", "Bb7M", "Dm", "F", "Gm"], "n": "Bb7M es notaci\xF3n del proveedor para Bbmaj7.", "s": [{ "p": "Cifra Club", "u": "https://www.cifraclub.com/amy-winehouse/back-to-black/", "st": "ok" }, { "p": "LaCuerda", "u": "https://acordes.lacuerda.net/amy_winehouse/back_to_black", "st": "unv" }, { "p": "Ultimate Guitar", "u": "https://www.ultimate-guitar.com/search.php?search_type=title&value=Amy%20Winehouse%20Back%20to%20Black", "st": "search" }] }], "highway-star": [{ "t": "Highway Star", "k": "Gm", "sh": null, "capo": null, "tun": null, "v": ["A5", "Bb5", "C/E", "C5", "D5", "Dm", "F#5", "F2", "F5", "G#5", "G/D", "G5"], "n": "No confundir el inventario arm\xF3nico con la digitaci\xF3n o la l\xEDnea de \xF3rgano.", "s": [{ "p": "Cifra Club", "u": "https://www.cifraclub.com/deep-purple/highway-star/", "st": "ok" }, { "p": "LaCuerda", "u": "https://acordes.lacuerda.net/deep_purple/highway_star", "st": "unv" }, { "p": "Ultimate Guitar", "u": "https://www.ultimate-guitar.com/search.php?search_type=title&value=Deep%20Purple%20Highway%20Star", "st": "search" }] }], "the-chain": [{ "t": "The Chain", "k": "E", "sh": "D", "capo": 2, "tun": "D A D G B D", "v": ["Am/D", "Bb", "Bb/C", "C/D", "C9", "D5+", "D7", "D9", "G/A", "Gm/A", "Gm/C"], "n": "Tono mostrado E con formas D; vocabulario en formas de guitarra con capo, no en sonido de concierto. Existe una alternativa con etiqueta Em.", "s": [{ "p": "Cifra Club", "u": "https://www.cifraclub.com/fleetwood-mac/the-chain/", "st": "ok" }, { "p": "LaCuerda", "u": "https://acordes.lacuerda.net/fleetwood_mac/the_chain", "st": "unv" }, { "p": "Ultimate Guitar", "u": "https://www.ultimate-guitar.com/search.php?search_type=title&value=Fleetwood%20Mac%20The%20Chain", "st": "search" }, { "p": "Cifra Club", "u": "https://www.cifraclub.com/fleetwood-mac/the-chain/zjjtgt.html", "st": "ok" }] }], "sunday-bloody-sunday": [{ "t": "Sunday Bloody Sunday", "k": "Bbm", "sh": "Bm", "capo": 0, "tun": "Eb Ab Db Gb Bb Eb", "v": ["Bm", "D", "Em", "G", "G6"], "n": "Tono mostrado Bbm con formas Bm y afinaci\xF3n medio tono abajo; no transponer dos veces.", "s": [{ "p": "Cifra Club", "u": "https://www.cifraclub.com/u2/sunday-bloody-sunday/", "st": "ok" }, { "p": "LaCuerda", "u": "https://acordes.lacuerda.net/u2/sunday_bloody_sunday", "st": "unv" }, { "p": "Ultimate Guitar", "u": "https://www.ultimate-guitar.com/search.php?search_type=title&value=U2%20Sunday%20Bloody%20Sunday", "st": "search" }] }], "heroes": [{ "t": '"Heroes"', "k": "D", "sh": null, "capo": null, "tun": null, "v": ["Am", "C", "D", "Em", "G"], "n": "Vocabulario de la versi\xF3n simplificada, que muestra G. No mezclar sus metadatos con el tono D de la principal.", "s": [{ "p": "Cifra Club", "u": "https://www.cifraclub.com/david-bowie/heroes/", "st": "ok" }, { "p": "LaCuerda", "u": "https://acordes.lacuerda.net/david_bowie/heroes", "st": "unv" }, { "p": "Ultimate Guitar", "u": "https://www.ultimate-guitar.com/search.php?search_type=title&value=David%20Bowie%20Heroes", "st": "search" }, { "p": "Cifra Club", "u": "https://www.cifraclub.com/david-bowie/heroes/simplificada.html", "st": "ok" }] }], "enter-sandman": [{ "t": "Enter Sandman", "k": "Em", "sh": null, "capo": 0, "tun": "standard", "v": ["B5", "C5", "E5", "F#5", "F#m", "F5", "G5"], "n": "Usar referencias de la versi\xF3n principal; no sustituir por la ac\xFAstica.", "s": [{ "p": "Cifra Club", "u": "https://www.cifraclub.com/metallica/enter-sandman/", "st": "ok" }, { "p": "LaCuerda", "u": "https://acordes.lacuerda.net/metallica/enter_sandman", "st": "unv" }, { "p": "Ultimate Guitar", "u": "https://www.ultimate-guitar.com/search.php?search_type=title&value=Metallica%20Enter%20Sandman", "st": "search" }] }], "crazy-train": [{ "t": "Crazy Train", "k": "A", "sh": null, "capo": null, "tun": null, "v": ["A", "A/C#", "A4(6)", "A5", "A7M(9)", "D5/A", "E5", "F#5", "G#5"], "n": "Etiqueta A de la fuente; diferentes centros tonales, y variante alternativa con etiqueta Bm. No asumir tono de banda.", "s": [{ "p": "Cifra Club", "u": "https://www.cifraclub.com/ozzy-osbourne/crazy-train/", "st": "ok" }, { "p": "LaCuerda", "u": "https://acordes.lacuerda.net/ozzy_osbourne/crazy_train", "st": "unv" }, { "p": "Ultimate Guitar", "u": "https://www.ultimate-guitar.com/search.php?search_type=title&value=Ozzy%20Osbourne%20Crazy%20Train", "st": "search" }] }], "seven-nation-army": [{ "t": "Seven Nation Army", "k": "G", "sh": null, "capo": null, "tun": null, "v": [], "n": "Fuente principal basada en riffs; etiqueta G del proveedor no confirma centro tonal ni tono de ensayo.", "s": [{ "p": "Cifra Club", "u": "https://www.cifraclub.com/the-white-stripes/seven-nation-army/", "st": "ok" }, { "p": "LaCuerda", "u": "https://acordes.lacuerda.net/the_white_stripes/seven_nation_army", "st": "unv" }, { "p": "Ultimate Guitar", "u": "https://www.ultimate-guitar.com/search.php?search_type=title&value=The%20White%20Stripes%20Seven%20Nation%20Army", "st": "search" }] }], "living-loving-maid": [{ "t": "Living Loving Maid", "k": "A", "sh": null, "capo": null, "tun": null, "v": ["A", "D", "E"], "n": "Mantener el t\xEDtulo corto del setlist; posible alias Living Loving Maid (She's Just a Woman).", "s": [{ "p": "Cifra Club", "u": "https://www.cifraclub.com/led-zeppelin/living-loving-maid/", "st": "ok" }, { "p": "LaCuerda", "u": "https://acordes.lacuerda.net/led_zeppelin/living_loving_maid", "st": "unv" }, { "p": "Ultimate Guitar", "u": "https://www.ultimate-guitar.com/search.php?search_type=title&value=Led%20Zeppelin%20Living%20Loving%20Maid", "st": "search" }] }], "cry-baby-cry": [{ "t": "Cry Baby Cry", "k": "C", "sh": null, "capo": null, "tun": null, "v": ["A7", "Am", "C7", "Em", "Em6", "Em7", "Em7M", "F", "Fm", "G"], "n": "Primer componente del medley. No duplicar ficha de repertorio.", "s": [{ "p": "Cifra Club", "u": "https://www.cifraclub.com/the-beatles/cry-baby-cry/", "st": "ok" }, { "p": "LaCuerda", "u": "https://acordes.lacuerda.net/the_beatles/cry_baby_cry", "st": "unv" }, { "p": "Ultimate Guitar", "u": "https://www.ultimate-guitar.com/search.php?search_type=title&value=The%20Beatles%20Cry%20Baby%20Cry", "st": "search" }] }, { "t": "Revolution 1", "k": null, "sh": null, "capo": null, "tun": null, "v": [], "n": "Segundo componente del medley. Se encontr\xF3 enlace con t\xEDtulo Revolution 1; indica F#m, pero hay versiones contradictorias. Confirmar que corresponde a la grabaci\xF3n del White Album y no al sencillo Revolution. No asignar tono hasta entonces.", "s": [{ "p": "Cifra Club", "u": "https://www.cifraclub.com/the-beatles/revolution-1-3/", "st": "rec" }, { "p": "Ultimate Guitar", "u": "https://www.ultimate-guitar.com/search.php?search_type=title&value=The%20Beatles%20Revolution%201", "st": "search" }, { "p": "Cifra Club", "u": "https://www.cifraclub.com/the-beatles/revolution-1-/", "st": "rec" }] }], "birthday": [{ "t": "Birthday", "k": "A", "sh": null, "capo": null, "tun": null, "v": ["A7", "C7", "D7", "E7", "G7"], "n": "No modificar los cortes o entradas que ya est\xE9n definidos por la banda.", "s": [{ "p": "Cifra Club", "u": "https://www.cifraclub.com/the-beatles/birthday/", "st": "ok" }, { "p": "LaCuerda", "u": "https://acordes.lacuerda.net/the_beatles/birthday", "st": "unv" }, { "p": "Ultimate Guitar", "u": "https://www.ultimate-guitar.com/search.php?search_type=title&value=The%20Beatles%20Birthday", "st": "search" }] }], "simple-man": [{ "t": "Simple Man", "k": "B", "sh": "C", "capo": null, "tun": "Eb Ab Db Gb Bb Eb", "v": ["A5", "Am", "C", "C5", "G", "G5"], "n": "Tono mostrado B con formas C, guitarras afinadas medio tono abajo. Confirmar el tono para los teclados antes de tocar.", "s": [{ "p": "Cifra Club", "u": "https://www.cifraclub.com/lynyrd-skynyrd/simple-man/", "st": "ok" }, { "p": "LaCuerda", "u": "https://acordes.lacuerda.net/lynyrd_skynyrd/simple_man", "st": "unv" }, { "p": "Ultimate Guitar", "u": "https://www.ultimate-guitar.com/search.php?search_type=title&value=Lynyrd%20Skynyrd%20Simple%20Man", "st": "search" }] }] };
  const KEY = "primates.v2";
  const blank = () => ({ songs: seedSongs2(), setlist: [...ACTUAL], lab: LAB_SEED, studio: {}, local: {}, notes: {}, prefs: { fs: 18, notation: "en", acc: "auto" }, view: {} });
  let S;
  try {
    S = JSON.parse(localStorage.getItem(KEY));
  } catch (e) {
    S = null;
  }
  if (!S || !S.songs) {
    S = blank();
    try {
      localStorage.removeItem("primates.sxh");
    } catch (e) {
    }
  }
  S = Object.assign(blank(), S);
  if (!((_a = S.prefs) == null ? void 0 : _a.lab2)) {
    S.lab = JSON.parse(JSON.stringify(LAB_SEED));
    S.prefs = Object.assign({}, S.prefs, { lab2: 1, sx: Object.assign({}, (_b = S.prefs) == null ? void 0 : _b.sx, { lab: 1 }) });
  }
  S.prefs = Object.assign({ fs: 18, notation: "en", acc: "auto" }, S.prefs);
  const save = () => {
    try {
      typeof sxDirty2 === "function" && sxDirty2();
      localStorage.setItem(KEY, JSON.stringify(S));
    } catch (e) {
      toast2("No se ha podido guardar (\xBFalmacenamiento lleno?)");
    }
  };
  const esc = (s) => String(s != null ? s : "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const song = (id) => S.songs.find((s) => s.id === id);
  const slug = (t) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "tema";
  const $ = (s) => document.querySelector(s);
  const SH = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"], FL = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];
  const LAT = { C: "Do", D: "Re", E: "Mi", F: "Fa", G: "Sol", A: "La", B: "Si" };
  const nIdx = (n) => {
    const b = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[n[0]];
    return (b + (n[1] === "#" ? 1 : n[1] === "b" ? -1 : 0) + 12) % 12;
  };
  const CH = /^([A-G])([#b]?)([^/]*)(?:\/([A-G])([#b]?))?$/;
  const SUF = /^(maj|min|dim|aug|sus|add|m|M|°|ø|\+|-|\d|b|#|\(|\)|,)*$/;
  const BAR = /^(\||\|\||\.|%|-|\/|x\d+|\(x\d+\)|:?\|\|?:?|\(.*|.*\))$/;
  const parseCh = (t) => {
    if (t === "N.C." || t === "NC") return { nc: 1 };
    const m = t.match(CH);
    if (!m || !SUF.test(m[3])) return null;
    return { r: nIdx(m[1] + m[2]), q: m[3], b: m[4] ? nIdx(m[4] + m[5]) : null };
  };
  const flatKey = (r, minor, key) => {
    if (key && /^[A-G][#b]/.test(key)) {
      const p = parseCh(key);
      if (p && p.r === r) return key[1] === "b";
    }
    return minor ? [2, 7, 0, 5, 10, 3].includes(r) : [5, 10, 3, 8, 1, 6].includes(r);
  };
  const LBL = /^([A-Za-zÀ-ÿ]+:|\d+x:?|x\d+:?|\(\d+x\)|\(x\d+\))$/i;
  const isChordLine = (toks) => {
    const t = toks.filter((x) => !LBL.test(x) || parseCh(x));
    return t.length > 0 && t.some((x) => parseCh(x)) && t.every((x) => parseCh(x) || BAR.test(x));
  };
  const QN = { "": "maj", "M": "maj", "m": "m", "min": "m", "7": "7", "m7": "m7", "min7": "m7", "maj7": "maj7", "M7": "maj7", "sus4": "sus4", "sus": "sus4", "sus2": "sus2", "dim": "dim", "\xB0": "dim", "aug": "aug", "+": "aug", "m7b5": "m7b5", "\xF8": "m7b5", "6": "6", "m6": "m6", "9": "9", "add9": "add9", "dim7": "dim7", "\xB07": "dim7", "7sus4": "7sus4", "5": "5", "mmaj7": "mmaj7", "m7M": "mmaj7", "7M": "maj7", "m(maj7)": "mmaj7" };
  const IV = { maj: [0, 4, 7], m: [0, 3, 7], "7": [0, 4, 7, 10], m7: [0, 3, 7, 10], maj7: [0, 4, 7, 11], sus4: [0, 5, 7], sus2: [0, 2, 7], dim: [0, 3, 6], aug: [0, 4, 8], m7b5: [0, 3, 6, 10], "6": [0, 4, 7, 9], m6: [0, 3, 7, 9], "9": [0, 4, 7, 10, 14], add9: [0, 4, 7, 14], dim7: [0, 3, 6, 9], "7sus4": [0, 5, 7, 10], "5": [0, 7], mmaj7: [0, 3, 7, 11] };
  const X = "x";
  const OPEN = { "0maj": [X, 3, 2, 0, 1, 0], "9maj": [X, 0, 2, 2, 2, 0], "7maj": [3, 2, 0, 0, 0, 3], "4maj": [0, 2, 2, 1, 0, 0], "2maj": [X, X, 0, 2, 3, 2], "9m": [X, 0, 2, 2, 1, 0], "4m": [0, 2, 2, 0, 0, 0], "2m": [X, X, 0, 2, 3, 1], "47": [0, 2, 0, 1, 0, 0], "97": [X, 0, 2, 0, 2, 0], "27": [X, X, 0, 2, 1, 2], "77": [3, 2, 0, 0, 0, 1], "07": [X, 3, 2, 3, 1, 0], "117": [X, 2, 1, 2, 0, 2], "9m7": [X, 0, 2, 0, 1, 0], "4m7": [0, 2, 0, 0, 0, 0], "2m7": [X, X, 0, 2, 1, 1], "0maj7": [X, 3, 2, 0, 0, 0], "5maj7": [X, X, 3, 2, 1, 0], "9maj7": [X, 0, 2, 1, 2, 0], "2maj7": [X, X, 0, 2, 2, 2], "2sus4": [X, X, 0, 2, 3, 3], "9sus4": [X, 0, 2, 2, 3, 0], "4sus4": [0, 2, 2, 2, 0, 0], "2sus2": [X, X, 0, 2, 3, 0], "9sus2": [X, 0, 2, 2, 0, 0], "0add9": [X, 3, 2, 0, 3, 0], "45": [0, 2, 2, X, X, X], "95": [X, 0, 2, 2, X, X], "25": [X, X, 0, 2, 3, X] };
  const ESH = { maj: [0, 2, 2, 1, 0, 0], m: [0, 2, 2, 0, 0, 0], "7": [0, 2, 0, 1, 0, 0], m7: [0, 2, 0, 0, 0, 0], maj7: [0, X, 1, 1, 0, X], sus4: [0, 2, 2, 2, 0, 0], "5": [0, 2, 2, X, X, X], "7sus4": [0, 2, 0, 2, 0, 0] };
  const ASH = { maj: [X, 0, 2, 2, 2, 0], m: [X, 0, 2, 2, 1, 0], "7": [X, 0, 2, 0, 2, 0], m7: [X, 0, 2, 0, 1, 0], maj7: [X, 0, 2, 1, 2, 0], sus4: [X, 0, 2, 2, 3, 0], sus2: [X, 0, 2, 2, 0, 0], dim: [X, 0, 1, 2, 1, X], m7b5: [X, 0, 1, 0, 1, X], "6": [X, 0, 2, 2, 2, 2], m6: [X, 0, 2, 2, 1, 2], aug: [X, 0, 3, 2, 2, X], "5": [X, 0, 2, 2, X, X], "7sus4": [X, 0, 2, 0, 3, 0], dim7: [X, 0, 1, 2, 1, 2] };
  const trOf = (sg) => {
    var _a2, _b2, _c;
    return (_c = (_b2 = (_a2 = S.view.tr) == null ? void 0 : _a2[sg.id]) != null ? _b2 : sg.tr) != null ? _c : 0;
  };
  const SECRX = /^\{(?:(?:c|comment|section|soc|sov|start_of_\w+)\s*:\s*)?(.*)\}$/;
  const sinDuda = (t) => String(t || "").replace(/;? ?(compases y repeticiones|orden) por confirmar/gi, "").replace(/([.!?])\.(?=\s|$)/g, "$1");
  const isSecLine = (s) => {
    const m = s.trim().match(/^\[([^\]]+)\]\s*(.*)$/);
    return m && !parseCh(m[1]) ? m : null;
  };
  const JUNK = /cifra ?club|cifraclub|^\s*\d+\s*\/\s*\d+\s*$|^https?:|^composici[oó]n de|^página \d+/i;
  const textToChordPro = (t) => mergeRows2(t.replace(/\r/g, "").replace(/\t/g, "    ").split("\n").map((text) => ({ text })));
  let pdfP = null;
  async function pdfToChordPro(buf) {
    const lib = await loadPdfJs2();
    const pdf = await lib.getDocument({ data: buf }).promise;
    const rows = [];
    for (let p = 1; p <= pdf.numPages; p++) {
      const page = await pdf.getPage(p), tc = await page.getTextContent();
      const its = tc.items.filter((i) => i.str && i.str.trim()).map((i) => ({ s: i.str, x: i.transform[4], y: i.transform[5], w: i.width, h: Math.abs(i.transform[3]) || 10 }));
      if (!its.length) continue;
      const cws = its.filter((i) => i.s.length > 2).map((i) => i.w / i.s.length).sort((a, b) => a - b), cw = cws[cws.length >> 1] || 5;
      const minX = Math.min(...its.map((i) => i.x));
      its.sort((a, b) => b.y - a.y || a.x - b.x);
      const lines = [];
      its.forEach((i) => {
        const L = lines.find((l) => Math.abs(l.y - i.y) < i.h * 0.45);
        if (L) L.it.push(i);
        else lines.push({ y: i.y, h: i.h, it: [i] });
      });
      let prevY = null;
      lines.forEach((L) => {
        L.it.sort((a, b) => a.x - b.x);
        let text = "";
        const segs = [];
        L.it.forEach((i) => {
          const col = Math.round((i.x - minX) / cw), prev = segs.at(-1), gap = prev ? i.x - (prev.x + prev.w) : 99;
          if (prev && gap < cw * 0.35) {
          } else if (text.length < col) text = text.padEnd(col, " ");
          else if (text && !/\s$/.test(text) && i.x - (segs.at(-1).x + segs.at(-1).w) > cw * 0.6) text += " ";
          segs.push({ x: i.x, w: i.w, s: i.s, start: text.length });
          text += i.s;
        });
        if (prevY !== null && prevY - L.y > L.h * 2.2) rows.push({ text: "" });
        prevY = L.y;
        const xAt = (ix) => {
          for (const s of segs) {
            if (ix >= s.start && ix <= s.start + s.s.length) return s.x + (ix - s.start) * (s.w / Math.max(1, s.s.length));
          }
          return minX + ix * cw;
        };
        const at = (x) => {
          for (const s of segs) {
            if (x <= s.x + s.w + 0.5) {
              const cwi = s.w / Math.max(1, s.s.length);
              return s.start + Math.max(0, Math.round((x - s.x) / cwi));
            }
          }
          const l = segs.at(-1);
          return l.start + l.s.length + Math.max(0, Math.round((x - (l.x + l.w)) / cw));
        };
        rows.push({ text, x: xAt, at });
      });
      rows.push({ text: "" });
    }
    return mergeRows2(rows);
  }
  const sl2 = (t, sep) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/['’"]/g, "").replace(/\(.*?\)/g, "").replace(/&/g, "and").replace(/[^a-z0-9]+/g, sep).replace(new RegExp("^\\" + sep + "|\\" + sep + "$", "g"), "");
  const linkRow = (sg, cls) => {
    const L = links2(sg);
    return '<a class="'.concat(cls, '" href="').concat(L.cc, '" target="_blank" rel="noopener noreferrer">Cifra Club \u2197</a><a class="').concat(cls, '" href="').concat(L.lc, '" target="_blank" rel="noopener noreferrer">LaCuerda \u2197</a><a class="').concat(cls, '" href="').concat(L.ug, '" target="_blank" rel="noopener noreferrer">Ultimate Guitar \u2197</a><a class="').concat(cls, '" href="').concat(esc(spLink(sg)), '" target="_blank" rel="noopener noreferrer">Spotify \u2197</a>');
  };
  const STL = { ok: "Comprobado en el \xEDndice", rec: "Falta confirmar la grabaci\xF3n", unv: "Sin comprobar", search: "B\xFAsqueda" };
  const app = $("#app");
  const V = {};
  const timeline = [
    ["04/2015", "El concierto sorpresa", "Despedida de soltero de Jimmy en Sonic Boom: cae la venda, suena la banda de los amigos y empieza todo."],
    ["26/05/2015", "Nace el grupo", "\xC1lex crea el chat con un plan sencillo: \xABtocar instrumentos con cervezas de por medio\xBB y seguir con pizzas y gin-tonics."],
    ["13/06/2015", "Primer ensayo en Sonic Boom", "Pablo reserva sala en Sonic Boom, que acabar\xE1 siendo la casa de la banda."],
    ["20/06/2015", "Sgt. Primate\u2019s Lonely Hearts Club Band", "El grupo cambia de nombre y Pablo comparte \xABel repertorio del Sgt. Primates\xBB."],
    ["24/04/2016", "El cumple-concierto", "Los treinta de Jimmy, en Sonic Boom. Hey Joe, In-A-Gadda-Da-Vida de 17 minutos y la sensaci\xF3n de querer quedarse a vivir all\xED."],
    ["25/03/2017", "Primer concierto al completo", "Sonic Boom, con setlist votado y ensayo doble ese mismo d\xEDa. \xABComienza una nueva etapa\xBB."],
    ["29/03/2019", "Sala Caravan", "Tercer concierto y debut de Manu como vocalista, con su madre entre el p\xFAblico."],
    ["13/07/2024", "Concierto de verano", "Sin ensayar, con mal sonido y los vecinos al acecho, pero inolvidable: la primera vez de Carlitos con sus t\xEDos."],
    ["19/04/2026", "10\xBA aniversario en Sonic Boom", "C. de Albasanz 79, Madrid. Carlos presentado como nuevo miembro, los ni\xF1os a los coros de Another Brick. \xABHemos estado on fire\xBB."],
    ["02/05/2026", "Setlist nuevo", "Dos propuestas por cabeza: de Our House a Living Loving Maid."]
  ];
  V.historia = () => "\n".concat(ptHero2(), '\n<section class="band"><div class="wrap duo">\n<figure class="photo rv" style="margin:0;aspect-ratio:3/4"><img src="img/banda.webp" alt="Seis de los Primates con la camiseta de la banda frente al cartel de Sonic Boom" loading="lazy"><figcaption>Sonic Boom, locales de ensayo. De izquierda a derecha: Pap\xE1 Primate, Manu, \xC1lex, Joako, Jimmy y Pablo.</figcaption></figure>\n<div class="rv" style="display:flex;flex-direction:column;justify-content:center">\n<h2>Diez a\xF1os de ensayos, torreznos y alg\xFAn concierto.</h2>\n<p class="lead">Una banda amateur que funciona m\xE1s por el feeling que por las partituras, y la mejor excusa para verse a menudo.</p>\n<div class="stats"><div><b>2015</b><span>primer ensayo</span></div><div><b>7</b><span>primates, uno junior</span></div><div><b>5</b><span>conciertos</span></div><div><b>17.000+</b><span>mensajes en el chat</span></div></div></div>\n</div></section>\n<section class="band alt"><div class="wrap story">\n<h2 class="rv">Historia</h2>\n<p class="rv">Todo empez\xF3 con una venda en los ojos. En abril de 2015, en su despedida de soltero, a Jimmy lo llevaron a ciegas hasta Sonic Boom y, al caer la venda, se encontr\xF3 a sus amigos subidos al escenario, con Pap\xE1 Primate entre ellos, para darle un concierto sorpresa. Aquella noche se pregunt\xF3 c\xF3mo hab\xEDa podido vivir sin eso, y ya no hubo marcha atr\xE1s: fue la semilla de la banda.</p>\n<blockquote class="rv">\xBFC\xF3mo es posible que yo viviera sin esto si no hay nada que me guste m\xE1s?<cite>Jimmy, del cap\xEDtulo \xABSGT\xBB</cite></blockquote>\n<p class="rv">Un mes despu\xE9s, el 26 de mayo, \xC1lex abri\xF3 el chat de la banda: bajaba a Madrid y propon\xEDa \xABuna breve jornada de tocar instrumentos con cervezas de por medio\xBB. Pablo acababa de comprarse un bajo y se estaba aprendiendo el repertorio de los Beatles; Jimmy hab\xEDa afinado una Stratocaster de Wallapop y tocaba \xABalgo parecido a Smoke on the Water\xBB. En junio ya ten\xEDan sala en Sonic Boom y nombre de disco: la <b>Sgt. Primate\u2019s Lonely Hearts Club Band</b>.</p>\n<blockquote class="rv">Montar una banda de m\xFAsica deber\xEDa ser obligatorio en todo manual de adolescente que roza, o supera, la treintena.<cite>Del cap\xEDtulo \xABSGT\xBB</cite></blockquote>\n<p class="rv">La din\xE1mica de una banda se parece a la de un vestuario. Pap\xE1 Primate pone la autoridad sutil y el groove; Pablo cose los temas desde el bajo; \xC1lex sostiene el escaparate con la voz y la Fender; Joako aporta oficio, s\xEDncopa y producci\xF3n; Jimmy organiza, reserva la sala y saca los teclados; Manu lleg\xF3 \xABpara un fin de semana\xBB y se qued\xF3 con colch\xF3n y taza.</p>\n<p class="rv">En abril de 2016 la banda le regal\xF3 a Jimmy un cumple-concierto por sus treinta. Fue tan brutal que, diez a\xF1os despu\xE9s, \xE9l mismo lo recordaba como el momento en que se quiso \xABquedar a vivir all\xED\xBB. Llegaron el primer concierto al completo en Sonic Boom en 2017, la noche de la Sala Caravan en 2019, con el debut de Manu a la voz, y un concierto de verano en 2024 en el que Carlitos se subi\xF3 por primera vez a tocar con sus t\xEDos.</p>\n<blockquote class="rv">Diez a\xF1os despu\xE9s hemos conseguido no solo mantenerlo, sino incorporar a los enanos a nuestro plan. Y lo mejor de todo: tener una excusa para vernos muy a menudo.<cite>Jimmy, la noche del 19/04/2026</cite></blockquote>\n<p class="rv">El 19 de abril de 2026 la banda celebr\xF3 su d\xE9cimo aniversario en Sonic Boom, con Carlos presentado como nuevo miembro y los ni\xF1os a los coros de Another Brick in the Wall. Al d\xEDa siguiente ya hab\xEDa lista de temas nuevos: dos propuestas por cabeza, y en septiembre lleg\xF3 por fin With a Little Help From My Friends en versi\xF3n de Joe Cocker, la que Pablo llevaba nueve a\xF1os pidiendo.</p>\n<details class="tl-more rv"><summary>Cronolog\xEDa, a\xF1o a a\xF1o</summary>\n<ol class="tl">').concat(timeline.concat((() => {
    const e = nextEns2();
    if (!e) return [];
    const d = ensDate(e);
    const ts = (e.songs || []).map((id) => {
      var _a2;
      return (_a2 = song(id)) == null ? void 0 : _a2.title;
    }).filter(Boolean);
    return [[ensShort(e) + "/" + d.getFullYear(), "Pr\xF3ximo ensayo", (e.time || "") + (e.notes ? ". " + e.notes.replace(/\.$/, "") : "") + (ts.length ? ". " + ts.join(", ") + "." : ".")]];
  })()).map(([d, t, x]) => "<li><time>".concat(d, "</time><div><b>").concat(esc(t), '</b><span class="mut">').concat(esc(x), "</span></div></li>")).join(""), '</ol>\n<p class="small mut">Fechas sacadas del chat de la banda. El 24/04/2016 y el 13/07/2024 son aproximados al d\xEDa del mensaje; corregidme si no cuadran.</p></details>\n</div></section>\n<section class="band"><div class="wrap">\n<h2 class="rv">Los primates</h2><p class="lead rv">Retratos sacados del cap\xEDtulo \xABSGT\xBB y del chat. Roles generales: qui\xE9n canta o hace el solo en cada tema va en su ficha, en la pesta\xF1a Arreglo.</p>\n<div class="members">').concat(MEMBERS.map((m) => '<article class="card mem rv">'.concat(avatar2(m), "<div><h3>").concat(esc(m.name), '</h3><div class="role">').concat(esc(m.role), "</div><p>").concat(esc(m.bio), "</p>").concat(m.id === "carlitos" ? '<a class="btn" href="#garden" style="margin-top:12px">Entrar en Charlie\u2019s Garden</a>' : "", "</div></article>")).join(""), "</div>\n</div></section>");
  V.setlist = () => {
    const items = S.setlist.map((id) => song(id)).filter(Boolean), NX = nextEns2();
    return '<section class="band"><div class="wrap"><div class="row" style="justify-content:space-between;align-items:flex-end;margin-bottom:22px"><div><h2 style="margin:0">Setlist actual</h2><p class="lead" style="margin:6px 0 0">'.concat(items.length, ' temas. El setlist nuevo de mayo, lo a\xF1adido en septiembre y lo que toca en el pr\xF3ximo ensayo.</p></div>\n<div class="row">').concat(vnSeg2(), '<button class="btn" id="addSong">A\xF1adir tema</button><button class="btn pri" id="goStage" ').concat(items.length ? "" : "disabled", ">Modo escenario</button>").concat(items.length ? ofBtn2() : "", "</div></div>\n").concat(vnOn() ? vnShelf2() : "", "\n").concat((() => {
      const e = nextEns2();
      if (!e) return '<div class="card" style="margin-bottom:22px"><b>Pr\xF3ximo ensayo</b><div class="mut small">No hay ninguno en el calendario. <a href="#ensayos">Cr\xE9alo en Ensayos</a>.</div></div>';
      return '<div class="card" style="margin-bottom:22px"><div class="row" style="justify-content:space-between"><div><b>Pr\xF3ximo ensayo \xB7 <a href="#ensayos">'.concat(esc(ensLabel(e)), '</a></b><div class="mut small">').concat(esc(e.notes || e.place || ""), '</div></div><div class="row">').concat((e.songs || []).map((id) => song(id)).filter(Boolean).map((s) => '<a class="pill acc" href="#chords-'.concat(esc(s.id), '">').concat(esc(s.title), "</a>")).join("") || '<span class="small mut">Temas por decidir</span>', "</div></div></div>");
    })(), "\n").concat(vnOn() ? "" : '<ol class="sl" id="sl">'.concat(items.map((s, i) => {
      var _a2;
      return '<li data-id="'.concat(esc(s.id), '"><span class="n">').concat(i + 1, '</span>\n<div><a class="t" href="#chords-').concat(esc(s.id), '">').concat(esc(s.title), '</a> <span class="mut">\xB7 ').concat(esc(s.artist), '</span>\n<div class="row small" style="margin-top:4px;gap:6px">').concat(s.key ? '<span class="pill">'.concat(esc(s.key)).concat(s.tr || 0 ? " \u2192 " + esc(nm2(parseCh(s.key).r + s.tr, flatKey((parseCh(s.key).r + s.tr + 12) % 12, false))) : "", "</span>") : "").concat(NX && (NX.songs || []).includes(s.id) ? '<span class="pill acc">Ensayo '.concat(esc(ensShort(NX)), "</span>") : "").concat(((_a2 = S.studio[s.id]) == null ? void 0 : _a2.voz) ? '<span class="mut">Voz: '.concat(esc(S.studio[s.id].voz), "</span>") : "").concat(S.local[s.id] ? '<span class="pill">Letra y acordes</span>' : s.chart ? '<span class="pill">Acordes</span>' : '<span class="pill warn">Sin cifrado</span>').concat(linkRow(s, "pill acc"), '</div></div>\n<div class="ac">').concat(lyGo2(s.id), '<button class="btn" data-a="up" aria-label="Subir">\u2191</button><button class="btn" data-a="dn" aria-label="Bajar">\u2193</button><button class="btn" data-a="rm" aria-label="Quitar del setlist">\u2715</button></div></li>');
    }).join(""), "</ol>\n").concat((() => {
      const out = S.songs.filter((s) => !S.setlist.includes(s.id));
      return out.length ? '<h3 style="margin-top:32px">Repertorio anterior</h3><p class="mut small">Pulsa para volver a meterlo en el setlist.</p><div class="row">'.concat(out.map((s) => '<button class="btn" data-add="'.concat(esc(s.id), '">+ ').concat(esc(s.title), "</button>")).join(""), "</div>") : "";
    })()), "\n</div></section>");
  };
  V.chords = (id) => {
    const sg = song(id) || song(S.setlist[0]) || S.songs[0];
    if (!sg) return '<p class="wrap">No hay canciones.</p>';
    const c = ctx2(sg), r = renderChart2(sg, c), inst = S.view.inst || "guitar", kp = parseCh(sg.key || "C") || { r: 0, q: "" }, minor = /^m(?!aj)/.test(kp.q);
    const q = encodeURIComponent(sg.artist + " " + sg.title);
    const cc = CC[sg.id] ? "https://www.cifraclub.com/".concat(CC[sg.id], "/") : "https://www.cifraclub.com/?q=".concat(q);
    const ug = "https://www.ultimate-guitar.com/search.php?search_type=title&value=".concat(q);
    const grp = (g) => S.songs.filter((s) => s.group === g || !s.group && g === "anterior").sort((a, b) => g === "actual" ? S.setlist.indexOf(a.id) - S.setlist.indexOf(b.id) : a.title.localeCompare(b.title));
    const LC = conLast(), lcs = LC ? conSongs(LC) : [], lcId = new Set(lcs.map((s) => s.id));
    const li = (s) => '<li data-t="'.concat(esc((s.title + " " + s.artist).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()), '"><a href="#chords-').concat(esc(s.id), '" aria-current="').concat(s.id === sg.id, '">').concat(vnThumb(s)).concat(esc(s.title)).concat(S.local[s.id] ? "<i>LETRA</i>" : "", "<small>").concat(esc(s.artist)).concat(s.chart || S.local[s.id] ? "" : " \xB7 sin cifrado", "</small></a></li>");
    const both = S.local[sg.id] && sg.chart;
    return '<section class="wrap"><div class="cl">\n<div><input type="text" id="q" placeholder="Buscar canci\xF3n" aria-label="Buscar canci\xF3n" style="width:100%;margin-bottom:10px;border-radius:999px">\n<div class="seg2 sl-jump" role="group" aria-label="Ir a un grupo de temas"><button class="btn" type="button" data-jump="act">Setlist</button>'.concat(lcs.length ? '<button class="btn" type="button" data-jump="con">\xDAltimo concierto</button>' : "", '<button class="btn" type="button" data-jump="ant">Anterior</button></div>\n<ul class="songlist" id="songlist"><li class="grp" id="gr-act">Setlist actual</li>').concat(grp("actual").map(li).join("")).concat(lcs.length ? '<li class="grp" id="gr-con">\xDAltimo concierto \xB7 '.concat(esc(LC.title || "Concierto"), ", ").concat(esc(kxLabel(LC)), "</li>").concat(lcs.map(li).join("")) : "", '<li class="grp" id="gr-ant">Repertorio anterior</li>').concat(grp("anterior").filter((s) => !lcId.has(s.id)).map(li).join(""), "</ul></div>\n<div>\n").concat(vnMini(sg), '<h2 style="margin-bottom:4px;font-size:clamp(28px,3.6vw,40px)">').concat(esc(sg.title), '</h2><div class="mut" style="font-size:19px;margin-bottom:6px">').concat(esc(sg.artist), '</div>\n<div class="meta">').concat(sg.key ? "<span><b>Tono original</b> ".concat(esc(sg.key), "</span>") : "").concat(sg.key ? "<span><b>Suena en</b> ".concat(esc(c.soundKey), "</span>") : "").concat(c.capo ? "<span><b>Capo</b> ".concat(c.capo, " \xB7 formas en ").concat(esc(nm2(kp.r + c.t - c.capo, c.flats) + (minor ? "m" : "")), "</span>") : "").concat(tempoOf(sg) ? "<span><b>BPM</b> ".concat(esc(tempoOf(sg)), "</span>") : "", "</div>\n").concat(sg.ver ? '<p class="small mut" style="margin:-4px 0 12px">'.concat(esc(sg.ver), "</p>") : "", '\n<div class="row" style="margin:0 0 14px;gap:6px">').concat(linkRow(sg, "pill acc"), '</div>\n<div class="tools" role="toolbar" aria-label="Herramientas del cancionero">\n <div class="grp"><span class="lbl">Tono</span><button class="btn" data-t="-1" aria-label="Bajar medio tono">\u2212\xBD</button><span class="val" aria-live="polite">').concat(c.t > 0 ? "+" : "").concat(c.t, '</span><button class="btn" data-t="1" aria-label="Subir medio tono">+\xBD</button><button class="btn" data-t="0" title="Tono de la banda">\u21BA</button></div>\n <div class="grp"><span class="lbl">Capo</span><button class="btn" data-c="-1" aria-label="Capo abajo">\u2212</button><span class="val">').concat(c.capo, '</span><button class="btn" data-c="1" aria-label="Capo arriba">+</button></div>\n <div class="seg2"><button class="btn ').concat(S.prefs.notation === "en" ? "on" : "", '" data-n="en">C D E</button><button class="btn ').concat(S.prefs.notation === "lat" ? "on" : "", '" data-n="lat">Do Re Mi</button></div>\n <div class="seg2"><button class="btn ').concat(S.prefs.acc === "auto" ? "on" : "", '" data-x="auto" title="Seg\xFAn la tonalidad">Auto</button><button class="btn ').concat(S.prefs.acc === "#" ? "on" : "", '" data-x="#" aria-label="Sostenidos">\u266F</button><button class="btn ').concat(S.prefs.acc === "b" ? "on" : "", '" data-x="b" aria-label="Bemoles">\u266D</button></div>\n ').concat(r && r.k === "local" ? '<div class="seg2"><button class="btn '.concat(S.view.only ? "" : "on", '" data-o="0">Letra + acordes</button><button class="btn ').concat(S.view.only ? "on" : "", '" data-o="1">Solo acordes</button></div>') : "", '\n <div class="grp"><button class="btn" data-f="-2" aria-label="Letra m\xE1s peque\xF1a">A\u2212</button><button class="btn" data-f="2" aria-label="Letra m\xE1s grande">A+</button></div>\n <div class="grp"><button class="btn" id="scr" ').concat(r ? "" : "disabled", '>\u25B6 Autoscroll</button><input type="range" id="spd" min="1" max="10" value="').concat(S.view.spd || 3, '" aria-label="Velocidad del autoscroll" style="width:84px;accent-color:var(--acc)"></div>\n <div class="seg2"><button class="btn ').concat(inst === "guitar" ? "on" : "", '" data-i="guitar">Guitarra</button><button class="btn ').concat(inst === "piano" ? "on" : "", '" data-i="piano">Teclado</button></div>\n <div class="grp"><button class="btn ').concat(S.view.noting ? "on" : "", '" id="noting" ').concat(r ? "" : "disabled", '>\u270E Notas</button><button class="btn" id="imp">Importar letra</button><button class="btn" id="edit">Editar</button><button class="btn" id="stageBtn" ').concat(r ? "" : "disabled", ">Solo acordes en grande</button></div>\n</div>\n").concat(both ? '<div class="row small" style="margin-top:12px"><span class="mut">Cifrado:</span><div class="seg2"><button class="btn '.concat(r.k === "local" ? "on" : "", '" data-src="local">Vuestro (con letra)</button><button class="btn ').concat(r.k === "draft" ? "on" : "", '" data-src="draft">Borrador de acordes</button></div></div>') : "", "\n").concat(r ? '<div class="diag" id="diag">'.concat(r.used.map((u) => diagram2(u.p, u.n, inst)).join(""), '</div>\n<div class="sheet').concat(S.view.only ? " chords-only" : "").concat(S.view.noting ? " noting" : "", '" id="sheet" style="--fs:').concat(S.prefs.fs, 'px">').concat(r.html, '</div>\n<p class="small mut">').concat(r.k === "local" ? "Cifrado importado por vosotros: se guarda solo en este navegador y no se publica." : "Borrador propio de acordes, sin letra. Revisadlo en el ensayo.", " Con \xAB\u270E Notas\xBB pod\xE9is apuntar arreglos o avisos en cualquier l\xEDnea; marcad \xABimportante\xBB lo que no se puede olvidar.</p>") : '<div class="card" style="margin-top:16px"><h3>A\xFAn no hay cifrado de este tema</h3><p>Pulsa <b>Importar letra</b> y suelta el PDF de Cifra Club que ten\xE9is guardado (o pega la cifra en texto). La p\xE1gina coloca cada acorde sobre su s\xEDlaba y a partir de ah\xED funciona todo: transposici\xF3n, capo, diagramas, notas y escenario.</p><button class="btn pri" id="imp2">Importar letra y acordes</button></div>', "\n").concat(refCard2(sg, c, inst, !r), '\n<div class="srcs"><span class="mut">Letra y acordes en:</span>').concat(linkRow(sg, "btn")).concat(S.local[sg.id] ? '<button class="btn" id="delLocal" style="min-height:32px;font-size:13px">Quitar letra importada</button>' : "", "</div>\n</div></div></section>");
  };
  const MERCH = [["rostro", "El rostro primate"], ["logo-circulo", "Logo \xB7 sello"], ["logo-chaqueta", "Logo \xB7 chaqueta Sgt."], ["logo-crema", "Logo \xB7 sello crema"], ["logo-arco", "Logo \xB7 arco"], ["voz", "Primate a la voz"], ["guitarra", "Primate a la guitarra"], ["bajo", "Primate al bajo"], ["teclas", "Primate a las teclas"], ["bateria", "Primate a la bater\xEDa"], ["bateria-gafas", "Bater\xEDa con gafas"], ["carlos", "Logo de Carlitos"], ["carlos-sin-fondo", "Logo de Carlitos \xB7 sin fondo"], ["bowie", "The Primates \xB7 Bowie"], ["bowie-teclas", "Bowie primate \xB7 teclas"], ["carlos-bowie", "Carlitos \xB7 Bowie a la bater\xEDa"], ["psicodelico", "Logo psicod\xE9lico"], ["pati-40", "The Primates 40 \xB7 Pati"], ["primatillos", "The Primatillos"], ["primatillos-color", "The Primatillos \xB7 color"], ["cartel-10", "Cartel del 10\xBA aniversario"]];
  V.fotos = () => '<section class="band"><div class="wrap"><h2>Fotos y logos</h2><p class="lead">Fotos de la banda y, debajo, logos, merchan y carteles.</p>\n<h3>La banda</h3><div class="ph" style="margin-bottom:28px">\n<figure><img loading="lazy" decoding="async" src="img/banda.webp" data-full="img/banda.webp" alt="Los Primates en Sonic Boom"><figcaption><span>Sonic Boom</span></figcaption></figure>\n<figure><img loading="lazy" decoding="async" src="img/ilustracion.webp" data-full="img/ilustracion.webp" alt="Ilustraci\xF3n de la banda como chimpanc\xE9s"><figcaption><span>Versi\xF3n primate</span></figcaption></figure>\n<figure><img loading="lazy" decoding="async" src="img/logo.webp" data-full="img/logo.webp" alt="Logo de The Primates" style="object-fit:contain;background:#000"><figcaption><span>Logo</span></figcaption></figure></div>\n<div class="drop" id="drop"><p style="margin:0 0 12px"><b>Arrastra aqu\xED m\xE1s fotos</b> o</p><label class="btn pri">Elegir fotos<input type="file" id="file" accept="image/*" multiple hidden></label>\n<div class="row" style="justify-content:center;margin-top:12px"><label class="f" style="display:flex;align-items:center;gap:8px">\xC1lbum <select id="alb"><option>Conciertos</option><option>Ensayos</option><option>Carteles y dise\xF1os</option><option>Merchan</option><option>Otros</option></select></label></div>\n<p class="small mut" style="margin:12px 0 0" id="phNote">Las fotos que subas las ver\xE1 toda la banda.</p></div>\n<div id="phs" style="margin-top:24px"></div>\n<h3 style="margin-top:36px">Logos y dise\xF1os</h3><div class="ph merch">'.concat(MERCH.map(([f, t]) => '<figure><img src="img/merch/'.concat(f, '.webp" data-full="img/merch/').concat(f, '.webp" alt="').concat(esc(t), '" loading="lazy"><figcaption><span>').concat(esc(t), "</span></figcaption></figure>")).join(""), "</div></div></section>");
  V.datos = () => '<section class="band"><div class="wrap"><h2>Copia de seguridad</h2><p class="note">Lo que sub\xEDs se guarda para toda la banda y el servidor guarda un historial de cambios. Esta copia es un extra: guarda en texto todo lo que hay en este navegador, por si quer\xE9is tenerlo aparte.</p>\n<div class="row" style="margin-bottom:10px"><button class="btn pri" id="cp">Copiar datos</button><button class="btn" id="impj">Importar lo pegado</button><label class="btn">Importar paquete de letras<input type="file" id="bund" accept=".json,application/json" hidden></label><button class="btn" id="rst" title="Solo en este navegador: vuelve a cargar lo que hay compartido con la banda y borra las letras importadas aqu\xED">Reiniciar este navegador</button><span id="msg" class="small mut" aria-live="polite"></span></div>\n<textarea id="js" style="min-height:320px">'.concat(esc(JSON.stringify(__spreadValues({ schemaVersion: 2 }, S), null, 1)), "</textarea></div></section>");
  const NX_SUB = [[["historia", "Historia"], ["fotos", "Fotos y logos"], ["garden", "Charlie\u2019s Garden"]], [["setlist", "Setlist"], ["chords", "Acordes"]]];
  const NX_IN = {};
  NX_SUB.forEach((g) => g.forEach(([k]) => NX_IN[k] = g[0][0]));
  const nxTab = (t) => (id) => {
    const sg = song(id) || song(S.view.last) || song(S.setlist[0]);
    if (!sg) return ["chords", ""];
    S.view.ftab = S.view.ftab || {};
    S.view.ftab[sg.id] = t;
    return ["chords", sg.id];
  };
  const NX_OLD = { estudio: nxTab("arreglo"), aula: nxTab("practicar"), lab: () => ["ideas", ""], composicion: () => ["ideas", ""] };
  const songTop = () => {
    const l = $("#songlist"), d = l && l.parentElement.nextElementSibling;
    if (!d) return 0;
    const y = d.getBoundingClientRect().top;
    return y < l.getBoundingClientRect().bottom ? 0 : Math.max(0, y + scrollY - document.querySelector("header.top").offsetHeight - 16);
  };
  const rerender = () => {
    const y = scrollY;
    route2.last = null;
    const v = (location.hash || "#historia").slice(1).split("-")[0];
    route2.last = v;
    app.innerHTML = "";
    route2();
    scrollTo(0, y);
  };
  window.addEventListener("hashchange", route2);
  let io = null;
  let scrT = null;
  const B = {};
  B.setlist = () => {
    vnBind2();
    if ($("#sl")) $("#sl").onclick = (e) => {
      const b = e.target.closest("button");
      if (!b || !b.dataset.a) return;
      const id = b.closest("li").dataset.id, i = S.setlist.indexOf(id);
      if (b.dataset.a === "up" && i > 0) [S.setlist[i - 1], S.setlist[i]] = [S.setlist[i], S.setlist[i - 1]];
      if (b.dataset.a === "dn" && i < S.setlist.length - 1) [S.setlist[i + 1], S.setlist[i]] = [S.setlist[i], S.setlist[i + 1]];
      if (b.dataset.a === "rm") {
        S.setlist.splice(i, 1);
        const s = song(id);
        if (s) s.group = "anterior";
      }
      save();
      rerender();
      if (b.dataset.a !== "rm") {
        const nb = document.querySelector('li[data-id="'.concat(CSS.escape(id), '"] [data-a="').concat(b.dataset.a, '"]'));
        nb && nb.focus();
      }
    };
    app.querySelectorAll("[data-add]").forEach((b) => b.onclick = () => {
      S.setlist.push(b.dataset.add);
      const s = song(b.dataset.add);
      if (s) s.group = "actual";
      save();
      rerender();
    });
    $("#addSong").onclick = () => songDialog2();
    $("#goStage").onclick = () => lyOpen2(S.setlist[0]);
  };
  const keyGuess = (t) => {
    for (const x of String(t || "").replace(/^\s*[{#].*$/gm, "").split(/[\s|\[\]]+/)) {
      const p = x && parseCh(x);
      if (p && !p.nc) return x.match(/^[A-G][#b]?/)[0] + (/^m(?!aj)/.test(p.q) ? "m" : "");
    }
    return "";
  };
  const tempoOf = (sg) => {
    var _a2, _b2, _c;
    return ((_a2 = S.studio[sg.id]) == null ? void 0 : _a2.bpm) || sg.bpm || ((_b2 = spOf(sg)) == null ? void 0 : _b2.bpm) || ((_c = FX_CF[sg.id]) == null ? void 0 : _c.bpm) || "";
  };
  const capoOf = (t) => {
    const m = t.match(/^#.*capo\D{0,12}(\d{1,2})/im);
    return m ? +m[1] : 0;
  };
  B.chords = (id) => {
    const sg = song(id) || song(S.setlist[0]) || S.songs[0];
    if (!sg) return;
    S.view.last = sg.id;
    save();
    const set = (k, v) => {
      S.view[k] = S.view[k] || {};
      S.view[k][sg.id] = v;
      save();
      rerender();
    };
    app.querySelectorAll("[data-t]").forEach((b) => b.onclick = () => {
      const v = +b.dataset.t;
      let n = v === 0 ? sg.tr || 0 : trOf(sg) + v;
      if (n > 11) n -= 12;
      if (n < -11) n += 12;
      set("tr", n);
    });
    app.querySelectorAll("[data-c]").forEach((b) => b.onclick = () => {
      var _a2, _b2, _c;
      const cur = (_c = (_b2 = (_a2 = S.view.capo) == null ? void 0 : _a2[sg.id]) != null ? _b2 : sg.capo) != null ? _c : 0;
      set("capo", Math.max(0, Math.min(11, cur + +b.dataset.c)));
    });
    app.querySelectorAll("[data-n]").forEach((b) => b.onclick = () => {
      S.prefs.notation = b.dataset.n;
      save();
      rerender();
    });
    app.querySelectorAll("[data-x]").forEach((b) => b.onclick = () => {
      S.prefs.acc = b.dataset.x;
      save();
      rerender();
    });
    app.querySelectorAll("[data-i]").forEach((b) => b.onclick = () => {
      S.view.inst = b.dataset.i;
      save();
      rerender();
    });
    app.querySelectorAll("[data-o]").forEach((b) => b.onclick = () => {
      S.view.only = b.dataset.o === "1";
      save();
      rerender();
    });
    app.querySelectorAll("[data-src]").forEach((b) => b.onclick = () => set("src", b.dataset.src));
    app.querySelectorAll("[data-f]").forEach((b) => b.onclick = () => {
      S.prefs.fs = Math.max(12, Math.min(36, S.prefs.fs + +b.dataset.f));
      save();
      const s = $("#sheet");
      s && s.style.setProperty("--fs", S.prefs.fs + "px");
    });
    const scr = $("#scr");
    if (scr) scr.onclick = () => {
      if (scrT) stopScroll2();
      else startScroll2(window, scr);
    };
    $("#spd").oninput = (e) => {
      S.view.spd = +e.target.value;
      save();
    };
    const sh = $("#sheet"), dg = $("#diag");
    if (sh) {
      sh.addEventListener("pointerdown", () => {
        if (scrT) stopScroll2();
      });
      sh.addEventListener("click", (e) => {
        const an = e.target.closest("[data-an]");
        const k = chartText2(sg).k;
        if (an) {
          noteEditor2(sg, k, +an.dataset.an);
          return;
        }
        const dn = e.target.closest("[data-dn]");
        if (dn) {
          delete S.notes[sg.id + ":" + k][dn.dataset.dn];
          save();
          rerender();
          return;
        }
        const c = e.target.closest(".ch");
        if (!c || !dg) return;
        const f = [...dg.querySelectorAll("figure")].find((f2) => f2.querySelector("figcaption").textContent === c.dataset.ch);
        if (f) {
          f.scrollIntoView({ block: "nearest", behavior: "smooth" });
          f.animate([{ transform: "scale(1.08)" }, { transform: "none" }], { duration: 500, easing: "cubic-bezier(.22,1,.36,1)" });
        }
      });
    }
    const rc = $("#refc");
    if (rc) rc.ontoggle = () => {
      S.view.refOpen = rc.open;
      save();
    };
    const nt = $("#noting");
    if (nt) nt.onclick = () => {
      S.view.noting = !S.view.noting;
      save();
      rerender();
    };
    {
      const l = $("#songlist"), to = (e) => {
        if (e) l.scrollTop += e.getBoundingClientRect().top - l.getBoundingClientRect().top - 6;
      }, on = l.querySelector("a[aria-current=true]");
      if (on) to(on);
      app.querySelectorAll("[data-jump]").forEach((b) => b.onclick = () => to($("#gr-" + b.dataset.jump)));
    }
    $("#q").oninput = (e) => {
      const q = e.target.value.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
      app.querySelectorAll("#songlist li[data-t]").forEach((li) => li.hidden = !li.dataset.t.includes(q));
    };
    $("#edit").onclick = () => songDialog2(sg);
    $("#imp").onclick = () => importDialog2(sg);
    const i2 = $("#imp2");
    if (i2) i2.onclick = () => importDialog2(sg);
    const dl = $("#delLocal");
    if (dl) dl.onclick = () => {
      if (!dl.dataset.sure) {
        dl.dataset.sure = 1;
        dl.textContent = "\xBFSeguro? Pulsa otra vez";
        return;
      }
      delete S.local[sg.id];
      save();
      rerender();
    };
    const st = $("#stageBtn");
    if (st) st.onclick = () => {
      S.prefs.stLy = false;
      save();
      openStage2(sg.id);
    };
  };
  let stId = null, wake = null;
  const stMove = (d) => {
    const l = stageList2(), i = l.indexOf(stId);
    if (l[i + d]) {
      stId = l[i + d];
      stopScroll2();
      drawStage2();
    }
  };
  $("#stPrev").onclick = () => stMove(-1);
  $("#stNext").onclick = () => stMove(1);
  $("#stX").onclick = closeStage2;
  const stTr = (d) => {
    const sg = song(stId);
    S.view.tr = S.view.tr || {};
    S.view.tr[stId] = (trOf(sg) + d) % 12;
    save();
    drawStage2();
  };
  $("#stUp").onclick = () => stTr(1);
  $("#stDn").onclick = () => stTr(-1);
  $("#stFs").onclick = () => {
    S.prefs.fs = Math.max(12, S.prefs.fs - 2);
    save();
    drawStage2();
  };
  $("#stFl").onclick = () => {
    S.prefs.fs = Math.min(36, S.prefs.fs + 2);
    save();
    drawStage2();
  };
  $("#stScroll").onclick = () => {
    if (scrT) stopScroll2();
    else startScroll2($("#stBody"), $("#stScroll"));
  };
  $("#stBody").addEventListener("pointerdown", () => {
    if (scrT) stopScroll2();
  });
  document.addEventListener("keydown", (e) => {
    if (!$("#stage").classList.contains("on")) return;
    if (e.key === "ArrowRight") stMove(1);
    if (e.key === "ArrowLeft") stMove(-1);
    if (e.key === "Escape") closeStage2();
    if (e.key === " ") {
      e.preventDefault();
      $("#stScroll").click();
    }
  });
  let dbP = null;
  const db = () => dbP || (dbP = new Promise((ok, ko) => {
    try {
      const r = indexedDB.open("primates-fotos", 1);
      r.onupgradeneeded = () => r.result.createObjectStore("f", { keyPath: "id" });
      r.onsuccess = () => ok(r.result);
      r.onerror = () => ko(r.error);
    } catch (e) {
      ko(e);
    }
  }));
  const tx = async (mode, fn) => {
    const d = await db();
    return new Promise((ok, ko) => {
      const t = d.transaction("f", mode), s = t.objectStore("f"), r = fn(s);
      t.oncomplete = () => ok(r && r.result);
      t.onerror = () => ko(t.error);
    });
  };
  const urls = [];
  const phShared = () => typeof SX !== "undefined" && SX.db && !SX.ro && typeof cxAssets === "function";
  async function phShrink(f) {
    try {
      if (!/^image\/(jpeg|png|webp)$/.test(f.type) || f.size < 7e5 || typeof createImageBitmap !== "function") return f;
      const bm = await createImageBitmap(f), k = Math.min(1, 2048 / Math.max(bm.width, bm.height));
      if (k === 1 && f.size < 25e5) return f;
      const c = document.createElement("canvas");
      c.width = Math.round(bm.width * k);
      c.height = Math.round(bm.height * k);
      c.getContext("2d").drawImage(bm, 0, 0, c.width, c.height);
      const bl = await new Promise((ok) => c.toBlob(ok, "image/jpeg", 0.86));
      return bl && bl.size < f.size ? new File([bl], f.name.replace(/\.[^.]+$/, "") + ".jpg", { type: "image/jpeg" }) : f;
    } catch (e) {
      return f;
    }
  }
  async function phUp(f, album, at) {
    const a = await cxAssets();
    if (!a) return null;
    const sm = await phShrink(f);
    const r = await a.upload(sm);
    const ph = { id: "f" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), name: (f.name || "foto").replace(/\.[^.]+$/, ""), album, at: at || Date.now(), url: r.url || "/_blob/" + r.id, type: sm.type || "", by: S.prefs.me || "" };
    S.fotos = S.fotos || [];
    S.fotos.push(ph);
    save();
    return ph;
  }
  let phMig = false;
  async function phMigrate() {
    if (phMig || !phShared()) return;
    phMig = true;
    let all = [];
    try {
      all = await tx("readonly", (s) => s.getAll());
    } catch (e) {
      return;
    }
    if (!all.length) return;
    toast2("Compartiendo con la banda " + all.length + " foto" + (all.length > 1 ? "s" : "") + " de este navegador\u2026");
    let n = 0;
    for (const p of all) {
      try {
        const f = new File([p.blob], p.name || "foto", { type: p.blob.type || "image/jpeg" });
        if (await phUp(f, p.album, p.at)) {
          await tx("readwrite", (s) => s.delete(p.id));
          n++;
        }
      } catch (e) {
      }
    }
    if (n) toast2(n + " foto" + (n > 1 ? "s" : "") + " compartida" + (n > 1 ? "s" : "") + " con la banda");
    drawPhotos();
  }
  async function drawPhotos() {
    const box = $("#phs");
    if (!box) return;
    urls.splice(0).forEach((u) => URL.revokeObjectURL(u));
    let loc = [];
    try {
      loc = await tx("readonly", (s) => s.getAll());
    } catch (e) {
      loc = [];
    }
    const all = loc.map((p) => {
      const u = URL.createObjectURL(p.blob);
      urls.push(u);
      return __spreadProps(__spreadValues({}, p), { u, local: 1 });
    }).concat((S.fotos || []).filter((p) => p && p.url && (typeof cxBlobUrl !== "function" || cxBlobUrl(p.url))).map((p) => __spreadProps(__spreadValues({}, p), { u: p.url })));
    const nt = $("#phNote");
    if (nt) nt.textContent = phShared() ? "Las fotos que subas las ver\xE1 toda la banda." : "Ahora mismo no hay conexi\xF3n con los datos de la banda: las fotos se guardan en este navegador y se compartir\xE1n solas al volver.";
    if (!all.length) {
      box.innerHTML = "";
      return;
    }
    const albums = [...new Set(all.map((p) => p.album || "Otros"))];
    const who = (id) => {
      const m = typeof MEMBERS !== "undefined" && MEMBERS.find((x) => x.id === id);
      return m ? " \xB7 " + m.name : "";
    };
    box.innerHTML = albums.map((a) => "<h3>".concat(esc(a), '</h3><div class="ph" style="margin-bottom:22px">').concat(all.filter((p) => (p.album || "Otros") === a).sort((x, y) => y.at - x.at).map((p) => '<figure><img src="'.concat(esc(p.u), '" alt="').concat(esc(p.name), '" loading="lazy" data-full="').concat(esc(p.u), '"><figcaption><span>').concat(esc(p.name)).concat(p.local ? ' <small class="mut">(solo aqu\xED)</small>' : esc(who(p.by)), '</span><button data-del="').concat(esc(p.id), '" ').concat(p.local ? 'data-loc="1"' : "", ' aria-label="Borrar foto">\u2715</button></figcaption></figure>')).join(""), "</div>")).join("");
    phMigrate();
  }
  async function addFiles(files) {
    const alb = $("#alb").value;
    let n = 0, bad = 0;
    for (const f of files) {
      if (!f.type.startsWith("image/")) continue;
      if (phShared()) {
        try {
          if (await phUp(f, alb)) {
            n++;
            continue;
          }
        } catch (e) {
          if (e && e.message) toast2(e.message);
        }
        bad++;
      }
      try {
        await tx("readwrite", (s) => s.put({ id: Date.now() + "-" + Math.random().toString(36).slice(2), name: f.name.replace(/\.[^.]+$/, ""), album: alb, blob: f, at: Date.now() }));
      } catch (e) {
      }
    }
    if (n) toast2(n > 1 ? n + " fotos compartidas con la banda" : "Foto compartida con la banda");
    if (bad) toast2("Alguna foto se ha guardado solo aqu\xED; se compartir\xE1 al volver la conexi\xF3n");
    drawPhotos();
  }
  B.fotos = () => {
    $("#file").onchange = (e) => addFiles(e.target.files);
    const d = $("#drop");
    d.ondragover = (e) => {
      e.preventDefault();
      d.classList.add("hot");
    };
    d.ondragleave = () => d.classList.remove("hot");
    d.ondrop = (e) => {
      e.preventDefault();
      d.classList.remove("hot");
      addFiles(e.dataTransfer.files);
    };
    app.onclick = async (e) => {
      const del = e.target.closest("[data-del]");
      if (del) {
        if (del.dataset.sure) {
          if (del.dataset.loc) await tx("readwrite", (s) => s.delete(del.dataset.del));
          else {
            S.fotos = (S.fotos || []).filter((p) => p.id !== del.dataset.del);
            save();
          }
          drawPhotos();
        } else {
          del.dataset.sure = 1;
          del.textContent = "\xBFBorrar?";
          setTimeout(() => {
            if (del.isConnected) {
              delete del.dataset.sure;
              del.textContent = "\u2715";
            }
          }, 3e3);
        }
        return;
      }
      const im = e.target.closest(".ph img");
      if (im) {
        $("#lb img").src = im.dataset.full;
        $("#lb img").alt = im.alt;
        $("#lb").classList.add("on");
      }
    };
    drawPhotos();
  };
  $("#lb").onclick = () => $("#lb").classList.remove("on");
  const _route = route2;
  window.addEventListener("hashchange", () => {
    if (!location.hash.startsWith("#fotos")) app.onclick = null;
  });
  B.datos = () => {
    const msg = (t) => $("#msg").textContent = t;
    $("#cp").onclick = () => {
      navigator.clipboard.writeText($("#js").value).then(() => msg("Copiado."), () => {
        $("#js").select();
        msg("Selecciona y copia a mano.");
      });
    };
    $("#impj").onclick = () => {
      try {
        const o = JSON.parse($("#js").value);
        if (!o.songs || !o.setlist) throw 0;
        delete o.schemaVersion;
        S = Object.assign(blank(), o);
        if (typeof SX !== "undefined") SX.last = {};
        save();
        msg("Importado. Se ha sumado a lo de la banda sin borrar nada.");
      } catch (e) {
        msg("El texto no es una copia v\xE1lida.");
      }
    };
    $("#bund").onchange = async (e) => {
      try {
        const n = importBundle2(await e.target.files[0].text());
        msg(n + " canciones con letra importadas.");
      } catch (x) {
        msg("Ese archivo no es un paquete de letras.");
      }
    };
    $("#rst").onclick = (e) => {
      const b = e.target;
      if (!b.dataset.sure) {
        b.dataset.sure = 1;
        b.textContent = "\xBFSeguro? Pulsa otra vez";
        return;
      }
      try {
        localStorage.removeItem(KEY);
        localStorage.removeItem("primates.sxh");
        localStorage.removeItem("primates.lyr");
      } catch (x) {
      }
      location.reload();
    };
  };
  window.__p = { textToChordPro, pdfToChordPro };
  const AVN = { "Pap\xE1 Primate": "papa", "Pablito": "pablito", "Pablo": "pablito", "Carlitos": "carlitos", "Carlos": "carlitos", "Jimmy": "jimmy", "Joako": "joako", "Manu": "manu", "\xC1lex": "alex", "Alex": "alex" };
  const FX_PILOT = ["go-your-own-way", "roadhouse-blues", "back-to-black", "dont-stop-believin", "the-chain"];
  const FX_TYPES = { intro: ["Introducci\xF3n", "#64d2ff"], estrofa: ["Estrofa", "#0a84ff"], pre: ["Preestribillo", "#bf5af2"], estribillo: ["Estribillo", "#ff9f0a"], puente: ["Puente", "#30d158"], solo: ["Solo", "#ff375f"], inst: ["Instrumental", "#5ac8fa"], final: ["Final", "#8e8e93"] };
  const FX_SEED = {
    "go-your-own-way": { key: "F", secs: [
      ["intro", "Intro", "F", "Guitarra sobre F con suspensiones (la cifra lo escribe Fsus9)."],
      ["estrofa", "Estrofa", "F C Bb", "I \u2013 V \u2013 IV, mayor y luminoso."],
      ["pre", "Preestribillo", "Dm C Bb", "Baja al relativo menor antes del estribillo. Orden por confirmar."],
      ["estribillo", "Estribillo", "Dm Bb C", "vi \u2013 IV \u2013 V: el estribillo se apoya en Re menor."],
      ["solo", "Solo", "Dm Bb C", "Solo de guitarra sobre la rueda del estribillo."],
      ["final", "Final", "Dm Bb C", "En la grabaci\xF3n el estribillo se repite hasta el fade. El final de la banda est\xE1 por definir."]
    ] },
    "roadhouse-blues": { key: "E", secs: [
      ["intro", "Intro", "E", "Riff de shuffle en Mi, bajo y guitarra al un\xEDsono."],
      ["estrofa", "Estrofa", "E7 A7 E7 B7 A7 E7", "Forma de blues: I7 \u2013 IV7 \u2013 I7 \u2013 V7 \u2013 IV7 \u2013 I7."],
      ["estribillo", "Estribillo", "G A E", "Borrador propio. El G no aparece en las fuentes consultadas: revisar en el ensayo (la cifra publicada usa C7 y B7)."],
      ["solo", "Solo", "E7 A7 B7", "Solo sobre la forma de la estrofa."],
      ["final", "Final", "E7 B7 E7", "Cierre en E7. El corte final est\xE1 por definir."]
    ] },
    "back-to-black": { key: "Dm", secs: [
      ["intro", "Intro", "Dm", "Entrada sobre Re menor. Qui\xE9n arranca: por definir."],
      ["estrofa", "Estrofa", "Dm Gm Bb A7", "i \u2013 iv \u2013 \u266DVI \u2013 V7: menor con dominante, aire de girl group de los 60."],
      ["estribillo", "Estribillo", "Dm Gm Bbmaj7 A7", "Mismo giro con Bbmaj7 (la cifra lo escribe Bb7M)."],
      ["final", "Final", "Dm", "Cierre en Re menor. La forma del final est\xE1 por definir."]
    ] },
    "dont-stop-believin": { key: "E", secs: [
      ["intro", "Intro (piano)", "E B C#m A E B G#m A", "I \u2013 V \u2013 vi \u2013 IV \xB7 I \u2013 V \u2013 iii \u2013 IV. Es la rueda que sostiene todo el tema."],
      ["estrofa", "Estrofa", "E B C#m A E B G#m A", "La misma rueda del piano."],
      ["pre", "Preestribillo", "A E A E A B", "Alterna IV y I y sube a V para crear tensi\xF3n. Orden por confirmar."],
      ["inst", "Instrumental", "E B C#m A", "Interludio y solo de guitarra sobre la rueda."],
      ["estribillo", "Estribillo", "E B C#m A", "El estribillo no llega hasta el final del tema."],
      ["final", "Final", "E B C#m A", "La grabaci\xF3n acaba con un corte seco. Falta acordar c\xF3mo cort\xE1is."]
    ] },
    "the-chain": { key: "E", secs: [
      ["intro", "Intro", "", "La cifra publicada usa afinaci\xF3n D A D G B D con formas de D y capo 2. Patr\xF3n por definir."],
      ["estrofa", "Estrofa", "E", "Centro tonal en Mi."],
      ["estribillo", "Estribillo", "", "\xABChain keep us together\xBB: patr\xF3n por definir."],
      ["inst", "L\xEDnea de bajo", "Em", "El famoso cambio a Mi menor: bajo solo y entra la bater\xEDa."],
      ["solo", "Solo", "Em D", "Solo de guitarra en Mi menor. Acordes del resumen de Chordify; orden por confirmar."],
      ["final", "Final", "Em", "Cierre por definir."]
    ] }
  };
  const FX_CF = {
    // páginas públicas de Chordify comprobadas el 12/12/2026
    "go-your-own-way": { p: "fleetwood-mac-songs/go-your-own-way-3-chords", ver: "Go Your Own Way (2018 Remaster) \xB7 grabaci\xF3n de estudio de 1976", k: "F", bpm: 136, ch: ["Dm", "Bb", "C", "F"], st: "ok", lyr: false, alt: "La p\xE1gina sin n\xFAmero usa el directo \xABTransmission Impossible\xBB: descartada." },
    "roadhouse-blues": { p: "the-doors-songs/roadhouse-blues-2-chords", ver: "Greatest Hits \xB7 grabaci\xF3n de 1970", k: "E", bpm: 120, ch: ["Em", "E", "A", "B"], st: "ok", lyr: true },
    "back-to-black": { p: "amy-winehouse-songs/back-to-black-chords", ver: "Metadatos \xAB08/03/2007, Londres\xBB: puede ser un directo", k: "Dm", bpm: 143, ch: ["Dm", "Gm", "Bb", "A"], st: "rec", lyr: false },
    "dont-stop-believin": { p: "journey-songs/don-t-stop-believing-2-chords", ver: "Greatest Hits \xB7 grabaci\xF3n de 1981", k: "E", bpm: 120, ch: ["A", "E", "B", "G#m"], st: "ok", lyr: false, alt: "La p\xE1gina \xAB-4\xBB es la regrabaci\xF3n de 2008 (Revelation): descartada." },
    "the-chain": { p: "fleetwood-mac-songs/the-chain-chords", ver: "Recopilatorio Classic \u201970s Rock (2013), grabaci\xF3n original", k: "Em", bpm: 75, ch: ["Em", "Am", "E", "D"], st: "ok", lyr: false }
  };
  const fxOn = (id) => !!id;
  const fxClone = (o) => JSON.parse(JSON.stringify(o));
  const FX_DEG = ["I", "\u266DII", "II", "\u266DIII", "III", "IV", "\u266FIV", "V", "\u266DVI", "VI", "\u266DVII", "VII"];
  const fxFam = (p) => p.r + (/^m(?!aj)/.test(p.q) ? "m" : /^5$/.test(p.q) ? "5" : "");
  const fxIn = (voc, p) => /^5$/.test(p.q) ? voc.roots.has(p.r) : voc.fam.has(fxFam(p)) || voc.fam.has(p.r + "5");
  const fxDD = (v, unit) => v ? "<dd>".concat(esc(v)).concat(unit || "", "</dd>") : "";
  const FX_LST = { ok: ["Comprobado", "ok"], rec: ["Comprobar versi\xF3n", "pend"], unv: ["Sin comprobar", ""], search: ["B\xFAsqueda por artista y t\xEDtulo", ""] };
  let fxStId = null, fxCur = 0, fxWake = null;
  {
    const _bc = B.chords;
    B.chords = (id) => {
      _bc(id);
      try {
        fxMount2(id);
      } catch (e) {
        console.error("Ficha", e);
      }
    };
  }
  const CAN_EMBED = /^https?:$/.test(location.protocol) && !/(^|\.)(claude\.ai|claudeusercontent\.com|anthropic\.com)$/.test(location.hostname);
  Object.assign(FX_SEED, {
    "old-time-rock-and-roll": { key: "F#", secs: [
      ["intro", "Intro (piano)", "F#", "Entrada de piano sobre el I. Qui\xE9n arranca: por definir."],
      ["estrofa", "Estrofa", "F# B C# F#", "Rock and roll de tres acordes: I \u2013 IV \u2013 V \u2013 I. Orden por confirmar."],
      ["estribillo", "Estribillo", "F# B C# F#", "Misma rueda de tres acordes. Orden por confirmar."],
      ["solo", "Solo (saxo)", "F# B C#", "Solo sobre la rueda del estribillo."],
      ["final", "Final", "F#", "Cierre por definir."]
    ] },
    "our-house": { key: "G", secs: [
      ["intro", "Intro", "", "Intro de cuerdas y vientos. Patr\xF3n por definir."],
      ["estrofa", "Estrofa", "", "Patr\xF3n por definir. La cifra publicada cambia de centro tonal varias veces."],
      ["estribillo", "Estribillo", "", "\xABOur house, in the middle of our street\xBB: patr\xF3n por definir."],
      ["puente", "Puente", "", "Patr\xF3n por definir."],
      ["final", "Final", "", "Cierre por definir."]
    ] },
    "simply-irresistible": { key: "Bm", secs: [
      ["intro", "Intro (riff)", "", "Tema de riff: la cifra publicada es sobre todo tablatura. No hay rueda de acordes fiable."],
      ["estrofa", "Estrofa", "", "Patr\xF3n por definir en el ensayo."],
      ["estribillo", "Estribillo", "", "Patr\xF3n por definir en el ensayo."],
      ["solo", "Solo", "", "Por definir."],
      ["final", "Final", "", "Por definir."]
    ] },
    "highway-star": { key: "Gm", secs: [
      ["intro", "Intro", "", "Intro de bater\xEDa y guitarra. Patr\xF3n por definir."],
      ["estrofa", "Estrofa (riff)", "G5", "Riff sobre Sol. Lo que pasa por encima: por definir."],
      ["estribillo", "Estribillo", "", "Patr\xF3n por definir. La cifra usa quintas: Bb5, C5, D5, F5."],
      ["solo", "Solo de \xF3rgano", "", "Por definir: la l\xEDnea de \xF3rgano no se traduce a acordes por aproximaci\xF3n."],
      ["solo", "Solo de guitarra", "", "Por definir."],
      ["final", "Final", "", "Cierre por definir."]
    ] },
    "sunday-bloody-sunday": { key: "Bbm", secs: [
      ["intro", "Intro", "Bbm Db Gb", "Bater\xEDa marcial y guitarra. Con afinaci\xF3n medio tono abajo se tocan las formas Bm \u2013 D \u2013 G."],
      ["estrofa", "Estrofa", "Bbm Db Gb", "i \u2013 \u266DIII \u2013 \u266DVI, la misma vuelta todo el tema. Orden por confirmar."],
      ["estribillo", "Estribillo", "Bbm Db Gb", "\xABSunday, bloody Sunday\xBB. Misma vuelta."],
      ["final", "Final", "Bbm", "Cierre por definir."]
    ] },
    "heroes": { key: "D", secs: [
      ["intro", "Intro", "D G", "Pedal de D a G, I \u2013 IV."],
      ["estrofa", "Estrofa", "D G", "La misma alternancia I \u2013 IV, en crescendo durante todo el tema."],
      ["estribillo", "Estribillo", "", "\xABWe can be heroes\xBB: patr\xF3n por definir. La cifra simplificada usa C, Am y Em."],
      ["final", "Final", "", "Cierre por definir."]
    ] },
    "enter-sandman": { key: "Em", secs: [
      ["intro", "Intro (riff)", "E5", "Riff sobre Mi que va entrando por capas."],
      ["estrofa", "Estrofa", "E5", "Riff de la intro. Lo que cambia encima: por definir."],
      ["pre", "Preestribillo", "", "Patr\xF3n por definir. La cifra usa F#5, G5 y F5."],
      ["estribillo", "Estribillo", "", "\xABExit light, enter night\xBB: patr\xF3n por definir."],
      ["solo", "Solo", "", "Por definir."],
      ["final", "Final", "", "Por definir."]
    ] },
    "crazy-train": { key: "A", secs: [
      ["intro", "Intro (riff)", "F#5", "Riff sobre Fa sostenido. La cifra etiqueta el tema en A y hay otra versi\xF3n en Bm: no asumir el tono de la banda."],
      ["estrofa", "Estrofa", "", "Patr\xF3n por definir. La cifra usa A5, E5, D5/A y G#5."],
      ["estribillo", "Estribillo", "", "\xABCrazy, but that's how it goes\xBB: por definir."],
      ["solo", "Solo", "", "Por definir."],
      ["final", "Final", "", "Por definir."]
    ] },
    "seven-nation-army": { key: "E", secs: [
      ["intro", "Intro (riff)", "", "Riff de siete notas sobre Mi, guitarra con octavador. Es una l\xEDnea, no una rueda de acordes."],
      ["estrofa", "Estrofa", "", "Bajo el riff. Patr\xF3n de la banda: por definir."],
      ["estribillo", "Estribillo", "", "Riff con distorsi\xF3n a toda potencia. Por definir."],
      ["solo", "Solo", "", "Por definir."],
      ["final", "Final", "", "Por definir."]
    ] },
    "living-loving-maid": { key: "A", secs: [
      ["intro", "Intro (riff)", "A", "Riff en La."],
      ["estrofa", "Estrofa", "A", "Sobre el riff de La. Orden por confirmar."],
      ["estribillo", "Estribillo", "D A E", "IV \u2013 I \u2013 V. Orden por confirmar."],
      ["puente", "Puente (bajo)", "", "El puente del bajo de Pablito, en pruebas. Patr\xF3n por definir."],
      ["final", "Final", "A", "Cierre por definir."]
    ] },
    "cry-baby-cry": { key: "G", secs: [
      ["intro", "Intro", "", "Por definir."],
      ["estribillo", "Estribillo", "Em Em7M Em7 Em6 C", "\xABCry baby cry\xBB: l\xEDnea crom\xE1tica descendente sobre Mi menor. Orden por confirmar."],
      ["estrofa", "Estrofa", "G F", "\xABThe king of Marigold\u2026\xBB. Patr\xF3n por definir con m\xE1s detalle."],
      ["inst", "Enlace a Revolution 1", "", "Transici\xF3n del medley: por definir en el ensayo."],
      ["final", "Final", "", "Por definir."]
    ] }
  });
  {
    const _fm = fxMap2;
    fxMap2 = function(id) {
      var _a2, _b2;
      if (((_a2 = S.maps) == null ? void 0 : _a2[id]) || FX_SEED[id]) return _fm(id);
      const sg = song(id);
      const k = ((_b2 = (REF[id] || [])[0]) == null ? void 0 : _b2.k) || (sg == null ? void 0 : sg.key) || "";
      return fxFromChart2(sg) || { key: k, secs: ["intro", "estrofa", "estribillo", "solo", "final"].map((t, i) => ({ id: "s" + i, type: t, label: FX_TYPES[t][0], pat: "", note: "Escribid los acordes con \xABEditar mapa\xBB.", bars: "", rep: "", dyn: "", cue: "", ok: false })) };
    };
  }
  const cfGuess = (sg) => "https://chordify.net/search/" + encodeURIComponent(sg.artist.replace(/ & The Silver Bullet Band/, "") + " " + sg.title.split(" / ")[0]);
  {
    const A = "Aproximado: comprobar con la grabaci\xF3n.";
    Object.assign(FX_SEED, {
      "our-house": { key: "G", secs: [
        ["intro", "Intro (cuerdas y vientos)", "G Em C D", A],
        ["estrofa", "Estrofa", "G Em Am D", "\xABFather wears his Sunday best\u2026\xBB. " + A],
        ["estribillo", "Estribillo", "C D G Em C D G", "\xABOur house, in the middle of our street\xBB. " + A],
        ["puente", "Puente", "Bm Em A D", "Cambio de centro tonal, como avisa la cifra publicada. " + A],
        ["final", "Final", "G", "Cierre en el I."]
      ] },
      "simply-irresistible": { key: "Bm", secs: [
        ["intro", "Intro (riff)", "B5 A5 E5", "Riff de guitarra sobre Si; la cifra publicada es sobre todo tablatura. " + A],
        ["estrofa", "Estrofa", "B5 A5", "Riff en Si con respuesta en La. " + A],
        ["estribillo", "Estribillo", "E5 D5 B5", "\xABSimply irresistible\xBB. " + A],
        ["solo", "Solo", "B5 A5 E5", "Sobre el riff de la intro. " + A],
        ["final", "Final", "B5", "Corte seco en Si."]
      ] },
      "highway-star": { key: "Gm", secs: [
        ["intro", "Intro", "G5", "Bajo y guitarra en pedal de Sol que va acelerando."],
        ["estrofa", "Estrofa (riff)", "G5 Bb5 C5 G5", "Riff sobre Sol. " + A],
        ["estribillo", "Estribillo", "C5 D5 G5", "\xABI'm a highway star\xBB. " + A],
        ["solo", "Solo de \xF3rgano", "Gm", "\xD3rgano sobre pedal de Sol menor."],
        ["solo", "Solo de guitarra", "Dm C Bb A5", "Progresi\xF3n de aire barroco, como se\xF1ala la cifra (Dm, Bb5, A5). " + A],
        ["final", "Final", "G5", "Cierre en Sol."]
      ] },
      "the-chain": { key: "E", secs: [
        ["intro", "Intro", "E D E", "Guitarra en D A D G B D con capo 2 (formas de D). " + A],
        ["estrofa", "Estrofa", "E", "Centro tonal en Mi."],
        ["estribillo", "Estribillo", "D E", "\xABChain keep us together\xBB. " + A],
        ["inst", "L\xEDnea de bajo", "Em", "El famoso cambio a Mi menor: bajo solo y entra la bater\xEDa."],
        ["solo", "Solo", "Em D", "Solo de guitarra en Mi menor (acordes del resumen de Chordify)."],
        ["final", "Final", "Em", "Cierre en Mi menor."]
      ] },
      "heroes": { key: "D", secs: [
        ["intro", "Intro", "D G", "Pedal de D a G, I \u2013 IV."],
        ["estrofa", "Estrofa", "D G", "La misma alternancia I \u2013 IV, en crescendo durante todo el tema."],
        ["estribillo", "Estribillo", "C G D", "\xABWe can be heroes\xBB. " + A],
        ["puente", "Puente", "Am Em C D", "\xABI can remember\u2026\xBB. " + A],
        ["final", "Final", "D G", "Se va apagando sobre I \u2013 IV."]
      ] },
      "enter-sandman": { key: "Em", secs: [
        ["intro", "Intro (riff)", "E5", "Riff sobre Mi que va entrando por capas."],
        ["estrofa", "Estrofa", "E5", "Riff de la intro."],
        ["pre", "Preestribillo", "F#5 G5", "\xABSleep with one eye open\xBB. " + A],
        ["estribillo", "Estribillo", "F#5 C5 B5", "\xABExit light, enter night\xBB. " + A],
        ["solo", "Solo", "E5 F5", "Solo sobre Mi. " + A],
        ["final", "Final", "E5", "Riff y corte."]
      ] },
      "crazy-train": { key: "A", secs: [
        ["intro", "Intro (riff)", "F#5", "Riff sobre Fa sostenido."],
        ["estrofa", "Estrofa", "A5 E5", "\xABCrazy, but that's how it goes\xBB. " + A],
        ["estribillo", "Estribillo", "D5 E5 A5", "\xABI'm going off the rails on a crazy train\xBB. " + A],
        ["solo", "Solo", "F#5 D5 E5", "Solo sobre el riff. " + A],
        ["final", "Final", "F#5", "Vuelta al riff y corte."]
      ] },
      "seven-nation-army": { key: "E", secs: [
        ["intro", "Intro (riff)", "E5 G5 D5 C5 B5", "El riff de siete notas, armonizado en quintas. " + A],
        ["estrofa", "Estrofa", "E5 G5 D5 C5 B5", "Bajo el riff, sin distorsi\xF3n."],
        ["estribillo", "Estribillo", "E5 G5 D5 C5 B5", "El mismo riff a toda potencia, con distorsi\xF3n."],
        ["puente", "Puente", "G5 A5", "Subida antes del estribillo. " + A],
        ["final", "Final", "E5", "Cierre en Mi."]
      ] },
      "living-loving-maid": { key: "A", secs: [
        ["intro", "Intro (riff)", "A", "Riff en La."],
        ["estrofa", "Estrofa", "A", "Sobre el riff de La."],
        ["estribillo", "Estribillo", "D A E", "IV \u2013 I \u2013 V."],
        ["puente", "Puente (bajo)", "D A E A", "El puente del bajo de Pablito. " + A],
        ["final", "Final", "A", "Cierre en La."]
      ] },
      "cry-baby-cry": { key: "G", secs: [
        ["intro", "Intro", "Em Em7M Em7 Em6 C", "Empieza directamente con el \xABCry baby cry\xBB."],
        ["estribillo", "Estribillo", "Em Em7M Em7 Em6 C", "\xABCry baby cry\xBB: l\xEDnea crom\xE1tica descendente sobre Mi menor."],
        ["estrofa", "Estrofa", "G F G Am F", "\xABThe king of Marigold\u2026\xBB. " + A],
        ["inst", "Enlace a Revolution 1", "A D A E", "Revolution 1 est\xE1 en La. " + A],
        ["final", "Final (Revolution 1)", "A E A", "Cierre del medley en La. " + A]
      ] },
      "birthday": { key: "A", secs: [
        ["intro", "Intro (riff)", "A7", "Riff de guitarra y bajo sobre La."],
        ["estrofa", "Estrofa", "A7 D7 A7 E7 A7", "Blues de doce compases."],
        ["puente", "Puente", "A7", "\xABYes we're going to a party\xBB: tras el break de bater\xEDa, sobre La."],
        ["puente", "Puente 2", "C7 G7 C7 E7", "\xABI would like you to dance\xBB. " + A],
        ["solo", "Solo", "A7 D7 A7 E7 A7", "Sobre el blues de doce compases."],
        ["final", "Final", "A7", "Cierre en La."]
      ] }
    });
  }
  {
    const A = "Aproximado: comprobar con la grabaci\xF3n.", P = "Seg\xFAn vuestro PDF de acordes.";
    Object.assign(FX_SEED, {
      "simple-man": { key: "C", secs: [
        ["intro", "Intro (arpegio)", "C G Am", "Guitarra arpegiada; toda la canci\xF3n gira sobre C \u2013 G \u2013 Am."],
        ["estrofa", "Estrofa", "C G Am", "Misma vuelta, din\xE1mica suave."],
        ["estribillo", "Estribillo", "C G Am", "Misma vuelta: entra la banda entera y sube la intensidad."],
        ["solo", "Solo", "C G Am", "Solo de guitarra sobre la vuelta."],
        ["final", "Final", "C G Am", "\xDAltima vuelta y cierre en Am."]
      ] },
      "with-a-little-help": { key: "E", secs: [
        ["intro", "Intro (\xF3rgano)", "E B C#m A", "\xD3rgano solo, tempo lento en 6/8 (versi\xF3n Joe Cocker)."],
        ["estrofa", "Estrofa", "E B F#m B7 E", "Voz con banda contenida."],
        ["estribillo", "Estribillo", "D A E", "Coros de respuesta; la banda crece."],
        ["puente", "Puente", "C#m7 F#7 E D A", "Puente de la versi\xF3n de Cocker. " + A],
        ["final", "Final (crescendo con coros)", "D A E", "Repetir el estribillo creciendo y corte final en Mi."]
      ] },
      "come-together": { key: "Dm", secs: [
        ["intro", "Intro (riff)", "Dm", "Riff de bajo y bater\xEDa sobre Re."],
        ["estrofa", "Estrofa", "Dm A G A", "Riff en Re; al final de cada estrofa sube a La y Sol. " + P],
        ["estribillo", "Estribillo", "Bm A G A", "\xABCome together\xBB: Si menor, La, Sol, La."],
        ["inst", "Interludio (riff)", "Dm", "Vuelta al riff entre estrofas."],
        ["solo", "Solo (piano y guitarra)", "Dm", "Sobre el riff en Re."],
        ["final", "Final", "Bm A G A Dm", "Estribillo repetido y cierre con el riff en fade."]
      ] },
      "get-back": { key: "A", secs: [
        ["intro", "Intro", "A G D A", "Guitarra r\xEDtmica sobre La con el giro Sol \u2013 Re de vuelta. " + P],
        ["estrofa", "Estrofa", "A D A", "La casi todo el rato; pasa a Re y vuelve. " + P],
        ["estribillo", "Estribillo", "A7 D7 A7 G D A", "\xABGet back\xBB: La7 \u2013 Re7 \u2013 La7 con el giro Sol \u2013 Re."],
        ["solo", "Solo", "A D A G D", "Solo sobre la estrofa."],
        ["final", "Final", "A7 D7 A7", "Estribillo final y cierre en La."]
      ] },
      "born-to-be-wild": { key: "Em", secs: [
        ["intro", "Intro (riff)", "E5", "Riff de guitarra y \xF3rgano sobre Mi."],
        ["estrofa", "Estrofa", "E5 G5 A E5", "Riff en Mi con la subida Sol \u2013 La al final de cada frase. " + P],
        ["pre", "Preestribillo", "E5 G A G E5", "Subida a Sol y La antes del estribillo."],
        ["estribillo", "Estribillo", "E5 D5", "\xABBorn to be wild\xBB: Mi \u2013 Re repetido."],
        ["solo", "Solo (\xF3rgano)", "E7", "Sobre Mi7 con la 9 aumentada."],
        ["final", "Final", "E5 D5 E5", "Estribillo repetido y fade."]
      ] },
      "gimme-some-lovin": { key: "G", secs: [
        ["intro", "Intro (riff de \xF3rgano)", "G F G", "Riff de bajo y \xF3rgano sobre Sol. " + P],
        ["estrofa", "Estrofa", "G C", "Sol \u2013 Do alternando todo el rato."],
        ["pre", "Preestribillo", "G Bb C Eb", "Subida por Si\u266D y Mi\u266D (acordes prestados)."],
        ["estribillo", "Estribillo", "G C G", "\xABGimme some lovin'\xBB: Sol \u2013 Do."],
        ["final", "Final", "G C G", "Estribillo repetido y cierre en Sol."]
      ] },
      "house-of-the-rising-sun": { key: "Am", secs: [
        ["intro", "Intro (arpegio)", "Am C D F Am E Am E", "Guitarra arpegiada en 6/8."],
        ["estrofa", "Estrofa", "Am C D F Am C E", "Rueda de 16 compases; se repite en cada estrofa."],
        ["estrofa", "Estrofa (2\xAA mitad)", "Am C D F Am E Am", "Segunda mitad de la rueda; cierra en Am."],
        ["solo", "Solo de \xF3rgano", "Am C D F Am C E", "Sobre la rueda completa."],
        ["final", "Final", "Am C D F Am E Am Dm Am", "\xDAltima vuelta, ralentizando, y cierre con Rem \u2013 Lam."]
      ] },
      "have-you-ever-seen-the-rain": { key: "C", secs: [
        ["intro", "Intro", "Am F C G C", "Frase de guitarra. " + P],
        ["estrofa", "Estrofa", "C G C", "Do casi todo el rato, paso por Sol."],
        ["estribillo", "Estribillo", "F G C G/B Am Am/G", "\xABHave you ever seen the rain\xBB: bajo descendente Do \u2013 Si \u2013 La \u2013 Sol."],
        ["estrofa", "Estrofa 2", "C G C", "Como la primera."],
        ["final", "Final", "F G C G/B Am Am/G C", "Estribillo doble y cierre en Do."]
      ] },
      "while-my-guitar": { key: "Dm", secs: [
        ["intro", "Intro", "Dm Dm/C Dm/B Bb Dm C Dm", "Suena en Rem: capo 5 con formas de Lam. " + P],
        ["estrofa", "Estrofa", "Dm Dm/C Dm/B Bb Dm C G A", "Bajo descendente Re \u2013 Do \u2013 Si \u2013 Si\u266D."],
        ["puente", "Puente", "D F#m Bm F#m Em A", "Cambia a Re mayor (formas de La con capo 5)."],
        ["solo", "Solo", "Dm Dm/C Dm/B Bb Dm C G A", "Solo sobre la estrofa."],
        ["final", "Final", "Dm Dm/C Dm/B Bb Dm", "Solo libre en fade sobre la estrofa."]
      ] },
      "oh-pretty-woman": { key: "A", secs: [
        ["intro", "Intro (riff)", "E", "Bater\xEDa y riff de guitarra sobre Mi."],
        ["estrofa", "Estrofa", "A F#m D E", "La \u2013 Fa#m dos veces y subida Re \u2013 Mi. " + P],
        ["inst", "Riff", "E", "El riff vuelve entre estrofas."],
        ["puente", "Puente", "Dm G C Am Dm G C A", "Cambia a Do; vuelve a La al final."],
        ["estrofa", "Estrofa final", "F#m D E A F#m D E", "Retoma en La."],
        ["final", "Final", "E A", "Riff y cierre en La."]
      ] },
      "burning-love": { key: "D", secs: [
        ["intro", "Intro", "D G A D", "Rock and roll en Re. " + P],
        ["estrofa", "Estrofa", "D G A D", "Re \u2013 Sol \u2013 La \u2013 Re."],
        ["pre", "Preestribillo", "Bm A G A", "Baja por Si menor, La y Sol; vuelve con La."],
        ["estribillo", "Estribillo", "D G A D", "\xABBurning love\xBB."],
        ["final", "Final", "D G", "Re \u2013 Sol en bucle hasta el corte."]
      ] },
      "sunshine-of-your-love": { key: "D", secs: [
        ["intro", "Intro (riff)", "D C D", "Riff de bajo y guitarra sobre Re (el PDF lo pone en Re, no en Sol)."],
        ["estrofa", "Estrofa", "D C D G F G D", "Riff en Re dos veces, una en Sol y vuelta a Re. " + P],
        ["estribillo", "Estribillo", "A C G A", "La \u2013 Do \u2013 Sol \u2013 La, con corte en Re."],
        ["solo", "Solo", "D C D G F G D", "Solo sobre la estrofa."],
        ["final", "Final", "D C D", "Riff y fade en Re."]
      ] },
      "are-you-gonna-be-my-girl": { key: "A", secs: [
        ["intro", "Intro (bajo y bater\xEDa)", "A", "Bajo sobre La; entra la guitarra con el riff (el PDF va en La)."],
        ["estrofa", "Estrofa", "D C G", "Re \u2013 Do \u2013 Sol repetido. " + P],
        ["estribillo", "Estribillo", "A C D A E G", "\xABAre you gonna be my girl\xBB: La \u2013 Do \u2013 Re, cierre con Mi \u2013 Sol."],
        ["solo", "Solo", "A C D A", "Sobre el estribillo."],
        ["final", "Final", "D A G D", "Corte final."]
      ] },
      "another-brick": { key: "Dm", secs: [
        ["intro", "Intro", "Dm", "Guitarra con eco sobre Re menor (el PDF va en Rem)."],
        ["estrofa", "Estrofa", "Dm", "Re menor fijo, groove de bajo y bater\xEDa."],
        ["estribillo", "Estribillo", "G Dm F C Dm", "Sube a Sol y Fa \u2013 Do antes de volver a Rem. " + P],
        ["puente", "Coro de ni\xF1os", "Dm G Dm F C Dm", "Misma estructura con el coro infantil."],
        ["solo", "Solo", "C Dm F", "Solo de guitarra sobre Rem."],
        ["final", "Final", "Dm", "Corte y voces habladas."]
      ] },
      "town-called-malice": { key: "D", secs: [
        ["intro", "Intro", "D", "Bater\xEDa y bajo Motown."],
        ["estrofa", "Estrofa", "F#m Em F#m Em G F#m A D", "Fa#m \u2013 Mim y subida Sol \u2013 Fa#m \u2013 La \u2013 Re. " + P],
        ["inst", "Instrumental", "F#m Em", "Enlace de \xF3rgano."],
        ["puente", "Puente", "A D C# Bm C#m Bm", "Paso por Do# y Si menor. " + A],
        ["estribillo", "Estribillo", "Em F#m G F#m A D", "Subida por grados hasta Re."],
        ["final", "Final", "A Bm D C# C#m", "Cierre del PDF. " + A]
      ] },
      "rock-and-roll": { key: "A", secs: [
        ["intro", "Intro (bater\xEDa)", "N.C.", "Arranca la bater\xEDa sola, 4 compases."],
        ["estrofa", "Estrofa", "A D A E D A", "Blues de doce compases en La."],
        ["solo", "Solo de guitarra", "A D A E D A", "Sobre el blues de doce."],
        ["estrofa", "Estrofa final", "A D A E D A", "Doce compases m\xE1s."],
        ["final", "Final", "A", "Redoble de bater\xEDa y acorde final."]
      ] },
      "dont-look-back": { key: "C", secs: [
        ["intro", "Intro (piano)", "C F", "Piano. " + A],
        ["estrofa", "Estrofa", "C G Am E F G C Am G", "Rueda principal."],
        ["pre", "Preestribillo", "F Fm C F Fm Am G", "Fa \u2013 Fam (cambio a menor) antes del estribillo."],
        ["estribillo", "Estribillo", "C G Am E F G C Am G", "Misma rueda que la estrofa, a tope."],
        ["solo", "Solo", "F Fm C F Fm Am G", "Sobre el preestribillo."],
        ["final", "Final", "F Fm C", "Cierre lento Fa \u2013 Fam \u2013 Do."]
      ] },
      "bobby-jean": { key: "Bb", secs: [
        ["intro", "Intro (piano y \xF3rgano)", "Bb F Gm Eb", "En Si\u266D en el disco (capo 1 con formas de La). " + A],
        ["estrofa", "Estrofa", "Bb Eb F Bb", "Rueda de I \u2013 IV \u2013 V. " + A],
        ["estribillo", "Estribillo", "Gm Eb Bb F", "" + A],
        ["solo", "Solo de saxo", "Bb F Gm Eb", "Sobre la rueda de la intro. " + A],
        ["final", "Final", "Bb F Gm Eb Bb", "Saxo hasta el fade."]
      ] },
      "sympathy": { key: "E", secs: [
        ["intro", "Intro (percusi\xF3n)", "E", "Congas y maracas; piano en Mi."],
        ["estrofa", "Estrofa", "E D A E", "Mi \u2013 Re \u2013 La \u2013 Mi, sin parar."],
        ["estribillo", "Estribillo", "B E", "Si \u2013 Mi."],
        ["solo", "Solo de guitarra", "E D A E", "Sobre la estrofa."],
        ["final", "Final (coros \xABuh-uh\xBB)", "E D A E", "Coros y fade."]
      ] },
      "knockin": { key: "G", secs: [
        ["intro", "Intro", "G D Am G D C", "Sol \u2013 Re \u2013 Lam / Sol \u2013 Re \u2013 Do."],
        ["estrofa", "Estrofa", "G D Am G D C", "Misma rueda."],
        ["estribillo", "Estribillo", "G D Am G D C", "\xABKnock knock knockin'\xBB: misma rueda con coros."],
        ["final", "Final", "G D C G", "Cierre en Sol."]
      ] },
      "helter-skelter": { key: "E", secs: [
        ["intro", "Intro", "E", "Guitarra sola sobre Mi. " + A],
        ["estrofa", "Estrofa", "E E7 G A", "Riff sobre Mi y subida Sol \u2013 La. " + A],
        ["estribillo", "Estribillo", "A E A E", "\xABHelter skelter\xBB. " + A],
        ["solo", "Solo", "E", "Ruido sobre Mi."],
        ["final", "Final", "E", "Falso final y vuelta; cierre ca\xF3tico."]
      ] },
      "hey-joe": { key: "E", secs: [
        ["intro", "Intro (guitarra)", "E", "Frase de guitarra sobre Mi."],
        ["estrofa", "Estrofa", "C G D A E", "Rueda de quintas: Do \u2013 Sol \u2013 Re \u2013 La \u2013 Mi, siempre igual."],
        ["solo", "Solo", "C G D A E", "Sobre la rueda."],
        ["final", "Final", "C G D A E", "Rueda y fade en Mi."]
      ] },
      "summer-of-69": { key: "D", secs: [
        ["intro", "Intro", "D A", "Guitarra Re \u2013 La."],
        ["estrofa", "Estrofa", "D A", "Re \u2013 La todo el rato."],
        ["pre", "Preestribillo", "Bm A D G", "Si menor \u2013 La \u2013 Re \u2013 Sol."],
        ["estribillo", "Estribillo", "D A", "Re \u2013 La."],
        ["puente", "Puente", "F Bb C Bb", "Cambio a Fa: Fa \u2013 Si\u266D \u2013 Do."],
        ["final", "Final", "D A", "Estribillo y cierre en Re."]
      ] },
      "proud-mary": { key: "D", secs: [
        ["intro", "Intro", "C A C A C A G F D", "El riff famoso Do \u2013 La antes de entrar en Re."],
        ["estrofa", "Estrofa", "D", "Re fijo."],
        ["estribillo", "Estribillo", "A Bm D", "La \u2013 Si menor y \xABrolling on the river\xBB en Re."],
        ["solo", "Solo", "D A Bm D", "Sobre estrofa y estribillo."],
        ["final", "Final", "A Bm D", "Estribillo repetido y cierre en Re."]
      ] },
      "la-matare": { key: "E", secs: [
        ["intro", "Intro", "E A B", "Rock en Mi. " + A],
        ["estrofa", "Estrofa", "E A E B", "" + A],
        ["estribillo", "Estribillo", "A B E", "" + A],
        ["solo", "Solo", "E A B", "Sobre la estrofa. " + A],
        ["final", "Final", "E", "Cierre en Mi."]
      ] },
      "whole-lotta-love": { key: "E", secs: [
        ["intro", "Intro (riff)", "E", "Riff sobre Mi."],
        ["estrofa", "Estrofa", "E D A", "Riff en Mi con los acentos Re \u2013 La al final de la frase."],
        ["estribillo", "Estribillo", "E D A", "\xABWhole lotta love\xBB."],
        ["inst", "Secci\xF3n libre (theremin)", "N.C.", "Parte de efectos y percusi\xF3n; sin acordes."],
        ["solo", "Solo de guitarra", "E D A", "Sobre los acentos."],
        ["final", "Final", "E", "Riff y cierre en Mi."]
      ] }
    });
    try {
      const g = song("get-back");
      if (g && /^\{Intro\}\n\| D \. \. \. \| D \. \. \. \|\n\{Estrofa\}/.test(g.chart || "")) {
        g.chart = "";
        g.key = "A";
        g.ver = "Tono de vuestro PDF: A.";
      }
      [["sunshine-of-your-love", "D"], ["are-you-gonna-be-my-girl", "A"], ["another-brick", "Dm"]].forEach(([id, k]) => {
        const s = song(id);
        if (s && !s.chart && /^Tono de vuestro PDF/.test(s.ver || "")) {
          s.key = k;
          s.ver = "Tono de vuestro PDF: " + k + ".";
        }
      });
    } catch (e) {
      console.error("mapas 17/12", e);
    }
  }
  try {
    S.songs.forEach((sg) => {
      var _a2;
      const id = sg.id;
      if (!sg) return;
      if (sg.chart && sg.chart !== sg.chartAutoTxt) return;
      const m = fxMap2(id);
      if (!((_a2 = m == null ? void 0 : m.secs) == null ? void 0 : _a2.length)) return;
      const txt = m.secs.map((s) => {
        const ch = (s.pat || "").trim().split(/\s+/).filter(Boolean);
        return "{".concat(s.label, "}\n") + (ch.length ? "| " + ch.map((c) => c + " . . .").join(" | ") + " |" : "| N.C. |") + (s.note ? "\n# ".concat(s.note.replace(/\n/g, " ")) : "");
      }).join("\n") + "\n# Cifrado generado a partir del mapa musical: un acorde por comp\xE1s orientativo; compases y repeticiones por confirmar.";
      sg.chart = txt;
      sg.chartAutoTxt = txt;
      if (m.key) sg.key = m.key;
    });
  } catch (e) {
    console.error("cifrado auto", e);
  }
  const AX_URL = {
    spSearch: (sg) => "https://open.spotify.com/search/" + encodeURIComponent(sg.artist.replace(/ & The Silver Bullet Band/, "") + " " + sg.title.split(" / ")[0]),
    ytSearch: (sg, extra) => "https://www.youtube.com/results?search_query=" + encodeURIComponent(sg.artist.replace(/ & The Silver Bullet Band/, "") + " " + sg.title.split(" / ")[0] + " " + (extra || "tutorial"))
  };
  const SP_SEED = {
    // grabaciones originales localizadas con el conector de Spotify (12/12/2026); bpm = dato de Spotify
    "go-your-own-way": ["07GvNcU1WdyZJq3XxP0kZa", "Rumours (2004 Remaster)", 135],
    "roadhouse-blues": ["1Q5kgpp4pmyGqPwNBzkSrw", "Morrison Hotel", 121],
    "simply-irresistible": ["0bSr5pybJSlgG5OZH441gF", "Heavy Nova", 143],
    "dont-stop-believin": ["5RKQ5NdjSh2QzD4MaunT91", "Escape (2022 Remaster)", 120],
    "highway-star": ["4gVTozEmzwAUXpwj3jEetX", "Machine Head", 173],
    "the-chain": ["5e9TFTbltYBg2xThimr0rU", "Rumours (2004 Remaster)", 96],
    "heroes": ["7Jh1bpe76CNTCgdgAdBw4Z", '"Heroes" (2017 Remaster)', 112],
    "enter-sandman": ["3VqHuw0wFlIHcIPWkhIbdQ", "Metallica (Remastered)", 124],
    "crazy-train": ["7ACxUo21jtTHzy7ZEV56vU", "Blizzard of Ozz", 138],
    "seven-nation-army": ["3dPQuX8Gs42Y7b454ybpMR", "Elephant", 122],
    "living-loving-maid": ["49C6EGQhCUSgyADHYvJ7ez", "Led Zeppelin II (Remaster)", 153],
    // último concierto (19/04/2026), comprobadas en la página de Spotify el 22/12/2026; null = tempo sin dato fiable
    "burning-love": ["7zMUCLm1TN9o9JlLISztxO", "Elvis (Fool)", 144],
    "gimme-some-lovin": ["3qCHUm73I3o5F1mDEfibzo", "Gimme Some Loving / Blues In F", null],
    "have-you-ever-seen-the-rain": ["2LawezPeJhN4AWuSB0GtAU", "Pendulum (Expanded Edition)", null],
    "oh-pretty-woman": ["52HAHV1j93s5B8GoTNI7DJ", "The Essential Roy Orbison", 127],
    "bobby-jean": ["2KPzDsCtQtIM0Lkh3RacRC", "Born In The U.S.A.", 134],
    "summer-of-69": ["0GONea6G2XdnHWjNZd6zt3", "Reckless (30th Anniversary / Deluxe Edition)", null],
    "rock-and-roll": ["7dWfTdoKjUip1fAW7cdcIX", "Led Zeppelin IV (Remaster)", 169],
    "while-my-guitar": ["389QX9Q1eUOEZ19vtzzI9O", "The Beatles (Remastered 2009)", null],
    "come-together": ["2EqlS6tkEnglzr7tkKAAYD", "Abbey Road (Remastered 2009)", null],
    "dont-look-back": ["7ppPZa3TRUSGKaks9wH7VT", "(What's The Story) Morning Glory?", 82],
    "la-matare": ["0kGEwM9SuACvojllsFMpAR", "Mis Problemas Con Las Mujeres", null],
    "proud-mary": ["6pxWv6GV35VGmcPf5dh6CH", "Bayou Country (Expanded Edition)", null],
    "another-brick": ["4gMgiXfqyzZLMhsksGmbQV", "The Wall", 104],
    "sympathy": ["1Ud6moTC0KyXMq1Oxfien0", "Beggars Banquet (50th Anniversary Edition)", null],
    "whole-lotta-love": ["0hCB0YR03f6AmQaHbwWDe8", "Led Zeppelin II (1994 Remaster)", null]
  };
  const spOf = (sg) => {
    if (S.spotify && sg.id in S.spotify) return S.spotify[sg.id];
    const x = SP_SEED[sg.id];
    return x ? { type: "track", id: x[0], url: "https://open.spotify.com/track/" + x[0], alb: x[1], bpm: x[2], seed: 1 } : null;
  };
  const spLink = (sg) => {
    var _a2;
    return ((_a2 = spOf(sg)) == null ? void 0 : _a2.url) || AX_URL.spSearch(sg);
  };
  const fmtT = (s) => {
    s = Math.max(0, Math.round(s || 0));
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  };
  const parseT = (t) => {
    const m = String(t || "").trim().match(/^(?:(\d+):)?(\d{1,2})$/);
    return m ? +(m[1] || 0) * 60 + +m[2] : null;
  };
  const TUNINGS = [
    { id: "std", n: "Guitarra est\xE1ndar", s: [40, 45, 50, 55, 59, 64] },
    { id: "eb", n: "Guitarra medio tono abajo (Eb)", s: [39, 44, 49, 54, 58, 63] },
    { id: "dadgbd", n: "Guitarra D A D G B D", s: [38, 45, 50, 55, 59, 62] },
    { id: "dropd", n: "Guitarra Drop D", s: [38, 45, 50, 55, 59, 64] },
    { id: "dstd", n: "Guitarra un tono abajo (D)", s: [38, 43, 48, 53, 57, 62] },
    { id: "bass", n: "Bajo est\xE1ndar", s: [28, 33, 38, 43] },
    { id: "basseb", n: "Bajo medio tono abajo (Eb)", s: [27, 32, 37, 42] }
  ];
  const tunOfSong = (sg) => {
    var _a2;
    const t = ((_a2 = (REF[sg == null ? void 0 : sg.id] || [])[0]) == null ? void 0 : _a2.tun) || "";
    if (/^Eb Ab/.test(t)) return "eb";
    if (/^D A D G B D/.test(t)) return "dadgbd";
    return "std";
  };
  const NN = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
  const mName = (m) => {
    const n = (/eb/.test(AXT.cur) ? FL : NN)[(m % 12 + 12) % 12];
    return (S.prefs.notation === "lat" ? LAT[n[0]] + (n[1] || "") : n) + (Math.floor(m / 12) - 1);
  };
  const mFreq = (m) => 440 * Math.pow(2, (m - 69) / 12);
  let axCtx = null;
  const actx = () => axCtx || (axCtx = new (window.AudioContext || window.webkitAudioContext)());
  const MET = { on: false, bpm: 100, beats: 4, beat: 0, next: 0, timer: null, acc: true };
  let taps = [];
  const TUN = { on: false, stream: null, an: null, buf: null, raf: null, osc: null };
  async function tunStart() {
    var _a2;
    try {
      const c = actx();
      await ((_a2 = c.resume) == null ? void 0 : _a2.call(c));
      TUN.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
      const src = c.createMediaStreamSource(TUN.stream);
      TUN.an = c.createAnalyser();
      TUN.an.fftSize = 4096;
      src.connect(TUN.an);
      TUN.buf = new Float32Array(TUN.an.fftSize);
      TUN.on = true;
      tunLoop2();
      const b = $("#tunGo");
      if (b) {
        b.textContent = "\u25A0 Parar afinador";
        b.classList.add("on");
      }
    } catch (e) {
      const o = $("#tunNote");
      if (o) o.innerHTML = '<span class="small" style="color:var(--warn)">No hay acceso al micr\xF3fono en esta p\xE1gina. Usa los tonos de referencia o abre el site en vuestro hosting.</span>';
    }
  }
  let tunSm = null;
  const AXT = { cur: "std", target(m) {
    const t = TUNINGS.find((x) => x.id === AXT.cur) || TUNINGS[0];
    let best = t.s[0];
    t.s.forEach((s) => {
      if (Math.abs(s - m) < Math.abs(best - m)) best = s;
    });
    return Math.abs(best - m) > 1.5 ? Math.round(m) : best;
  } };
  let ytApi = null, ytPlayer = null, ytLoop = null, ytAB = { a: null, b: null, on: false };
  const confirmSoft = () => {
    const b = $("#metSave");
    if (b.dataset.c) return true;
    b.dataset.c = 1;
    b.textContent = "Pulsa otra vez para sustituir el BPM guardado";
    return false;
  };
  window.addEventListener("hashchange", axStop2);
  const ENS_SEED = () => [{ id: "e1", date: "2026-12-18", time: "20:00", dur: 3, place: "Sonic Boom \xB7 C. de Albasanz 79, Madrid", songs: [...NEXT], att: {}, notes: "Tres horas. Torreznos y copa despu\xE9s." }];
  const ensList = () => {
    if (!S.ensayos) {
      S.ensayos = ENS_SEED();
      save();
    }
    return S.ensayos;
  };
  const MES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  const DIA = ["lunes", "martes", "mi\xE9rcoles", "jueves", "viernes", "s\xE1bado", "domingo"];
  const ensDate = (e) => /* @__PURE__ */ new Date(e.date + "T" + (e.time || "20:00") + ":00");
  const ensLabel = (e) => {
    const d = ensDate(e);
    return "".concat(DIA[(d.getDay() + 6) % 7], " ").concat(d.getDate(), " de ").concat(MES[d.getMonth()], " de ").concat(d.getFullYear()).concat(e.time ? ", " + e.time : "");
  };
  const ATT = { si: ["Voy", "ok"], no: ["No puedo", "no"], q: ["Sin responder", ""] };
  const waUrl = (e) => "https://wa.me/?text=" + encodeURIComponent("\u{1F412} Ensayo The Primates\n".concat(ensLabel(e), "\n").concat(e.place || "", "\nTemas: ").concat((e.songs || []).map((id) => {
    var _a2;
    return (_a2 = song(id)) == null ? void 0 : _a2.title;
  }).filter(Boolean).join(", ") || "por decidir").concat(e.notes ? "\n" + e.notes : ""));
  V.ensayos = () => {
    const L = ensList().slice().sort((a, b) => ensDate(a) - ensDate(b)), now = Date.now() - 6 * 36e5, up = L.filter((e) => ensDate(e) >= now), past = L.filter((e) => ensDate(e) < now).reverse();
    const m = S.view.ensM ? /* @__PURE__ */ new Date(S.view.ensM + "-01T12:00:00") : new Date(up[0] ? ensDate(up[0]) : Date.now());
    const y = m.getFullYear(), mo = m.getMonth();
    const first = (new Date(y, mo, 1).getDay() + 6) % 7, days = new Date(y, mo + 1, 0).getDate(), today = /* @__PURE__ */ new Date();
    const byDay = {};
    L.forEach((e) => {
      const d = ensDate(e);
      if (d.getFullYear() === y && d.getMonth() === mo) (byDay[d.getDate()] = byDay[d.getDate()] || []).push(e);
    });
    const card = (e) => '<article class="card ax-ens" id="ens-'.concat(esc(e.id), '"><div class="row" style="justify-content:space-between;align-items:flex-start"><div><div class="small mut">').concat(ensDate(e) < now ? "Ensayo pasado" : "Pr\xF3ximo ensayo", '</div><h3 style="margin:2px 0 4px">').concat(esc(ensLabel(e)), '</h3><div class="mut">').concat(esc(e.place || "Lugar por decidir")).concat(e.dur ? " \xB7 " + esc(e.dur) + " h" : "", '</div></div><button class="btn" data-ee="').concat(esc(e.id), '">Editar</button></div>\n   <div class="small mut" style="margin:12px 0 6px">Temas</div><div class="row" style="gap:6px">').concat((e.songs || []).map((id) => song(id)).filter(Boolean).map((s) => '<a class="pill acc" href="#chords-'.concat(esc(s.id), '">').concat(esc(s.title), "</a>")).join("") || '<span class="small mut">Por decidir</span>', "</div>\n   ").concat(e.notes ? '<p class="small" style="margin:12px 0 0">'.concat(esc(e.notes), "</p>") : "", '\n   <div class="small mut" style="margin:14px 0 6px">\xBFQui\xE9n va? <span>(pulsa para cambiar)</span></div><div class="ax-att">').concat(MEMBERS.map((mb) => {
      var _a2;
      const a = ((_a2 = e.att) == null ? void 0 : _a2[mb.id]) || "q";
      return '<button class="ax-a '.concat(ATT[a][1], '" data-ea="').concat(esc(e.id), '" data-m="').concat(mb.id, '" aria-label="').concat(esc(mb.name), ": ").concat(ATT[a][0], '"><b>').concat(mnm(mb), "</b><span>").concat(ATT[a][0], "</span></button>");
    }).join(""), '</div>\n   <div class="row" style="gap:6px;margin-top:14px"><a class="btn pri" href="').concat(esc(gcalUrl2(e)), '" target="_blank" rel="noopener noreferrer">A\xF1adir a Google Calendar \u2197</a><button class="btn" data-ics="').concat(esc(e.id), '">Descargar .ics</button><a class="btn" href="').concat(esc(waUrl(e)), '" target="_blank" rel="noopener noreferrer">Enviar por WhatsApp \u2197</a></div></article>');
    return '<section class="band"><div class="wrap"><div class="row" style="justify-content:space-between;align-items:flex-end;margin-bottom:22px"><div><h2 style="margin:0">Ensayos</h2><p class="lead" style="margin:6px 0 0">Calendario, temas de cada ensayo y qui\xE9n puede ir.</p></div><button class="btn pri" id="ensAdd">Nuevo ensayo</button></div>\n<div class="ax-cal-wrap"><div class="card ax-cal"><div class="row" style="justify-content:space-between"><button class="btn" data-cm="-1" aria-label="Mes anterior">\u2039</button><b style="text-transform:capitalize">'.concat(MES[mo], " ").concat(y, '</b><button class="btn" data-cm="1" aria-label="Mes siguiente">\u203A</button></div>\n<div class="ax-grid">').concat(["L", "M", "X", "J", "V", "S", "D"].map((d) => '<span class="h">'.concat(d, "</span>")).join("")).concat("<span></span>".repeat(first)).concat(Array.from({ length: days }, (_, i) => {
      const d = i + 1, ev = byDay[d], isT = today.getFullYear() === y && today.getMonth() === mo && today.getDate() === d;
      return ev ? '<a class="d ev'.concat(isT ? " t" : "", '" href="#ensayos" data-goto="').concat(esc(ev[0].id), '" title="').concat(esc(ev.map(ensLabel).join(" \xB7 ")), '">').concat(d, "</a>") : '<span class="d'.concat(isT ? " t" : "", '">').concat(d, "</span>");
    }).join(""), "</div></div>\n<div>").concat(up.length ? up.map(card).join("") : '<div class="card"><p class="mut" style="margin:0">No hay ensayos a la vista. Crea el siguiente con \xABNuevo ensayo\xBB.</p></div>', "</div></div>\n").concat(past.length ? '<h3 style="margin-top:32px">Ensayos anteriores</h3><div class="grid g2">'.concat(past.map(card).join(""), "</div>") : "", '\n<p class="small mut" style="margin-top:18px">\xABA\xF1adir a Google Calendar\xBB abre el evento ya rellenado en vuestro calendario. La asistencia y los temas que marqu\xE9is aqu\xED los ve toda la banda.</p></div></section>');
  };
  B.ensayos = () => {
    $("#ensAdd").onclick = () => ensDialog2();
    app.querySelectorAll("[data-ee]").forEach((b) => b.onclick = () => ensDialog2(S.ensayos.find((e) => e.id === b.dataset.ee)));
    app.querySelectorAll("[data-cm]").forEach((b) => b.onclick = () => {
      const cur = S.view.ensM ? /* @__PURE__ */ new Date(S.view.ensM + "-01T12:00:00") : new Date(ensDate(S.ensayos.slice().sort((a, b2) => ensDate(a) - ensDate(b2)).find((e) => ensDate(e) >= Date.now() - 6 * 36e5) || { date: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10) }));
      cur.setMonth(cur.getMonth() + +b.dataset.cm);
      S.view.ensM = cur.getFullYear() + "-" + String(cur.getMonth() + 1).padStart(2, "0");
      save();
      rerender();
    });
    app.querySelectorAll("[data-ea]").forEach((b) => b.onclick = () => {
      const e = S.ensayos.find((x) => x.id === b.dataset.ea);
      e.att = e.att || {};
      const c = e.att[b.dataset.m] || "q";
      e.att[b.dataset.m] = { q: "si", si: "no", no: "q" }[c];
      save();
      rerender();
    });
    app.querySelectorAll("[data-ics]").forEach((b) => b.onclick = () => {
      const e = S.ensayos.find((x) => x.id === b.dataset.ics), u = URL.createObjectURL(new Blob([icsText2(e)], { type: "text/calendar" })), a = document.createElement("a");
      a.href = u;
      a.download = "ensayo-primates-" + e.date + ".ics";
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(u), 4e3);
    });
    app.querySelectorAll("[data-goto]").forEach((a) => a.onclick = (ev) => {
      var _a2;
      ev.preventDefault();
      (_a2 = document.getElementById("ens-" + a.dataset.goto)) == null ? void 0 : _a2.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };
  const SP_GLYPH = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#1ed760"/><path d="M6.5 9.3c3.7-1.1 8-.8 11.2 1.1M7.2 12.4c3-.9 6.6-.6 9.2.9M7.8 15.3c2.4-.6 5-.4 7.1.7" stroke="#000" stroke-width="1.7" fill="none" stroke-linecap="round"/></svg>';
  {
    const _b2 = B.chords;
    B.chords = (id) => {
      _b2(id);
      const sg = song(id) || song(S.setlist[0]) || S.songs[0];
      if (!sg) return;
      const ok = $("#fxSpOk");
      if (ok) ok.onclick = () => {
        const p = spParse2($("#fxSpIn").value.trim());
        if (!p) return toast2("Pega un enlace de open.spotify.com/track/\u2026");
        S.spotify = S.spotify || {};
        S.spotify[sg.id] = p;
        save();
        rerender();
      };
      const ch = $("#fxSpChg");
      if (ch) ch.onclick = () => {
        S.spotify = S.spotify || {};
        S.spotify[sg.id] = null;
        save();
        rerender();
      };
    };
  }
  const CX_T = { riff: ["Riff", "#c8512b"], prog: ["Progresi\xF3n", "#5e5ce6"], letra: ["Letra / idea", "#30a46c"], ritmo: ["Ritmo / groove", "#d4a017"], melodia: ["Melod\xEDa", "#bf5af2"], estructura: ["Estructura", "#0a84ff"], sonido: ["Sonido / efecto", "#8e8e93"] };
  const LAB_T = ["Tema nuevo", "Medley", "Arreglo", "Intro / transici\xF3n"];
  const NX_ST = { Idea: "Propuesta", Probando: "En pruebas", Listo: "Aprobada", Descartado: "Archivada" };
  const nxSt = (x) => ({ Desarrollando: "Probando", "En el Lab": "Probando", Archivada: "Descartado" })[x.status] || (NX_ST[x.status] ? x.status : "Idea");
  const nxAll = () => (S.lab || []).filter(Boolean).map((x) => ({ x, lab: 1 })).concat((S.comp || []).filter(Boolean).map((x) => ({ x, lab: 0 })));
  const nxById = (id) => (S.lab || []).find((x) => x && x.id === id) || (S.comp || []).find((x) => x && x.id === id);
  const nxVoters = (x, lab) => {
    const v = (lab ? x.votes : x.likes) || {};
    return MEMBERS.map((m) => m.id).filter((id) => v[id]);
  };
  const nxAt = (x) => x.at || +(/^l(\d{12,})$/.exec(x.id) || [])[1] || 0;
  const nxSong = (x) => {
    const k = slug(x.title || "");
    return k.length > 2 && S.songs.find((s) => ("-" + slug(s.title) + "-").includes("-" + k + "-"));
  };
  const CX_LIKE = "\u{1F525}";
  let cxDbP = null;
  const cxDb = () => cxDbP || (cxDbP = new Promise((ok, ko) => {
    try {
      const r = indexedDB.open("primates-audio", 1);
      r.onupgradeneeded = () => r.result.createObjectStore("a", { keyPath: "id" });
      r.onsuccess = () => ok(r.result);
      r.onerror = () => ko(r.error);
    } catch (e) {
      ko(e);
    }
  }));
  const cxPut = (id, blob) => cxDb().then((d) => new Promise((ok, ko) => {
    const t = d.transaction("a", "readwrite");
    t.objectStore("a").put({ id, blob });
    t.oncomplete = ok;
    t.onerror = () => ko(t.error);
  }));
  const cxGetL = (id) => cxDb().then((d) => new Promise((ok) => {
    const r = d.transaction("a").objectStore("a").get(id);
    r.onsuccess = () => {
      var _a2;
      return ok(((_a2 = r.result) == null ? void 0 : _a2.blob) || null);
    };
    r.onerror = () => ok(null);
  })).catch(() => null);
  const CX_CH = 18e4, CX_MAX = 3 * 1024 * 1024;
  const b64 = (buf) => {
    let s = "";
    const u = new Uint8Array(buf);
    for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768));
    return btoa(s);
  };
  async function cxShare(c, blob) {
    if (typeof SX === "undefined" || !SX.db || SX.ro) return false;
    if (blob.size > CX_MAX) {
      toast2("Audio guardado solo aqu\xED: para compartirlo con la banda debe ocupar menos de 3 MB (o usa un enlace)");
      return false;
    }
    const all = b64(await blob.arrayBuffer()), n = Math.ceil(all.length / CX_CH);
    try {
      for (let i = 0; i < n; i++) await SX.db.collection("aud").doc(c.id + "_" + i).set({ d: all.slice(i * CX_CH, (i + 1) * CX_CH), i, n, type: blob.type || "audio/webm" });
      c.audioN = n;
      c.audioT = blob.type || "audio/webm";
      return true;
    } catch (e) {
      toast2("No se pudo compartir el audio");
      return false;
    }
  }
  async function cxGetR(c) {
    if (typeof SX === "undefined" || !SX.db || !(c == null ? void 0 : c.audioN)) return null;
    try {
      const parts = [];
      for (let i = 0; i < c.audioN; i++) {
        const s = await SX.db.collection("aud").doc(c.id + "_" + i).get();
        if (!s.exists) return null;
        parts.push(s.data().d);
      }
      const bin = atob(parts.join("")), u = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
      return new Blob([u], { type: c.audioT || "audio/webm" });
    } catch (e) {
      return null;
    }
  }
  const cxGet = (id) => cxGetL(id).then((b) => b || cxGetR((S.comp || []).find((x) => x.id === id)));
  const cxDel = (id) => cxDb().then((d) => d.transaction("a", "readwrite").objectStore("a").delete(id)).catch(() => {
  });
  const cxMe = () => S.prefs.me || "";
  const cxDate = (t) => {
    try {
      return new Date(t).toLocaleDateString("es-ES", { day: "numeric", month: "short", year: "numeric" });
    } catch (e) {
      return "";
    }
  };
  const cxChords = (t) => esc(t || "").split(/(\s+)/).map((w) => {
    const p = w.trim() && typeof parseCh === "function" ? parseCh(w.trim()) : null;
    return p && !p.nc ? '<span class="cx-ch">'.concat(w, "</span>") : w;
  }).join("");
  const cxAssets = () => window.claude && typeof window.claude.use === "function" ? window.claude.use("assets").catch(() => null) : Promise.resolve(null);
  const cxBlobUrl = (u) => typeof u === "string" && (/^https:\/\//.test(u) || /^\/_blob\/[A-Za-z0-9_-]+$/.test(u) || u.startsWith(location.origin + "/_blob/")) ? u : "";
  const cxIcon = (t) => /^image\//.test(t) ? "\u{1F5BC}\uFE0F" : /pdf/.test(t) ? "\u{1F4C4}" : /^video\//.test(t) ? "\u{1F3AC}" : /^audio\//.test(t) ? "\u{1F3A7}" : "\u{1F4CE}";
  async function cxUp(file) {
    const a = await cxAssets();
    if (!a) return null;
    try {
      const r = await a.upload(file);
      return { id: r.id, url: r.url || "/_blob/" + r.id, name: file.name || "archivo", type: file.type || r.contentType || "", size: file.size };
    } catch (e) {
      if ((e == null ? void 0 : e.code) === "unsupported_type" || /unsupported/.test((e == null ? void 0 : e.message) || "")) toast2(e.message || "Tipo de archivo no admitido");
      return null;
    }
  }
  const cxSafeUrl = (u) => {
    try {
      const x = new URL(u);
      return /^https?:$/.test(x.protocol) ? x.href : "";
    } catch (e) {
      return "";
    }
  };
  V.ideas = () => {
    S.comp = S.comp || [];
    const f = S.view.cx || {}, me = cxMe(), all = nxAll(), open2 = all.filter((i) => nxSt(i.x) !== "Descartado");
    let L = (f.arch ? all : open2).filter((i) => (!f.k || f.k === "lab" === !!i.lab) && (!f.m || i.x.by === f.m) && (!f.t || i.x.type === f.t));
    L = L.map((i, n) => __spreadProps(__spreadValues({}, i), { n, v: nxVoters(i.x, i.lab).length })).sort((a, b) => (f.sort === "votos" ? b.v - a.v : 0) || nxAt(b.x) - nxAt(a.x) || a.n - b.n);
    const cnt = (id) => open2.filter((i) => i.x.by === id).length, T = [...f.k === "comp" ? [] : LAB_T.map((t) => [t, t]), ...f.k === "lab" ? [] : Object.entries(CX_T).map(([k, [l]]) => [k, l])];
    return '<section class="band"><div class="wrap">\n<h2 style="margin:0">Ideas</h2><p class="lead" style="margin:6px 0 16px">Lo que os gustar\xEDa tocar y lo que se os ocurre. Colgadlo aqu\xED y votad.</p>\n<div class="row" style="gap:8px;margin-bottom:18px"><button class="btn pri" id="labAdd">\uFF0B Tema para tocar</button><button class="btn pri" id="cxAdd">\uFF0B Composici\xF3n propia</button></div>\n<div class="row nx-fil"><div class="seg2" role="group" aria-label="Qu\xE9 ideas ver">'.concat([["", "Todas", open2.length], ["lab", "Para tocar", open2.filter((i) => i.lab).length], ["comp", "Propias", open2.filter((i) => !i.lab).length]].map(([k, l, n]) => '<button class="btn '.concat((f.k || "") === k ? "on" : "", '" type="button" data-nxk="').concat(k, '" aria-pressed="').concat((f.k || "") === k, '">').concat(l, ' <span class="mut">').concat(n, "</span></button>")).join(""), '</div>\n<span class="small">').concat(me ? "Votas como <b>".concat(mnm(me), "</b>") : '<span class="mut">A\xFAn no has dicho qui\xE9n eres.</span>', ' <button class="lnk" id="nxMe" type="button">').concat(me ? "Cambiar" : "Elegir", '</button></span></div>\n<details class="nx-more"').concat(f.m || f.t || f.sort || f.arch ? " open" : "", '><summary class="small">Filtrar y ordenar</summary><div class="row cx-fil"><label class="f">Primate <select id="cxFm"><option value="">Todos</option>').concat(MEMBERS.map((m) => '<option value="'.concat(m.id, '" ').concat(f.m === m.id ? "selected" : "", ">").concat(esc(m.name), "</option>")).join(""), '</select></label>\n<label class="f">Tipo <select id="cxFt"><option value="">Todos</option>').concat(T.map(([k, l]) => '<option value="'.concat(esc(k), '" ').concat(f.t === k ? "selected" : "", ">").concat(esc(l), "</option>")).join(""), '</select></label>\n<label class="f">Orden <select id="cxFs"><option value="">M\xE1s recientes</option><option value="votos" ').concat(f.sort === "votos" ? "selected" : "", '>M\xE1s votadas</option></select></label>\n<label class="f" style="display:flex;align-items:center;gap:6px"><input type="checkbox" id="cxFa" ').concat(f.arch ? "checked" : "", '> Ver archivadas</label></div></details>\n<div class="cx-grid">').concat(L.length ? L.map((i) => i.lab ? labCard2(i.x) : cxCard2(i.x)).join("") : '<div class="card" style="text-align:center;grid-column:1/-1"><p style="font-size:40px;margin:0">\u{1F3B8}</p><b>'.concat(open2.length && (f.m || f.t) ? "Ninguna idea con estos filtros." : f.k === "comp" ? "A\xFAn no hay composiciones propias." : "A\xFAn no hay ideas colgadas.", '</b><p class="small mut">Una composici\xF3n propia puede llevar acordes, letra, una nota de voz o un archivo de audio.</p></div>'), '</div>\n<p class="small mut" style="margin-top:18px">Tradici\xF3n de la banda: dos propuestas por cabeza. De momento: ').concat(MEMBERS.map((m) => "".concat(mnm(m), " ").concat(cnt(m.id))).join(" \xB7 "), '</p>\n<details class="card" style="margin-top:14px"><summary style="cursor:pointer;font-weight:600">C\xF3mo grabar una idea r\xE1pida</summary>\n<p class="small">La forma m\xE1s r\xE1pida es la nota de voz del m\xF3vil (o GarageBand, BandLab o Ableton Note) y subir el archivo aqu\xED con \xABComposici\xF3n propia\xBB. Si la idea vive en BandLab, Drive o Dropbox, pega el enlace. Los acordes se escriben como en el resto del site (Am, F, C/E\u2026).</p></details>\n</div></section>');
  };
  const nxHead = (x, label) => '<div class="row" style="justify-content:space-between;gap:6px"><span class="cx-type">'.concat(esc(label), '</span><select class="cx-st" data-cxst="').concat(esc(x.id), '" aria-label="Estado de ').concat(esc(x.title), '">').concat(Object.entries(NX_ST).map(([k, l]) => '<option value="'.concat(k, '" ').concat(nxSt(x) === k ? "selected" : "", ">").concat(l, "</option>")).join(""), "</select></div>");
  const nxVote = (x, lab) => {
    const v = nxVoters(x, lab), me = cxMe(), on = me && v.includes(me);
    return '<div class="cx-likes"><button class="btn '.concat(on ? "on" : "", '" type="button" data-nxv="').concat(esc(x.id), '" aria-pressed="').concat(!!on, '">').concat(CX_LIKE, " ").concat(on ? "Votada" : "Votar", '</button><b class="small">').concat(v.length, "/").concat(MEMBERS.length, '</b><span class="cx-avs">').concat(v.map((id) => mav(id)).join(""), "</span></div>");
  };
  const nxCom = (c) => {
    const me = cxMe();
    return '<details class="cx-com"><summary class="small">'.concat((c.com || []).length ? "".concat(c.com.length, " comentario").concat(c.com.length > 1 ? "s" : "") : "Comentar", "</summary>\n").concat((c.com || []).map((k, i) => {
      var _a2;
      return '<div class="cx-k">'.concat(mav(k.by), '<div><b class="small">').concat(esc(((_a2 = MEMBERS.find((m) => m.id === k.by)) == null ? void 0 : _a2.name) || "\u2014"), '</b> <span class="small mut">').concat(cxDate(k.at), "</span><div>").concat(esc(k.t), "</div></div>").concat(k.by === me ? '<button class="lnk small" data-cxkd="'.concat(esc(c.id), '" data-i="').concat(i, '">Borrar</button>') : "", "</div>");
    }).join(""), '\n<form class="row cx-kf" data-cxk="').concat(esc(c.id), '" style="gap:6px"><input type="text" name="t" required placeholder="Tu comentario" style="flex:1;min-width:140px"><button class="btn">Enviar</button></form></details>');
  };
  const nxAs = (fn) => {
    const me = cxMe();
    if (me) {
      fn(me);
      save();
      rerender();
    } else nxWho2(fn);
  };
  B.ideas = () => {
    S.comp = S.comp || [];
    const setF = (k, v) => {
      S.view.cx = S.view.cx || {};
      S.view.cx[k] = v;
      save();
      rerender();
    };
    $("#cxAdd").onclick = () => cxDialog2();
    $("#labAdd").onclick = () => labDialog2();
    $("#nxMe").onclick = () => nxWho2();
    app.querySelectorAll("[data-nxk]").forEach((b) => b.onclick = () => {
      S.view.cx = S.view.cx || {};
      S.view.cx.t = "";
      setF("k", b.dataset.nxk);
    });
    app.querySelectorAll("[data-le]").forEach((b) => b.onclick = () => labDialog2(nxById(b.dataset.le)));
    app.querySelectorAll("[data-lp]").forEach((b) => b.onclick = () => {
      const l = nxById(b.dataset.lp);
      songDialog2();
      const f = $("#sf");
      f.title.value = l.title;
      f.ver.value = l.notes || "";
    });
    $("#cxFm").onchange = (e) => setF("m", e.target.value);
    $("#cxFt").onchange = (e) => setF("t", e.target.value);
    $("#cxFs").onchange = (e) => setF("sort", e.target.value);
    $("#cxFa").onchange = (e) => setF("arch", e.target.checked);
    const byId = nxById;
    app.querySelectorAll("[data-cxe]").forEach((b) => b.onclick = () => cxDialog2(byId(b.dataset.cxe)));
    app.querySelectorAll("[data-cxst]").forEach((s) => s.onchange = () => {
      byId(s.dataset.cxst).status = s.value;
      save();
      rerender();
    });
    app.querySelectorAll("[data-nxv]").forEach((b) => b.onclick = () => nxAs((me) => {
      const x = byId(b.dataset.nxv), k = S.lab.includes(x) ? "votes" : "likes";
      x[k] = x[k] || {};
      if (x[k][me]) delete x[k][me];
      else x[k][me] = Date.now();
    }));
    app.querySelectorAll("[data-cxk]").forEach((f) => f.onsubmit = (e) => {
      e.preventDefault();
      const t = f.t.value.trim();
      if (!t) return;
      nxAs((me) => {
        const c = byId(f.dataset.cxk);
        (c.com = c.com || []).push({ by: me, t, at: Date.now() });
        S.view.cxOpen = c.id;
      });
    });
    app.querySelectorAll("[data-cxkd]").forEach((b) => b.onclick = () => {
      const c = byId(b.dataset.cxkd);
      c.com.splice(+b.dataset.i, 1);
      S.view.cxOpen = c.id;
      save();
      rerender();
    });
    if (S.view.cxOpen) {
      const d = app.querySelector("#cx-".concat(CSS.escape(S.view.cxOpen), " details.cx-com"));
      if (d) d.open = true;
      delete S.view.cxOpen;
    }
    app.querySelectorAll("[data-cxlf]").forEach((b) => b.onclick = () => {
      var _a2;
      const c = byId(b.dataset.cxlf), f = (_a2 = c == null ? void 0 : c.files) == null ? void 0 : _a2[+b.dataset.i];
      if (!f) return;
      cxGetL(f.local).then((bl) => {
        if (!bl) return toast2("Este archivo est\xE1 solo en el dispositivo de quien lo subi\xF3");
        const u = URL.createObjectURL(bl), a = document.createElement("a");
        a.href = u;
        a.target = "_blank";
        a.rel = "noopener";
        a.click();
      });
    });
    app.querySelectorAll("audio[data-cxa]").forEach((a) => cxGet(a.dataset.cxa).then((b) => {
      if (b) a.src = URL.createObjectURL(b);
      else a.replaceWith(Object.assign(document.createElement("p"), { className: "small mut", textContent: "El audio est\xE1 solo en el dispositivo de quien lo subi\xF3." }));
    }));
  };
  const GX_T = {
    ahora: ["Tocando ahora", "\u{1F3B9}", "#30a46c"],
    comp: ["Composiciones", "\u{1F3BC}", "#bf5af2"],
    idea: ["Ideas", "\u{1F4A1}", "#d4a017"],
    video: ["V\xEDdeos", "\u{1F3AC}", "#ff375f"],
    concierto: ["Conciertos", "\u{1F3A4}", "#0a84ff"],
    enlace: ["Enlaces", "\u{1F517}", "#8e8e93"]
  };
  const GX_SEED = [
    { id: "g-highway-star", type: "ahora", title: "Highway Star \xB7 Deep Purple", date: "2026-05-01", song: "highway-star", text: "Uno de los dos temas que eligi\xF3 Carlitos para el setlist nuevo de mayo de 2026." },
    { id: "g-the-chain", type: "ahora", title: "The Chain \xB7 Fleetwood Mac", date: "2026-05-01", song: "the-chain", text: "El otro tema que eligi\xF3 Carlitos para el setlist nuevo." },
    { id: "g-aniversario", type: "concierto", title: "10\xBA aniversario \xB7 presentaci\xF3n como nuevo primate", date: "2026-04-19", text: "Sonic Boom, Madrid. Coge las baquetas en Rock and Roll y despu\xE9s pasa al piano: While My Guitar Gently Weeps, Come Together, Don\u2019t Look Back in Anger, Proud Mary y Sympathy for the Devil. Cuerdas y coros en La Matar\xE9 y Another Brick in the Wall." },
    { id: "g-debut", type: "concierto", title: "Debut con The Primates \xB7 concierto de verano", date: "2024-07-13", text: "La primera vez que toca con sus t\xEDos, para toda la familia. Sin apenas ensayo y con la amenaza de los vecinos, pero \xE9l estaba en su salsa." },
    { id: "g-garageband", type: "idea", title: "Montar la maqueta de la banda en GarageBand", date: "2024-06-26", text: "La idea de Pablo: cuando queramos grabar la maqueta, que nos la monte Carlitos." },
    { id: "g-obsesion", type: "video", title: "La canci\xF3n que se empe\xF1\xF3 en aprender", date: "2021-02-27", link: "https://www.youtube.com/watch?v=cf8Jnk1w1dk", text: "Febrero de 2021: estaba obsesionado con aprenderla y la iba sacando poco a poco." }
  ];
  const gxSafe = (u) => {
    try {
      const x = new URL(u);
      return /^https?:$/.test(x.protocol) ? x.href : "";
    } catch (e) {
      return "";
    }
  };
  const gxYT = (u) => {
    try {
      const x = new URL(u), h = x.hostname.replace(/^www\.|^m\./, "");
      let id = "";
      if (h === "youtu.be") id = x.pathname.slice(1);
      else if (/youtube\.com$/.test(h)) id = x.searchParams.get("v") || (x.pathname.match(/^\/(shorts|embed|live)\/([^/?]+)/) || [])[2] || "";
      return /^[A-Za-z0-9_-]{6,20}$/.test(id) ? id : "";
    } catch (e) {
      return "";
    }
  };
  const gxDate = (d) => {
    if (!d) return "";
    try {
      return (/* @__PURE__ */ new Date(d + (d.length === 10 ? "T12:00" : ""))).toLocaleDateString("es-ES", { day: "numeric", month: "short", year: "numeric" });
    } catch (e) {
      return d;
    }
  };
  const gxAll = () => GX_SEED.map((x) => __spreadProps(__spreadValues({}, x), { seed: 1 })).concat((S.garden || []).filter((x) => x && x.id));
  V.garden = () => {
    const f = S.view.gx || "";
    const all = gxAll().sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
    const L = f ? all.filter((g) => g.type === f) : all;
    const cnt = (t) => all.filter((g) => g.type === t).length;
    const ahora = all.filter((g) => g.type === "ahora");
    return '<section class="gx-hero"><div class="wrap gx-hero-in">\n<img class="gx-logo" src="img/merch/carlos.webp" alt="Logo de Carlitos: primate con gafas de sol y baquetas cruzadas" width="760" height="760" decoding="async" fetchpriority="high">\n<div><p class="gx-kicker">El rinc\xF3n de Carlitos</p><h2 class="gx-title">Charlie\u2019s Garden</h2>\n<p class="lead" style="margin:6px 0 0">Aqu\xED crece lo suyo: ideas, v\xEDdeos, conciertos, composiciones y los temas nuevos que est\xE1 tocando. Piano, teclados y bater\xEDa.</p>\n<div class="row" style="gap:8px;margin-top:14px"><button class="btn pri" id="gxAdd">\uFF0B Plantar algo nuevo</button>'.concat(mnm("carlitos"), '</div></div></div></section>\n<section class="band"><div class="wrap">\n').concat(ahora.length ? '<div class="card gx-now"><b>\u{1F3B9} Ahora mismo est\xE1 tocando</b><div class="gx-now-l">'.concat(ahora.map((g) => g.song && song(g.song) ? '<a href="#chords-'.concat(esc(g.song), '">').concat(esc(g.title), "</a>") : "<span>".concat(esc(g.title), "</span>")).join(""), "</div></div>") : "", '\n<div class="gx-chips" role="group" aria-label="Filtrar por tipo"><button class="gx-chip ').concat(f ? "" : "on", '" data-gxf="" aria-pressed="').concat(!f, '">Todo <em>').concat(all.length, "</em></button>").concat(Object.entries(GX_T).map(([k, [l, i]]) => '<button class="gx-chip '.concat(f === k ? "on" : "", '" data-gxf="').concat(k, '" aria-pressed="').concat(f === k, '">').concat(i, " ").concat(l, " <em>").concat(cnt(k), "</em></button>")).join(""), '</div>\n<div class="gx-grid">').concat(L.length ? L.map(gxCard2).join("") : '<div class="card" style="text-align:center;grid-column:1/-1"><p style="font-size:40px;margin:0">\u{1F331}</p><b>A\xFAn no hay nada plantado aqu\xED.</b><p class="small mut">Pulsa \xABPlantar algo nuevo\xBB y cuelga un enlace, una idea o un tema.</p></div>', '</div>\n<details class="card" style="margin-top:22px"><summary style="cursor:pointer;font-weight:600">C\xF3mo se usa este jard\xEDn</summary>\n<p class="small">Cualquiera puede plantar algo: un enlace a un v\xEDdeo (YouTube se ve aqu\xED mismo), un concierto con su fecha, una composici\xF3n o un tema que est\xE9 aprendiendo. Si va con acordes, se enlaza a su ficha. Para notas de voz y maquetas est\xE1 la secci\xF3n <a href="#ideas">Ideas</a>.</p>\n<p class="small sx-local">En esta web lo que plantas se guarda en tu navegador. Pulsa \xABEnviar a Jimmy\xBB en la tarjeta y lo deja fijo para toda la banda.</p></details>\n</div></section>');
  };
  B.garden = () => {
    S.garden = S.garden || [];
    $("#gxAdd").onclick = () => gxDialog2();
    app.querySelectorAll("[data-gxf]").forEach((b) => b.onclick = () => {
      S.view.gx = b.dataset.gxf;
      save();
      rerender();
    });
    app.querySelectorAll("[data-gxe]").forEach((b) => b.onclick = () => gxDialog2(S.garden.find((x) => x.id === b.dataset.gxe)));
    app.querySelectorAll("[data-gxw]").forEach((b) => b.onclick = () => {
      const g = S.garden.find((x) => x.id === b.dataset.gxw);
      if (!g) return;
      const T = GX_T[g.type] || GX_T.enlace;
      const t = "\u{1F331} Para Charlie's Garden\n".concat(T[1], " ").concat(T[0], ": ").concat(g.title).concat(g.date ? " (" + gxDate(g.date) + ")" : "").concat(g.text ? "\n" + g.text : "").concat(g.link ? "\n" + g.link : "");
      open("https://wa.me/?text=" + encodeURIComponent(t), "_blank", "noopener");
    });
    app.querySelectorAll("[data-gxyt]").forEach((b) => b.onclick = () => {
      const f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + b.dataset.gxyt + "?autoplay=1&rel=0";
      f.title = "V\xEDdeo de YouTube";
      f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      f.allowFullscreen = true;
      f.className = "gx-yt-f";
      b.replaceWith(f);
    });
    if (typeof SX !== "undefined" && SX.db) app.querySelectorAll(".sx-local").forEach((p) => p.remove());
  };
  const KX_SEED = () => [
    {
      id: "k2016",
      date: "2016-04-24",
      title: "El cumple-concierto de Jimmy",
      place: "Sonic Boom, Madrid",
      notes: "Los treinta de Jimmy. Fecha aproximada: fin de semana del 23-24 de abril. Hubo un In-A-Gadda-Da-Vida de 17 minutos.",
      set: ["Proud Mary", "Highway to Hell", "Helter Skelter", "Sympathy for the Devil", "Hey Joe", "In-A-Gadda-Da-Vida"],
      src: "Chat: lista que propuso \xC1lex el 14/04/2016 y comentarios del 26/04/2016. Orden sin confirmar.",
      videos: []
    },
    {
      id: "k2017",
      date: "2017-03-25",
      title: "Primer concierto al completo",
      place: "Sonic Boom, Madrid",
      notes: "Setlist votado y ensayo doble ese mismo d\xEDa. Compartimos escenario con los amigos que tocaban antes. \xABComienza una nueva etapa\xBB.",
      set: ["Lejos", "La de Kike", "Proud Mary", "Communication Breakdown", "Knockin' on Heaven's Door", "Stand by Me", "Whole Lotta Love", "Sympathy for the Devil", "\u2014 Bis", "Helter Skelter"],
      src: "Chat: orden que pas\xF3 Pablo el 05/03 y el 22/03/2017.",
      videos: []
    },
    {
      id: "k2019",
      date: "2019-03-29",
      title: "Sala Caravan",
      place: "Sala Caravan",
      notes: "Tercer concierto y debut de Manu como vocalista, con su madre entre el p\xFAblico.",
      set: ["Knockin' on Heaven's Door", "Sympathy for the Devil", "Helter Skelter", "Proud Mary", "Hey Joe \xB7 voz Manu", "Whole Lotta Love", "Highway to Hell", "Summer of \u201969", "Town Called Malice \xB7 voz Manu", "Communication Breakdown", "Smoke on the Water", "Hotel California", "Bobby Jean", "Living After Midnight", "Are You Gonna Be My Girl \xB7 voz Manu", "Creep \xB7 voz Manu", "La Matar\xE9 \xB7 voz Manu", "Don't Let Me Down \xB7 Manu y Pablo"],
      src: "Chat: lista y reparto de voces del 04/02/2019. Es la lista prevista; el orden de esa noche no est\xE1 en el chat.",
      videos: []
    },
    {
      id: "k2024",
      date: "2024-07-13",
      title: "Concierto de verano",
      place: "En familia",
      notes: "Sin apenas ensayo, con mal sonido y los vecinos al acecho, pero inolvidable: la primera vez de Carlitos con sus t\xEDos.",
      set: ["Proud Mary", "Burning Love", "Come Together", "Knockin' on Heaven's Door", "\u2014 Bis, si lo piden", "Sympathy for the Devil"],
      src: "Chat: propuesta del 12/07/2024.",
      videos: []
    },
    {
      id: "k2026",
      date: "2026-04-19",
      title: "10\xBA aniversario",
      place: "Sonic Boom \xB7 C. de Albasanz 79, Madrid",
      notes: "Carlos presentado como nuevo miembro y los ni\xF1os a los coros de Another Brick. \xABHemos estado on fire\xBB.",
      set: ANIV.map((x) => {
        var _a2;
        return x[0] === "|" ? "\u2014 " + x.slice(1) : ((_a2 = song(x)) == null ? void 0 : _a2.title) || x;
      }),
      src: "Setlist de esa noche.",
      videos: []
    }
  ];
  const conList = () => {
    if (!Array.isArray(S.conciertos) || !S.conciertos.length) {
      S.conciertos = KX_SEED();
      save();
    }
    return S.conciertos;
  };
  const kxDate = (c) => /* @__PURE__ */ new Date((c.date || "2000-01-01") + "T12:00:00");
  const kxLabel = (c) => {
    const d = kxDate(c);
    return d.getDate() + " de " + MES[d.getMonth()] + " de " + d.getFullYear();
  };
  const kxNorm = (t) => slug(String(t || "").replace(/^the\s+/i, "").replace(/[’']/g, ""));
  const conLast = () => conList().filter((c) => c.date && kxDate(c) <= /* @__PURE__ */ new Date()).sort((a, b) => kxDate(b) - kxDate(a))[0] || null;
  const conSongs = (c) => [...new Set((c.set || []).map(kxParse).filter((p) => p.brk === void 0 && p.t).map((p) => kxSong2(p.t)).filter(Boolean))];
  const kxParse = (x) => {
    x = String(x || "").trim();
    if (/^[—|]/.test(x)) return { brk: x.replace(/^[—|]\s*/, "") };
    x = x.replace(/^(\d+\s*[-.)]\s*|[-•*]\s*)/, "");
    const i = x.indexOf(" \xB7 ");
    return i > 0 ? { t: x.slice(0, i), n: x.slice(i + 3) } : { t: x, n: "" };
  };
  const kxVid = (u) => {
    u = String(u || "").trim();
    return /^https:\/\/[^\s"'<>]+$/.test(u) ? u : "";
  };
  V.conciertos = () => {
    const L = conList().slice().sort((a, b) => kxDate(b) - kxDate(a)), st = kxStats2(), top = Object.values(st).sort((a, b) => b.n - a.n || a.t.localeCompare(b.t)).filter((e) => e.n > 1).slice(0, 12);
    const fotos = (S.fotos || []).filter((p) => p && p.con && p.url && (typeof cxBlobUrl !== "function" || cxBlobUrl(p.url)));
    const card = (c) => {
      const ph = fotos.filter((p) => p.con === c.id), vids = (c.videos || []).map(kxVid).filter(Boolean), n = (c.set || []).filter((x) => {
        const p = kxParse(x);
        return !p.brk && p.t;
      }).length;
      return '<article class="card kx-c rv" id="con-'.concat(esc(c.id), '"><div class="row" style="justify-content:space-between;align-items:flex-start"><div><div class="small mut">').concat(esc(kxLabel(c)), '</div><h3 style="margin:2px 0 4px">').concat(esc(c.title || "Concierto"), '</h3><div class="mut">').concat(esc(c.place || "")).concat(n ? " \xB7 " + n + " temas" : "", '</div></div><button class="btn" data-ke="').concat(esc(c.id), '">Editar</button></div>\n').concat(c.notes ? '<p style="margin:12px 0 0">'.concat(esc(c.notes), "</p>") : "", "\n").concat(n ? '<ol class="setl kx-set">'.concat((c.set || []).map((x) => {
        const p = kxParse(x);
        if (p.brk !== void 0) return '<li class="brk">'.concat(esc(p.brk), "</li>");
        const s = kxSong2(p.t);
        return "<li>".concat(s ? '<a href="#chords-'.concat(esc(s.id), '">').concat(esc(s.title), "</a>") : esc(p.t)).concat(p.n ? ' <span class="small mut">\xB7 '.concat(esc(p.n), "</span>") : "", "</li>");
      }).join(""), "</ol>") : '<p class="small mut">Setlist por apuntar. Pulsa \xABEditar\xBB y escribe un tema por l\xEDnea.</p>', "\n").concat(c.src ? '<p class="small mut" style="margin:10px 0 0">Fuente: '.concat(esc(c.src), "</p>") : "", "\n").concat(ph.length ? '<div class="kx-ph">'.concat(ph.map((p) => '<img src="'.concat(esc(p.url), '" alt="').concat(esc(p.name || "Foto del concierto"), '" loading="lazy" data-full="').concat(esc(p.url), '">')).join(""), "</div>") : "", '\n<div class="row" style="gap:6px;margin-top:14px"><label class="btn">\uFF0B Fotos<input type="file" accept="image/*" multiple hidden data-kf="').concat(esc(c.id), '"></label>').concat(vids.map((u, i) => '<a class="btn" href="'.concat(esc(u), '" target="_blank" rel="noopener noreferrer">').concat(/youtu/.test(u) ? "\u25B6 V\xEDdeo" : "Enlace").concat(vids.length > 1 ? " " + (i + 1) : "", " \u2197</a>")).join(""), "</div></article>");
    };
    return '<section class="band"><div class="wrap"><div class="row" style="justify-content:space-between;align-items:flex-end;margin-bottom:22px"><div><h2 style="margin:0">Conciertos</h2><p class="lead" style="margin:6px 0 0">'.concat(L.length, ' conciertos y lo que son\xF3 en cada uno.</p></div><button class="btn pri" id="kAdd">Nuevo concierto</button></div>\n').concat(top.length ? '<div class="card kx-top rv" style="margin-bottom:22px"><h3 style="margin:0 0 8px">Los que m\xE1s hemos tocado</h3><div class="row" style="gap:6px">'.concat(top.map((e) => "".concat(e.s ? '<a class="pill acc" href="#chords-'.concat(esc(e.s.id), '">') : '<span class="pill">').concat(esc(e.s ? e.s.title : e.t), " \xB7 ").concat(e.n).concat(e.s ? "</a>" : "</span>")).join(""), "</div></div>") : "", '\n<div class="kx-list">').concat(L.map(card).join(""), '</div>\n<p class="small mut" style="margin-top:18px">Los setlists antiguos salen del chat de la banda y algunos son la lista prevista, no la que son\xF3: corregidlos con \xABEditar\xBB. Las fotos que sub\xE1is aqu\xED las ve toda la banda y tambi\xE9n aparecen en Fotos y logos.</p></div></section>');
  };
  B.conciertos = () => {
    $("#kAdd").onclick = () => kxDialog2();
    app.querySelectorAll("[data-ke]").forEach((b) => b.onclick = () => kxDialog2(conList().find((c) => c.id === b.dataset.ke)));
    app.querySelectorAll("[data-kf]").forEach((inp) => inp.onchange = async () => {
      const id = inp.dataset.kf, c = conList().find((x) => x.id === id);
      let n = 0;
      if (typeof phShared !== "function" || !phShared()) {
        toast2("Ahora no hay conexi\xF3n con los datos de la banda. Prueba en un rato.");
        return;
      }
      toast2("Subiendo\u2026");
      for (const f of inp.files) {
        if (!/^image\//.test(f.type)) continue;
        try {
          const ph = await phUp(f, "Conciertos", kxDate(c).getTime());
          if (ph) {
            ph.con = id;
            ph.name = (c.title || "Concierto") + " \xB7 " + ph.name;
            n++;
          }
        } catch (e) {
        }
      }
      save();
      toast2(n ? n + (n > 1 ? " fotos subidas" : " foto subida") : "No se ha podido subir");
      rerender();
    });
    app.querySelectorAll(".kx-ph img").forEach((im) => im.onclick = () => {
      $("#lb img").src = im.dataset.full;
      $("#lb img").alt = im.alt;
      $("#lb").classList.add("on");
    });
  };
  {
    const _bc = B.chords;
    B.chords = (id) => {
      _bc && _bc(id);
      try {
        const sg = song(id) || song(S.view.last) || song(S.setlist[0]);
        const meta = app.querySelector(".meta");
        if (!sg || !meta) return;
        const e = kxStats2()[sg.id];
        meta.insertAdjacentHTML("beforeend", '<span><b>En directo</b> <a href="#conciertos">'.concat(e ? (e.n > 1 ? e.n + " conciertos" : "1 concierto") + " \xB7 \xFAltimo " + esc(kxLabel(e.last)) : "a\xFAn no", "</a></span>"));
      } catch (err) {
      }
    };
  }
  const RX_API = (() => {
    const h = location.hostname;
    if (/(^|\.)workers\.dev$|^localhost$|^127\.0\.0\.1$/.test(h)) return "";
    if (/github\.io$/.test(h)) return "https://the-jungle-primates.jaimemdg.workers.dev";
    return null;
  })();
  const RX = { seq: 0, cols: {}, subs: {}, q: [], ok: false, down: false, pulling: false, flushing: false, t: null, ft: null, single: false };
  try {
    RX.q = (JSON.parse(localStorage.getItem("primates.sxq")) || []).filter((o) => o && o.c && o.id);
  } catch (e) {
    RX.q = [];
  }
  const rxSaveQ = () => {
    try {
      localStorage.setItem("primates.sxq", JSON.stringify(RX.q.map((o) => ({ c: o.c, id: o.id, b: o.b, d: o.d }))));
    } catch (e) {
    }
  };
  const rxWho = () => {
    try {
      return S.prefs && S.prefs.me || "";
    } catch (e) {
      return "";
    }
  };
  async function rxFetch(path, opt) {
    let r;
    opt = opt || {};
    try {
      r = await fetch(RX_API + path, __spreadProps(__spreadValues({ cache: "no-store" }, opt), { headers: __spreadValues({ "x-who": rxWho() }, opt.headers || {}) }));
    } catch (e) {
      const x = new Error("sin conexi\xF3n");
      x.code = "unavailable";
      throw x;
    }
    if (!r.ok) {
      const x = new Error("HTTP " + r.status);
      x.status = r.status;
      x.code = r.status >= 500 || r.status === 429 ? "unavailable" : r.status === 413 ? "too_large" : "invalid_argument";
      throw x;
    }
    return r.json();
  }
  async function rxPull() {
    if (RX.pulling) return;
    RX.pulling = true;
    try {
      const r = await rxFetch("/api/changes?since=" + (RX.ok ? RX.seq : 0));
      const touched = /* @__PURE__ */ new Set();
      if (r.full) {
        const fresh = {};
        for (const d of r.docs) (fresh[d.c] = fresh[d.c] || /* @__PURE__ */ new Map()).set(d.id, d.b);
        Object.keys(RX.cols).concat(Object.keys(fresh)).forEach((c) => touched.add(c));
        RX.cols = fresh;
      } else for (const d of r.docs) {
        const m = RX.cols[d.c] = RX.cols[d.c] || /* @__PURE__ */ new Map();
        if (d.d) m.delete(d.id);
        else m.set(d.id, d.b);
        touched.add(d.c);
      }
      RX.seq = r.seq;
      const first = !RX.ok;
      RX.ok = true;
      rxNet2(true);
      for (const c of Object.keys(RX.subs)) if (first || touched.has(c)) rxEmit2(c);
    } catch (e) {
      rxNet2(false);
      if (!RX.ok) for (const c of Object.keys(RX.subs)) RX.subs[c].forEach((s) => s.err && s.err({ code: "unavailable" }));
    } finally {
      RX.pulling = false;
    }
  }
  async function rxFlush() {
    if (RX.flushing) return;
    const todo = RX.q.filter((o) => !o._f);
    if (!todo.length) return;
    RX.flushing = true;
    const batch = [];
    let size = 0;
    for (const o of todo) {
      const s = o.d ? 50 : JSON.stringify(o.b).length + 50;
      if (batch.length && (size + s > 3e6 || batch.length >= 200 || RX.single)) break;
      batch.push(o);
      size += s;
    }
    batch.forEach((o) => o._f = 1);
    let again = false;
    try {
      await rxFetch("/api/write", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ops: batch.map((o) => o.d ? { c: o.c, id: o.id, d: 1 } : { c: o.c, id: o.id, b: o.b }) }) });
      RX.q = RX.q.filter((o) => !batch.includes(o));
      rxSaveQ();
      rxNet2(true);
      RX.single = false;
      again = true;
      for (const o of batch) {
        const m = RX.cols[o.c] = RX.cols[o.c] || /* @__PURE__ */ new Map();
        if (o.d) m.delete(o.id);
        else m.set(o.id, o.b);
      }
    } catch (e) {
      batch.forEach((o) => delete o._f);
      if (e.code === "unavailable") {
        rxNet2(false);
        clearTimeout(RX.ft);
        RX.ft = setTimeout(rxFlush, 5e3 + Math.random() * 5e3);
      } else if (batch.length > 1) {
        RX.single = true;
        again = true;
      } else {
        RX.q = RX.q.filter((o) => !batch.includes(o));
        rxSaveQ();
        again = true;
        toast2(e.code === "too_large" ? "Un cambio es demasiado grande para compartirlo" : "No se pudo guardar un cambio en la web de la banda");
      }
    } finally {
      RX.flushing = false;
    }
    if (again && RX.q.some((o) => !o._f)) rxFlush();
  }
  const RXDB = { collection: (c) => ({
    onSnapshot(cb, err) {
      (RX.subs[c] = RX.subs[c] || []).push({ cb, err });
      if (RX.ok) setTimeout(() => rxEmit2(c), 0);
      return () => {
        RX.subs[c] = (RX.subs[c] || []).filter((s) => s.cb !== cb);
      };
    },
    doc: (id) => ({
      set: async (b) => {
        rxEnq2({ c, id, b: JSON.parse(JSON.stringify(b)) });
      },
      delete: async () => {
        rxEnq2({ c, id, d: 1 });
      },
      get: async () => {
        const p = RX.q.filter((o) => o.c === c && o.id === id).pop();
        if (p) return { exists: !p.d, data: () => p.b };
        const r = await rxFetch("/api/doc?c=" + encodeURIComponent(c) + "&id=" + encodeURIComponent(id));
        return { exists: !!r.exists, data: () => r.b };
      }
    })
  }) };
  const RXAS = { upload: async (file) => {
    try {
      return await rxFetch("/api/blob", { method: "POST", headers: { "content-type": file.type || "application/octet-stream", "x-name": encodeURIComponent(file.name || "archivo") }, body: file });
    } catch (e) {
      if (e.code === "too_large") throw { code: "unsupported_type", message: "Archivo demasiado grande para compartir (m\xE1ximo 31 MB)" };
      throw e;
    }
  } };
  if (RX_API !== null && !(window.claude && typeof window.claude.use === "function")) {
    window.claude = { use: async (k) => k === "db" ? RXDB : k === "assets" ? RXAS : null, band: true };
    rxPull().then(() => {
      if (RX.q.length) rxFlush();
    }).finally(rxLoop2);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) {
        rxPull();
        rxLoop2();
      }
    });
    window.addEventListener("online", () => {
      rxPull();
      rxFlush();
    });
    window.addEventListener("pagehide", rxSaveQ);
  }
  const SX_DEF = {
    comp: ["comp", "list"],
    lab: ["lab", "list"],
    ens: ["ensayos", "list"],
    gdn: ["garden", "list"],
    fot: ["fotos", "list"],
    con: ["conciertos", "list"],
    songs: ["songs", "list"],
    studio: ["studio", "map"],
    maps: ["maps", "map"],
    spot: ["spotify", "map"],
    chfy: ["chordify", "map"],
    aula: ["aula", "map"],
    notes: ["notes", "map"],
    one: [null, "one"]
  };
  const SX_ONE = ["setlist"];
  const SX_ID = /^[A-Za-z0-9_.:-]{1,160}$/;
  const SX = { db: null, state: "local", ro: false, ready: {}, last: {}, base: {}, q: Promise.resolve(), t: null, bt: null };
  try {
    SX.base = JSON.parse(localStorage.getItem("primates.sxh")) || {};
  } catch (e) {
    SX.base = {};
  }
  const sxClean = (o) => o === void 0 ? void 0 : JSON.parse(JSON.stringify(o));
  const sxH = (s) => {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(36) + "." + s.length.toString(36);
  };
  const SX_P = /* @__PURE__ */ new Map();
  const sxBusy = () => {
    var _a2;
    const a = document.activeElement;
    return ((_a2 = $("#dlg")) == null ? void 0 : _a2.open) || a && /INPUT|TEXTAREA|SELECT/.test(a.tagName) && a.type !== "checkbox" || MET.on || TUN.on || !!ytPlayer || !!$(".vn-play") || [...document.querySelectorAll("#app audio,#app video")].some((m) => !m.paused);
  };
  const sxView = () => (location.hash || "#historia").slice(1).split("-")[0];
  let sxPend = false;
  document.addEventListener("focusout", () => setTimeout(() => {
    if (sxPend && !sxBusy()) {
      sxPend = false;
      rerender();
    }
  }, 300));
  document.addEventListener("pause", () => setTimeout(() => {
    if (sxPend && !sxBusy()) {
      sxPend = false;
      rerender();
    }
  }, 300), true);
  async function sxInit() {
    if (!window.claude || typeof window.claude.use !== "function") {
      SX.state = "local";
      sxBadge2();
      return;
    }
    SX.state = "wait";
    sxBadge2();
    let db2 = null;
    try {
      db2 = await window.claude.use("db");
    } catch (e) {
      db2 = null;
    }
    if (!db2) {
      SX.state = "local";
      sxBadge2();
      return;
    }
    SX.db = db2;
    const tm = setTimeout(() => {
      if (SX.state === "wait") {
        SX.state = "slow";
        sxBadge2();
      }
    }, 1e4);
    for (const c of Object.keys(SX_DEF)) {
      db2.collection(c).onSnapshot(
        (s) => {
          if (s.metadata && s.metadata.fromCache && !SX.ready[c]) return;
          sxApply2(c, s);
          if (Object.keys(SX_DEF).every((k) => SX.ready[k])) {
            clearTimeout(tm);
            if (SX.state === "wait" || SX.state === "slow") SX.state = SX.ro ? "ro" : "on";
            sxBadge2();
          }
        },
        (e) => {
          clearTimeout(tm);
          if ((e == null ? void 0 : e.code) === "revoked" || (e == null ? void 0 : e.code) === "not_granted") {
            SX.db = null;
            SX.state = "local";
          } else SX.state = "slow";
          sxBadge2();
        }
      );
    }
  }
  for (const v of ["ideas", "ensayos", "garden", "fotos", "setlist"]) {
    const _b2 = B[v];
    B[v] = (id) => {
      _b2 && _b2(id);
      const w = app.querySelector("section.band .wrap") || app.querySelector(".wrap");
      if (w && !w.querySelector(".sx-st")) w.insertAdjacentHTML("afterbegin", '<p class="sx-st small" aria-live="polite"></p>');
      sxBadge2();
    };
  }
  sxInit();
  let sxMig = false;
  async function sxMigrateFiles() {
    if (sxMig || !SX.db || SX.ro || !SX.ready.comp || typeof cxUp !== "function") return;
    sxMig = true;
    let n = 0;
    for (const c of S.comp || []) {
      if (!c || !c.id) continue;
      try {
        if (c.audio && !c.audioUrl && !c.audioN) {
          const b = await cxGetL(c.id);
          if (b) {
            const up = await cxUp(new File([b], "nota-de-voz." + (/mp4|aac/.test(b.type) ? "m4a" : /ogg/.test(b.type) ? "ogg" : "webm"), { type: b.type || "audio/mp4" }));
            if (up) {
              c.audioUrl = up.url;
              n++;
            }
          }
        }
      } catch (e) {
      }
      for (let i = 0; i < (c.files || []).length; i++) {
        const f = c.files[i];
        if (!f || !f.local) continue;
        try {
          const b = await cxGetL(f.local);
          if (!b) continue;
          const up = await cxUp(new File([b], f.name || "archivo", { type: f.type || b.type || "" }));
          if (up) {
            c.files[i] = up;
            n++;
          }
        } catch (e) {
        }
      }
    }
    if (n) {
      save();
      toast2(n + " archivo" + (n > 1 ? "s" : "") + " de Ideas compartido" + (n > 1 ? "s" : "") + " con la banda");
    }
  }
  setInterval(() => {
    if (!sxMig && SX.state === "on") sxMigrateFiles();
  }, 5e3);
  window.__band = { get S() {
    return S;
  }, set S(v) {
    S = v;
  }, save: () => save(), rerender: () => rerender(), sx: SX, rx: typeof RX !== "undefined" ? RX : null };
  const VH_INK = ["voz", "guitarra", "bajo", "teclas", "bateria", "logo-arco", "rostro"];
  const VH = { setlist: ["voz", "#ff9f0a"], conciertos: ["logo-arco", "#ffd60a"], chords: ["guitarra", "#0a84ff"], fotos: ["logo-chaqueta", "#c8512b"], ensayos: ["bateria", "#ff375f"], ideas: ["psicodelico", "#bf5af2"], datos: ["logo-circulo", "#8e8e93"] };
  let vxIO = null;
  {
    const _r = route2;
    window.addEventListener("hashchange", () => setTimeout(vxAfter2, 60));
  }
  window.addEventListener("resize", () => vxInd2());
  addEventListener("scroll", () => {
    const h = document.querySelector("header.top");
    h && h.classList.toggle("scrolled", scrollY > 8);
  }, { passive: true });
  if (matchMedia("(hover:hover)").matches) document.addEventListener("pointermove", (e) => {
    const c = e.target.closest && e.target.closest(".card");
    if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", e.clientX - r.left + "px");
    c.style.setProperty("--my", e.clientY - r.top + "px");
  }, { passive: true });
  setTimeout(vxAfter2, 80);
  const VN_ALB = {
    "old-time-rock-and-roll": ["Music115/v4/ef/81/00/ef810009-1eea-c9af-aee0-aba2b4f2e59a/17UM1IM02539.rgb.jpg", 1440888092, "Stranger In Town", 1978],
    "with-a-little-help": ["Music125/v4/14/f3/bc/14f3bcca-264a-959e-f3eb-51b404cc081b/00602567821977.rgb.jpg", 1434915597, "With a Little Help from My Friends", 1969],
    "go-your-own-way": ["Music124/v4/4d/13/ba/4d13bac3-d3d5-7581-2c74-034219eadf2b/081227970949.jpg", 594061854, "Rumours", 1977],
    "roadhouse-blues": ["Music122/v4/ea/1f/65/ea1f6524-49ef-0d1f-6948-fd7d7d6b0256/603497838721.jpg", 1622467535, "Morrison Hotel", 1970],
    "our-house": ["Music221/v4/40/c8/1c/40c81cd1-8eda-4472-c270-d89cb3149d17/cover.jpg", 1825405454, "The Rise & Fall", 1982],
    "simply-irresistible": ["Music221/v4/5e/7f/ac/5e7fac42-1bdd-a740-ae37-421b45dcfad5/724359030654.jpg", 695621439, "Heavy Nova", 1988],
    "dont-stop-believin": ["Music122/v4/47/d6/fe/47d6fe2f-b14c-d8a7-597c-8a40e094364e/886449932795.jpg", 1640102583, "Escape", 1981],
    "back-to-black": ["Music112/v4/cf/3f/09/cf3f0994-980d-d8ed-088d-ae89af256b73/15UMGIM24224.rgb.jpg", 1440856219, "Back to Black", 2006],
    "highway-star": ["Music125/v4/8a/e2/d7/8ae2d771-1fc4-1977-d627-567b54910da3/00600753627372.rgb.jpg", 1440787519, "Machine Head", 1972],
    "the-chain": ["Music124/v4/4d/13/ba/4d13bac3-d3d5-7581-2c74-034219eadf2b/081227970949.jpg", 594061854, "Rumours", 1977],
    "sunday-bloody-sunday": ["Music221/v4/6b/0a/0d/6b0a0d5b-2831-06e9-3471-3befad197c1d/17UMGIM87714.rgb.jpg", 1440894470, "War", 1983],
    "heroes": ["Music115/v4/e2/65/b2/e265b2ae-48d5-9dd8-0251-6cd6c6c4eb53/190295842826.jpg", 1347894082, '"Heroes"', 1977],
    "enter-sandman": ["Music125/v4/c6/9b/1d/c69b1ddb-f873-53b4-9fc9-87ca49af2062/21UMGIM48676.rgb.jpg", 1571968136, "Metallica", 1991],
    "crazy-train": ["Music114/v4/92/06/bd/9206bdb3-453a-db69-44f4-c4b5bfe33510/886448748045.jpg", 1531535089, "Blizzard of Ozz", 1980],
    "seven-nation-army": ["Music114/v4/07/25/09/0725098a-09f4-f240-e551-94384a590371/886448799009.jpg", 1533513536, "Elephant", 2003],
    "living-loving-maid": ["Music125/v4/1a/3d/bb/1a3dbb86-c1f8-737e-571f-d6b647a230be/dj.rhubuvkd.jpg", 580708374, "Led Zeppelin II", 1969],
    "cry-baby-cry": ["Music115/v4/fa/5b/89/fa5b898d-bad6-e053-4195-260e5c74f2bb/00602567725466.rgb.jpg", 1441133180, "The Beatles (The White Album)", 1968],
    "birthday": ["Music115/v4/fa/5b/89/fa5b898d-bad6-e053-4195-260e5c74f2bb/00602567725466.rgb.jpg", 1441133180, "The Beatles (The White Album)", 1968],
    "simple-man": ["Music126/v4/57/00/f3/5700f331-2d06-7f5d-cb98-43970fd52874/14UMGIM00860.rgb.jpg", 1440838012, "Pronounced Leh-Nerd Skin-Nerd", 1973],
    "another-brick": ["Music221/v4/3e/17/ec/3e17ec6d-f980-c64f-19e0-a6fd8bbf0c10/886445635850.jpg", 1065975633, "The Wall", 1979],
    "are-you-gonna-be-my-girl": ["Music114/v4/9c/1f/2f/9c1f2f66-2fc8-770b-218b-d4a7be25f698/5059460059665.jpg", 1541329570, "Get Born", 2020],
    "bobby-jean": ["Music115/v4/32/72/68/327268ba-b9dd-b322-2a16-bdd0212df48c/074643865326.jpg", 203708420, "Born In the U.S.A.", 1984],
    "born-to-be-wild": ["Music115/v4/ec/b2/63/ecb263f0-55dd-6430-a916-f8c6d14430a6/00602537845194.rgb.jpg", 1440859623, "Steppenwolf", 1968],
    "burning-love": ["Music221/v4/10/53/1d/10531d93-d6d2-996d-516f-5ea58bc4dbfa/884977724691.jpg", 388127843, "Elv1s: 30 #1 Hits", 2002],
    "come-together": ["Music112/v4/df/db/61/dfdb615d-47f8-06e9-9533-b96daccc029f/18UMGIM31076.rgb.jpg", 1441164426, "Abbey Road", 1969],
    "dont-look-back": ["Music113/v4/04/92/e0/0492e08b-cbcc-9969-9ad6-8f5a0888068c/5051961007107.jpg", 1517447039, "(What's the Story) Morning Glory?", 1995],
    "get-back": ["Music124/v4/ae/98/4c/ae984c7a-cd06-a7cd-e8bf-32cb15ba698d/00602567705475.rgb.jpg", 1441164495, "Let It Be", 1970],
    "gimme-some-lovin": ["Music118/v4/e4/1c/5f/e41c5f9f-4a13-fdaa-de19-322949624f90/00602547723550.rgb.jpg", 1443726812, "Gimme Some Lovin' / Blues In F", 1966],
    "have-you-ever-seen-the-rain": ["Music115/v4/fb/93/81/fb938141-0ec9-ff80-3b57-3d3d0979e4b3/00888072356085.rgb.jpg", 1440948020, "Pendulum", 1970],
    "helter-skelter": ["Music115/v4/fa/5b/89/fa5b898d-bad6-e053-4195-260e5c74f2bb/00602567725466.rgb.jpg", 1441133180, "The Beatles (The White Album)", 1968],
    "hey-joe": ["Music/aa/cd/60/mzi.uhnpzqav.jpg", 357864586, "Are You Experienced", 1967],
    "house-of-the-rising-sun": ["Music114/v4/16/1d/da/161dda57-4465-277c-1178-7360a068763c/0724352708451_1772x1772_300dpi.jpg", 697497536, "The Best of The Animals", 1997],
    "knockin": ["Music124/v4/7e/06/12/7e06123a-c3af-75cf-c611-94334cb0bf20/886444247238.jpg", 717157086, "Pat Garrett & Billy the Kid", 1973],
    "la-matare": ["Features4/v4/59/30/23/5930235c-7056-623d-a291-01ea94f254ea/dj.okpyjqdw.jpg", 693613099, "Mis Problemas Con las Mujeres", 1987],
    "oh-pretty-woman": ["Music125/v4/30/a2/b6/30a2b6ef-d9fb-738c-07e5-97028b39d430/dj.hcobukpd.jpg", 872478304, "Oh! Pretty Woman", 1964],
    "proud-mary": ["Music221/v4/79/39/6d/79396d4f-53bc-4614-d3e8-b5d42ec4be33/14CMGIM00710.rgb.jpg", 1440946816, "Bayou Country", 1969],
    "rock-and-roll": ["Music115/v4/5c/15/9b/5c159b27-95ca-b9a7-84e3-28e795fffd39/dj.kvkrpptq.jpg", 580708175, "Led Zeppelin IV", 1971],
    "summer-of-69": ["Music126/v4/67/10/6b/67106b63-8edc-ef66-78f2-ad85b275074f/06UMGIM28735.rgb.jpg", 1676125918, "Reckless", 1984],
    "sunshine-of-your-love": ["Music115/v4/9f/3f/da/9f3fdaab-98af-bec1-633c-212a2705ccf3/00602537802913.rgb.jpg", 1440817229, "Disraeli Gears", 1967],
    "sympathy": ["Music125/v4/a3/d1/78/a3d178a8-f1c2-c1c3-1c5d-d78ab3af9768/20UMGIM13726.rgb.jpg", 1500643395, "Beggars Banquet", 1968],
    "town-called-malice": ["Music115/v4/c4/43/17/c443173f-1444-d033-2a15-d15d5127f33b/00731453742222.rgb.jpg", 1442468679, "The Gift", 1982],
    "while-my-guitar": ["Music115/v4/fa/5b/89/fa5b898d-bad6-e053-4195-260e5c74f2bb/00602567725466.rgb.jpg", 1441133180, "The Beatles (The White Album)", 1968],
    "whole-lotta-love": ["Music125/v4/1a/3d/bb/1a3dbb86-c1f8-737e-571f-d6b647a230be/dj.rhubuvkd.jpg", 580708374, "Led Zeppelin II", 1969]
  };
  const VN_NEAR = 4, VN = { id: null, box: "setlist", open: false, play: false, y: 0, swap: false };
  const vnOn = () => S.prefs.vista !== "lista";
  const vnCalm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const VN_BOX = {
    setlist: ["Setlist", () => S.setlist.map(song).filter(Boolean)],
    anterior: ["Anterior", () => S.songs.filter((s) => !S.setlist.includes(s.id)).sort((a, b) => a.title.localeCompare(b.title))],
    lab: ["Ideas", () => (S.lab || []).filter((l) => l && nxSt(l) !== "Descartado").map((l) => ({ id: "lab:" + l.id, title: l.title || "Idea sin t\xEDtulo", artist: l.type === "Tema nuevo" && (/\(([^)]+)\)/.exec(l.songs || "") || [])[1] || l.type || "Idea", key: "", lab: l }))]
  };
  const vnList = () => VN_BOX[VN.box][1]();
  const vnAlb = (sg) => {
    if (!sg.lab) return VN_ALB[sg.id];
    const t = slug(sg.title), s = S.songs.find((x) => slug(x.title) === t);
    return s && VN_ALB[s.id];
  };
  const vnArt = (a, n = 400) => "https://is1-ssl.mzstatic.com/image/thumb/".concat(a[0], "/").concat(n, "x").concat(n, "bb.webp");
  const vnThumb = (sg) => {
    const al = vnAlb(sg);
    return '<span class="vn-th" style="background:'.concat(vnPal(sg)[0], '" aria-hidden="true">').concat(al ? '<img src="'.concat(vnArt(al, 100), '" alt="" width="40" height="40" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">') : "", "</span>");
  };
  const VN_PAL = [["#1d1d1f", "#f5efe2", "#c8512b"], ["#f0e6d2", "#1d1d1f", "#b5532a"], ["#7a2417", "#fbeedb", "#f0a35a"], ["#20353a", "#f3ead8", "#d98b4a"], ["#e2b04a", "#1d1d1f", "#8c2f1b"], ["#2f3b2c", "#f3ead8", "#c9a24b"], ["#d9d4c7", "#1d1d1f", "#3f5f73"], ["#3a2340", "#f6e9dc", "#d8794f"], ["#c4cfc6", "#17201c", "#a8431f"], ["#0f2a44", "#f3ead8", "#e0a13f"], ["#eec9b0", "#2a1712", "#a03a22"], ["#3b3b3e", "#f5f5f7", "#d9a066"]];
  const vnHash = (t) => {
    let h = 7;
    for (let i = 0; i < t.length; i++) h = h * 31 + t.charCodeAt(i) >>> 0;
    return h;
  };
  const vnKey = (sg) => sg.key ? parseCh(sg.key) : null;
  const vnPal = (sg) => {
    const k = vnKey(sg);
    return VN_PAL[k && k.r >= 0 ? k.r : vnHash(sg.id) % 12];
  };
  const VN_ART = [
    (c) => [21, 17.5, 14, 10.5, 7, 3.5].map((r, i) => '<circle cx="70" cy="37" r="'.concat(r, '" fill="').concat(i % 2 ? "var(--a)" : c, '"/>')).join(""),
    (c) => [0, 1, 2, 3, 4, 5].map((i) => '<rect x="0" y="'.concat(16 + i * 7.4, '" width="100" height="').concat(6.2 - i, '" fill="').concat(c, '"/>')).join(""),
    (c) => '<circle cx="50" cy="56" r="33" fill="'.concat(c, '"/><rect y="56" width="100" height="44" fill="var(--a)"/><rect x="7" y="56" width="86" height=".8" fill="var(--b)"/>'),
    (c) => [0, 1, 2, 3].map((i) => '<path d="M'.concat(-14 + i * 26, " 58L").concat(22 + i * 26, " 15h13L").concat(-1 + i * 26, ' 58z" fill="').concat(i % 2 ? "var(--b)" : c, '"/>')).join(""),
    (c) => [0, 1, 2, 3, 4, 5, 6].map((x) => [0, 1, 2, 3].map((y) => '<circle cx="'.concat(11 + x * 13, '" cy="').concat(20 + y * 11, '" r="').concat(1.2 + (x + y) % 4 * 1.2, '" fill="').concat((x + y) % 4 === 3 ? "var(--b)" : c, '"/>')).join("")).join(""),
    (c) => [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map((i) => {
      const h = 6 + Math.abs(Math.sin(i * 1.7 + 1)) * 32;
      return '<rect x="'.concat(7 + i * 6.25, '" y="').concat(36 - h / 2, '" width="3.6" height="').concat(h, '" rx="1.8" fill="').concat(i % 5 === 2 ? "var(--b)" : c, '"/>');
    }).join("")
  ];
  const vnMini = (sg) => vnOn() ? '<a class="vn-mini" href="#setlist" aria-label="Volver a la estanter\xEDa de portadas">'.concat(vnSleeve2(sg), "</a>") : "";
  const PT_COL = { "another-brick": ["#7c1d23", "#ea989d"], "are-you-gonna-be-my-girl": ["#514b43", "#d5b990"], "back-to-black": ["#2c4f6b", "#dbb5a1"], "birthday": ["#514b43", "#ffffff"], "bobby-jean": ["#7c1d2a", "#ea95a0"], "born-to-be-wild": ["#5c3f3d", "#dca7a3"], "burning-love": ["#584b28", "#d0bb82"], "come-together": ["#19516b", "#e5d4ba"], "crazy-train": ["#732b26", "#de9f9a"], "cry-baby-cry": ["#514b43", "#ffffff"], "dont-look-back": ["#514b43", "#f0e6d7"], "dont-stop-believin": ["#2d4f69", "#deb5a9"], "enter-sandman": ["#514b43", "#d5b990"], "get-back": ["#6e352b", "#e0a88b"], "gimme-some-lovin": ["#2f2d6c", "#9f96df"], "go-your-own-way": ["#514b43", "#f9f5ee"], "have-you-ever-seen-the-rain": ["#72401b", "#e5b590"], "helter-skelter": ["#514b43", "#ffffff"], "heroes": ["#514b43", "#d5b990"], "hey-joe": ["#7c1d26", "#daa186"], "highway-star": ["#35505f", "#dcb6a3"], "house-of-the-rising-sun": ["#65441f", "#dbb58a"], "knockin": ["#514b43", "#ebdfcc"], "la-matare": ["#7c251d", "#e79e97"], "living-loving-maid": ["#664233", "#dcb3a2"], "oh-pretty-woman": ["#175363", "#e2b4b1"], "old-time-rock-and-roll": ["#6d412c", "#dbb4a1"], "our-house": ["#514b43", "#e7d7c0"], "proud-mary": ["#514b2e", "#72c8ca"], "roadhouse-blues": ["#742528", "#df9b9d"], "rock-and-roll": ["#514b43", "#d5b98f"], "seven-nation-army": ["#7c251d", "#f6968e"], "simple-man": ["#66442e", "#9bc1d9"], "simply-irresistible": ["#6d3e2c", "#dcb2a2"], "summer-of-69": ["#514b43", "#d5b990"], "sunday-bloody-sunday": ["#7c241d", "#ec9d96"], "sunshine-of-your-love": ["#7c281d", "#dec727"], "sympathy": ["#634729", "#d8b990"], "the-chain": ["#514b43", "#f9f5ee"], "town-called-malice": ["#7c1d3b", "#5cc192"], "while-my-guitar": ["#514b43", "#ffffff"], "whole-lotta-love": ["#664233", "#dcb3a2"], "with-a-little-help": ["#772f22", "#e2a69b"] };
  const PT = { id: null }, PT_NEAR = 5;
  const ptCol = (sg) => vnAlb(sg) && PT_COL[sg.id] || ["#4a463d", "#d9bd8c"];
  const ptAt = (L) => {
    const i = L.findIndex((s) => s.id === PT.id);
    return i < 0 ? Math.ceil(L.length / 2) % L.length || 0 : i;
  };
  B.historia = () => {
    const box = $("#pt");
    if (!box) return;
    const { c, L } = ptData2(), rail = $("#ptRail");
    if (!rail) return;
    const li = [...rail.children], D = li.map((x) => x.firstElementChild), tir = $("#ptTir"), T = [...tir.children], drawn = /* @__PURE__ */ new Set();
    let cur = -1, pitch = 1, mid = [], tick = 0;
    const cara = (sg, i) => {
      const al = vnAlb(sg), tr = sg.tr || 0, k = vnKey(sg);
      return '<span class="pt-car">'.concat(vnSleeve2(sg), '<span class="pt-tras"><span><b>').concat(esc(sg.title), "</b>").concat(esc(sg.artist), "</span><dl>").concat(c ? "<dt>Son\xF3</dt><dd>".concat(i + 1, "\xBA de ").concat(L.length, "</dd>") : "", "<dt>Tono</dt><dd>").concat(sg.key ? esc(sg.key) + (tr && k ? " \u2192 " + esc(nm2(k.r + tr, flatKey((k.r + tr + 12) % 12, false))) : "") : "Sin apuntar", "</dd>").concat(S.studio[sg.id] && S.studio[sg.id].voz ? "<dt>Voz</dt><dd>".concat(esc(S.studio[sg.id].voz), "</dd>") : "").concat(al ? "<dt>Disco</dt><dd>".concat(esc(al[2]), ", ").concat(al[3], "</dd>") : "", "</dl></span></span>");
    };
    const gira = (on) => {
      D[cur].classList.toggle("vuelta", on);
      D[cur].setAttribute("aria-expanded", on);
      const sg = L[cur], al = vnAlb(sg);
      $("#ptNow").innerHTML = "<div>".concat(esc(sg.title), " \xB7 ").concat(esc(sg.artist), "</div><div>").concat(on ? "".concat(sg.key ? "Tono " + esc(sg.key) : "Tono sin apuntar").concat(al ? " \xB7 \xAB" + esc(al[2]) + "\xBB, " + al[3] : "") : "".concat(cur + 1, " de ").concat(L.length, ' \xB7 <a href="#chords-').concat(esc(sg.id), '">Ver ficha</a> \xB7 toca la portada para girarla'), "</div>");
    };
    const select = (i) => {
      if (i === cur) return;
      if (cur >= 0) {
        D[cur].classList.remove("vuelta");
        D[cur].removeAttribute("aria-expanded");
        D[cur].removeAttribute("aria-current");
        D[cur].tabIndex = -1;
        li[cur].classList.remove("cur");
        T[cur].classList.remove("on");
      }
      cur = i;
      const sg = L[i], k = ptCol(sg);
      PT.id = sg.id;
      li[i].classList.add("cur");
      T[i].classList.add("on");
      D[i].tabIndex = 0;
      D[i].setAttribute("aria-current", "true");
      box.style.setProperty("--pb", k[0]);
      box.style.setProperty("--pa", k[1]);
      gira(false);
      $("#ptAc").dataset.ly = sg.id;
      $("#ptSp").href = spLink(sg);
      $("#ptPrev").disabled = i === 0;
      $("#ptNext").disabled = i === L.length - 1;
      medir();
    };
    const medir = () => {
      mid = T.map((t) => t.offsetLeft + t.offsetWidth / 2);
    };
    const paint = () => {
      tick = 0;
      if (!rail.isConnected) return;
      const x = Math.max(0, Math.min(L.length - 1, rail.scrollLeft / pitch)), m = Math.round(x), calm = vnCalm();
      drawn.forEach((i) => {
        if (Math.abs(i - m) > PT_NEAR && D[i] !== document.activeElement) {
          D[i].textContent = "";
          drawn.delete(i);
        }
      });
      for (let i = Math.max(0, m - PT_NEAR); i <= Math.min(L.length - 1, m + PT_NEAR); i++) {
        if (!drawn.has(i)) {
          D[i].innerHTML = cara(L[i], i);
          drawn.add(i);
        }
        const d = i - x, e = Math.max(-1, Math.min(1, d)), a = Math.abs(e);
        li[i].style.zIndex = 50 - Math.round(Math.abs(d) * 4);
        D[i].style.transform = "perspective(900px) translateX(".concat((e * 14).toFixed(1), "%) scale(").concat((1 - a * 0.2).toFixed(3), ")").concat(calm ? "" : " rotateY(".concat((-e * 34).toFixed(1), "deg)"));
      }
      select(m);
      const f = Math.floor(x), g = Math.min(L.length - 1, f + 1);
      tir.style.transform = "translateX(".concat(-(mid[f] + (mid[g] - mid[f]) * (x - f)).toFixed(1), "px)");
    };
    const go = (i, now) => {
      i = Math.max(0, Math.min(L.length - 1, i));
      rail.scrollTo({ left: i * pitch, behavior: now || vnCalm() ? "auto" : "smooth" });
    };
    const measure = () => {
      const n = li.length - 1;
      pitch = n ? (li[n].getBoundingClientRect().left - li[0].getBoundingClientRect().left) / n : 1;
      medir();
    };
    measure();
    rail.scrollLeft = ptAt(L) * pitch;
    paint();
    rail.addEventListener("scroll", () => {
      if (!tick) tick = requestAnimationFrame(paint);
    }, { passive: true });
    rail.onclick = (e) => {
      const b = e.target.closest(".pt-d");
      if (!b) return;
      const i = +b.dataset.i;
      i === cur ? gira(!b.classList.contains("vuelta")) : go(i);
    };
    rail.onkeydown = (e) => {
      const to = { ArrowRight: cur + 1, ArrowLeft: cur - 1, Home: 0, End: L.length - 1 }[e.key];
      if (to === void 0) return;
      e.preventDefault();
      go(to, true);
      paint();
      D[cur].focus({ preventScroll: true });
    };
    tir.onclick = (e) => {
      const t = e.target.closest("span");
      t && go(+t.dataset.i);
    };
    $("#ptPrev").onclick = () => go(cur - 1);
    $("#ptNext").onclick = () => go(cur + 1);
    const again = () => {
      if (!rail.isConnected) return;
      const i = cur;
      measure();
      rail.scrollLeft = i * pitch;
      paint();
    };
    document.fonts && document.fonts.ready.then(() => {
      if (rail.isConnected) {
        medir();
        paint();
      }
    });
    if ("ResizeObserver" in window) {
      let w = rail.clientWidth;
      new ResizeObserver(() => {
        if (rail.clientWidth !== w) {
          w = rail.clientWidth;
          again();
        }
      }).observe(rail);
      new ResizeObserver(() => {
        if (tir.isConnected) {
          medir();
          paint();
        }
      }).observe(tir);
    }
  };
  const LA = {
    "another-brick": { "s": "pdf", "p": [{ "i": 7125554, "n": 24, "w": 137, "l": "0:Dm@5;3:G@0 Dm@4;5:G@0 Dm@5;6:F@0 C@5 Dm@9;7:F@0 C@5 Dm@9;9:Dm@5;14:G@0 Dm@5;15:F@0 C@5 Dm@9;16:F@0 C@5 Dm@9", "x": [18, 19, 20, 21, 22, 23] }] },
    "are-you-gonna-be-my-girl": { "s": "pdf", "p": [{ "i": 7214021, "n": 58, "w": 271, "l": "2:A@1;3:A@11;4:A@12;10:D@0 C@3 G@3;11:D@0 C@3 G@3;12:D@0 C@3 G@3 D@3;15:A@0;16:C@0;17:D@0 A@5;18:C@5;19:D@0 A@5 E@6 G@6;31:D@0 C@3 G@3;32:D@0 C@3 G@3;33:D@0 C@5 G@5;36:A@1;37:C@0;38:D@0 A@5;39:C@5;40:D@0 A@5;50:A@0;51:C@0;52:D@0 A@5;54:D@0 A@5 E@7 G@7;56:C@0;57:D@0 A@5 G@6 D@6", "x": [13, 23, 34, 44, 46] }] },
    "back-to-black": { "s": "web", "p": [{ "i": 7802475, "n": 53, "w": 217, "l": "0:Dm@0 Gm@3;1:Bb@0;2:A7@0;3:Dm@0 Gm@2;4:Bb@0;5:A7@0;7:Dm@0 Gm@3;8:Bb@0;9:A7@0;10:Dm@0 Gm@3;11:Bb@0;12:A7@0;14:Dm@0 Gm@3;16:Bb@0;17:A7@0;18:Dm@0;20:Gm@0;21:Bb@0;22:A7@0;23:Dm@0 Gm@3;24:Bb@0;25:A7@0;27:Dm@0 Gm@3;29:Bb@0;30:A7@0;32:Dm@0 Gm@3;34:Bb@0;35:A7@0;37:Dm@0 Bbmaj7@1;38:F@0 A7@1;39:Dm@0 Bbmaj7@1;40:F@0;41:A7@0;44:Dm@0 Gm@3;46:Bb@0;47:A7@0;49:Dm@0 Gm@3;51:Bb@0;52:A7@0 Dm@3" }] },
    "birthday": { "s": "apx", "p": [{ "i": 8252808, "n": 26, "w": 121, "l": "0:A7@0;2:D7@0;3:A7@0;4:E7@0;5:A7@0;7:E7@0;10:C7@0 G7@3;11:C7@0 G7@2;12:C7@0 G7@3;13:E7@0;15:C7@0 G7@3;16:C7@0 G7@2;17:C7@0 G7@3;18:E7@0;20:A7@0;22:D7@0;23:A7@0;24:E7@0;25:A7@0" }] },
    "bobby-jean": { "s": "web", "p": [{ "i": 7262115, "n": 41, "w": 237, "l": "2:Bb@0;3:Dm@0;4:Eb@0;5:C@0;7:Bb@0;8:Dm@0;9:Eb@0;11:C@0;13:Bb@0;14:Dm@0;15:Eb@0;16:C@0;18:Bb@0;19:Dm@0;21:Eb@0;23:C@0;25:Eb@0;26:Gm@0;27:Eb@0 Bb@3;28:F@0;30:Bb@0;31:Dm@0;32:Eb@0;33:C@0;34:Bb@0;35:Dm@0;36:Eb@0;37:C@0;38:Eb@0 F@4;40:Bb@0" }] },
    "born-to-be-wild": { "s": "pdf", "p": [{ "i": 7262194, "n": 47, "w": 182, "l": "0:E5@0;1:E5@0;2:E5@0;3:E5@1;5:G5@0 A@1 E5@3;6:G5@0 A@2 E5@5;7:G5@0 A@1 E5@4;8:G5@1 A@1 E5@3;10:E5@0;11:E5@0;12:E5@0;13:E5@2;15:G5@0 A@1 E5@3;16:G5@0 A@2 E5@5;17:G5@0 A@1 E5@4;18:G5@1 A@1 E5@3;20:E5@2;21:G@2;22:E5@4 D5@4;23:A@2 G@5;26:E5@4 D5@4;27:E5@4 D5@4;29:E5@0;30:E5@0;31:E5@0;32:E5@1;34:G5@0 A@1 E5@3;35:G5@0 A@2 E5@5;36:G5@0 A@1 E5@4;37:G5@1 A@1 E5@3;39:E5@2;40:G@2;41:E5@4 D5@4;42:A@2 G@5;45:E5@4 D5@4;46:E5@4 D5@4", "x": [24, 43] }] },
    "burning-love": { "s": "pdf", "p": [{ "i": 7262483, "n": 56, "w": 235, "l": "0:D@0;1:A@2 D@3;3:G@0 A@2 D@5;6:A@2 D@5;7:D@0;8:G@0 A@3 D@6;10:Bm@0 A@2 G@4;11:Bm@1 A@4 G@6;12:Bm@0 A@3 G@4;13:A@1 D@2;15:G@0 A@3 D@4;16:D@0;17:G@0 A@2 D@5;19:A@1 D@3;20:D@0 G@4;21:A@0 D@2;23:Bm@1 A@3 G@5;25:Bm@1 A@4 G@5;26:A@1 D@2;28:A@1 D@2;30:D@0;32:G@0 A@2 D@5;33:D@0;34:A@2 D@4;35:D@0;37:D@0;40:Bm@0 A@2 G@4;41:D@4;42:Bm@0 A@3 G@4;43:A@1 D@2;44:A@1 D@2;46:G@3", "x": [2, 5, 18, 24, 36, 38, 48, 49, 50, 51, 52, 54, 55] }] },
    "come-together": { "s": "pdf", "p": [{ "i": 7798963, "n": 71, "w": 220, "l": "0:D5@0;5:D5@0;7:A5@2;8:G5@0;10:D5@0;15:D5@0;17:A5@2;18:G5@0;20:B5@1;21:A5@0 G5@1;22:A5@0;24:D5@0;28:D5@0;30:A5@2;31:G5@0;33:B5@1;34:A5@0 G5@1;35:A5@0;37:D5@0;48:A5@2;49:G5@0;51:B5@1;52:A5@0 G5@1;53:A5@0;55:D5@0", "x": [0, 1, 2, 3, 6, 10, 11, 12, 13, 24, 25, 26, 37, 46, 55, 56, 57, 58, 67] }] },
    "crazy-train": { "s": "web", "p": [{ "i": 7243960, "n": 40, "w": 201, "l": "0:F#5@0;3:A@0 E/A@1 D/A@3 A@4;4:A@0 E/A@1 D/A@3 A@4;5:A@0 E/A@1 D/A@2 A@3;6:A@0 E/A@2 D/A@5 A@7;8:F#m@0 D@2;9:F#m@0 D@2;11:A@0 E@3 F#m@6;12:A@0 E@1 F#m@3 D@5 E@7;16:A@0 E/A@2 D/A@4 A@6;17:A@0 E/A@2 D/A@5 A@7;18:A@0 E/A@1 D/A@3 A@5;19:A@0 E/A@2 D/A@4 A@6;21:F#m@0 D@2;22:F#m@0 D@1;24:A@0 E@3 F#m@6;25:A@0 E@1 F#m@3 D@5 E@7;27:F#m@0 A@3 E@6;28:F#m@0 D@2 E@5;30:A@0 E/A@2 D/A@4 A@6;31:A@0 E/A@1 D/A@2 A@3;32:A@0 E/A@1 D/A@2 A@3;33:A@0 E/A@2 D/A@4 A@6;35:F#m@0 D@2;36:F#m@0 D@2;38:A@0 E@3 F#m@6;39:A@0 E@1 F#m@3 D@5 E@7" }] },
    "cry-baby-cry": { "s": "web", "p": [{ "i": 7724072, "n": 42, "w": 222, "l": "0:G@0 Am@1;1:F@0 G@2;2:Em7@0 A7@2 F@4;3:Em@0 Em7M@2 Em7@5;4:Em6@0 C7@1 G@3;5:Em@0 Em7M@2 Em7@4;6:Em6@0 C7@4;7:G@0 Am@1;8:F@0 G@2;9:Em7@0 A7@3;10:F@0 G@2;11:Em@0 Em7M@2 Em7@4;12:Em6@0 C7@3 G@6;13:Em@0 Em7M@2 Em7@4;14:Em6@0 C7@3;15:G@0 Am@1;16:F@0 G@2;17:Em7@0 A7@3;18:F@0 G@2;19:Em@0 Em7M@2 Em7@4;20:Em6@0 C7@1 G@3;21:Em@0 Em7M@1 Em7@3;22:Em6@0 C7@4;23:G@0 Am@1;24:F@0 G@2;25:Em7@0 A7@3;26:F@0 G@2;27:Em@0 Em7M@2 Em7@5;28:Em6@0 C7@2 G@4;29:Em@0 Em7M@1 Em7@3;30:Em6@0 C7@4;31:G@0 Am@1;32:F@0 G@2;33:Em7@0 A7@3;34:F@0 G@4;35:F@0 G@2;36:Em7@0 A7@3;37:F@0 G@1;39:F@0 G@2;40:Em7@0 A7@3;41:F@0 Em@2" }, { "i": 8331284, "n": 60, "w": 330, "l": "2:A@0;3:D@0;4:A@0;5:A@0;6:D@0;7:E@0;9:Bm@0 E@3;10:Bm@0 G@3 A@6;12:A@0 D@5;13:A@0 D@5;14:A@0 D@3 E@7;16:A@0;17:D@0;18:A@0;19:A@0;20:D@0;21:E@0;23:Bm@0 E@5;24:Bm@0 G@3 A@6;26:A@0 D@5;27:A@0 D@5;28:A@0 D@3 E@7;30:A@0;31:D@0;32:A@0;33:A@0;34:D@0;35:E@0;37:Bm@0 E@4;38:Bm@0 G@2 A@5;40:A@0 D@5;41:A@0 D@5;42:A@0 D@3 E@7;44:A@0 D@3;45:A@0 D@4;46:A@0 D@3;47:A@0 D@3;49:A@0 D@3;50:A@0 D@3;51:A@0 D@2;53:A@0 D@1;54:A@0 D@1;55:A@0 D@1;56:A@0 D@1;58:A@0 D@3;59:A@0 D@3", "s": "apx" }] },
    "dont-look-back": { "s": "web", "p": [{ "i": 7243971, "n": 49, "w": 282, "l": "0:C@0 G@2 Am@4;1:E7@0 F@2 G@4;2:C@0 Am@1 G@3;3:C@0 G@2 Am@4;4:E7@0 F@2 G@4;5:C@0 Am@1 G@2;7:F@0 Fm@2 C@5;8:F@0 Fm@3 C@7;9:F@0 Fm@1 C@3;10:G@0;11:E7/G#@0;12:Am@0 G@2 F@4 G@6;14:C@0 G@1 Am@3;15:E7@0 F@1 G@3 C@5 Am@6 G@8;16:C@0 G@1 Am@2;17:E7@0 F@1 G@3 C@5 Am@6 G@8;19:C@0 G@2 Am@5;20:E7@0 F@1 G@2 C@4 Am@5 G@6;21:C@0 G@2 Am@5;22:E7@0 F@2 G@4;23:C@0 Am@1 G@3;25:F@0 Fm@2 C@4;26:F@0 Fm@3 C@7;27:F@0 Fm@2 C@4;29:G@0;30:E7/G#@0;31:Am@0 G@2 F@4 G@6;33:C@0 G@1 Am@3;34:E7@0 F@1 G@3 C@5 Am@6 G@8;35:C@0 G@1 Am@2;36:E7@0 F@1 G@3 C@5 Am@6 G@8;38:C@0 G@1 Am@2;39:E7@0 F@1 G@3 C@5 Am@6 G@8;40:C@0 G@1 Am@2;41:E7@0 F@1 G@3 C@5 Am@6 G@8;42:C@0 G@1 Am@2;43:E7@0 F@1 G@3 C@5 Am@6 G@8;45:C@0 G@1 Am@2;46:E7@0 F@5;47:Fm@0;48:C@0 G@1 Am@2 E7@3 F@4 Fm@4 C@4" }] },
    "dont-stop-believin": { "s": "web", "p": [{ "i": 7503368, "n": 47, "w": 187, "l": "0:E@0 B@1 C#m@3;1:A@0;2:E@0 B@2 G#m@5 A@6;3:E@0 B@1 C#m@2;4:A@0;5:E@0 B@2 G#m@5 A@6;7:E@0 B@2 C#m@4;8:A@0 E@3;9:B@0;10:G#m@0 A@4;12:A@0 E@1;14:A@0 E@3;15:A@0 E@1;17:A@0 B@2;19:E@0 B@2 C#m@4;20:A@0 E@2;21:B@0;22:G#m@0 A@2;24:E@0 B@1 C#m@3;25:A@0 E@3;26:B@0;27:G#m@0 A@4;29:A@0 E@1;31:A@0 E@3;32:A@0 E@1;34:A@0 B@2;36:E@0 B@1 C#m@2;37:A@0 E@2;38:B@0 G#m@1 A@2;40:E@0 B@1 C#m@2;41:A@0 E@1;42:B@0 G#m@1 A@2;44:E@0 B@1 C#m@2;45:A@0 E@2;46:B@0 G#m@1 A@2" }] },
    "enter-sandman": { "s": "web", "p": [{ "i": 7225989, "n": 59, "w": 243, "l": "0:E5@0 F5@2;1:F5@0;2:G5@0 F#5@1 G5@2 F#5@3;3:E5@0 F5@3;4:F5@0;5:G5@0 F#5@1 G5@2 F#5@3;7:F#5@0;10:F#5@0 C5@1 B5@2;11:F#5@0 C5@1 B5@2;12:F#5@0 C5@1 B5@2;13:F#5@0 C5@1 B5@2 E5@3;15:E5@0 F5@2;16:F5@0;17:G5@0 F#5@1 G5@3 F#5@4;18:E5@0 F5@3;19:F5@0;20:G5@0 F#5@1 G5@3 F#5@5;22:F#5@0;25:F#5@0 C5@1 B5@2;26:F#5@0 C5@1 B5@2;27:F#5@0 C5@1 B5@2;28:F#5@0 C5@1 B5@3 E5@4;30:E5@0;34:F#5@0;39:F#5@0 C5@1 B5@2;40:F#5@0 C5@1 B5@2;41:F#5@0 C5@1 B5@2;42:F#5@0 C5@1 B5@2;43:F#5@0 C5@1 B5@2;44:F#5@0 C5@1 B5@2;45:F#5@0 C5@1 B5@3 E5@4;47:E5@0;51:F#5@0 C5@1 B5@2 E5@3;53:F#5@0 C5@1 B5@2 E5@3;55:F#5@0 C5@1 B5@2 E5@3;56:F#5@0 C5@1 B5@2 E5@3;57:F#5@0 C5@1 B5@2 E5@3;58:F#5@0 C5@1 B5@2 E5@3" }] },
    "get-back": { "s": "pdf", "p": [{ "i": 32565567, "n": 25, "w": 104, "l": "0:A5@0;1:D5@0 A5@5;3:D5@0 A5@3;5:A7@2;6:D7@1 A7@6 G@7 D@7;7:A7@2;8:D7@1 A7@6 G@7 D@7;11:A5@0 D5@2 A5@2 G@2 D@2;13:A7@2;14:D7@0 A7@5 G@6 D@6;15:A7@1;16:D7@0 A5@5;17:A5@3 D5@3 A5@3 G@3 D@3;19:A5@0 D5@2 A5@2 G@2 D@2;21:A7@4;22:D7@1 A7@6 G@7 D@7;23:A7@3;24:D7@1 A7@6 G@7 D@7", "x": [0] }] },
    "gimme-some-lovin": { "s": "pdf", "p": [{ "i": 8146576, "n": 41, "w": 235, "l": "1:G@2 C@3 G@7 C@9;2:G@0 C@2 G@4 C@7;3:G@0 C@3 G@6 C@9;4:G@2 C@5 G@7 C@9;6:G@2 A#@5;7:C@0 D#@3;9:G@0 C@2 G@4 C@6;10:G@0 C@2 G@4 C@6;11:G@0 C@2;14:G@2 C@4 G@5 C@8;15:G@1 G@6 C@9;16:G@0 C@4 G@6 C@10;17:G@1 C@3 G@6 C@8;19:G@2 A#@5;20:C@0 D#@3;22:G@0 C@2;23:G@0 C@2 G@3;24:C@2 G@3;33:C@0 D#@3;35:G@0 C@2;36:G@0 C@2 G@3", "x": [27, 28, 30, 32, 33, 35, 36, 37, 38, 39, 40] }] },
    "go-your-own-way": { "s": "web", "p": [{ "i": 7531263, "n": 43, "w": 175, "l": "0:F@0;1:C@0;2:Bb@0;3:F@0;4:F@0;5:C@0;6:Bb@0;7:F@0;9:Dm@0 Bb@2 C@4;10:Dm@0 Bb@1 C@2;11:Dm@0 Bb@2 C@4;12:Dm@0 Bb@2 C@4;13:Dm@0 Bb@1 C@2;15:F@0;16:C@0;17:Bb@0;18:F@0;19:F@0;20:C@0;21:Bb@0;22:F@0;24:Dm@0 Bb@2 C@4;25:Dm@0 Bb@1 C@2;26:Dm@0 Bb@2 C@4;27:Dm@0 Bb@2 C@4;28:Dm@0 Bb@1 C@2;30:Dm@0 Bb@2 C@4;31:Dm@0 Bb@1 C@2;32:Dm@0 Bb@2 C@4;34:Dm@0 Bb@2 C@4;36:Dm@0 Bb@1 C@2;37:Dm@0 Bb@2 C@4;39:Dm@0 Bb@2 C@4;41:Dm@0 Bb@2 C@4;42:Dm@0 Bb@2 C@4" }] },
    "have-you-ever-seen-the-rain": { "s": "pdf", "p": [{ "i": 8274022, "n": 28, "w": 148, "l": "0:C@0;2:G@1 C@5;4:C@0;6:G@1 C@5;8:F@0 G@2 C@5 G4/B@6 Am@8 Am/G@9;9:F@0 G@2 C@5 G4/B@6 Am@8 Am/G@9;10:F@0 G@1 C@5;12:C@0;14:G@1 C@6;17:G@1 C@6;19:F@0 G@2 C@5 G4/B@6 Am@8 Am/G@9;20:F@0 G@2 C@5 G4/B@6 Am@8 Am/G@9;22:F@0 G@1 C@5;25:F@0 G@2 C@5 G4/B@6 Am@8 Am/G@9;26:F@0 G@2 C@5 G4/B@6 Am@8 Am/G@9;27:F@0 G@1 C@5 C@6", "x": [5, 24] }] },
    "helter-skelter": { "s": "apx", "p": [{ "i": 8037610, "n": 49, "w": 271, "l": "0:E@0;1:G@0;2:A@0;3:E@0;5:E@0;6:E7@0;7:G@0;8:A@0;10:A@0 E@1;11:A@0 E@1;14:E@0;15:E7@0;16:G@0;17:A@0;20:A@0 E@1;21:A@0 E@1;25:E@0;26:G@0;27:A@0;28:E@0;30:E@0;31:E7@0;32:G@0;33:A@0;36:A@0 E@1;37:A@0 E@1;40:A@0 E@1;45:A@0 E@1" }] },
    "heroes": { "s": "web", "p": [{ "i": 24979577, "n": 46, "w": 266, "l": "0:D@0 G@2;1:D@0 G@3;2:C@0 D@3;3:Am@0 Em@2 D@5;4:C@0 G@2 D@5;6:D@0 G@3;7:D@0 G@3;8:D@0 G@4;9:D@0 G@3;10:C@0 D@3;11:Am@0 Em@2 D@5;12:C@0 G@2 D@5;13:D@0;15:D@0 G@3;16:D@0 G@3;17:C@0 D@3;18:Am@0 Em@2 D@5;19:C@0 G@3 D@6;21:D@0 G@2;22:D@0 G@3;23:C@0 D@3;24:Am@0 Em@2 D@5;25:C@0 G@2 D@5;27:D@0 G@3;28:D@0 G@3;29:D@0 G@5;30:D@0 G@5;31:C@0 D@4;32:Am@0 Em@3 D@6;33:C@0 G@3 D@6;35:G@0 D@2;36:G@0 D@2;37:G@0;38:D@0;39:G@0;41:C@0 D@3;42:Am@0 Em@2 D@5;43:C@0 G@3 D@6;45:C@0 G@2 D@4" }] },
    "hey-joe": { "s": "apx", "p": [{ "i": 7801883, "n": 50, "w": 243, "l": "0:C@0 G@1;1:D@0 A@3 E@6;2:C@0 G@1;3:D@0 A@3 E@7;5:C@0 G@4;6:D@0 A@3 E@7;7:C@0 G@4;8:D@0 A@3 E@6;11:C@0 G@1;12:D@0 A@3 E@7;13:C@0 G@1;14:D@0 A@2 E@5;17:C@0 G@3;18:D@0 A@3 E@6;19:C@0 G@3;20:D@0 A@3 E@6;29:C@0 G@2;30:D@0 A@3 E@7;31:C@0 G@2;32:D@0 A@4 E@8;35:C@0 G@2;36:D@0 A@1 E@3;38:C@0 G@2;39:D@0 A@2 E@4;42:C@0 G@2;43:D@0 A@2 E@5;46:C@0 G@1;47:D@0 A@1 E@3;48:C@0 G@1;49:D@0 A@1 E@2" }] },
    "highway-star": { "s": "web", "p": [{ "i": 7609002, "n": 61, "w": 258, "l": "0:G5@0;1:Bb5@0 C5@2 Bb5@4;2:G5@0;3:Bb5@0 C5@2 Bb5@4;5:F5@0;6:D5@0;7:A5@0;10:C5@0 D5@5;11:C5@0 D5@2;12:C5@0 D5@1;13:F5@0 G5@1 A5@2;15:G5@0;16:Bb5@0 C5@2 Bb5@4;17:G5@0;18:Bb5@0 C5@2 Bb5@4;20:F5@0;21:D5@0;22:A5@0;25:C5@0 D5@4;26:C5@0 D5@2;27:C5@0 D5@2;28:F5@0 G5@1 A5@2;30:G5@0;31:Bb5@0 C5@2 Bb5@4;32:G5@0;33:Bb5@0 C5@2 Bb5@4;35:F5@0;36:D5@0;37:A5@0;40:C5@0 D5@5;41:C5@0 D5@2;42:C5@0 D5@2;43:F5@0 G5@1 A5@2;45:G5@0;46:Bb5@0 C5@2 Bb5@4;47:G5@0;48:Bb5@0 C5@2 Bb5@4;50:F5@0;51:D5@0;52:A5@0;55:C5@0 D5@5;56:C5@0 D5@2;57:C5@0 D5@2;58:F5@0 G5@1 A5@2;59:F5@0 G5@1 A5@2;60:F5@0 G5@1 A5@2" }] },
    "house-of-the-rising-sun": { "s": "pdf", "p": [{ "i": 8152416, "n": 29, "w": 155, "l": "0:Am@1 C@3 D@5 F@7;1:Am@1 C@3 E@4;2:Am@2 C@4 D@6 F@9;3:Am@1 E@3 Am@5 C@6 D@6 F@6;5:Am@1 C@2 D@4 F@5;6:Am@1 C@3 E@5;7:Am@1 C@2 D@4 F@5;8:Am@0 E@2 Am@3 C@4 D@4 F@4;10:Am@2 C@3 D@5 F@6;11:Am@2 C@3 E@5;12:Am@2 C@3 D@4 F@5;15:Am@1 C@2 D@4 F@5;16:Am@2 C@4 E@6;17:Am@0 C@2 D@4 F@6;18:Am@2 E@5 Am@6 C@7 D@7 F@7;20:Am@3 C@5 D@7 F@8;21:Am@1 C@3 E@5;22:Am@1 C@2 D@4 F@6;23:Am@1 E@3 Am@5 C@6 D@6 F@6;25:Am@2 C@4 D@6 F@8;26:Am@1 C@3 E@4;27:Am@2 C@4 D@6 F@9;28:Am@1 E@3 Am@5", "x": [13] }] },
    "knockin": { "s": "apx", "p": [{ "i": 7214911, "n": 19, "w": 99, "l": "0:G@0 D@2 Am@4;1:G@0 D@1 C@3;2:G@0 D@2 Am@4;3:G@0 D@2 C@4;5:G@0 D@2 Am@4;6:G@0 D@2 C@4;7:G@0 D@2 Am@4;8:G@0 D@2 C@4;10:G@0 D@2 Am@4;11:G@0 D@1 C@3;12:G@0 D@2 Am@4;13:G@0 D@2 C@4;15:G@0 D@2 Am@4;16:G@0 D@2 C@4;17:G@0 D@2 Am@4;18:G@0 D@2 C@4" }] },
    "la-matare": { "s": "web", "p": [{ "i": 8303215, "n": 54, "w": 204, "l": "0:Em@0 D@3;1:Bm@0 C@2;2:Em@0 D@3;3:Bm@0 C@3;5:G@0 D@2;6:Em@0 C@2;7:G@0 D@2;8:Em@0 C@2;10:Em@0 D@1;11:Bm@0 C@1;12:Em@0 D@1;13:Bm@0 C@1;15:Em@0 D@2;16:Bm@0 C@3;17:Em@0 D@3;18:Bm@0 C@2;20:G@0 D@3;21:Em@0 C@2;22:G@0 D@3;23:Em@0 C@2;25:Em@0 D@1;26:Bm@0 C@1;27:Em@0 D@1;28:Bm@0 C@1;30:Em@0 D@3;31:Bm@0 C@3;32:Em@0 D@4;33:Bm@0 C@5;35:G@0 D@3;36:Em@0 C@2;37:G@0 D@3;38:Em@0 C@2;40:Em@0 D@1;41:Bm@0 C@1;42:Em@0 D@1;43:Bm@0 C@1;45:G@0 D@1;46:Em@0 C@2;47:G@0 D@2;48:Em@0 C@2;50:Em@0 D@1;51:Bm@0 C@1;52:Em@0 D@1;53:Bm@0 C@1" }], "k": "Em" },
    "living-loving-maid": { "s": "web", "p": [{ "i": 3905172, "n": 38, "w": 204, "l": "0:A@0 G@3 A@6;1:G@0 A@1 D@3 A@4;2:A@0 G@2 A@5;3:G@0 A@1 D@3 A@4;5:D@0;6:A@0;7:D@0;8:E@0;10:A@0 G@1 A@3;11:G@0 A@1 D@3 A@4;12:A@0 G@3 A@6;13:G@0 A@1 D@3 A@4;15:D@0;16:A@0;17:D@0;18:E@0;20:A@0 G@3 A@6;21:G@0 A@1 D@3 A@4;22:A@0 G@3 A@6;23:G@0 A@1 D@3 A@4;25:A@0 G@2 A@4;26:G@0 A@1 D@3 A@4;27:A@0 G@3 A@6;28:G@0 A@1 D@3 A@4;30:D@0;31:A@0;32:D@0;33:E@0;35:A@0 G@1 A@2 D@3 A@4;36:A@0 G@1 A@2 D@3 A@4;37:A@0 G@1 A@2 D@3 A@4" }] },
    "oh-pretty-woman": { "s": "pdf", "p": [{ "i": 7218844, "n": 36, "w": 168, "l": "0:F#m@3;1:A@1 F#m@5;2:D@1;3:E@2;7:A@1 F#m@4;8:A@1 F#m@4;9:D@1;10:E@3;13:Dm@0 G@2;14:C@0 Am@2;15:Dm@0 G@2 C@6;16:Dm@0 G@2;17:C@0 Am@2;18:Dm@0 G@2 C@6 A@7;19:F#m@1 D@4 E@7;20:A@0 F#m@3 D@4 E@6;22:A@1 F#m@3;23:A@1 F#m@3;24:D@1;26:E@1;33:E@2;35:A@2", "x": [27] }] },
    "old-time-rock-and-roll": { "s": "apx", "p": [{ "i": 6289205, "n": 45, "w": 277, "l": "0:F#@0;1:B@0;2:C#@0;3:F#@0;5:F#@0;6:B@0;7:C#@0;8:F#@0;10:F#@0;11:B@0;12:C#@0;13:F#@0;15:F#@0;16:B@0;17:C#@0;18:F#@0;20:F#@0;21:B@0;22:C#@0;23:F#@0;25:F#@0;26:B@0;27:C#@0;28:F#@0;30:F#@0;31:B@0;32:C#@0;33:F#@0;35:F#@0;36:B@0;37:C#@0;38:F#@0;40:F#@0;41:B@0;42:C#@0;43:F#@0;44:F#@0" }] },
    "our-house": { "s": "web", "p": [{ "i": 33877889, "n": 68, "w": 338, "l": "0:C@0 Gm@2;1:Dm@0 Fm@6;2:C@0 Gm@3;3:Dm@0 Fm@5;5:D@0;6:Am@0 Em@2 Gm@4;7:D@0;8:Am@0 Em@2 Gm@4;10:C@0 Gm@3;11:Dm@0 Fm@4;12:C@0 Gm@2;13:Dm@0 Fm@5;15:D@0;16:Am@0 Em@2 Gm@4;17:D@0;18:Am@0 Em@2 Gm@4;19:B@0;20:F#m@0 C#m@2 Em@4;21:B@0;22:F#m@0 C#m@3 Em@6;24:C@0 Gm@3;25:Dm@0 Fm@6;26:C@0 Gm@4;27:Dm@0 Fm@5;29:D@0;30:Am@0 Em@2 Gm@4;31:D@0;32:Am@0 Em@2 Gm@4;34:C@0;35:Gm@0;36:Dm@0 Fm@2;37:C@0;38:Gm@0;39:Dm@0 Fm@1;41:C@0 Gm@2;42:Dm@0 Fm@6;43:C@0 Gm@2;44:Dm@0 Fm@5;46:D@0;47:Am@0 Em@2 Gm@4;48:D@0;49:Am@0 Em@2 Gm@4;50:D@0;51:Am@0 Em@2 Gm@4;52:D@0;53:Am@0 Em@2 Gm@4;55:B@0;56:F#m@0 C#m@2 Em@4;57:B@0;58:F#m@0 C#m@2 Em@4;59:C@0 Gm@1;60:Dm@0 Fm@3;61:C@0 Gm@1;62:Dm@0 Fm@3;64:D@0;65:Am@0 Em@2 Gm@4;66:D@0;67:Am@0 Em@2 Gm@4" }] },
    "proud-mary": { "s": "apx", "p": [{ "i": 7297253, "n": 27, "w": 170, "l": "0:D@0;4:A@0;5:Bm@0;6:D@0;7:D@0;11:A@0;12:Bm@0;13:D@0;17:D@0;21:A@0;22:Bm@0;23:D@0" }] },
    "roadhouse-blues": { "s": "web", "p": [{ "i": 42124748, "n": 45, "w": 213, "l": "0:E7@0;2:E7@0;8:E7@0;13:A7@0;14:E7@0 A7@2;15:E7@0 A7@2;16:B7@0 C7@1 B7@3 E7@4;18:E7@0;20:E7@0;32:E7@0;37:E7@0;41:A7@0;42:E7@0 A7@2;43:E7@0 A7@2;44:B7@0 C7@1 B7@3 E7@4" }] },
    "rock-and-roll": { "s": "apx", "p": [{ "i": 8041329, "n": 33, "w": 202, "l": "0:A@0;2:D@0;3:A@0;5:E@0;6:D@0 A@4;9:A@0;11:D@0;12:A@0;15:E@0;16:D@0 A@4;18:A@0;20:D@0;21:A@0;24:E@0;25:D@0 A@4;31:E@0;32:D@0 A@4" }] },
    "seven-nation-army": { "s": "web", "p": [{ "i": 7020350, "n": 35, "w": 183, "l": "0:E5@0 G5@1 D5@2 C5@3 B5@4;1:E5@0 G5@1 D5@3 C5@4 B5@6;2:E5@0 G5@1 D5@2 C5@3 B5@4;3:E5@0 G5@1 D5@2 C5@4 B5@5;5:E5@0 G5@1 D5@2 C5@4 B5@5;6:E5@0 G5@1 D5@2 C5@3 B5@4;7:E5@0 G5@1 D5@2 C5@3 B5@4;8:E5@0 G5@1 D5@2 C5@3 B5@3;10:G5@0 A5@5;12:E5@0 G5@1 D5@2 C5@3 B5@4;13:E5@0 G5@1 D5@3 C5@4 B5@6;14:E5@0 G5@1 D5@2 C5@3 B5@4;15:E5@0 G5@2 D5@4 C5@6 B5@8;17:E5@0 G5@1 D5@3 C5@5 B5@7;18:E5@0 G5@1 D5@2 C5@3 B5@4;19:E5@0 G5@1 D5@3 C5@4 B5@6;20:E5@0 G5@1 D5@2 C5@3 B5@4;22:G5@0 A5@5;24:E5@0 G5@1 D5@2 C5@3 B5@4;25:E5@0 G5@1 D5@2 C5@3 B5@4;26:E5@0 G5@1 D5@2 C5@3 B5@4;27:E5@0 G5@1 D5@3 C5@4 B5@6;29:E5@0 G5@1 D5@2 C5@3 B5@4;30:E5@0 G5@1 D5@2 C5@4 B5@5;31:E5@0 G5@1 D5@3 C5@4 B5@6;32:E5@0 G5@1 D5@2 C5@3 B5@4;34:G5@0 A5@6" }], "k": "E" },
    "simple-man": { "s": "web", "p": [{ "i": 7704311, "n": 41, "w": 262, "l": "0:C@0 G@2 Am@4;1:C@0 G@2 Am@4;2:C@0 G@2 Am@4;3:C@0 G@4;4:Am@0;7:C@0 G@2 Am@5;8:C@0 G@2 Am@4;9:C@0 G@3 Am@6;10:C@0 G@3 Am@6;12:C5@0 G5@2 A5@4;13:C5@0 G5@2 A5@4;14:C5@0 G5@2 A5@4;15:C5@0 G5@3 A5@7;17:C@0 G@2 Am@5;18:C@0 G@2 Am@5;19:C@0 G@3 Am@6;20:C@0 G@4 Am@8;22:C5@0 G5@2 A5@4;23:C5@0 G5@2 A5@4;24:C5@0 G5@2 A5@4;25:C5@0 G5@3 A5@7;28:C@0 G@2 Am@4;29:C@0 G@2 Am@4;30:C@0 G@3 Am@6;31:C@0 G@4 Am@8;33:C5@0 G5@2 A5@4;34:C5@0 G5@2 A5@4;35:C5@0 G5@2 A5@4;36:C5@0 G5@3 A5@7;38:C5@0 G5@2 A5@5;39:C5@0 G5@2 A5@4;40:C5@0 G5@2 A5@4" }] },
    "simply-irresistible": { "s": "web", "p": [{ "i": 7079456, "n": 73, "w": 283, "l": "0:E@0 A@2;1:E@0 A@3;2:E@0 A@3;3:E@0 A@2;5:B@0;7:A@0;8:G@0;9:B@0;10:A@0 G@2;12:E@0 A@1;13:E@0 A@1;15:E@0 A@3;16:E@0 A@1;17:E@0 A@2;18:E@0 A@2;20:B@0;22:A@0;23:G@0;24:B@0;25:A@0 G@2;27:E@0 A@1;28:E@0 A@1;29:E@0 A@1;32:E@0 A@1;35:E@0 A@1;36:E@0 A@2;37:B@0 A@4;38:B@0 A@1;39:B@0 A@2;40:B@0;41:A@0 G@2;43:E@0 A@1;46:E@0 A@1;49:E@0 A@2;50:E@0 A@2;51:E@0 A@2;52:E@0 A@3;54:B@0;56:A@0;57:G@0;58:B@0;59:A@0 G@2;61:E@0 A@1;64:E@0 A@1;66:E@0 A@1;69:E@0 A@1;72:E@0 A@1" }], "k": "E" },
    "summer-of-69": { "s": "web", "p": [{ "i": 7463437, "n": 53, "w": 274, "l": "0:D5@0;1:A5@0;2:D5@0;3:A5@0;5:D5@0;6:A5@0;7:D5@0;8:A5@0;10:Bm@0 A@3;11:D@0 G@3;12:Bm@0 A@3;13:D@0 G@3;14:Bm@0 A@2 D@4 A@6;16:D5@0;17:A5@0;18:D5@0;19:A5@0;21:Bm@0 A@2;22:D@0 G@3;23:Bm@0 A@3;24:D@0 G@4;25:Bm@0 A@2 D@4 A@6;27:D@0 A@3;29:F@0 Bb@2;30:C@0;31:Bb@0;32:F@0 Bb@2 C@4;36:D5@0;37:A5@0;38:D5@0;39:A5@0;41:Bm@0 A@2;42:D@0 G@3;43:Bm@0 A@3;44:D@0 G@4;45:Bm@0 A@2 D@4 A@6;47:D@0 A@3;48:D@0 A@4;49:D@0 A@4;51:D@0 A@4" }] },
    "sunday-bloody-sunday": { "s": "apx", "p": [{ "i": 7790766, "n": 57, "w": 253, "l": "0:Bbm@0 Db@2 Gb@4;1:Bbm@0 Db@3 Gb@7;3:Db@0 Ebm@4;4:Db@0 Ebm@2;6:Bbm@0;7:Db@0;8:Gb@0;10:Bbm@0 Db@1 Gb@3;11:Bbm@0 Db@2 Gb@4;12:Bbm@0 Db@2 Gb@4;13:Bbm@0 Db@4 Gb@8;15:Bbm@0 Db@1 Gb@2;16:Bbm@0 Db@1 Gb@2;17:Bbm@0 Db@1 Gb@2;18:Bbm@0 Db@1 Gb@2;21:Bbm@0 Db@1 Gb@3;22:Bbm@0 Db@3 Gb@6;23:Bbm@0 Db@2 Gb@4;24:Bbm@0 Db@2 Gb@4;26:Bbm@0 Db@1 Gb@2;27:Bbm@0 Db@1 Gb@2;29:Db@0 Ebm@4;30:Db@0 Ebm@2;32:Bbm@0 Db@2 Gb@5;33:Bbm@0 Db@1 Gb@3;34:Bbm@0 Db@1 Gb@3;37:Bbm@0 Db@2 Gb@4;38:Bbm@0 Db@1 Gb@2;39:Bbm@0 Db@1 Gb@3;40:Bbm@0 Db@2 Gb@5;41:Bbm@0 Db@2 Gb@5;43:Bbm@0 Db@1 Gb@2;44:Bbm@0 Db@1 Gb@2;45:Bbm@0 Db@1 Gb@2;46:Bbm@0 Db@1 Gb@2;48:Bbm@0 Db@2 Gb@4;49:Bbm@0 Db@2 Gb@4;50:Bbm@0 Db@2 Gb@5;51:Bbm@0 Db@3 Gb@7;53:Bbm@0 Db@2 Gb@5;54:Bbm@0 Db@3 Gb@6;55:Bbm@0 Db@1 Gb@3;56:Bbm@0 Db@1 Gb@2" }] },
    "sunshine-of-your-love": { "s": "pdf", "p": [{ "i": 8153235, "n": 34, "w": 175, "l": "0:D@0 C@2 D@3;1:D@1 C@3 D@4;2:D@1 C@3 D@4;3:D@0 C@2 D@3;4:G@1 F@3 G@4;5:G@1 F@3 G@4;7:A@0 C@2 G@4 A@5;8:C@3 G@4;9:A@0 C@2 G@4 A@5 D@6 C@6 D@6;11:D@1 C@3 D@4;12:D@1 C@2 D@3;13:D@2 C@4 D@5;14:D@2 C@3 D@4;15:G@1 F@3 G@4;16:G@1 F@3 G@4 D@10 C@10 D@10;18:A@0 C@2 G@4 A@5;19:C@3 G@4;20:A@0 C@2 G@4 A@5 D@6 C@6 D@6;22:D@1 C@3 D@4;23:D@1 C@2 D@3;24:D@2 C@4 D@5;25:D@2 C@3 D@4;26:G@1 F@3 G@4;27:G@1 F@3 G@4 D@10 C@10 D@10;29:A@0 C@2 G@4 A@5;30:A@0 C@2 G@4 A@5;31:A@0 C@2 G@4 A@5;32:C@3 G@4;33:A@0 C@2 G@4 A@5 D@6 C@6 D@6" }] },
    "sympathy": { "s": "apx", "p": [{ "i": 30693829, "n": 116, "w": 525, "l": "0:E@0;3:E@0;4:D@0 A@2 E@4;5:E@0;6:D@0 A@2 E@4;8:E@0;9:D@0 A@2 E@4;10:E@0;11:D@0 A@2 E@4;13:B@0;14:E@0;15:B@0;16:A@0 E@3;18:E@0;19:D@0 A@3 E@6;20:E@0;21:D@0 A@1 E@2;23:E@0;24:D@0;25:A@0 E@2;27:B@0;28:E@0;29:B@0;30:A@0 E@4;32:E@0;33:D@0 A@2 E@4;34:E@0;35:D@0 A@2 E@4;37:E@0;38:D@0 A@1 E@3;39:E@0;40:D@0 A@2 E@4;42:E@0;43:D@0 A@3 E@6;44:E@0;45:D@0 A@3 E@6;47:B@0;48:E@0;49:B@0;50:A@0 E@5;53:E@0;54:D@0;55:A@0;56:E@0;58:E@0;59:D@0;60:A@0;61:E@0;64:B@0;65:E@0;66:B@0;67:A@0 E@5;69:E@0;70:D@0 A@2 E@4;71:E@0;72:D@0 A@3 E@6;74:E@0;75:D@0 A@2 E@5;76:E@0;77:D@0 A@3 E@7;79:B@0;80:E@0;81:B@0;82:A@0 E@5;85:E@0;86:D@0;87:A@0;88:E@0;90:E@0;91:D@0;92:A@0;93:E@0;95:E@0;96:D@0;97:A@0;98:E@0;100:E@0;101:D@0;102:A@0;103:E@0;105:E@0;106:D@0;107:A@0;108:E@0;110:E@0;111:D@0;112:A@0;113:E@0;114:E@0" }] },
    "the-chain": { "s": "apx", "p": [{ "i": 7021432, "n": 40, "w": 247, "l": "0:Em@0 A@2;1:D@0 C@1 Em@2;2:A@0;3:D@0 C@2 Em@4;5:Am@0;6:C@0 Em@3;7:Am@0;8:C@0 Em@5;9:Am@0;10:C@0 Em@3;11:Am@0;12:C@0 Em@5;14:Em@0 A@2;15:D@0 C@1 Em@2;16:A@0;17:D@0 C@2 Em@4;18:A@0;19:D@0 C@2 Em@4;21:Am@0;22:C@0 Em@3;23:Am@0;24:C@0 Em@5;25:Am@0;26:C@0 Em@3;27:Am@0;28:C@0 Em@5;30:Am@0;31:C@0 Em@3;32:Am@0;33:C@0 Em@5;35:Am@0 C@2 Em@5;36:Am@0 C@2 Em@5;37:Am@0 C@2 Em@5;38:Am@0 C@2 Em@5;39:Am@0 C@2 Em@5" }] },
    "town-called-malice": { "s": "pdf", "p": [{ "i": 8151395, "n": 67, "w": 271, "l": "0:F#m@2;1:Em@5;2:F#m@2;3:Em@4;4:G@2;5:F#m@2;6:A@3;8:D@3;10:F#m@0;11:Em@3;12:F#m@3;13:Em@3;14:G@0;15:F#m@0;16:A@2;18:D@5;27:G@0;28:F#m@0;29:A@1;31:D@5;35:Db@1;36:Bm@1;37:Dbm@1 Bm@5;38:A@3;41:D@5;47:F#m@0;48:Em@0;49:F#m@0;50:Em@0;51:G@1;52:F#m@0;53:A@3;56:D@4;62:D@5;66:D@5", "x": [20, 22, 23, 24, 25, 33, 40, 43, 45, 54, 58, 60] }] },
    "while-my-guitar": { "s": "pdf", "p": [{ "i": 7952030, "n": 27, "w": 144, "l": "0:Dm@1 Dm/C@4 Dm/B@7 Bb@10;1:Dm@0 C9@2 G@4 A@5;2:Dm@1 Dm/C@4 Dm/B@7 Bb@10;3:Dm@0 C9@2 F@4 A@5;5:D@0 F#m@3 Bm@4 F#m@5;6:Em@0 A@4;7:D@0 F#m@3 Bm@4 F#m@5;8:Em@0 A@4;10:Dm@0 Dm/C@4 Dm/B@7 Bb@9;11:Dm@0 C9@2 G@4 A@5;12:Dm@1 Dm/C@2 Dm/B@5 Bb@7;13:Dm@0 C9@2 F@4 A@5;15:D@0 F#m@3 Bm@4 F#m@6;16:Em@0 A@3;17:D@0 F#m@3 Bm@4 F#m@6;18:Em@0 A@3;20:Dm@1 Dm/C@7;21:Dm@0 C9@2 G@4 A@5;22:Bb@5;23:Dm@0 C9@2 F@4 A@5", "x": [25, 26] }] },
    "whole-lotta-love": { "s": "apx", "p": [{ "i": 7206511, "n": 67, "w": 223, "l": "0:E@0;5:E@0;10:E@0 D@1 A@2 E@3;11:E@0 D@1 A@2 E@3;12:E@0 D@1 A@2 E@3;13:E@0 D@1 A@2 E@3;15:E@0;20:E@0;25:E@0 D@1 A@2 E@3;26:E@0 D@1 A@2 E@3;27:E@0 D@1 A@2 E@3;28:E@0 D@1 A@2 E@3;30:E@0;35:E@0;42:E@0 D@1 A@2 E@3;43:E@0 D@1 A@2 E@3;44:E@0 D@1 A@2 E@3;45:E@0 D@1 A@2 E@3;47:E@0;55:E@0;62:E@0" }] },
    "with-a-little-help": { "s": "web", "p": [{ "i": 7679168, "n": 79, "w": 491, "l": "0:E@0 B@3 F#m@6;1:F#m@0 B7@3 E@6;2:E@0 B@3 F#m@6;3:F#m@0 B7@3 E@6;6:D@0 A@2 E@5;8:D@0 A@2 E@5;10:D@0 A@2 E@5;13:E@0 B@3 F#m@6;14:F#m@0 B7@2 E@4;16:E@0 B@3 F#m@6;17:F#m@0 B7@2 E@5;20:D@0 A@2 E@5;22:D@0 A@3 E@6;24:D@0 A@2 E@5;27:C#m7@0 F#7@2;28:E@0 D@1 A@3;29:C#m7@0 F#7@2;30:E@0;31:D@0 A@3;34:D@0 A@2 E@5;36:D@0 A@2 E@5;38:D@0 A@2 E@5;41:E@0 B@3 F#m@6;42:F#m@0 B7@2 E@5;43:E@0 B@3 F#m@6;44:F#m@0 B7@3 E@6;46:D@0 A@2 E@5;48:D@0 A@2 E@5;50:D@0 A@2 E@5;53:C#m7@0 F#7@2;54:E@0 D@1 A@2;55:C#m7@0 F#7@2;56:E@0;57:D@0 A@3;61:D@0 A@2 E@5;63:D@0 A@2 E@5;65:D@0 A@2 E@5;67:D@0 A@2 E@5;70:D@0 A@2 E@5;72:D@0 A@2 E@5;74:D@0 A@2 E@4;75:D@0 A@2 E@4;76:D@0 A@2 E@4;77:D@0 A@1 E@3;78:D@0 A@3 E@6" }] }
  };
  const LC_COL = ["#64d2ff", "#9aa7ff", "#6ff08a", "#c4f542", "#f0b890", "#ffe14d", "#5ff0e0", "#ff6b7a", "#ff8fe0", "#b794ff", "#ff9d42", "#d8d8d8"];
  const LC_SRC = { pdf: "Acordes colocados desde vuestro PDF.", web: "Acordes sacados l\xEDnea a l\xEDnea de una hoja publicada; la palabra exacta es aproximada.", apx: "Acordes estimados: revisadlos en el ensayo.", local: "Letra y acordes importados por la banda." };
  const lcMin = (p) => /^m(?!aj)/.test(p.q);
  const LY_API = "https://lrclib.net/api/search", LY_KEY = "primates.lyr";
  let LY = {};
  try {
    LY = JSON.parse(localStorage.getItem(LY_KEY)) || {};
  } catch (e) {
    LY = {};
  }
  const lySave = () => {
    try {
      localStorage.setItem(LY_KEY, JSON.stringify(LY));
    } catch (e) {
    }
  };
  const lyN = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/\([^)]*\)|\[[^\]]*\]/g, " ").replace(/['’‘`"“”]/g, "").replace(/&/g, " and ").replace(/[^a-z0-9]+/g, " ").replace(/^ ?the /, "").trim();
  const lyClean = (s) => String(s || "").replace(/\([^)]*\)/g, " ").replace(/["“”]/g, "").replace(/[’‘]/g, "'").replace(/\s+/g, " ").trim();
  const lySig = (sg) => lyN(sg.title) + "|" + lyN(sg.artist);
  const lyWait = (ms) => new Promise((ok) => setTimeout(ok, ms));
  async function lyAsk(params, left = 2, url) {
    const ac = typeof AbortController === "function" ? new AbortController() : null, tm = setTimeout(() => ac && ac.abort(), 12e3);
    try {
      const r = await fetch(url || LY_API + "?" + new URLSearchParams(params), { referrerPolicy: "no-referrer", credentials: "omit", signal: ac ? ac.signal : void 0 });
      if ((r.status === 429 || r.status === 503) && left > 0) {
        clearTimeout(tm);
        await lyWait(Math.min(10, Math.max(2, +r.headers.get("retry-after") || 0)) * 1e3);
        return lyAsk(params, left - 1, url);
      }
      if (url && r.status === 404) return [];
      if (!r.ok) throw new Error("http " + r.status);
      const j = await r.json();
      return Array.isArray(j) ? j : url ? [j] : [];
    } finally {
      clearTimeout(tm);
    }
  }
  async function lyById(id) {
    const j = await lyAsk(null, 2, "https://lrclib.net/api/get/" + id);
    const r = j[0];
    return r && r.plainLyrics ? { i: r.id, t: r.plainLyrics.trim(), v: [r.trackName, r.artistName, r.albumName].filter(Boolean).join(" \xB7 "), of: 2 } : null;
  }
  async function lyFind(title, artist, n, skip) {
    const t = lyClean(title), a = lyClean(artist);
    let c = lyPick2(await lyAsk({ track_name: t, artist_name: a }), t, a);
    if (!c.length) c = lyPick2(await lyAsk({ q: t + " " + a.split(/ & | y /)[0] }), t, a);
    if (skip) {
      c = c.filter((r3) => r3.id !== skip.i && lyN(r3.plainLyrics).slice(0, 400) !== lyN(skip.t).slice(0, 400));
      if (!c.length) return null;
      const r2 = c[(n - 1) % c.length];
      return { i: r2.id, t: r2.plainLyrics.trim(), v: [r2.trackName, r2.artistName, r2.albumName].filter(Boolean).join(" \xB7 "), of: c.length + 1 };
    }
    if (!c.length) return null;
    const r = c[n % c.length];
    return { i: r.id, t: r.plainLyrics.trim(), v: [r.trackName, r.artistName, r.albumName].filter(Boolean).join(" \xB7 "), of: c.length };
  }
  async function lyGet(sg, n) {
    n = n || 0;
    const parts = sg.title.split(" / "), got = [];
    let alt = !LA[sg.id];
    for (let k = 0; k < parts.length; k++) {
      const la = LA[sg.id] && LA[sg.id].p[k];
      let g = null;
      if (la) g = await lyById(la.i);
      if (!g) {
        g = await lyFind(parts[k], sg.artist, n);
        alt = true;
      } else if (n) {
        const o = await lyFind(parts[k], sg.artist, n, g);
        if (o) {
          g = o;
          alt = true;
        }
      }
      if (g) got.push(__spreadProps(__spreadValues({}, g), { k, h: parts.length > 1 ? parts[k].toUpperCase() : "" }));
    }
    if (!got.length) return null;
    if (n && !alt) {
      toast2("LRCLIB no tiene otra versi\xF3n de esta letra");
      const o = LY[sg.id];
      if (o) {
        o.of = 1;
        lySave();
        return o;
      }
      n = 0;
    }
    return LY[sg.id] = { f: 2, s: lySig(sg), n, p: got.map((g) => ({ k: g.k, h: g.h, t: g.t })), v: got.map((g) => g.v).join(" + "), of: Math.max(...got.map((g) => g.of)), miss: got.length < parts.length ? 1 : 0 }, lySave(), LY[sg.id];
  }
  const lyHave = (sg) => {
    const c = LY[sg.id];
    return c && c.f === 2 && c.s === lySig(sg) ? c : null;
  };
  let lyPre = false;
  async function lyPrefetch() {
    if (lyPre) return;
    lyPre = true;
    for (const id of stageList2()) {
      const sg = song(id);
      if (!sg || lyLocal2(sg) || lyHave(sg)) continue;
      await lyWait(1200);
      try {
        await lyGet(sg);
      } catch (e) {
        lyPre = false;
        return;
      }
    }
  }
  const lyPlain = (t) => t.split("\n").map((l) => l.trim() ? "<p>".concat(esc(l), "</p>") : '<p class="gap"></p>').join("");
  const lyBody = (html, foot, leg = "") => "".concat(leg, '<div class="ly" style="--fs:').concat(S.prefs.fs + 10, 'px">').concat(html, '</div><div class="ly-ft">').concat(foot, "</div>");
  const lyMsg = (h, again) => {
    const sg = song(stId);
    $("#stBody").innerHTML = '<div class="ly-ft" style="font-size:20px"><p>'.concat(h, '</p><div class="row">').concat(again ? '<button class="btn" id="lyRe">Reintentar</button>' : "", '<a class="btn" href="https://www.musixmatch.com/search?query=').concat(encodeURIComponent(sg.artist + " " + sg.title), '" target="_blank" rel="noopener noreferrer">Buscar en Musixmatch \u2197</a></div></div>');
    const b = $("#lyRe");
    if (b) b.onclick = () => lyDraw(sg);
  };
  async function lyDraw(sg, n) {
    const mine = n == null && lyLocal2(sg);
    if (mine) {
      const a = lcFromPro2(S.local[sg.id]), r = a && lcRender2(sg, [a]);
      $("#stBody").innerHTML = r ? lyBody(r.html, "<p>".concat(r.note, "</p>"), r.leg) : lyBody(lyPlain(mine), "<p>Letra importada por la banda.</p>");
      return;
    }
    let c = n == null ? lyHave(sg) : null;
    if (!c) {
      $("#stBody").innerHTML = '<div class="ly-ft" style="font-size:20px" role="status"><p>Buscando la letra\u2026</p></div>';
      const here = () => stId === sg.id && S.prefs.stLy && $("#stage").classList.contains("on");
      try {
        c = await lyGet(sg, n);
      } catch (e) {
        if (here()) lyMsg(navigator.onLine === false ? "Sin conexi\xF3n, y esta letra a\xFAn no est\xE1 guardada en este dispositivo." : "No se ha podido conectar con LRCLIB.", true);
        return;
      }
      if (!here()) return;
      if (!c) return lyMsg("LRCLIB no tiene la letra de este tema. Puedes importarla desde su ficha, en la pesta\xF1a Letra.");
    }
    const [h, leg, note] = lyHtml2(sg, c);
    $("#stBody").innerHTML = lyBody(h, "<p>".concat(note, "</p><p>Letra de LRCLIB, escrita por usuarios: puede tener errores. Versi\xF3n: ").concat(esc(c.v), ".").concat(c.miss ? " Falta una parte del popurr\xED." : "", "</p>").concat(c.of > 1 ? '<button class="btn" id="lyAlt">Probar otra versi\xF3n</button>' : ""), leg);
    $("#stBody").scrollTop = 0;
    const b = $("#lyAlt");
    if (b) b.onclick = () => {
      stopScroll2();
      lyDraw(sg, (c.n + 1) % c.of);
    };
    lyPrefetch();
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-ly]");
    if (b && song(b.dataset.ly)) lyOpen2(b.dataset.ly);
  });
  if (!S.prefs.wE) {
    S.prefs.wE = 1;
    if (S.view.tr) delete S.view.tr["with-a-little-help"];
    save();
  }
  if (!S.prefs.ly1) {
    S.prefs.ly1 = 1;
    S.view.ftab = {};
    save();
  }
  $("#stLy").onclick = () => {
    S.prefs.stLy = !S.prefs.stLy;
    save();
    stopScroll2();
    drawStage2();
  };
  let ofRun = false, ofDone = 0, ofTot = 0;
  const ofReady = (sg) => !!(lyLocal2(sg) || lyHave(sg) || LY[sg.id] && LY[sg.id].none === lySig(sg));
  async function ofGo() {
    if (ofRun) return;
    if (navigator.onLine === false) {
      ofPaint2("Sin conexi\xF3n: prep\xE1ralo cuando tengas cobertura (wifi o datos).");
      return;
    }
    ofRun = true;
    lyPre = true;
    const l = S.setlist.map(song).filter(Boolean);
    ofTot = l.length;
    ofDone = 0;
    let fail = 0;
    const b = $("#ofGo");
    if (b) b.disabled = true;
    ofSw2(true);
    for (const sg of l) {
      if (!ofReady(sg)) {
        try {
          const c = await lyGet(sg);
          if (!c) {
            LY[sg.id] = { none: lySig(sg) };
            lySave();
          }
        } catch (e) {
          fail++;
        }
        await lyWait(1200);
      }
      ofDone++;
      ofPaint2("Guardando ".concat(ofDone, "/").concat(ofTot, "\u2026"));
    }
    ofRun = false;
    lyPre = false;
    const x = $("#ofGo");
    if (x) x.disabled = false;
    ofPaint2(fail ? "Faltan ".concat(fail, " temas por guardar: vuelve a pulsar con mejor conexi\xF3n.") : "Listo para tocar sin cobertura en este dispositivo (".concat(ofTot, " temas)."));
  }
  document.addEventListener("click", (e) => {
    if (e.target.closest && e.target.closest("#ofGo")) ofGo();
  });
  (() => {
    const st = $("#stage"), bd = $("#stBody");
    if (!st || !bd) return;
    let y = 0;
    bd.addEventListener("scroll", () => {
      const n = bd.scrollTop;
      if (n > y + 12 && n > 80) st.classList.add("st-min");
      else if (n < y - 12 || n < 40) st.classList.remove("st-min");
      y = n;
    }, { passive: true });
    $("#stTtl").addEventListener("click", () => st.classList.remove("st-min"));
    const sc = $("#stScroll");
    if (sc) new MutationObserver(() => st.classList.toggle("st-play", /❚/.test(sc.textContent))).observe(sc, { childList: true, characterData: true, subtree: true });
  })();
  route2();
  window.__jungleOk = 1;
  ofSw2();
}
