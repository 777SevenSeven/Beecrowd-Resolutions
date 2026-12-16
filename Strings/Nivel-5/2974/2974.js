/*
 * Beecrowd | 2974 - Fechadura
 * Categoria: Strings | Nível 5
 * Link: https://judge.beecrowd.com/pt/problems/view/2974
 */


const fs = require("fs");
const linhas = fs.readFileSync(0, "utf8").split(/\r?\n/);

const n = Number(linhas[0]);
const palavras = linhas.slice(1, n + 1);

const primeira = palavras[0];

for (let tamanho = primeira.length; tamanho >= 1; tamanho--) {
    for (let inicio = 0; inicio <= primeira.length - tamanho; inicio++) {
        const trecho = primeira.slice(inicio, inicio + tamanho);

        const existeEmTodas = palavras
            .slice(1)
            .every(palavra => palavra.includes(trecho));

        if (existeEmTodas) {
            console.log(trecho);
            process.exit(0);
        }
    }
}
