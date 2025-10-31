// js/utils/forms.js
import { Validators } from "./validators.js";

export function setupFormValidation(root = document) {
  root.querySelectorAll("form[data-validate]").forEach(form => attach(form));
}

function attach(form) {
  const key = form.getAttribute("data-storage") || form.id || "form";
  // Restore draft
  const draft = JSON.parse(localStorage.getItem(key) || "{}");
  for (const [name, value] of Object.entries(draft)) {
    const el = form.elements.namedItem(name);
    if (el && el.type !== "password") el.value = value;
  }
  // Persist draft
  form.addEventListener("input", (e) => {
    if (!e.target.name) return;
    const current = JSON.parse(localStorage.getItem(key) || "{}");
    current[e.target.name] = e.target.value;
    localStorage.setItem(key, JSON.stringify(current));
  });

  const fields = [...form.querySelectorAll("[data-rules]")];
  const errorBox = ensureErrorBox(form);

  const run = () => {
    const errors = [];
    fields.forEach(f => {
      const rules = parseRules(f.dataset.rules);
      const val = f.value;
      const msgs = [];
      rules.forEach(r => {
        const msg = r.validator(val, form);
        if (msg) msgs.push(msg);
      });
      setFieldState(f, msgs);
      if (msgs[0]) errors.push({ field: f.name || f.id, message: msgs[0] });
    });
    renderErrors(errorBox, errors);
    return errors.length === 0;
  };

  form.addEventListener("submit", (e) => {
    if (!run()) {
      e.preventDefault();
      form.querySelector(".form-errors").scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      // On success, clear draft
      localStorage.removeItem(key);
    }
  });

  form.addEventListener("blur", (e) => { if (e.target.matches("[data-rules]")) run(); }, true);
}

function parseRules(text) {
  // e.g. "required|email|min:3|match:#senha2|cpf|telefone"
  const parts = text.split("|").map(s => s.trim()).filter(Boolean);
  return parts.map(p => {
    if (p === "required") return { validator: Validators.required };
    if (p === "email") return { validator: Validators.email };
    if (p === "telefone") return { validator: Validators.telefone };
    if (p === "cpf") return { validator: Validators.cpf };
    if (p.startsWith("min:")) return { validator: Validators.min(parseInt(p.split(":")[1])) };
    if (p.startsWith("match:")) return { validator: Validators.match(p.split(":")[1]) };
    return { validator: () => null };
  });
}

function ensureErrorBox(form) {
  let box = form.querySelector(".form-errors");
  if (!box) {
    box = document.createElement("div");
    box.className = "form-errors";
    box.setAttribute("aria-live", "polite");
    form.prepend(box);
  }
  return box;
}
function renderErrors(box, errors) {
  if (!errors.length) { box.innerHTML = ""; return; }
  box.innerHTML = `<div class="alert error"><strong>Revise os campos:</strong><ul>${errors.map(e=>`<li><b>${e.field}:</b> ${e.message}</li>`).join("")}</ul></div>`;
}
function setFieldState(input, msgs) {
  input.classList.toggle("is-invalid", !!msgs.length);
  let hint = input.nextElementSibling;
  if (!hint || !hint.classList.contains("field-hint")) {
    hint = document.createElement("div");
    hint.className = "field-hint";
    input.insertAdjacentElement("afterend", hint);
  }
  hint.textContent = msgs[0] || "";
}
