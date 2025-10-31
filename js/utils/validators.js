// js/utils/validators.js
export const Validators = {
  required: (v) => (v?.toString().trim() ? null : "Campo obrigatório"),
  email: (v) => /.+@.+\..+/.test(v) ? null : "E-mail inválido",
  telefone: (v) => /^\(?\d{2}\)?\s?\d{4,5}-?\d{4}$/.test(v) ? null : "Telefone inválido",
  min: (n) => (v) => (v && v.length >= n ? null : `Mínimo de ${n} caracteres`),
  match: (selector) => (v, form) => {
    const other = form.querySelector(selector)?.value || "";
    return v === other ? null : "Campos não conferem";
  },
  cpf: (v) => {
    v = (v||"").replace(/[^\d]+/g,"");
    if (!v || v.length !== 11 || /^(\d)\1+$/.test(v)) return "CPF inválido";
    const calc = (base) => {
      let s=0; for (let i=0;i<base.length;i++) s += parseInt(base[i]) * ((base.length+1)-i);
      const r = (s*10)%11; return r===10?0:r;
    };
    const d1 = calc(v.slice(0,9)), d2 = calc(v.slice(0,10));
    return (d1===+v[9] && d2===+v[10]) ? null : "CPF inválido";
  }
};
