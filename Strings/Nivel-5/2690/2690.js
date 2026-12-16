/*
 * Beecrowd | 2690 - Nova Senha RA
 * Categoria: Strings | Nível 5
 * Link: https://judge.beecrowd.com/pt/problems/view/2690
 */

const fs = require("fs");
const linhas = fs.readFileSync(0, "utf8").split(/\r?\n/);

const N = Number(linhas[0]);

const grupos = [
    ["GQ", "aku", "0"],
    ["IS", "blv", "1"],
    ["EOY", "cmw", "2"],
    ["FPZ", "dnx", "3"],
    ["JT", "eoy", "4"],
    ["DNX", "fpz", "5"],
    ["AKU", "gq", "6"],
    ["CMW", "hr", "7"],
    ["BLV", "is", "8"],
    ["HR", "jt", "9"]
];

// Construção do mapa
const mapa = {};

for (const [maiusculas, minusculas, numero] of grupos) {
    for (const letra of maiusculas + minusculas) {
        mapa[letra] = numero;
    }
}

const resultados = [];

for (let i = 1; i <= N; i++) {
    const senha = linhas[i];
    const numeros = [];

    for (const caractere of senha) {
        if (caractere !== " ") {
            numeros.push(mapa[caractere]);
        }
    }

    // Limita o resultado aos primeiros 12 caracteres
    resultados.push(numeros.join("").slice(0, 12));
}

console.log(resultados.join("\n"));