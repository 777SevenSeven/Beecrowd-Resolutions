/*
 * Beecrowd | 2975 - Anel
 * Categoria: Strings | Nível 5
 * Link: https://judge.beecrowd.com/pt/problems/view/2975
 */

const fs = require("fs");

// ENTRADA
const s = fs.readFileSync(0, "utf8").trim();
const n = s.length;

// DESENVOLVIMENTO

// Algoritmo de Booth: encontra a maior rotação.
const duplicada = s + s;

let i = 0;
let j = 1;
let k = 0;

while (i < n && j < n && k < n) {
    const a = duplicada[i + k];
    const b = duplicada[j + k];

    if (a === b) {
        k++;
    } else if (a < b) {
        i += k + 1;

        if (i <= j) {
            i = j + 1;
        }

        k = 0;
    } else {
        j += k + 1;

        if (j <= i) {
            j = i + 1;
        }

        k = 0;
    }
}

const melhor = Math.min(i, j);

// Calcula o menor período da string usando KMP.
const pi = new Array(n).fill(0);

for (let x = 1; x < n; x++) {
    let tamanho = pi[x - 1];

    while (tamanho > 0 && s[x] !== s[tamanho]) {
        tamanho = pi[tamanho - 1];
    }

    if (s[x] === s[tamanho]) {
        tamanho++;
    }

    pi[x] = tamanho;
}

let periodo = n - pi[n - 1];

if (n % periodo !== 0) {
    periodo = n;
}

const quantidade = n / periodo;
const menorIndice = (melhor % periodo) + 1;

// SAÍDA
console.log(`${quantidade} ${menorIndice}`);