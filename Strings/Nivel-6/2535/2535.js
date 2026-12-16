/*
 * Beecrowd | 2535 - Feira de Adoção
 * Categoria: Strings | Nível 6 | Assunto: Iniciante
 * Link: https://judge.beecrowd.com/pt/problems/view/2535
 */

const fs = require("fs");

// ENTRADA
const dados = fs.readFileSync(0, "utf8").split(/\r?\n/);
let pos = 0;

const saida = [];

while (pos < dados.length) {
    if (!dados[pos].trim()) {
        pos++;
        continue;
    }

    const N = Number(dados[pos]);
    pos++;

    // DESENVOLVIMENTO
    let total = 0;

    for (let i = 0; i < N; i++) {
        const especie = dados[pos];
        const raca = dados[pos + 1];
        const nome = dados[pos + 2];

        pos += 3;

        // Ignora a linha em branco após cada filhote.
        if (pos < dados.length && dados[pos] === "") {
            pos++;
        }

        if (especie !== "cachorro") {
            continue;
        }

        const palavras = nome.split(/\s+/);

        if (palavras.length < 2) {
            continue;
        }

        const inicialRaca = raca[0];

        if (palavras.some(palavra => palavra[0] === inicialRaca)) {
            total++;
        }
    }

    // SAÍDA
    saida.push(String(total));
}

process.stdout.write(saida.join("\n") + (saida.length > 0 ? "\n" : ""));