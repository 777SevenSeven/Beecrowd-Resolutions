/*
 * Beecrowd | 1664 - Bullshit Bingo
 * Categoria: Strings | Nível 7 | Assunto: Processamento de Strings
 * Link: https://judge.beecrowd.com/pt/problems/view/1664
 */

const fs = require("fs");

const texto = fs.readFileSync(0, "utf8");

const palavras = texto.match(/[a-zA-Z]+/g) || [];

const jogo = new Set();
let soma = 0;
let quantidadeJogos = 0;

for (let palavra of palavras) {
    palavra = palavra.toLowerCase();

    if (palavra === "bullshit") {
        soma += jogo.size;
        quantidadeJogos++;
        jogo.clear();
    } else {
        jogo.add(palavra);
    }
}

if (quantidadeJogos === 0) {
    console.log("0 / 1");
} else {
    function mdc(a, b) {
        while (b !== 0) {
            const resto = a % b;
            a = b;
            b = resto;
        }

        return a;
    }

    const divisor = mdc(soma, quantidadeJogos);

    const numerador = soma / divisor;
    const denominador = quantidadeJogos / divisor;

    console.log(`${numerador} / ${denominador}`);
}