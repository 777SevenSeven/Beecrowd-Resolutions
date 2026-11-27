/*
 * Beecrowd | 1278 - Justificador II
 * Categoria: Strings | Nível 1 | Assunto: Ad Hoc
 * Link: https://judge.beecrowd.com/pt/problems/view/1278
 */

const fs = require('fs');

// ENTRADA
const linhas = fs.readFileSync(0, 'utf8').split(/\r?\n/);

let pos = 0;
const saida = [];

while (pos < linhas.length) {
    const n = Number(linhas[pos++].trim());

    if (n === 0) break;

    // DESENVOLVIMENTO
    const texto = [];
    let maior = 0;

    for (let i = 0; i < n; i++) {
        // Remove espaços extras e mantém apenas um entre palavras
        const linha = linhas[pos++].trim().replace(/\s+/g, ' ');

        texto.push(linha);

        if (linha.length > maior) {
            maior = linha.length;
        }
    }

    // Justifica todas as linhas à direita
    for (let i = 0; i < n; i++) {
        texto[i] = texto[i].padStart(maior, ' ');
    }

    // SAÍDA
    if (saida.length > 0) {
        saida.push('');
    }

    saida.push(...texto);
}

console.log(saida.join('\n'));