/*
 * Beecrowd | 2087 - Conjuntos Bons e Ruins
 * Categoria: Strings | Nível 8 | Assunto: Trie
 * Link: https://judge.beecrowd.com/pt/problems/view/2087
 */

const fs = require("fs");

const entrada = fs.readFileSync(0, "utf8").trim().split(/\s+/);
let indice = 0;
const saida = [];

while (indice < entrada.length) {
    const n = Number(entrada[indice]);
    indice++;

    if (n === 0) {
        break;
    }

    const palavras = entrada.slice(indice, indice + n);
    indice += n;

    palavras.sort();

    let bom = true;

    for (let i = 0; i < n - 1; i++) {
        if (palavras[i + 1].startsWith(palavras[i])) {
            bom = false;
            break;
        }
    }

    if (bom) {
        saida.push("Conjunto Bom");
    } else {
        saida.push("Conjunto Ruim");
    }
}

process.stdout.write(saida.join("\n") + "\n");