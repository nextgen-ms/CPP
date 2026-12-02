/* Shared: theme, sticky header, footer, profile registration, Arabic/English bidi isolation. */
(() => {
  const root = document.documentElement;
  root.dataset.theme = localStorage.getItem("ng:theme") || "dark";
  const NAV = [["index.html", "الرئيسية"], ["index.html#modules", "الوحدات"], ["dashboard.html", "لوحتي"], ["exams.html", "الاختبارات"], ["index.html#about", "المهندس"]];
  window.isolateLatin = el => {
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest("code,pre,.hl,textarea,script,bdi,button,input") ? NodeFilter.FILTER_REJECT : /[A-Za-z]/.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP }), ns = [];
    while (w.nextNode()) ns.push(w.currentNode);
    const re = /[A-Za-z][A-Za-z0-9_+#\-.\/:;<>=!&|*%^~(){}\[\],'" ]*|\d+(?: *[+\-*\/=<>%] *[\dA-Za-z_.]+)+/g;
    const cnt = (s, ch) => s.split(ch).length - 1;
    const trim = s => { let r = s; for (;;) { const p = r; r = r.replace(/[ .,:]+$/, ""); if (r.endsWith(")") && cnt(r, "(") < cnt(r, ")")) r = r.slice(0, -1); if (r.endsWith("]") && cnt(r, "[") < cnt(r, "]")) r = r.slice(0, -1); if (r.endsWith("}") && cnt(r, "{") < cnt(r, "}")) r = r.slice(0, -1); if (r.endsWith('"') && cnt(r, '"') % 2) r = r.slice(0, -1); if (r.endsWith("'") && cnt(r, "'") % 2) r = r.slice(0, -1); if (r === p) return r; } };
    ns.forEach(n => { const t = n.nodeValue; re.lastIndex = 0; let m, last = 0, f = null;
      while ((m = re.exec(t))) { const r = trim(m[0]); re.lastIndex = m.index + m[0].length; if (!r) continue; f = f || document.createDocumentFragment(); f.append(t.slice(last, m.index)); const b = document.createElement("bdi"); b.dir = "ltr"; b.textContent = r; f.append(b); last = m.index + r.length; re.lastIndex = last > m.index ? last : re.lastIndex; }
      if (f) { f.append(t.slice(last)); n.replaceWith(f); } });
  };
  function profileModal(force) {
    const old = Store.get().profile || {}, m = document.createElement("div"); m.className = "mdl";
    m.innerHTML = `<form class="mbox" id="pf"><h2>${force ? "مرحبًا بك في NextGen Academy 👋" : "بياناتي"}</h2><p class="lead">سجّل بياناتك لنتابع تقدمك ونعرض لوحتك وشهادتك. تُحفظ على جهازك فقط.</p><label>الاسم الكامل<input name="name" required maxlength="40" autocomplete="name"></label><label>العمر<input name="age" type="number" min="6" max="99" required inputmode="numeric"></label><label>خبرتك في البرمجة<select name="exp"><option>مبتدئ تمامًا</option><option>لدي خلفية بسيطة</option><option>أعرف لغة أخرى</option></select></label><label>هدفك من الكورس<select name="goal"><option>تعلم البرمجة من الصفر</option><option>دراسة جامعية</option><option>الاستعداد لسوق العمل</option><option>هواية وفضول</option></select></label><button class="btn alt" type="submit">${force ? "ابدأ رحلتي" : "حفظ"}</button>${force ? "" : '<button type="button" class="ghost" id="pc">إلغاء</button>'}</form>`;
    document.body.append(m); const f = m.querySelector("form");
    ["name", "age", "exp", "goal"].forEach(k => { if (old[k] !== undefined) f[k].value = old[k]; });
    f.onsubmit = e => { e.preventDefault(); const p = { name: f.name.value.trim(), age: +f.age.value, exp: f.exp.value, goal: f.goal.value, joined: old.joined || Date.now() }; if (!p.name || !(p.age >= 6)) return; Store.update(d => { d.profile = p; }); location.reload(); };
    const c = m.querySelector("#pc"); if (c) c.onclick = () => m.remove(); f.name.focus();
  }
  const ART = {
    code: '<svg viewBox="0 0 220 150" aria-hidden="true"><defs><linearGradient id="ga" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1e6bff"/><stop offset="1" stop-color="#1aa7ff"/></linearGradient></defs><rect x="6" y="10" width="208" height="130" rx="14" fill="#06102f" stroke="url(#ga)" stroke-width="3"/><circle cx="24" cy="26" r="4" fill="#ff5f56"/><circle cx="38" cy="26" r="4" fill="#ffbd2e"/><circle cx="52" cy="26" r="4" fill="#27c93f"/><g class="ln"><rect x="22" y="46" width="90" height="8" rx="4" fill="#6cb2ff"/><rect x="22" y="64" width="140" height="8" rx="4" fill="#ffb86b"/><rect x="38" y="82" width="110" height="8" rx="4" fill="#7be0a4"/><rect x="38" y="100" width="70" height="8" rx="4" fill="#d48cff"/><rect x="22" y="118" width="40" height="8" rx="4" fill="#6cb2ff"/></g></svg>',
    trophy: '<svg viewBox="0 0 160 160" aria-hidden="true"><defs><linearGradient id="gt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd86b"/><stop offset="1" stop-color="#ff9a1f"/></linearGradient></defs><path d="M50 30h60v38a30 30 0 0 1-60 0z" fill="url(#gt)"/><path d="M50 40H30a20 20 0 0 0 22 28M110 40h20a20 20 0 0 1-22 28" fill="none" stroke="#ffb347" stroke-width="7" stroke-linecap="round"/><rect x="72" y="96" width="16" height="24" fill="#e08a14"/><rect x="52" y="120" width="56" height="12" rx="5" fill="url(#gt)"/><path d="M80 42l5 11 12 2-9 8 3 12-11-6-11 6 3-12-9-8 12-2z" fill="#fff6d6"/></svg>',
    book: '<svg viewBox="0 0 180 130" aria-hidden="true"><path d="M90 20C70 8 35 8 12 18v92c23-10 58-10 78 2z" fill="#1e6bff"/><path d="M90 20c20-12 55-12 78-2v92c-23-10-58-10-78 2z" fill="#1aa7ff"/><path d="M90 20v92" stroke="#06102f" stroke-width="3"/><text x="50" y="70" font-family="Consolas,monospace" font-size="22" fill="#fff" text-anchor="middle">{ }</text><text x="132" y="70" font-family="Consolas,monospace" font-size="22" fill="#fff" text-anchor="middle">C++</text></svg>'
  };
  window.NG = { profileModal, art: k => ART[k] || "" };
  document.addEventListener("DOMContentLoaded", () => {
    const fx = document.createElement("div"); fx.className = "bgfx"; fx.setAttribute("aria-hidden", "true");
    fx.innerHTML = ["{ }", "#", "&lt;/&gt;", "int", "++", "&amp;&amp;", "[ ]", "::", "0 1", ";"].map((t, i) => `<span style="--x:${(i * 11 + 7) % 92}%;--d:${16 + i * 2}s;--s:${22 + (i % 4) * 8}px;--t:${-i * 2.7}s">${t}</span>`).join("");
    document.body.prepend(fx);
    document.querySelectorAll("[data-art]").forEach(e => { e.innerHTML = NG.art(e.dataset.art); });
    const d = Store.get();
    const hd = document.getElementById("hdr");
    if (hd) {
      const cur = location.pathname.split("/").pop() || "index.html";
      hd.innerHTML = `<header class="hd"><a class="hbrand" href="index.html"><img src="assets/images/logo.jpg" alt="NextGen Academy"><span><b>NextGen Academy</b><small>تعلّم C++ خطوة بخطوة</small></span></a><div class="hnav" id="hnav" role="navigation" aria-label="القائمة الرئيسية">${NAV.map(n => `<a href="${n[0]}"${n[0].split("#")[0] === cur && !n[0].includes("#") ? ' aria-current="page"' : ""}>${n[1]}</a>`).join("")}</div><div class="hact"><button type="button" class="hbtn" id="theme" aria-label="تبديل الوضع الداكن والفاتح">◐</button><button type="button" class="hbtn hburger" id="hburger" aria-label="إظهار القائمة" aria-controls="hnav" aria-expanded="false">☰</button></div></header>`;
      const nav = document.getElementById("hnav"), bt = document.getElementById("hburger");
      const setNav = o => { nav.classList.toggle("open", o); bt.setAttribute("aria-expanded", String(o)); bt.textContent = o ? "✕" : "☰"; bt.setAttribute("aria-label", o ? "إخفاء القائمة" : "إظهار القائمة"); };
      bt.onclick = () => setNav(!nav.classList.contains("open"));
      nav.addEventListener("click", e => { if (e.target.closest("a")) setNav(false); });
      document.addEventListener("keydown", e => { if (e.key === "Escape") setNav(false); });
      document.addEventListener("click", e => { if (!e.target.closest(".hd")) setNav(false); });
      document.getElementById("theme").onclick = () => { root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark"; localStorage.setItem("ng:theme", root.dataset.theme); };
    }
    const ft = document.getElementById("ftr");
    if (ft) {
      const names = { whatsapp: "واتساب", telegram: "تليجرام", facebook: "فيسبوك", academy: "صفحة الأكاديمية" }, icons = { whatsapp: "💬", telegram: "✈️", facebook: "👍", academy: "🌐" };
      const links = Object.entries(NG_SETTINGS.social).filter(([, u]) => u).map(([k, u]) => `<a class="sl" href="${u}" target="_blank" rel="noopener">${icons[k]} ${names[k]}</a>`).join("");
      ft.innerHTML = `<footer id="contact"><div class="fw"><div class="fc"><div class="fb2"><img src="assets/images/logo.jpg" alt=""><b>NextGen Academy</b></div><p>منصة عربية تفاعلية لتعليم أساسيات C++ من الصفر: شرح عميق، مخططات، اختبارات، وشهادة إتمام.</p></div><div class="fc"><h4>روابط سريعة</h4><a href="index.html#modules">وحدات المنهج</a><a href="dashboard.html">لوحة التحكم</a><a href="glossary.html">قاموس المصطلحات</a><a href="exams.html">الاختبارات الشاملة</a><a href="certificate.html">شهادة الكورس</a></div><div class="fc"><h4>تواصل معنا</h4><div class="sls">${links}</div></div></div><div class="fbot"><bdi dir="ltr">NextGen Academy</bdi> — <bdi dir="ltr">Eng : Muhammad Sayed</bdi></div></footer>`;
    }
    if (document.body.dataset.need && !d.profile) profileModal(true);
    if (d.profile) { const t = Ach.key(new Date()); if (!d.days.includes(t)) Store.update(x => { x.days.push(t); }); }
    document.querySelectorAll(".hd,#ftr,.hero2,.pg,.steps,.about,.band,.counters,.sh,.sd,.grid").forEach(isolateLatin);
    const SEL = ".mc,.counters>div,.steps>div,.gc,.bg,.xc,.stc", io2 = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; io2.unobserve(e.target); e.target.classList.add("in"); setTimeout(() => e.target.classList.remove("pop", "in"), 1200); }), { threshold: .08 });
    let n = 0; const reg = () => document.querySelectorAll(SEL).forEach(el => { if (el.dataset.pop) return; el.dataset.pop = 1; el.style.setProperty("--d", (n++ % 6) * .07 + "s"); el.classList.add("pop"); io2.observe(el); });
    reg(); let q = 0; new MutationObserver(() => { if (q) return; q = requestAnimationFrame(() => { q = 0; n = 0; reg(); }); }).observe(document.body, { childList: true, subtree: true });
  });
})();
