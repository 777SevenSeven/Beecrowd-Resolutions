/*
 * Beecrowd | 1632 - Variações
 * Categoria: Strings | Nível 1 | Assunto: Ad-hoc
 * Link: https://judge.beecrowd.com/pt/problems/view/1632
 */

const fs = require('fs');

// ENTRADA
const dados = fs.readFileSync(0, 'utf8').trim().split(/\s+/);

const t = Number(dados[0]);
const especiais = 'AEIOS';
const saida = [];

// DESENVOLVIMENTO
for (let i = 1; i <= t; i++) {
    const senha = dados[i].toUpperCase();

    let variacoes = 1;

    for (const letra of senha) {
        if (especiais.includes(letra)) {
            variacoes *= 3;
        } else {
            variacoes *= 2;
        }
    }

    // SAÍDA
    saida.push(variacoes);
}

console.log(saida.join('\n'));