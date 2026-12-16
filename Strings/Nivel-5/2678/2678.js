/*
 * Beecrowd | 2678 - Discagem de Voz
 * Categoria: Strings | Nível 5
 * Link: https://judge.beecrowd.com/pt/problems/view/2678
 */

const fs = require("fs");
const linhas = fs.readFileSync(0, "utf8").split(/\r?\n/);

const teclado = {};

teclado["A"] = "2";
teclado["B"] = "2";
teclado["C"] = "2";

teclado["D"] = "3";
teclado["E"] = "3";
teclado["F"] = "3";

teclado["G"] = "4";
teclado["H"] = "4";
teclado["I"] = "4";

teclado["J"] = "5";
teclado["K"] = "5";
teclado["L"] = "5";

teclado["M"] = "6";
teclado["N"] = "6";
teclado["O"] = "6";

teclado["P"] = "7";
teclado["Q"] = "7";
teclado["R"] = "7";
teclado["S"] = "7";

teclado["T"] = "8";
teclado["U"] = "8";
teclado["V"] = "8";

teclado["W"] = "9";
teclado["X"] = "9";
teclado["Y"] = "9";
teclado["Z"] = "9";

const respostas = [];

for (const linha of linhas) {
    const resultado = [];

    for (const c of linha) {
        if (c >= "A" && c <= "Z" || c >= "a" && c <= "z") {
            resultado.push(teclado[c.toUpperCase()]);
        } else if ("0123456789*#".includes(c)) {
            resultado.push(c);
        }
    }

    respostas.push(resultado.join(""));
}

console.log(respostas.join("\n"));