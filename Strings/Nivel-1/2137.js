/*
 * Beecrowd | 2137 - A Biblioteca do Senhor Severino
 * Categoria: Strings | Nível 1 | Assunto: Ordenação
 * Link: https://judge.beecrowd.com/pt/problems/view/2137
 */

const fs = require('fs');

// ENTRADA
const dados = fs.readFileSync(0, 'utf8').trim().split(/\s+/);

let pos = 0;
const saida = [];

// DESENVOLVIMENTO
while (pos < dados.length) {
    const N = Number(dados[pos++]);

    const livros = [];

    for (let i = 0; i < N; i++) {
        livros.push(dados[pos++]);
    }

    livros.sort();

    saida.push(...livros);
}

// SAÍDA
console.log(saida.join('\n'));