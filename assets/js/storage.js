/* Storage layer. Replace internals with fetch() calls later to use a real backend. */
const Store = (() => {
  const KEY = "ngacademy:v1";
  const def = { profile: null, completed: {}, quiz: {}, exams: {}, days: [], xp: 0, last: null };
  const load = () => { try { return { ...def, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch { return { ...def }; } };
  const save = d => { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) { console.warn("Storage unavailable", e); } };
  return { get: load, update(fn) { const d = load(); fn(d); save(d); return d; }, reset() { try { localStorage.removeItem(KEY); } catch {} } };
})();
