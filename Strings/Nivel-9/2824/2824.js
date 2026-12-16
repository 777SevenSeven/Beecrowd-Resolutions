/*
 * Beecrowd | 2824 - Pudim
 * Categoria: Strings | Nível 9
 * Link: https://judge.beecrowd.com/pt/problems/view/2824
 */

const entrada = require("fs").readFileSync(0);

let [busca, artigo] = entrada.toString().trim().split(/\s+/);

// Desenvolvimento
let mascaras = Array(256).fill(0n);

for (let i = 0; i < busca.length; i++) {
    let caractere = busca.charCodeAt(i);
    mascaras[caractere] |= 1n << BigInt(i);
}

let estado = 0n;

for (let i = 0; i < artigo.length; i++) {
    let caractere = artigo.charCodeAt(i);

    let x = mascaras[caractere] | estado;
    let y = (estado << 1n) | 1n;

    estado = x & ~(x - y);
}

// Contagem de bits ligados (popcount)
let resultado = 0;

while (estado > 0n) {
    estado &= estado - 1n;
    resultado++;
}

// Saída
console.log(resultado);