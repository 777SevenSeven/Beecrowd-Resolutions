/*
 * Beecrowd | 2025 - Joulupukki
 * Categoria: Strings | Nível 5 | Assunto: Ad Hoc, substring
 * Link: https://judge.beecrowd.com/pt/problems/view/2025
 */

const fs = require("fs");
const linhas = fs.readFileSync(0, "utf8").split(/\r?\n/);

const N = Number(linhas[0]);

// Padrão equivalente ao regex do Python
const padrao = /(?<![A-Za-z])[A-Za-z]oulupukk[A-Za-z](?![A-Za-z])/g;

let resposta = "";

for (let i = 1; i <= N; i++) {
    const linha = linhas[i] + "\n";

    const resultado = linha.replace(padrao, "Joulupukki");

    resposta += resultado;
}

process.stdout.write(resposta);