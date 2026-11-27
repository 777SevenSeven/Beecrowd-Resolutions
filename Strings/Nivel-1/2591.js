/*
 * Beecrowd | 2591 - HameKameKa
 * Categoria: Strings | Nível 1 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/2591
 */

const fs = require('fs');
const entrada = fs.readFileSync(0, 'utf8').trim().split(/\s+/);

const C = Number(entrada[0]);
const saida = [];

// ENTRADA
for (let i = 1; i <= C; i++) {
    const palavra = entrada[i];

    // DESENVOLVIMENTO
    let totalA = 0;
    let primeiraSequencia = 0;

    // Conta todos os 'a'
    for (let j = 0; j < palavra.length; j++) {
        if (palavra[j] === 'a') {
            totalA++;
        }
    }

    // Conta os 'a' da primeira sequência
    for (let j = 1; j < palavra.length; j++) {
        if (palavra[j] === 'a') {
            primeiraSequencia++;
        } else {
            break;
        }
    }

    const segundaSequencia = totalA - primeiraSequencia;
    const quantidade = primeiraSequencia * segundaSequencia;

    // SAÍDA
    saida.push('k' + 'a'.repeat(quantidade));
}

console.log(saida.join('\n'));