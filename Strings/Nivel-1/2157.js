/*
 * Beecrowd | 2157 - Sequência Espelho
 * Categoria: Strings | Nível 1 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/2157
 */

const fs = require('fs');

// ENTRADA
const dados = fs.readFileSync(0, 'utf8').trim().split(/\s+/);

const C = Number(dados[0]);
const saida = [];

let pos = 1;

// DESENVOLVIMENTO
for (let caso = 0; caso < C; caso++) {
    const B = Number(dados[pos++]);
    const E = Number(dados[pos++]);

    let sequencia = '';

    for (let i = B; i <= E; i++) {
        sequencia += i;
    }

    const espelho = sequencia.split('').reverse().join('');

    saida.push(sequencia + espelho);
}

// SAÍDA
console.log(saida.join('\n'));