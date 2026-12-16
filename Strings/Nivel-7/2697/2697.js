/*
 * Beecrowd | 2697 - Sequencia Completa de Naebbirac
 * Categoria: Strings | Nível 7
 * Link: https://judge.beecrowd.com/pt/problems/view/2697
 */

const fs = require("fs");

const dados = fs.readFileSync(0, "utf8").trim().split(/\s+/).map(Number);

// ENTRADA
const K = dados[0];
const N = dados[1];
const S = dados.slice(2);

// DESENVOLVIMENTO
const contagem = Array(K + 1).fill(0);

for (const x of S) {
    contagem[x]++;
}

let resposta = "*";

// Verifica se é necessário adicionar um número
if ((N + 1) % K === 0) {
    const q = (N + 1) / K;

    const faltando = [];
    const corretos = [];

    for (let i = 1; i <= K; i++) {
        if (contagem[i] === q - 1) faltando.push(i);
        if (contagem[i] === q) corretos.push(i);
    }

    if (faltando.length === 1 && corretos.length === K - 1) {
        resposta = "+" + faltando[0];
    }
}

// Verifica se é necessário remover um número
if ((N - 1) % K === 0) {
    const q = (N - 1) / K;

    const excesso = [];
    const corretos = [];

    for (let i = 1; i <= K; i++) {
        if (contagem[i] === q + 1) excesso.push(i);
        if (contagem[i] === q) corretos.push(i);
    }

    if (excesso.length === 1 && corretos.length === K - 1) {
        resposta = "-" + excesso[0];
    }
}

// Verifica se é necessário substituir um número
if (N % K === 0) {
    const q = N / K;

    const excesso = [];
    const faltando = [];
    const corretos = [];

    for (let i = 1; i <= K; i++) {
        if (contagem[i] === q + 1) excesso.push(i);
        if (contagem[i] === q - 1) faltando.push(i);
        if (contagem[i] === q) corretos.push(i);
    }

    if (
        excesso.length === 1 &&
        faltando.length === 1 &&
        corretos.length === K - 2
    ) {
        resposta = "-" + excesso[0] + " +" + faltando[0];
    }
}

// SAÍDA
console.log(resposta);