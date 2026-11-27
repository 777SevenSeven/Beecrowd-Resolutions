/*
 * Beecrowd | 1768 - Árvore de Natal
 * Categoria: Strings | Nível 1 | Assunto: Ad Hoc, substr
 * Link: https://judge.beecrowd.com/pt/problems/view/1768
 */

const fs = require('fs');

// ENTRADA
const dados = fs.readFileSync(0, 'utf8').trim().split(/\s+/);

const saida = [];

// DESENVOLVIMENTO
for (const valor of dados) {
    const n = Number(valor);

    // Copa da árvore
    for (let estrelas = 1; estrelas <= n; estrelas += 2) {
        const espacos = Math.floor((n - estrelas) / 2);

        saida.push(' '.repeat(espacos) + '*'.repeat(estrelas));
    }

    // Tronco da árvore
    saida.push(' '.repeat(Math.floor((n - 1) / 2)) + '*');
    saida.push(' '.repeat(Math.floor((n - 3) / 2)) + '***');

    // Linha em branco após cada árvore
    saida.push('');
}

// SAÍDA
console.log(saida.join('\n'));