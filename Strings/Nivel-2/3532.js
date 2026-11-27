/*
 * Beecrowd | 3532 - O H da Luana
 * Categoria: Strings | Nível 2 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/3532
 */

const fs = require('fs');

// ENTRADA
const dados = fs.readFileSync(0, 'utf8').trim().split(/\s+/);

const n = Number(dados[0]);

// DESENVOLVIMENTO
const vogais = 'aeiou';
const resultado = [];

for (let i = 1; i <= n; i++) {
    const palavra = dados[i];
    const ultimaLetra = palavra[palavra.length - 1];

    if (vogais.includes(ultimaLetra)) {
        resultado.push(palavra + 'h');
    } else {
        resultado.push(palavra);
    }
}

// SAÍDA
console.log(resultado.join('\n'));