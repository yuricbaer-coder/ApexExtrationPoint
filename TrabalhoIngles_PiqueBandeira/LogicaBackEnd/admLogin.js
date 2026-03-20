const prompt = require("prompt-sync")();
let email = "adm@gmail.com";
let senha = "adm123";

function verifica() {
  const perguntaEmail = prompt("Qual o email? R:");
  const perguntaSenha = prompt("Qual o email? R:");

  if (perguntaEmail === email && perguntaSenha === senha) {
    console.log("aprovado");
  } else {
    console.log("reprovado");
  }
}

console.log(verifica());
