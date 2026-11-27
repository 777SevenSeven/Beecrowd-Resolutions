/*
 * Beecrowd | 1803 - Matring
 * Categoria: Strings | Nível 1 | Assunto: string, matriz, ad-hoc
 * Link: https://judge.beecrowd.com/pt/problems/view/1803
 */

const fs = require('fs');

// ENTRADA
const linhas = fs.readFileSync(0, 'utf8').trim().split(/\r?\n/);

// DESENVOLVIMENTO
const matriz = linhas.map(linha => linha.trim());

const colunas = matriz[0].length;

// Monta os números das colunas
function obterColuna(indice) {
    let numero = '';

    for (let i = 0; i < 4; i++) {
        numero += matriz[i][indice];
    }

    return Number(numero);
}

const F = obterColuna(0);
const L = obterColuna(colunas - 1);

let resultado = '';

for (let i = 1; i < colunas - 1; i++) {
    const M = obterColuna(i);

    const C = (F * M + L) % 257;

    resultado += String.fromCharCode(C);
}

// SAÍDA
console.log(resultado);