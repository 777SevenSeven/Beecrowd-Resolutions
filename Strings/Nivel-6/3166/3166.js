/*
 * Beecrowd | 3166 - Procurando Palavras na Diagonal Principal
 * Categoria: Strings | Nível 6 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/3166
 */

const fs = require("fs");

// ENTRADA
const dados = fs.readFileSync(0, "utf8").trim().split(/\s+/);

const N = Number(dados[0]);
const M = Number(dados[1]);
const P = Number(dados[2]);

const palavras = [];

for (let i = 0; i < N; i++) {
    palavras.push(dados[i + 3].toLowerCase());
}

const matriz = [];

for (let i = 0; i < M; i++) {
    matriz.push(dados[N + 3 + i].toLowerCase());
}

// DESENVOLVIMENTO
// Construção da Trie do Aho-Corasick.
const filhos = [new Map()];
const falha = [0];
const saida = [[]];

for (let indice = 0; indice < palavras.length; indice++) {
    const palavra = palavras[indice];

    const padroes = new Set([palavra, palavra.split("").reverse().join("")]);

    for (const padrao of padroes) {
        let no = 0;

        for (const letra of padrao) {
            if (!filhos[no].has(letra)) {
                filhos[no].set(letra, filhos.length);

                filhos.push(new Map());
                falha.push(0);
                saida.push([]);
            }

            no = filhos[no].get(letra);
        }

        saida[no].push(indice);
    }
}

// Construção dos links de falha.
const fila = [];

for (const filho of filhos[0].values()) {
    fila.push(filho);
}

let inicioFila = 0;

while (inicioFila < fila.length) {
    const no = fila[inicioFila++];

    for (const [letra, proximo] of filhos[no]) {
        let f = falha[no];

        while (f && !filhos[f].has(letra)) {
            f = falha[f];
        }

        falha[proximo] = filhos[f].get(letra) || 0;

        saida[proximo].push(...saida[falha[proximo]]);

        fila.push(proximo);
    }
}

// 0 = não encontrada
// 1 = diagonal principal
// 2 = acima
// 3 = abaixo
const resultado = Array(N).fill(0);

function procurar(linha, coluna, tipo) {
    let no = 0;

    while (linha < M && coluna < P) {
        const letra = matriz[linha][coluna];

        while (no && !filhos[no].has(letra)) {
            no = falha[no];
        }

        no = filhos[no].get(letra) || 0;

        for (const indice of saida[no]) {
            if (resultado[indice] === 0) {
                resultado[indice] = tipo;
            }
        }

        linha++;
        coluna++;
    }
}

// Diagonais que começam na primeira linha.
for (let coluna = 0; coluna < P; coluna++) {
    const tipo = coluna === 0 ? 1 : 2;
    procurar(0, coluna, tipo);
}

// Diagonais que começam na primeira coluna.
for (let linha = 1; linha < M; linha++) {
    procurar(linha, 0, 3);
}

// SAÍDA
const linhasSaida = [];

for (let i = 0; i < N; i++) {
    const palavra = palavras[i];
    const tipo = resultado[i];

    if (tipo === 1) {
        linhasSaida.push(`1 Palavra "${palavra}" na diagonal principal`);
    } else if (tipo === 2) {
        linhasSaida.push(`2 Palavra "${palavra}" acima da diagonal principal`);
    } else if (tipo === 3) {
        linhasSaida.push(`3 Palavra "${palavra}" abaixo da diagonal principal`);
    } else {
        linhasSaida.push(`4 Palavra "${palavra}" inexistente`);
    }
}

console.log(linhasSaida.join("\n"));