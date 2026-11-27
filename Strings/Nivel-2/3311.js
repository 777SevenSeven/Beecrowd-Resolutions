/*
 * Beecrowd | 3311 - Hudinho e o seu Trabalho
 * Categoria: Strings | Nível 2 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/3311
 */

const fs = require('fs');

// ENTRADA
const dados = fs.readFileSync(0, 'utf8').trim().split(/\s+/);

const n = Number(dados[0]);

// DESENVOLVIMENTO
const grupos = Array.from({ length: 26 }, () => []);

for (let i = 1; i <= n; i++) {
    const nome = dados[i];

    const indice = nome.toUpperCase().charCodeAt(0) - 65;

    grupos[indice].push(nome);
}

// SAÍDA
const resultado = [];

for (let i = 0; i < 26; i++) {
    resultado.push(...grupos[i]);
}

console.log(resultado.join('\n'));