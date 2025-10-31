// js/app.js
import { Router } from "./core/router.js";
import { Home } from "./views/home.js";
import { Projetos } from "./views/projetos.js";
import { Cadastro } from "./views/cadastro.js";
import { setupFormValidation } from "./utils/forms.js";

function ready(fn){document.readyState!=="loading"?fn():document.addEventListener("DOMContentLoaded",fn);}

ready(() => {
  // Ensure main outlet exists
  let outlet = document.getElementById("app");
  if (!outlet) {
    outlet = document.createElement("main");
    outlet.id = "app";
    const hero = document.querySelector("header") || document.body;
    hero.insertAdjacentElement("afterend", outlet);
  }

  const router = new Router({
    outlet,
    routes: {
      "/": Home,
      "/projetos": Projetos,
      "/cadastro": Cadastro,
    }
  });
  router.start();

  // Convert nav links to SPA
  document.querySelectorAll('nav a[href$=".html"]').forEach(a => {
    const href = a.getAttribute("href");
    const route = href.includes("projetos") ? "/projetos" :
                  href.includes("cadastro") ? "/cadastro" : "/";
    a.setAttribute("data-route", route);
    a.setAttribute("href", `#${route}`);
  });

  // Re-apply validation when a new view is loaded
  window.addEventListener("route:loaded", () => {
    setupFormValidation(outlet);
  });
});
