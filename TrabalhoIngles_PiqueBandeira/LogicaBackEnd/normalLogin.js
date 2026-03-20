const prompt = require("prompt-sync")();

function emailValido(email) {
  // regex simples para validar email
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

function senhaForte(senha) {
  // mínimo 8 caracteres, 1 maiúscula, 1 número
  const regex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
  return regex.test(senha);
}

function verifica() {
  let email = prompt("Digite seu email: ");
  let senha = prompt("Digite sua senha: ");

  if (!emailValido(email)) {
    return "❌ Email inválido!";
  }

  if (!senhaForte(senha)) {
    return "❌ Senha fraca! (mín 8 caracteres, 1 maiúscula e 1 número)";
  }

  return "✅ Cadastro aprovado!";
}

console.log(verifica());
