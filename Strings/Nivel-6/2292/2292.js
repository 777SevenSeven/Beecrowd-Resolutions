/*
 * Beecrowd | 2292 - Painel LED
 * Categoria: Strings | Nível 6 | Assunto: Binário, Ad hoc
 * Link: https://judge.beecrowd.com/pt/problems/view/2292
 */

const fs = require("fs");

// ENTRADA
const dados = fs.readFileSync(0, "utf8").trim().split(/\r?\n/);
const T = Number(dados[0]);

// DESENVOLVIMENTO
const saida = [];

for (let i = 1; i <= T; i++) {
    const [P, C] = dados[i].trim().split(/\s+/);

    let numero = 0n;

    // Converte o painel em um número binário.
    // A primeira lâmpada representa o bit menos significativo.
    for (let posicao = 0; posicao < P.length; posicao++) {
        if (P[posicao] === "O") {
            numero |= (1n << BigInt(posicao));
        }
    }

    // Soma a quantidade de alternâncias.
    const limite = 1n << BigInt(P.length);

    numero = (numero + BigInt(C)) % limite;

    const resultado = [];

    for (let posicao = 0; posicao < P.length; posicao++) {
        if ((numero >> BigInt(posicao)) & 1n) {
            resultado.push("O");
        } else {
            resultado.push("X");
        }
    }

    // SAÍDA
    saida.push(resultado.join(""));
}

process.stdout.write(saida.join("\n") + "\n");