/*
 * Beecrowd | 1235 - De Dentro para Fora
 * Categoria: Strings | Nível 5 | Assunto: String
 * Link: https://judge.beecrowd.com/pt/problems/view/1235
 */

const fs = require("fs");
const linhas = fs.readFileSync(0, "utf8").split(/\r?\n/);

const N = Number(linhas[0]);
const respostas = [];

for (let i = 1; i <= N; i++) {
    const frase = linhas[i];

    const meio = Math.floor(frase.length / 2);

    const esquerda = frase.slice(0, meio).split("").reverse().join("");
    const direita = frase.slice(meio).split("").reverse().join("");

    const resultado = esquerda + direita;

    respostas.push(resultado);
}

console.log(respostas.join("\n"));