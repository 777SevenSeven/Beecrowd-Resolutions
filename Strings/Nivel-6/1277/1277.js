/*
 * Beecrowd | 1277 - Pouca Frequência
 * Categoria: Strings | Nível 6 | Assunto: Ad Hoc
 * Link: https://judge.beecrowd.com/pt/problems/view/1277
 */

const fs = require("fs");

// ENTRADA
const dados = fs.readFileSync(0, "utf8").trim().split(/\s+/);

let indice = 0;
const T = Number(dados[indice++]);

// DESENVOLVIMENTO
const saida = [];

for (let caso = 0; caso < T; caso++) {
    const N = Number(dados[indice++]);
    const nomes = dados.slice(indice, indice + N);
    indice += N;

    const frequencias = dados.slice(indice, indice + N);
    indice += N;

    const reprovados = [];

    for (let i = 0; i < N; i++) {
        const registro = frequencias[i];

        const presencas = (registro.match(/P/g) || []).length;
        const aulas = presencas + (registro.match(/A/g) || []).length;

        const percentual = presencas / aulas;

        if (percentual < 0.75) {
            reprovados.push(nomes[i]);
        }
    }

    // SAÍDA
    saida.push(reprovados.join(" "));
}

process.stdout.write(saida.join("\n") + "\n");