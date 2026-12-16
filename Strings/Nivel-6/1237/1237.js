/*
 * Beecrowd | 1237 - Comparação de Substring
 * Categoria: Strings | Nível 6 | Assunto: Maior Subsequência Comum (L…
 * Link: https://judge.beecrowd.com/pt/problems/view/1237
 */

const fs = require("fs");

// ENTRADA
const linhas = fs.readFileSync(0, "utf8").split(/\r?\n/);

// DESENVOLVIMENTO
const saida = [];

for (let i = 0; i + 1 < linhas.length; i += 2) {
    const a = linhas[i];
    const b = linhas[i + 1];

    let menor = 0;
    let maior = Math.min(a.length, b.length);
    let resposta = 0;

    while (menor <= maior) {
        const meio = Math.floor((menor + maior) / 2);
        let encontrou = false;

        const partes = new Set();

        for (let j = 0; j <= a.length - meio; j++) {
            partes.add(a.substring(j, j + meio));
        }

        for (let j = 0; j <= b.length - meio; j++) {
            if (partes.has(b.substring(j, j + meio))) {
                encontrou = true;
                break;
            }
        }

        if (encontrou) {
            resposta = meio;
            menor = meio + 1;
        } else {
            maior = meio - 1;
        }
    }

    // SAÍDA
    saida.push(String(resposta));
}

process.stdout.write(saida.join("\n") + (saida.length > 0 ? "\n" : ""));