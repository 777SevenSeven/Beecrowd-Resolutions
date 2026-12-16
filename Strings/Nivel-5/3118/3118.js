/*
 * Beecrowd | 3118 - Bactérias, Suas Loucas!
 * Categoria: Strings | Nível 5 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/3118
 */

const fs = require("fs");
const linhas = fs.readFileSync(0, "utf8").trim().split(/\r?\n/);
let indice = 0;

// ENTRADA
const [N, M] = linhas[indice++].split(" ").map(Number);

const regras = new Map();

for (let i = 0; i < M; i++) {
    const partes = linhas[indice++].split(" ");

    const grupo = partes[0];
    const resultado = partes[1];

    const tipo = grupo[0];
    const quantidade = grupo.length;

    if (!regras.has(tipo)) {
        regras.set(tipo, new Map());
    }

    regras.get(tipo).set(quantidade, resultado);
}

// DESENVOLVIMENTO
let bacterias = "A";

for (let segundo = 0; segundo < N; segundo++) {
    let proximaGeracao = "";

    let i = 0;

    while (i < bacterias.length) {
        const tipo = bacterias[i];
        const inicio = i;

        // Identifica o tamanho do grupo.
        while (i < bacterias.length && bacterias[i] === tipo) {
            i++;
        }

        const quantidade = i - inicio;

        // Aplica a regra correspondente.
        proximaGeracao += regras.get(tipo).get(quantidade);
    }

    bacterias = proximaGeracao;
}

// SAÍDA
let totalA = 0;
let totalB = 0;

for (const bacteria of bacterias) {
    if (bacteria === "A") {
        totalA++;
    } else {
        totalB++;
    }
}

console.log(totalA + " " + totalB);