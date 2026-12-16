/*
 * Beecrowd | 1284 - Digitando no Telefone Celular
 * Categoria: Strings | Nível 6 | Assunto: Árvore de Sufixo
 * Link: https://judge.beecrowd.com/pt/problems/view/1284
 */

const fs = require("fs");

// ENTRADA
const dados = fs.readFileSync(0, "utf8").trim().split(/\s+/);
let pos = 0;

const resultados = [];

while (pos < dados.length) {
    const N = Number(dados[pos]);
    pos++;

    const palavras = dados.slice(pos, pos + N);
    pos += N;

    palavras.sort();

    // DESENVOLVIMENTO
    let total = N;

    const pilha = [[0, N, 0]];

    while (pilha.length > 0) {
        const [inicio, fim, profundidade] = pilha.pop();

        // Palavras que terminam exatamente neste prefixo.
        let terminal = inicio;

        while (
            terminal < fim &&
            palavras[terminal].length === profundidade
        ) {
            terminal++;
        }

        // Separa os grupos pela próxima letra.
        const grupos = [];
        let i = terminal;

        while (i < fim) {
            const letra = palavras[i][profundidade];
            let j = i + 1;

            while (
                j < fim &&
                palavras[j][profundidade] === letra
            ) {
                j++;
            }

            grupos.push([i, j]);
            i = j;
        }

        // Precisa digitar a próxima letra se:
        // 1. O prefixo já é uma palavra; ou
        // 2. Existem várias letras possíveis.
        if (
            profundidade > 0 &&
            (terminal > inicio || grupos.length > 1)
        ) {
            total += fim - terminal;
        }

        for (const [a, b] of grupos) {
            pilha.push([a, b, profundidade + 1]);
        }
    }

    // SAÍDA
    resultados.push((total / N).toFixed(2));
}

process.stdout.write(resultados.join("\n") + "\n");