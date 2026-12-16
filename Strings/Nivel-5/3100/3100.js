/*
 * Beecrowd | 3100 - Os Dígitos da Sorte
 * Categoria: Strings | Nível 5 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/3100
 */

const fs = require("fs");

// ENTRADA
const n = fs.readFileSync(0, "utf8").trim();

// DESENVOLVIMENTO
let quantidadeCinco = 0;
let semCincos = "";

for (const digito of n) {
    if (digito === "5") {
        quantidadeCinco++;
    } else {
        semCincos += digito;
    }
}

const baseNumero = semCincos;

let primeiraPosicaoSete = baseNumero.indexOf("7");

if (primeiraPosicaoSete === -1) {
    primeiraPosicaoSete = baseNumero.length;
}

const resultado =
    baseNumero.substring(0, primeiraPosicaoSete) +
    "5".repeat(quantidadeCinco) +
    baseNumero.substring(primeiraPosicaoSete);

// SAÍDA
console.log(resultado);