// js/core/store.js
export class Store {
  constructor(key, initial = {}) {
    this.key = key;
    this.state = { ...initial, ...(JSON.parse(localStorage.getItem(key) || "{}")) };
    this.subs = new Set();
  }
  get() { return this.state; }
  set(partial) {
    this.state = { ...this.state, ...partial };
    localStorage.setItem(this.key, JSON.stringify(this.state));
    this.subs.forEach(fn => fn(this.state));
  }
  subscribe(fn) { this.subs.add(fn); return () => this.subs.delete(fn); }
}
