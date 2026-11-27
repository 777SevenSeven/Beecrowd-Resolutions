/*
 * Beecrowd | 2694 - Problema com a Calculadora
 * Categoria: Strings | Nível 1 | Assunto: string, substring
 * Link: https://judge.beecrowd.com/pt/problems/view/2694
 */

const fs = require('fs');
const entrada = fs.readFileSync(0, 'utf8').trim().split(/\s+/);

const N = Number(entrada[0]);
const saida = [];

// ENTRADA
for (let i = 1; i <= N; i++) {
    const linha = entrada[i];

    // DESENVOLVIMENTO
    const numeros = linha.match(/\d+/g);

    const soma = numeros.reduce((total, numero) => {
        return total + Number(numero);
    }, 0);

    // SAÍDA
    saida.push(soma);
}

console.log(saida.join('\n'));