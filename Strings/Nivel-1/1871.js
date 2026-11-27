/*
 * Beecrowd | 1871 - Zero vale Zero
 * Categoria: Strings | Nível 1
 * Link: https://judge.beecrowd.com/pt/problems/view/1871
 */

const fs = require('fs');

// ENTRADA
const dados = fs.readFileSync(0, 'utf8').trim().split(/\s+/);

const saida = [];

// DESENVOLVIMENTO
for (let i = 0; i < dados.length; i += 2) {
    const M = Number(dados[i]);
    const N = Number(dados[i + 1]);

    if (M === 0 && N === 0) {
        break;
    }

    const soma = M + N;

    const resultado = String(soma).replace(/0/g, '');

    saida.push(resultado);
}

// SAÍDA
console.log(saida.join('\n'));