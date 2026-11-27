/*
 * Beecrowd | 2587 - Jetiqui
 * Categoria: Strings | Nível 1 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/2587
 */

const fs = require('fs');

// ENTRADA
const dados = fs.readFileSync(0, 'utf8').trim().split(/\s+/);

const C = Number(dados[0]);
const saida = [];

let pos = 1;

// DESENVOLVIMENTO
for (let caso = 0; caso < C; caso++) {
    const palavra1 = dados[pos++];
    const palavra2 = dados[pos++];
    const incompleta = dados[pos++];

    let possivel = false;

    for (let i = 0; i < incompleta.length; i++) {
        if (incompleta[i] !== '_') continue;

        for (let j = 0; j < incompleta.length; j++) {
            if (incompleta[j] !== '_' || i === j) continue;

            if (palavra1[i] === palavra2[j]) {
                possivel = true;
                break;
            }
        }

        if (possivel) break;
    }

    saida.push(possivel ? 'Y' : 'N');
}

// SAÍDA
console.log(saida.join('\n'));