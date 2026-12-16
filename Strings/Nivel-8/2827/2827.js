/*
 * Beecrowd | 2827 - Contador de Tokens
 * Categoria: Strings | Nível 8
 * Link: https://judge.beecrowd.com/pt/problems/view/2827
 */

const fs = require("fs");

const s = fs.readFileSync(0, "utf8").split(/\r?\n/)[0].toLowerCase();

const tokens = new Map();

for (let i = 0; i < s.length - 1; i++) {
    const token = s.slice(i, i + 2);

    tokens.set(token, (tokens.get(token) || 0) + 1);
}

if (tokens.size > 0) {
    let melhorToken = "";
    let melhorContagem = -1;

    for (const [token, contagem] of tokens) {
        if (
            contagem > melhorContagem ||
            (contagem === melhorContagem && token < melhorToken)
        ) {
            melhorToken = token;
            melhorContagem = contagem;
        }
    }

    console.log(`${melhorToken}:${melhorContagem}`);
}