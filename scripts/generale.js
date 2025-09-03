import { tasks , saveToStorage } from "./tasks.js";
export function uid() {
    // Date.now(): milliseconds since 1970 → base‑36 string (e.g. "kxwbls")
    // Math.random(): 0–1 → base‑36, slice off "0." → 5 chars (e.g. "4f2h9")
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}
