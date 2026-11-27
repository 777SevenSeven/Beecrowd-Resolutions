/*
 * Beecrowd | 3300 - Números Má Sorte Recarregados
 * Categoria: Strings | Nível 2 | Assunto: Propriedades dos Números
 * Link: https://judge.beecrowd.com/pt/problems/view/3300
 */

const fs = require('fs');

// ENTRADA
const n = fs.readFileSync(0, 'utf8').trim();

// DESENVOLVIMENTO
const azarado = n.includes('13');

// SAÍDA
if (azarado) {
    console.log(n + ' es de Mala Suerte');
} else {
    console.log(n + ' NO es de Mala Suerte');
}