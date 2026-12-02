/* Stats, levels, streak, badges, certificate eligibility. */
const Ach = (() => {
  const key = x => new Date(x.getTime() - x.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const streak = days => { const s = new Set(days), d = new Date(); let n = 0; if (!s.has(key(d))) d.setDate(d.getDate() - 1); while (s.has(key(d))) { n++; d.setDate(d.getDate() - 1); } return n; };
  const LV = ["مبتدئ", "متعلم", "ممارس", "متمكن", "محترف", "خبير"];
  function stats() {
    const d = Store.get(), L = typeof LESSONS !== "undefined" ? LESSONS : [], done = L.filter(l => d.completed[l.id]).length;
    const qs = L.map(l => ({ l, q: d.quiz[l.id] })).filter(x => x.q), passed = qs.filter(x => x.q.best >= NG_SETTINGS.passPercent).length;
    const avg = qs.length ? Math.round(qs.reduce((a, x) => a + x.q.best, 0) / qs.length) : 0, lv = Math.floor(d.xp / 300) + 1;
    const ex = d.exams || {};
    return { d, L, qs, done, total: L.length, pct: L.length ? Math.round(done / L.length * 100) : 0, passed, avg, streak: streak(d.days || []), level: lv, levelName: LV[Math.min(lv - 1, LV.length - 1)], xpIn: d.xp % 300, ex,
      cert: L.length > 0 && done === L.length && ["beginner", "intermediate", "advanced"].every(k => ex[k]) };
  }
  const BADGES = [
    ["first", "🚀", "الخطوة الأولى", "أكمل أول درس", s => s.done >= 1],
    ["five", "📘", "خمسة دروس", "أكمل 5 دروس", s => s.done >= 5],
    ["ten", "📚", "عشرة دروس", "أكمل 10 دروس", s => s.done >= 10],
    ["all", "🏁", "المنهج كاملًا", "أكمل كل الدروس", s => s.total > 0 && s.done === s.total],
    ["perfect", "💯", "درجة كاملة", "احصل على 100% في اختبار درس", s => s.qs.some(x => x.q.best === 100)],
    ["xp", "⭐", "500 XP", "اجمع 500 نقطة", s => s.d.xp >= 500],
    ["streak", "🔥", "3 أيام متتالية", "تعلّم 3 أيام متتالية", s => s.streak >= 3],
    ["eb", "🥉", "اختبار المبتدئ", "اجتز الاختبار الأول", s => !!s.ex.beginner],
    ["ei", "🥈", "اختبار المتوسط", "اجتز الاختبار الثاني", s => !!s.ex.intermediate],
    ["ea", "🥇", "اختبار المتقدم", "اجتز الاختبار الثالث", s => !!s.ex.advanced],
    ["cert", "🎓", "خريج الأكاديمية", "احصل على شهادة الكورس", s => s.cert]
  ];
  return { stats, BADGES, key };
})();
