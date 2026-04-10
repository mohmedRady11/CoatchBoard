const PLANS_KEY = "coach_tactical_plans_v1";
const SESSIONS_KEY = "coach_sessions_v1";

const safeParse = (raw) => {
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
};

export const planStorage = {
  getAll() {
    return safeParse(localStorage.getItem(PLANS_KEY) || "[]");
  },
  save(plan) {
    const plans = this.getAll();
    const next = [{ ...plan, id: crypto.randomUUID() }, ...plans];
    localStorage.setItem(PLANS_KEY, JSON.stringify(next));
    return next;
  }
};

export const sessionStorageService = {
  getAll() {
    return safeParse(localStorage.getItem(SESSIONS_KEY) || "[]");
  },
  save(session) {
    const sessions = this.getAll();
    const next = [{ ...session, id: crypto.randomUUID() }, ...sessions];
    localStorage.setItem(SESSIONS_KEY, JSON.stringify(next));
    return next;
  }
};
