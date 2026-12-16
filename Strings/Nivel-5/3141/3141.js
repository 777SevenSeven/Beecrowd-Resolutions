/*
 * Beecrowd | 3141 - Dúvida Etária
 * Categoria: Strings | Nível 5 | Assunto: Comparação de strings
 * Link: https://judge.beecrowd.com/pt/problems/view/3141
 */

const fs = require("fs");
const linhas = fs.readFileSync(0, "utf8").split(/\r?\n/);

// ENTRADA
const nome = linhas[0];
const dataAtual = linhas[1];
const nascimento = linhas[2];

const atual = dataAtual.split("/");
const nascimentoPartes = nascimento.split("/");

const diaAtual = Number(atual[0]);
const mesAtual = Number(atual[1]);
const anoAtual = Number(atual[2]);

const diaNascimento = Number(nascimentoPartes[0]);
const mesNascimento = Number(nascimentoPartes[1]);
const anoNascimento = Number(nascimentoPartes[2]);

// DESENVOLVIMENTO
let idade = anoAtual - anoNascimento;

const fezAniversario =
    mesAtual > mesNascimento ||
    (mesAtual === mesNascimento && diaAtual >= diaNascimento);

if (!fezAniversario) {
    idade--;
}

const aniversarioHoje =
    diaAtual === diaNascimento &&
    mesAtual === mesNascimento;

// SAÍDA
if (aniversarioHoje) {
    console.log("Feliz aniversario!");
}

console.log("Voce tem " + idade + " anos " + nome + ".");