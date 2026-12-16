/*
 * Beecrowd | 2954 - O Jogo
 * Categoria: Strings | Nível 6 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/2954
 */

const fs = require("fs");

// ENTRADA
const dados = fs.readFileSync(0, "utf8").split(/\r?\n/);
const N = Number(dados[0]);

// DESENVOLVIMENTO
const resultados = [];

for (const frase of dados.slice(1, N + 1)) {
    const palavras = frase.toLowerCase().match(/[a-zA-Z]+/g) || [];

    let maiorTempo = 0;
    let tempoAtual = 0;

    for (const palavra of palavras) {
        tempoAtual += palavra.length;

        if (palavra === "jogo" || palavra === "perdi") {
            maiorTempo = Math.max(maiorTempo, tempoAtual);
            tempoAtual = 0;
        }
    }

    maiorTempo = Math.max(maiorTempo, tempoAtual);
    resultados.push(String(maiorTempo));
}

// SAÍDA
console.log(resultados.join("\n"));