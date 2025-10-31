// js/core/router.js
export class Router {
  /** @param {{routes: Record<string, ()=>Promise<string>|string>, outlet: HTMLElement}} opts */
  constructor({ routes, outlet }) {
    this.routes = routes;
    this.outlet = outlet;
    this.handle = this.handle.bind(this);
  }
  start() {
    window.addEventListener("hashchange", this.handle);
    window.addEventListener("load", this.handle);
    this.handle();
  }
  async handle() {
    const path = (location.hash.replace(/^#/, "") || "/").replace(/\/+$/, "") || "/";
    const route = this.routes[path] ? path : "/";
    try {
      const html = await this.resolve(this.routes[route]);
      this.outlet.innerHTML = html;
      window.dispatchEvent(new CustomEvent("route:loaded", { detail: { route } }));
    } catch (e) {
      console.error(e);
      this.outlet.innerHTML = `<section class="container"><h2>Erro ao carregar</h2><pre>${e.message}</pre></section>`;
    }
    this.activateNav(route);
  }
  async resolve(handler) {
    const res = handler();
    return typeof res === "string" ? res : await res;
  }
  activateNav(route) {
    document.querySelectorAll("nav a[data-route]").forEach(a => {
      const r = a.getAttribute("data-route") || "/";
      a.classList.toggle("active", r === route);
    });
  }
}
