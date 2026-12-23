#!/usr/bin/env node
/* ══════════════════════════════════════════════════════════════════════════
   tools/kontrast.js — tmavý režim: čitateľnosť písma a zabudnuté biele plochy (headless Chrome, bez knižníc)

   Zdieľaný súbor všetkých kníh (KNIHY-CORE) – v knihe ho nemeň. Vznikol s tmavým režimom 20. 12. 2026.

   Build (tools/tmavy.js) overí paletu a štýly; čo sa na stránke naozaj stretne (písmo schémy na farebnej ploche, farba
   v glosári, okno z JavaScriptu), vidí až prehliadač. Stránka sa odfotí bez písma, takže podklad každého slova sa
   zmeria zo skutočných bodov, a porovná sa s farbou písma – vo svetlom aj tmavom režime.
   Chyba:
     • písmo, ktoré má v tmavom kontrast pod 4,5 : 1 (veľké pod 3 : 1) a vo svetlom ho má lepší
     • svetlá plocha v tmavom režime (biele pozadie, biely tvar v schéme), ktorá nie je fotografia
     • čiara alebo tvar schémy, ktoré vo svetlom vidno (aspoň 3 : 1 voči stránke) a v tmavom splynú s podkladom (pod 1,5 : 1)
   Okrem textu kapitoly skúša aj okná (nastavenia, hľadanie, vysvetlivka, AI asistent, náhľad kapitoly, lupa, horná lišta
   a spodný pás) a samotné prepínanie: tlač ostáva svetlá, „Systém“ sleduje zariadenie, čítačka sa mení s hlavnou stránkou.

     node tools/kontrast.js                všetky kapitoly + hlavná stránka + okná
     node tools/kontrast.js 09 12          len vybrané kapitoly (bez hlavnej stránky; okná na prvej z nich)
     node tools/kontrast.js 09 --text      len text a schémy kapitoly, bez okien a prepínania (tools/kontrola.js)
     node tools/kontrast.js --rychlo       hlavná stránka, prvá kapitola so schémou, okná a prepínanie (sync.js po zmene štýlov)
     node tools/kontrast.js 09 --foto dir  uloží aj snímky okien v tmavom režime
   Kód 0 = ok · 1 = chyba · 2 = nedala sa spustiť (chýba Chrome).
   ══════════════════════════════════════════════════════════════════════════ */
"use strict";
const fs = require("fs");
const os = require("os");
const path = require("path");
const cp = require("child_process");
const zlib = require("zlib");

const ROOT = path.resolve(__dirname, "..");
const argv = process.argv.slice(2);
const FOTO = argv.includes("--foto") ? argv[argv.indexOf("--foto") + 1] : null;
const LEN_TEXT = argv.includes("--text"), RYCHLO = argv.includes("--rychlo");
const vyber = argv.filter((a, i) => !a.startsWith("--") && argv[i - 1] !== "--foto").map((a) => (/^\d$/.test(a) ? "0" + a : a));
const CHROME = ["C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "/usr/bin/google-chrome", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"].find(fs.existsSync);
if (!CHROME) { console.log("kontrast: Chrome sa nenašiel – kontrola neprebehla"); process.exit(2); }
const W = 1400, H = 900;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/* PNG → { w, h, at(x, y) → [r, g, b] } */
function png(buf) {
  let p = 8, w = 0, h = 0, ct = 0; const dat = [];
  while (p < buf.length) {
    const n = buf.readUInt32BE(p), t = buf.toString("latin1", p + 4, p + 8);
    if (t === "IHDR") { w = buf.readUInt32BE(p + 8); h = buf.readUInt32BE(p + 12); ct = buf[p + 17]; }
    else if (t === "IDAT") dat.push(buf.subarray(p + 8, p + 8 + n));
    p += 12 + n;
  }
  const bpp = ct === 6 ? 4 : 3, raw = zlib.inflateSync(Buffer.concat(dat)), st = w * bpp, out = Buffer.alloc(st * h);
  for (let y = 0; y < h; y++) {
    const f = raw[y * (st + 1)], o = y * st, i0 = y * (st + 1) + 1;
    for (let x = 0; x < st; x++) {
      const a = x >= bpp ? out[o + x - bpp] : 0, b = y ? out[o + x - st] : 0, c = x >= bpp && y ? out[o + x - st - bpp] : 0;
      let v = raw[i0 + x];
      if (f === 1) v += a; else if (f === 2) v += b; else if (f === 3) v += (a + b) >> 1;
      else if (f === 4) { const q = a + b - c, pa = Math.abs(q - a), pb = Math.abs(q - b), pc = Math.abs(q - c); v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c; }
      out[o + x] = v & 255;
    }
  }
  return { w, h, at: (x, y) => { const i = Math.min(h - 1, Math.max(0, y)) * st + Math.min(w - 1, Math.max(0, x)) * bpp; return [out[i], out[i + 1], out[i + 2]]; } };
}
const lin = (x) => { x /= 255; return x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); };
const lum = (c) => 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]);
const pomer = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const hex = (c) => "#" + c.map((x) => Math.round(x).toString(16).padStart(2, "0")).join("");

/* beží na stránke: texty (obdĺžnik, farba, veľkosť) a svetlé plochy v koreni `sel` */
function zber(sel) {
  const root = document.querySelector(sel);
  if (!root) return null;
  const cv = document.createElement("canvas"); cv.width = cv.height = 1;
  const cx = cv.getContext("2d", { willReadFrequently: true }), cache = {};
  const rgba = (c) => cache[c] || (cache[c] = (() => { cx.clearRect(0, 0, 1, 1); cx.fillStyle = "#000"; cx.fillStyle = c; cx.fillRect(0, 0, 1, 1); const d = cx.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; })());
  const PLAVA = ".pf-tip,.pfai,.pf-set,.pf-search,.pk,.pf-lightbox,.site-header,.pf-dock,.pf-tlac,.app-install-tip";
  const pevne = getComputedStyle(root).position === "fixed" || !!root.closest(PLAVA);
  const sx = pevne ? 0 : scrollX, sy = pevne ? 0 : scrollY;
  const inf = new Map();
  const info = (el) => {
    if (inf.has(el)) return inf.get(el);
    const p = el.parentElement ? info(el.parentElement) : { op: 1, flt: false, vid: true };
    const cs = getComputedStyle(el);
    const r = { op: p.op * (+cs.opacity), flt: p.flt || /invert/.test(cs.filter), vid: p.vid && cs.display !== "none", cs };
    inf.set(el, r); return r;
  };
  const kde = (el) => { const a = []; for (let e = el; e && e !== document.body && a.length < 3; e = e.parentElement) { const c = typeof e.className === "string" ? e.className : (e.className && e.className.baseVal) || ""; a.unshift(e.tagName.toLowerCase() + (e.id ? "#" + e.id : "") + (c ? "." + c.trim().split(/\s+/).slice(0, 2).join(".") : "")); } return a.join(" > "); };
  const texty = [], plochy = [];
  const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let n, i = 0;
  while ((n = tw.nextNode())) {
    const t = n.nodeValue.trim(); i++;
    if (!t || !/[\p{L}\d]/u.test(t)) continue;
    const el = n.parentElement, inr = info(el);
    if (/^(SCRIPT|STYLE|TITLE|DESC|OPTION|NOSCRIPT)$/i.test(el.tagName)) continue;
    if (!inr.vid || inr.flt || inr.op < 0.05 || inr.cs.visibility !== "visible" || (!pevne && el.closest(PLAVA))) continue;
    const rg = document.createRange(); rg.selectNodeContents(n);
    const r = [...rg.getClientRects()].find((q) => q.width > 3 && q.height > 3);
    if (!r) continue;
    const svg = el instanceof SVGElement, f = rgba(svg ? inr.cs.fill : inr.cs.color);
    if (f[3] * inr.op < 0.05) continue;
    texty.push({ i, t: t.slice(0, 40), x: r.left + sx, y: r.top + sy, w: r.width, h: r.height, f: [f[0], f[1], f[2], f[3] * inr.op], fs: parseFloat(inr.cs.fontSize), fw: +inr.cs.fontWeight, k: kde(el) });
  }
  root.querySelectorAll("*").forEach((el) => {
    if (el.closest("img,picture,video,iframe")) return;
    const inr = info(el); if (!inr.vid || inr.flt || inr.cs.visibility !== "visible") return;
    const svg = el instanceof SVGElement && !(el instanceof SVGSVGElement);
    if (svg && !/^(rect|circle|ellipse|path|polygon)$/.test(el.tagName)) return;
    const f = rgba(svg ? inr.cs.fill : inr.cs.backgroundColor); if (svg && inr.cs.fill === "none") return;
    if (f[3] * inr.op * (svg ? +inr.cs.fillOpacity : 1) < 0.5) return;
    const l = [0, 1, 2].map((q) => { const v = f[q] / 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    const L = 0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2]; if (L < 0.62) return;
    const r = el.getBoundingClientRect(); if (r.width < 22 || r.height < 14 || r.width * r.height < 700) return;
    plochy.push({ f: [f[0], f[1], f[2]], w: Math.round(r.width), h: Math.round(r.height), k: kde(el), svg });
  });
  /* vlastná schéma vložená ako obrázok (otázka, vysvetlivka, lupa) má farby v sebe – v tmavom ju musí otočiť filter */
  root.querySelectorAll('img[src*="fig/"][src$=".svg"],img[src*="/images/gl-"][src$=".svg"]').forEach((el) => {
    const inr = info(el), r = el.getBoundingClientRect();
    if (inr.vid && !inr.flt && r.width >= 22) plochy.push({ f: [255, 255, 255], w: Math.round(r.width), h: Math.round(r.height), k: kde(el) });
  });
  /* čiary a tvary schém: farba obrysu (bez obrysu výplň); hroty šípok sú v <marker>, kde prvok nemá rozmer */
  const ciary = [...root.querySelectorAll("svg path,svg line,svg polyline,svg polygon,svg rect,svg circle,svg ellipse")].map((el, j) => {
    if (el.closest("clipPath,mask,pattern,symbol,button,.pf-dock,.site-header")) return null;
    const inr = info(el); if (!inr.vid || inr.flt || inr.cs.visibility !== "visible") return null;
    const r = el.getBoundingClientRect(); if (!el.closest("marker") && r.width < 6 && r.height < 6) return null;
    const obrys = inr.cs.stroke !== "none" && parseFloat(inr.cs.strokeWidth) > 0, f = obrys ? inr.cs.stroke : inr.cs.fill;
    if (f === "none" || /^url/.test(f)) return null;
    const c = rgba(f), al = c[3] * inr.op * (obrys ? +inr.cs.strokeOpacity : +inr.cs.fillOpacity); if (al < 0.5) return null;
    return { j, f: [c[0], c[1], c[2]], k: kde(el) };
  }).filter(Boolean);
  const pod = rgba(getComputedStyle(root).backgroundColor), papier = pod[3] > 0.9 ? pod : rgba(getComputedStyle(document.body).backgroundColor);
  return { texty, plochy, ciary, papier: [papier[0], papier[1], papier[2]], pevne, vyska: document.documentElement.scrollHeight };
}

(async () => {
  const profile = require("./profil").novy("kontrast");
  const chrome = cp.spawn(CHROME, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--no-first-run", "--disable-gpu", "--hide-scrollbars",
    "--allow-file-access-from-files", "--disable-extensions", "--force-device-scale-factor=1", "about:blank"], { stdio: "ignore" });
  let kod = 0, chyb = 0;
  try {
    let port = 0;
    for (let i = 0; i < 400 && !port; i++) { await sleep(150); try { port = +fs.readFileSync(path.join(profile, "DevToolsActivePort"), "utf8").split("\n")[0]; } catch (e) { /* ešte nie */ } }
    if (!port) throw new Error("Chrome neodpovedá");
    const tgt = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === "page");
    const ws = new WebSocket(tgt.webSocketDebuggerUrl);
    await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
    let id = 0; const cak = new Map(), ramce = new Map();     /* ramce: id kontextu → je to hlavný kontext rámu */
    ws.onmessage = (m) => {
      const d = JSON.parse(m.data);
      if (d.method === "Runtime.executionContextCreated") { const c = d.params.context; if (c.auxData && c.auxData.isDefault) ramce.set(c.id, c); }
      else if (d.method === "Runtime.executionContextDestroyed") ramce.delete(d.params.executionContextId);
      else if (d.method === "Runtime.executionContextsCleared") ramce.clear();
      if (d.id && cak.has(d.id)) { cak.get(d.id)(d); cak.delete(d.id); }
    };
    const send = (method, params = {}) => new Promise((r) => { const i = ++id; cak.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
    const ev = async (x) => { const r = await send("Runtime.evaluate", { expression: x, returnByValue: true, awaitPromise: true }); if (r.result && r.result.exceptionDetails) throw new Error(r.result.exceptionDetails.exception.description); return r.result && r.result.result && r.result.result.value; };
    const fotka = async (clip) => { const r = await send("Page.captureScreenshot", Object.assign({ format: "png" }, clip ? { clip: Object.assign({ scale: 1 }, clip), captureBeyondViewport: true } : {})); return Buffer.from(r.result.data, "base64"); };
    await send("Page.enable"); await send("Runtime.enable"); await send("Network.enable");
    await send("Network.setBlockedURLs", { urls: ["*/admin/*"] });
    await send("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: 1, mobile: false });
    await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });

    /* rozloženie stojí: výška stránky aj polohy boxov sú dvakrát po sebe rovnaké (poznámky na okraji sa ukladajú po načítaní) */
    const ustal = async () => {
      for (let i = 0, pred = null, zhod = 0; i < 40 && zhod < 2; i++) {
        const t = await ev(`(function(){var s=document.documentElement.scrollHeight;[].forEach.call(document.querySelectorAll(".box,figure,h2"),function(b){s=(s*31+Math.round(b.getBoundingClientRect().top))%1e9});return s})()`);
        zhod = t === pred ? zhod + 1 : 0; pred = t; await sleep(120);
      }
    };
    const otvor = async (sub) => {
      await send("Page.navigate", { url: "file:///" + path.join(ROOT, sub).replace(/\\/g, "/") });
      for (let i = 0; i < 200; i++) { await sleep(150); if (await ev(`document.readyState==="complete"&&!!window.PF_THEME&&(!document.fonts||document.fonts.status==="loaded")`)) break; }
      await ev(`document.querySelectorAll("ol.quiz details,details.cas").forEach(function(d){d.open=true});document.documentElement.style.scrollBehavior="auto";1`);
      await sleep(700); await ustal();
    };
    const tema = async (t) => { await ev(`PF_THEME.set("${t}");1`); await sleep(250); await ustal(); };
    const SKRY = (pevne) => `(function(){var s=document.createElement("style");s.id="kn-skry";s.textContent="${pevne ? "" : ".site-header,.pf-dock{visibility:hidden!important}.site-header *,.pf-dock *{visibility:hidden!important}"}*,*::before,*::after{-webkit-text-fill-color:transparent!important;text-shadow:none!important;caret-color:transparent!important}svg text,svg tspan{fill:transparent!important}";document.head.appendChild(s)})();1`;
    /* texty koreňa s podkladom odmeraným zo snímky bez písma */
    const zmeraj = async (sel) => {
      const z = await ev(`(${zber})(${JSON.stringify(sel)})`);
      if (!z) return null;
      await ev(SKRY(z.pevne));
      const KUS = 3000, kusy = new Map();
      for (const t of z.texty) {
        const k = z.pevne ? 0 : Math.floor((t.y + t.h / 2) / KUS);
        if (!kusy.has(k)) kusy.set(k, png(await fotka(z.pevne ? null : { x: 0, y: k * KUS, width: W, height: KUS, scale: 0.5 })));
        const im = kusy.get(k), y0 = z.pevne ? 0 : k * KUS, m = z.pevne ? 1 : 0.5, pocet = {};
        for (let a = 1; a < 10; a++) for (const b of [0.25, 0.5, 0.75]) { const c = im.at(Math.round((t.x + (t.w * a) / 10) * m), Math.round((t.y - y0 + t.h * b) * m)); pocet[c] = (pocet[c] || 0) + 1; }
        const bg = Object.keys(pocet).sort((a, b) => pocet[b] - pocet[a])[0].split(",").map(Number), al = t.f[3];
        t.bg = bg; t.pismo = [0, 1, 2].map((q) => t.f[q] * al + bg[q] * (1 - al)); t.p = pomer(t.pismo, bg);
      }
      await ev(`document.getElementById("kn-skry").remove();1`);
      return z;
    };
    const najdi = (svetly, tmavy) => {
      const sv = new Map(svetly.texty.map((t) => [t.i + t.t, t])), sk = {};
      for (const t of tmavy.texty) {
        const min = t.fs >= 24 || (t.fs >= 18.6 && t.fw >= 600) ? 3 : 4.5, s = sv.get(t.i + t.t);
        if (t.p >= min - 0.05 || (s && s.p <= t.p + 0.3)) continue;
        const k = t.k.replace(/#[\w-]+/g, "") + hex(t.pismo) + hex(t.bg);
        (sk[k] = sk[k] || { t, s, n: 0 }).n++;
      }
      const pl = {}, bezId = (k) => k.replace(/#[\w-]+/g, ""), svPl = new Set(svetly.plochy.map((p) => bezId(p.k)));
      for (const p of tmavy.plochy) {
        /* drobný tvar vo farbe písma (klin väzby vo vzorci, plná značka) je vo svetlom tmavý – v tmavom má byť svetlý */
        if (p.svg && p.w * p.h < 5000 && !svPl.has(bezId(p.k))) continue;
        const k = bezId(p.k) + hex(p.f); (pl[k] = pl[k] || { p, n: 0 }).n++;
      }
      const sc = new Map(svetly.ciary.map((c) => [c.j, c])), ci = {};
      for (const c of tmavy.ciary) {
        const s = sc.get(c.j);
        if (!s || pomer(s.f, svetly.papier) < 3 || pomer(c.f, tmavy.papier) >= 1.5) continue;
        const k = c.k.replace(/#[\w-]+/g, "") + hex(c.f); (ci[k] = ci[k] || { c, n: 0 }).n++;
      }
      return { a: Object.values(sk).sort((x, y) => x.t.p - y.t.p), b: Object.values(pl), d: Object.values(ci), n: tmavy.texty.length };
    };
    const cisto = (v) => !v.a.length && !v.b.length && !v.d.length;
    const hlas = (nazov, { a, b, d, n: textov }) => {
      d.slice(0, 8).forEach(({ c, n }) => console.log(`  ✖ ${nazov}: čiara alebo tvar ${hex(c.f)} na tmavom podklade nevidno${n > 1 ? ` ${n}×` : ""} ${c.k}`));
      chyb += d.length;
      if (!a.length && !b.length && !d.length) { console.log(`  ok  ${nazov} (${textov} textov)`); return; }
      chyb += a.length + b.length;
      a.slice(0, 12).forEach(({ t, s, n }) => console.log(`  ✖ ${nazov}: písmo ${hex(t.pismo)} na ${hex(t.bg)} = ${t.p.toFixed(1)} : 1 (vo svetlom ${s ? s.p.toFixed(1) : "?"})${n > 1 ? ` ${n}×` : ""} „${t.t}“ ${t.k}`));
      if (a.length > 12) console.log(`    … a ďalších ${a.length - 12}`);
      b.slice(0, 8).forEach(({ p, n }) => console.log(`  ✖ ${nazov}: svetlá plocha ${hex(p.f)} ${p.w}×${p.h}${n > 1 ? ` ${n}×` : ""} ${p.k}`));
    };

    /* prepínanie: tlač vždy svetlá · „Systém“ sleduje zariadenie · hlavná stránka a kapitola v jej čítačke sa menia spolu */
    const spravanie = async (kapitoly) => {
      const zle = [], media = (schema, typ) => send("Emulation.setEmulatedMedia", { media: typ || "", features: [{ name: "prefers-reduced-motion", value: "reduce" }, { name: "prefers-color-scheme", value: schema }] });
      const tmava = `document.documentElement.classList.contains("pf-dark")`, over = async (co, x, kde) => {            /* zmena príde udalosťou – čaká sa na ňu najviac 3 s */
        for (let i = 0; i < 15; i++) { if (await (kde || ev)(x)) return; await sleep(200); }
        zle.push(co);
      };
      await media("light"); await otvor("chapters/" + kapitoly[0]);
      await ev(`localStorage.removeItem("pf-theme");1`); await otvor("chapters/" + kapitoly[0]);
      await over("bez voľby má byť stránka svetlá", `!${tmava}`);
      await tema("dark"); await media("light", "print");
      await over("tlač má byť svetlá aj pri tmavom režime", `(function(){var b=getComputedStyle(document.body),h=getComputedStyle(document.documentElement),s=b.backgroundColor+h.backgroundColor;return !/rgb\\((?!255, 255, 255)/.test(s)&&/^rgb\\((\\d\\d?), /.test(getComputedStyle(document.querySelector(".page p")).color)})()`);
      await media("light"); await tema("auto");
      await over("„Systém“ pri svetlom zariadení má byť svetlý", `!${tmava}`);
      await media("dark");
      await over("„Systém“ pri tmavom zariadení má byť tmavý", tmava);
      await otvor("chapters/" + kapitoly[0]);
      await over("voľba má vydržať obnovenie stránky", `${tmava}&&PF_THEME.get()==="auto"`);
      await media("light"); await tema("light");
      if (fs.existsSync(path.join(ROOT, "index.html"))) {
        await otvor("index.html");
        if (await ev(`(function(){var a=document.querySelector('.toc-list a[href*="${kapitoly[0].replace(/\.html$/, "")}"]');if(a)a.click();return !!a})()`)) {
          let ram = null;
          for (let i = 0; i < 100 && !ram; i++) {
            await sleep(200);
            for (const c of ramce.keys()) { const q = await send("Runtime.evaluate", { contextId: c, returnByValue: true, expression: `window.parent!==window&&/chapters/.test(location.pathname)&&document.readyState==="complete"` }); if (q.result && q.result.result && q.result.result.value === true) ram = c; }
          }
          if (!ram) zle.push("kapitola sa v čítačke hlavnej stránky neotvorila");
          else {
            const vRame = async (x) => { const q = await send("Runtime.evaluate", { contextId: ram, returnByValue: true, expression: x }); return q.result && q.result.result && q.result.result.value; };
            await tema("dark"); await over("kapitola v čítačke sa po prepnutí na hlavnej stránke nestmavila", tmava, vRame);
            await vRame(`PF_THEME.set("light");1`);
            await over("hlavná stránka sa po prepnutí v kapitole nevrátila do svetlého", `!${tmava}`);
          }
        }
      }
      chyb += zle.length;
      if (!zle.length) console.log("  ok  prepínanie (tlač, Systém, obnovenie, čítačka)");
      zle.forEach((z) => console.log(`  ✖ prepínanie: ${z}`));
    };

    const SCHEMA = /<figure[^>]*class="[^"]*chart[^>]*>\s*<svg/, html = (k) => fs.readFileSync(path.join(ROOT, "chapters", k), "utf8");
    /* aj stránka s „_“ na začiatku, ak na ňu vedie hlavná stránka (repetitórium) */
    const hub = fs.existsSync(path.join(ROOT, "index.html")) ? fs.readFileSync(path.join(ROOT, "index.html"), "utf8") : "";
    let kap = fs.readdirSync(path.join(ROOT, "chapters")).filter((f) => /\.html$/.test(f) && (f[0] !== "_" || hub.includes(`"chapters/${f}"`)) && (!vyber.length || vyber.some((v) => f.startsWith(v))));
    if (RYCHLO) kap = [kap.find((k) => SCHEMA.test(html(k))) || kap[0]].filter(Boolean);
    if (!kap.length) { console.log("kontrast: žiadna kapitola"); process.exitCode = vyber.length ? 2 : 0; return; }
    for (const f of [...(vyber.length ? [] : ["index.html"]), ...kap.map((k) => "chapters/" + k)]) {
      if (!fs.existsSync(path.join(ROOT, f))) continue;
      let v = null;
      for (let pokus = 0; pokus < 2 && !(v && cisto(v)); pokus++) {   /* nález sa overí druhým meraním */
        await otvor(f); if (pokus) await sleep(1500);
        await tema("light"); const s = await zmeraj("body");
        await tema("dark"); v = najdi(s, await zmeraj("body"));
      }
      if (!(await ev(`document.documentElement.classList.contains("pf-dark")&&getComputedStyle(document.body).backgroundColor!=="rgb(255, 255, 255)"`))) { chyb++; console.log(`  ✖ ${f}: tmavý režim sa nezapol (view-early.js, tmavy.css)`); }
      hlas(f.replace(/^chapters\//, ""), v);
    }
    /* okná nad stránkou: [názov, koreň, čo ho otvorí, čakanie, čo musí kapitola obsahovať] – skúša sa prvá vhodná kapitola */
    const OKNA = [
      ["horná lišta", ".site-header", `1`, 100],
      ["spodný pás", ".pf-dock", `1`, 100],
      ["nastavenia", ".pf-set", `document.querySelector(".pf-gear").click()`, 200],
      ["hľadanie", ".pf-search", `document.querySelector(".pf-search-btn").click();setTimeout(function(){var i=document.querySelector(".pf-search input");i.value="bunk";i.dispatchEvent(new Event("input",{bubbles:true}))},150)`, 1500],
      ["vysvetlivka", ".pf-tip", `(function(){var t=document.querySelector(".page p .pf-term")||document.querySelector(".pf-term");t.scrollIntoView({block:"center"});t.click()})()`, 700],
      ["AI nastavenia", ".pfai", `PF_withAI(function(a){a.settings()})`, 900],
      ["náhľad kapitoly", ".pk", `(function(){var h=location.pathname.split("/").pop(),a=[].find.call(document.querySelectorAll(".page a.xref"),function(x){var p=x.getAttribute("href");return p[0]!=="#"&&p.indexOf(h)<0});if(a){a.scrollIntoView({block:"center"});a.click()}})()`, 2600, /<a[^>]*class="xref"[^>]*href="\d/],
      ["lupa schémy", ".pf-lightbox", `(function(){var s=document.querySelector("figure.chart > svg");if(s){s.scrollIntoView({block:"center"});setTimeout(function(){s.dispatchEvent(new MouseEvent("click",{bubbles:true,cancelable:true}))},400)}})()`, 1300, SCHEMA],
    ];
    for (const [nazov, sel, akcia, ms, ma] of LEN_TEXT ? [] : OKNA) {
      let stav = {}, v = null; const kde = ma ? kap.find((k) => ma.test(html(k))) : kap[0];
      if (!kde) { console.log(`  –   okno ${nazov}: žiadna z kapitol ho nemá z čoho otvoriť`); continue; }
      for (let pokus = 0; pokus < 2 && !(v && cisto(v)); pokus++) for (const t of ["light", "dark"]) {
        if (t === "light") stav = {};
        await otvor("chapters/" + kde); await tema(t);
        try { await ev(akcia + ";1"); } catch (e) { stav.err = e.message.split("\n")[0]; }
        await sleep(ms * (pokus + 1));
        if (FOTO && t === "dark") { fs.mkdirSync(FOTO, { recursive: true }); fs.writeFileSync(path.join(FOTO, "okno-" + nazov.normalize("NFD").replace(/[^\w]+/g, "") + ".png"), await fotka()); }
        stav[t] = await zmeraj(sel + ":not([hidden])");
        if (t === "dark" && stav.light && stav.dark) v = najdi(stav.light, stav.dark);
      }
      if (!stav.light || !stav.dark) { console.log(`  –   okno ${nazov}: v kapitole ${kde.slice(0, 2)} sa neotvorilo${stav.err ? " (" + stav.err + ")" : ""}`); continue; }
      hlas("okno " + nazov, v);
    }
    if (!LEN_TEXT) await spravanie(kap);
    await tema("light");
    ws.close();
    console.log(chyb ? `\nkontrast: ${chyb} chýb v tmavom režime` : "\nkontrast: ok");
    kod = chyb ? 1 : 0;
  } catch (e) { console.log("kontrast: kontrola sa nedala dokončiť – " + e.message); kod = 2; }
  finally {
    if (!process.exitCode) process.exitCode = kod;
    try { chrome.kill(); } catch (e) { /* nič */ }
    setTimeout(() => { require("./profil").zmaz(profile); process.exit(); }, 400);
  }
})();
