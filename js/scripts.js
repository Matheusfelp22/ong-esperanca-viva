// Máscaras automáticas para CPF, telefone e CEP
document.addEventListener("DOMContentLoaded", function () {
  const cpf = document.getElementById("cpf");
  const telefone = document.getElementById("telefone");
  const cep = document.getElementById("cep");
  const form = document.getElementById("formCadastro");

  // Máscara CPF
  cpf.addEventListener("input", function () {
    let valor = cpf.value.replace(/\D/g, "");
    if (valor.length > 11) valor = valor.slice(0, 11);
    valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
    valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
    valor = valor.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
    cpf.value = valor;
  });

  // Máscara Telefone
  telefone.addEventListener("input", function () {
    let valor = telefone.value.replace(/\D/g, "");
    if (valor.length > 11) valor = valor.slice(0, 11);
    valor = valor.replace(/^(\d{2})(\d)/g, "($1) $2");
    valor = valor.replace(/(\d{5})(\d{4})$/, "$1-$2");
    telefone.value = valor;
  });

  // Máscara CEP
  cep.addEventListener("input", function () {
    let valor = cep.value.replace(/\D/g, "");
    if (valor.length > 8) valor = valor.slice(0, 8);
    valor = valor.replace(/(\d{5})(\d)/, "$1-$2");
    cep.value = valor;
  });

  // Validação simples antes do envio
  form.addEventListener("submit", function (event) {
    event.preventDefault(); // evita o envio real para testar

    // Verifica se todos os campos estão preenchidos
    const campos = form.querySelectorAll("input[required]");
    let todosPreenchidos = true;

    campos.forEach((campo) => {
      if (!campo.value.trim()) {
        campo.style.border = "2px solid red";
        todosPreenchidos = false;
      } else {
        campo.style.border = "1px solid #ccc";
      }
    });

    if (todosPreenchidos) {
      alert("✅ Cadastro realizado com sucesso!");
      form.reset(); // limpa o formulário
    } else {
      alert("⚠️ Preencha todos os campos obrigatórios!");
    }
  });
});
