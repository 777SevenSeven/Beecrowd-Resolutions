/*
 * Beecrowd | 2336 - ABC
 * Categoria: Strings | Nível 7
 * Link: https://judge.beecrowd.com/pt/problems/view/2336
 */

const fs = require("fs");

const texto = fs.readFileSync(0, "utf8");
const strings = texto.split(/\r?\n/);

if (strings[strings.length - 1] === "") {
    strings.pop();
}

const MOD = 1000000007;
const saida = [];

for (const s of strings) {
    let numero = 0;

    for (const letra of s) {
        const valor = letra.charCodeAt(0) - 65;

        numero = (numero * 26 + valor) % MOD;
    }

    saida.push(String(numero));
}

process.stdout.write(saida.join("\n") + (saida.length > 0 ? "\n" : ""));