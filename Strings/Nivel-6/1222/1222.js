/*
 * Beecrowd | 1222 - Concurso de Contos
 * Categoria: Strings | Nível 6 | Assunto: String, Ad Hoc, Método Gulo…
 * Link: https://judge.beecrowd.com/pt/problems/view/1222
 */

const fs = require("fs");

// ENTRADA
const dados = fs.readFileSync(0, "utf8").split(/\r?\n/);
let i = 0;

const saida = [];

// DESENVOLVIMENTO
while (i < dados.length) {
    if (dados[i].trim() === "") {
        i++;
        continue;
    }

    const [N, L, C] = dados[i].trim().split(/\s+/).map(Number);
    const palavras = (dados[i + 1] || "").trim().split(/\s+/);

    i += 2;

    let linhas = 1;
    let paginas = 1;
    let caracteres = 0;

    for (const palavra of palavras) {
        const tamanho = palavra.length;

        if (caracteres === 0) {
            caracteres = tamanho;
        } else if (caracteres + 1 + tamanho <= C) {
            caracteres += 1 + tamanho;
        } else {
            linhas++;
            caracteres = tamanho;

            if (linhas > L) {
                paginas++;
                linhas = 1;
            }
        }
    }

    // SAÍDA
    saida.push(String(paginas));
}

process.stdout.write(saida.join("\n") + (saida.length > 0 ? "\n" : ""));