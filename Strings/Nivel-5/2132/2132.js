/*
 * Beecrowd | 2132 - Não é Mais Um Joguinho Canadense!
 * Categoria: Strings | Nível 5 | Assunto: Strings, Contagem
 * Link: https://judge.beecrowd.com/pt/problems/view/2132
 */

const fs = require("fs");
const palavras = fs.readFileSync(0, "utf8").trim().split(/\s+/);

const resultados = [];

for (let k = 0; k < palavras.length; k++) {
    const palavra = palavras[k];
    const n = palavra.length;

    let total = 0n;

    for (let i = 0; i < n; i++) {
        if (palavra[i] === "b") {
            total += 2n ** BigInt(n - i - 1);
        }
    }

    // Saída
    resultados.push(`Palavra ${k + 1}\n${total.toString()}`);
}

if (palavras[0] !== "") {
    process.stdout.write(resultados.join("\n\n") + "\n\n");
}