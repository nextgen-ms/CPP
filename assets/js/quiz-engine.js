/* Quiz engine: objective auto-grading + essay problems with model answers (shown only after an attempt). */
const QuizEngine = (() => {
  const h = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])).replace(/`([^`]+)`/g, "<code>$1</code>");
  const AR = /[\u0600-\u06FF]/, dirOf = s => AR.test(s) ? "rtl" : "ltr";
  const RUN = /[A-Za-z_#0-9][A-Za-z0-9_#.:+\-*\/%=<>!&|()\[\]{},;'"~^?\\ ]*/g;
  const hlRun = r => typeof CodeEditor !== "undefined" ? CodeEditor.highlight(r) : h(r);
  const hl = s => { s = String(s); if (!AR.test(s)) return hlRun(s).replace(/`([^`]+)`/g, "<code>$1</code>");
    let out = "", last = 0, m; RUN.lastIndex = 0;
    while ((m = RUN.exec(s))) { const run = m[0].replace(/\s+$/, ""); if (!run) { RUN.lastIndex = m.index + 1; continue; }
      out += h(s.slice(last, m.index)) + '<bdi dir="ltr" class="cd">' + hlRun(run) + "</bdi>"; last = m.index + run.length; RUN.lastIndex = last; }
    return out + h(s.slice(last)); };
  const qc = t => /Multiple/i.test(t) ? "mc" : /True/i.test(t) ? "tf" : /Predict/i.test(t) ? "po" : /Find/i.test(t) ? "fe" : /Complete/i.test(t) ? "cc" : /Logical/i.test(t) ? "lg" : "wr";
  function mount(el, lesson, onPass) {
    const iso = () => { if (window.isolateLatin) isolateLatin(el); };
    const obj = lesson.quiz.filter(q => q.opts).length;
    const render = () => {
      el.innerHTML = `<p class="lead">${obj} سؤال موضوعي يُصحَّح تلقائيًا، و${lesson.quiz.length - obj} مسائل مقالية تحلها بنفسك ثم تقارنها بالحل النموذجي.</p>` +
        lesson.quiz.map((q, i) => `<fieldset class="q" data-i="${i}"><legend>${i + 1}. <small class="qt ${qc(q.type)}">${h(q.type)}</small><br><span dir="${dirOf(q.q)}">${hl(q.q)}</span></legend>` +
          (q.opts ? q.opts.map((o, j) => `<label><input type="radio" name="q${i}" value="${j}"> <span dir="${dirOf(o)}">${hl(o)}</span></label>`).join("")
            : `<textarea class="essay" rows="5" dir="auto" placeholder="اكتب حلك هنا ثم اعرض الحل النموذجي للمقارنة…"></textarea><button type="button" class="ghost show">اعرض الحل النموذجي</button>`) +
          `<div class="exp" dir="auto" hidden></div></fieldset>`).join("") +
        `<button id="grade">تصحيح الأسئلة الموضوعية</button> <button id="retry" class="ghost" hidden>إعادة الاختبار</button><p id="res" role="status"></p>`;
      el.querySelector("#grade").onclick = grade; el.querySelector("#retry").onclick = () => { render(); iso(); };
      el.querySelectorAll(".show").forEach(b => b.onclick = () => {
        const f = b.closest(".q"), q = lesson.quiz[+f.dataset.i], e = f.querySelector(".exp");
        if (f.querySelector("textarea").value.trim().length < 10) { e.hidden = false; e.textContent = "حاول كتابة حلك أولًا، ثم سيظهر الحل النموذجي."; return; }
        e.hidden = false; e.textContent = "الحل النموذجي:\n" + q.model;
      });
    };
    const grade = () => {
      const fs = [...el.querySelectorAll(".q")].filter(f => lesson.quiz[+f.dataset.i].opts);
      if (fs.some(f => !f.querySelector("input:checked"))) { el.querySelector("#res").textContent = "أجب عن جميع الأسئلة الموضوعية أولًا."; return; }
      let score = 0;
      fs.forEach(f => { const q = lesson.quiz[+f.dataset.i], ok = +f.querySelector("input:checked").value === q.a; score += ok; f.classList.add(ok ? "ok" : "no"); { const ch = +f.querySelector("input:checked").value; f.querySelectorAll("label").forEach((lb, j) => { if (j === q.a) lb.classList.add("right"); else if (j === ch) lb.classList.add("wrong"); }); }
        const e = f.querySelector(".exp"); e.hidden = false; e.dir = "rtl"; e.innerHTML = h(ok ? "✔ إجابة صحيحة. " : "✘ الإجابة الصحيحة: ") + hl(q.opts[q.a]) + h(ok ? "" : ". ") + hl(q.why); f.querySelectorAll("label").forEach((lb, j) => { if (j === q.a) lb.classList.add("good"); else if (lb.querySelector("input").checked) lb.classList.add("bad"); }); f.querySelectorAll("input").forEach(x => x.disabled = true); });
      const pct = Math.round(score / obj * 100), pass = pct >= (lesson.pass||NG_SETTINGS.passPercent);
      Store.update(d => { const o = d.quiz[lesson.id] || { attempts: 0, best: 0 }; d.quiz[lesson.id] = { attempts: o.attempts + 1, best: Math.max(o.best, pct), last: pct, at: Date.now() }; });
      el.querySelector("#res").textContent = `النتيجة: ${score}/${obj} (${pct}%) — ${pass ? "ناجح ✔" : "لم تصل لنسبة النجاح " + (lesson.pass||NG_SETTINGS.passPercent) + "%، راجع الشرح وأعد المحاولة"}`;
      el.querySelector("#grade").disabled = true; el.querySelector("#retry").hidden = false;
      iso();
      if (pass && onPass) onPass(pct);
    };
    render(); iso();
  }
  return { mount };
})();
