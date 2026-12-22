// Sobre: "área de trabalho" desenhada à mão, no mesmo traço vivo da home.
(() => {
  const desk = document.getElementById("desk");
  if (!desk) return;
  const R = sd => () => ((sd = Math.imul(sd ^ sd >>> 15, 1 | sd) + 0x6D2B79F5 | 0) >>> 0) / 4294967296;
  const sub = (pts, closed, seg) => { const o = []; const n = pts.length; for (let i = 0; i < (closed ? n : n - 1); i++) { const a = pts[i], b = pts[(i + 1) % n]; const k = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / seg)); for (let j = 0; j < k; j++) o.push([a[0] + (b[0] - a[0]) * j / k, a[1] + (b[1] - a[1]) * j / k]); } if (!closed) o.push(pts[n - 1]); return o; };
  const path = (pts, closed, rnd, amp, seg = 40) => { const q = sub(pts, closed, seg).map(([x, y]) => [x + (rnd() - .5) * amp, y + (rnd() - .5) * amp]); const n = q.length; const g = i => closed ? q[(i + n) % n] : q[Math.max(0, Math.min(n - 1, i))]; let d = `M${q[0][0].toFixed(1)} ${q[0][1].toFixed(1)}`; for (let i = 0; i < (closed ? n : n - 1); i++) { const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2); d += `C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`; } return d + (closed ? "Z" : ""); };
  const rr = (x, y, w, h, r) => { const c = r * .3; return [[x + r, y], [x + w - r, y], [x + w - c, y + c], [x + w, y + r], [x + w, y + h - r], [x + w - c, y + h - c], [x + w - r, y + h], [x + r, y + h], [x + c, y + h - c], [x, y + h - r], [x, y + r], [x + c, y + c]]; };
  // Três versões do mesmo contorno; o navegador passa de uma para a outra sem corte.
  const flow = v => `<animate attributeName="d" dur="3.6s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.33;.66;1" keySplines=".45 0 .55 1;.45 0 .55 1;.45 0 .55 1" values="${[...v, v[0]].join(";")}"/>`;
  const frames = (svg, S, amp, seg) => { const F = [1, 2, 3].map(k => { const rnd = R(k * 977 + S.length); return S.map(e => path(e.p, e.c, rnd, amp, seg)); }); svg.innerHTML = S.map((e, i) => `<path d="${F[0][i]}" fill="${e.f || "none"}" stroke="${e.s || "none"}" stroke-width="${e.w || 0}">${flow(F.map(x => x[i]))}</path>`).join(""); };

  const fr = document.getElementById("desk-fr");
  const bar = desk.querySelector(".desk-bar");
  const phone = matchMedia("(max-width: 760px)");
  let lastW = 0, lastH = 0;
  const draw = () => {
    const w = desk.clientWidth, h = desk.clientHeight;
    if (!w || (w === lastW && h === lastH)) return;
    lastW = w; lastH = h;
    fr.setAttribute("viewBox", `0 0 ${w} ${h}`);
    const ly = bar.offsetTop + bar.offsetHeight + 8;
    // No celular, o monitor vira um smartphone: botões laterais, câmera e barra de início.
    if (phone.matches) {
      const x = w / 2;
      frames(fr, [
        { p: rr(w - 13, 118, 9, 58, 3), c: 1, f: "var(--card)", s: "var(--line-strong)", w: 2 },
        { p: rr(12, 12, w - 18, h - 14, 42), c: 1, f: "var(--shadow-ink)" },
        { p: rr(4, 3, w - 14, h - 14, 42), c: 1, f: "var(--card)", s: "var(--line-strong)", w: 2.6 },
        { p: rr(14, 13, w - 34, h - 34, 32), c: 1, f: "url(#desk-wall)", s: "var(--line-strong)", w: 2 },
        { p: rr(x - 36, 23, 66, 15, 7), c: 1, f: "var(--line-strong)" },
        { p: [[x - 41, h - 31], [x + 35, h - 31]], s: "var(--line-strong)", w: 4 },
      ], 1.8, 60);
    } else {
      frames(fr, [
        { p: rr(10, 10, w - 12, h - 12, 26), c: 1, f: "var(--shadow-ink)" },
        { p: rr(2, 2, w - 12, h - 12, 26), c: 1, f: "var(--card)", s: "var(--line-strong)", w: 2.6 },
        { p: rr(16, 16, w - 40, h - 40, 16), c: 1, f: "url(#desk-wall)", s: "var(--line-strong)", w: 2 },
        { p: [[16, ly], [w - 24, ly]], s: "var(--line-strong)", w: 2 },
      ], 2.4, 60);
    }
    fr.insertAdjacentHTML("afterbegin", '<defs><linearGradient id="desk-wall" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--wall-1)"/><stop offset="1" stop-color="var(--wall-2)"/></linearGradient></defs>');
  };
  new ResizeObserver(draw).observe(desk);

  for (const s of desk.querySelectorAll(".app-fr")) {
    s.setAttribute("viewBox", "0 0 72 72");
    frames(s, [{ p: rr(5, 7, 62, 62, 16), c: 1, f: "var(--shadow-ink)" }, { p: rr(3, 3, 62, 62, 16), c: 1, f: "var(--tile)", s: "var(--line-strong)", w: 2.2 }], 2, 18);
  }
  const stand = document.getElementById("desk-stand");
  if (stand) frames(stand, [{ p: [[96, 0], [144, 0], [150, 40], [90, 40]], c: 1, f: "var(--card)", s: "var(--line-strong)", w: 2.4 }, { p: rr(40, 38, 160, 18, 9), c: 1, f: "var(--card)", s: "var(--line-strong)", w: 2.4 }], 2, 30);

  // Categorias: botões de alternância. Clique (ou toque) fixa o filtro; passar o mouse só pré-visualiza.
  const cats = [...desk.querySelectorAll(".cat")];
  let pinned = null;
  const show = g => { if (g) desk.dataset.g = g; else delete desk.dataset.g; };
  for (const c of cats) {
    c.setAttribute("aria-pressed", "false");
    c.addEventListener("click", () => {
      pinned = pinned === c.dataset.g ? null : c.dataset.g;
      for (const o of cats) o.setAttribute("aria-pressed", String(o.dataset.g === pinned));
      show(pinned);
    });
    c.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") show(c.dataset.g); });
    c.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") show(pinned); });
  }
  desk.addEventListener("keydown", e => { if (e.key === "Escape" && pinned) cats.find(c => c.dataset.g === pinned)?.click(); });

  // O traço para fora da tela e com redução de movimento.
  const calm = matchMedia("(prefers-reduced-motion: reduce)"), svgs = desk.closest(".desk-wrap").querySelectorAll("svg.bl");
  let visible = false;
  const sync = () => { for (const s of svgs) visible && !calm.matches ? s.unpauseAnimations() : s.pauseAnimations(); };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); }).observe(desk);
  calm.addEventListener("change", sync); sync();
})();
