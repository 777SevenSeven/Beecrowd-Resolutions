/*
 * Beecrowd | 1519 - Abreviações
 * Categoria: Strings | Nível 6 | Assunto: Mapa, STL Maps
 * Link: https://judge.beecrowd.com/pt/problems/view/1519
 */

const fs = require("fs");

// ENTRADA
const linhas = fs.readFileSync(0, "utf8").split(/\r?\n/);
const saida = [];

for (const linha of linhas) {
    const palavras = linha.trim().split(/\s+/);

    if (palavras.length === 1 && palavras[0] === ".") {
        break;
    }

    if (linha.trim() === "") {
        continue;
    }

    // DESENVOLVIMENTO
    const frequencias = new Map();

    for (const palavra of palavras) {
        frequencias.set(
            palavra,
            (frequencias.get(palavra) || 0) + 1
        );
    }

    const melhores = new Map();

    for (const [palavra, quantidade] of frequencias) {
        const economia = quantidade * (palavra.length - 2);

        if (economia <= 0) {
            continue;
        }

        const inicial = palavra[0];

        if (
            !melhores.has(inicial) ||
            economia > melhores.get(inicial).economia
        ) {
            melhores.set(inicial, {
                economia: economia,
                palavra: palavra
            });
        }
    }

    const abreviadas = new Map();

    for (const [inicial, dados] of melhores) {
        abreviadas.set(inicial, dados.palavra);
    }

    const frase = palavras.map(palavra => {
        const inicial = palavra[0];

        if (abreviadas.get(inicial) === palavra) {
            return inicial + ".";
        }

        return palavra;
    }).join(" ");

    // SAÍDA
    saida.push(frase);

    const escolhidas = Array.from(abreviadas.entries())
        .sort((a, b) => a[0].localeCompare(b[0]));

    saida.push(String(escolhidas.length));

    for (const [inicial, palavra] of escolhidas) {
        saida.push(inicial + ". = " + palavra);
    }
}

process.stdout.write(saida.join("\n") + (saida.length > 0 ? "\n" : ""));