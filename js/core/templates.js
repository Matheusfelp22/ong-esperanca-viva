// js/core/templates.js
/** Simple tagged template that joins parts safely */
export const html = (strings, ...values) =>
  strings.reduce((acc, s, i) => acc + s + (values[i] ?? ""), "");

/** Fetch an external HTML page and return the inner content of <main> if present */
export async function fetchView(url) {
  const res = await fetch(url, { cache: "no-cache" });
  if (!res.ok) throw new Error(`Falha ao buscar ${url}: ${res.status}`);
  const text = await res.text();
  const doc = new DOMParser().parseFromString(text, "text/html");
  const main = doc.querySelector("main") || doc.body;
  return main.innerHTML;
}
