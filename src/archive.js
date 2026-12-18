const STORAGE_KEY = "ttwlb-progress-v1";
const MEMORY_KEY = "ttwlb-archive-v1";

export class Archive {
  getProgress() {
    try { return Number(localStorage.getItem(STORAGE_KEY) || 0); }
    catch { return 0; }
  }

  setProgress(index) {
    try { localStorage.setItem(STORAGE_KEY, String(index)); } catch {}
  }

  mark(id) {
    try {
      const items = JSON.parse(localStorage.getItem(MEMORY_KEY) || "[]");
      if (!items.includes(id)) items.push(id);
      localStorage.setItem(MEMORY_KEY, JSON.stringify(items));
    } catch {}
  }

  getCollected() {
    try { return JSON.parse(localStorage.getItem(MEMORY_KEY) || "[]"); }
    catch { return []; }
  }

  reset() {
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(MEMORY_KEY);
    } catch {}
  }
}