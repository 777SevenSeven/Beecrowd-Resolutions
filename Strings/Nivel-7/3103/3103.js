/*
 * Beecrowd | 3103 - Número da Sorte
 * Categoria: Strings | Nível 7 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/3103
 */

const fs = require("fs");

// ENTRADA
const dados = fs.readFileSync(0, "utf8").trim().split(/\s+/);
const T = Number(dados[0]);

let indice = 1;
const saida = [];

// DESENVOLVIMENTO
for (let i = 0; i < T; i++) {
    const N = dados[indice++];

    const digitos = N.split("").sort();

    const posicao = digitos.findIndex(d => d !== "0");

    const primeiro = digitos[posicao];

    digitos.splice(posicao, 1);

    const numero = primeiro + digitos.join("");

    // SAÍDA
    saida.push(numero);
}

console.log(saida.join("\n"));