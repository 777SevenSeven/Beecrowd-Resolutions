/*
 * Beecrowd | 1556 - Removendo Letras
 * Categoria: Strings | Nível 8 | Assunto: Força Bruta
 * Link: https://judge.beecrowd.com/pt/problems/view/1556
 */

const entrada = require("fs").readFileSync(0, "utf8").split(/\r?\n/);

let saida = [];

for (let linha of entrada) {
    let palavra = linha.trim();

    if (!palavra) {
        continue;
    }

    let subsequencias = new Set([""]);

    for (let caractere of palavra) {
        let novas = new Set();

        for (let subsequencia of subsequencias) {
            novas.add(subsequencia + caractere);
        }

        for (let subsequencia of novas) {
            subsequencias.add(subsequencia);
        }
    }

    subsequencias.delete("");

    let resultado = Array.from(subsequencias).sort();

    saida.push(resultado.join("\n"));
}

process.stdout.write(saida.join("\n\n") + "\n\n");