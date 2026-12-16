/*
 * Beecrowd | 2502 - Decifrando a Carta Criptografada
 * Categoria: Strings | Nível 5
 * Link: https://judge.beecrowd.com/pt/problems/view/2502
 */

const fs = require("fs");
const linhas = fs.readFileSync(0, "utf8").split(/\r?\n/);

let indice = 0;
const saida = [];

while (indice < linhas.length) {
    const linha = linhas[indice++];

    if (linha.trim() === "") continue;

    const [C, N] = linha.trim().split(/\s+/).map(Number);

    const cifra = linhas[indice++];
    const substituicao = linhas[indice++];

    // Construção do mapa de substituição
    const mapa = new Map();

    for (let i = 0; i < Math.min(cifra.length, substituicao.length); i++) {
        const a = cifra[i];
        const b = substituicao[i];

        const origemA = a.toLowerCase();
        const origemB = b.toLowerCase();

        const destinoA = b.toLowerCase();
        const destinoB = a.toLowerCase();

        mapa.set(origemA, destinoA);
        mapa.set(origemB, destinoB);
    }

    // Processamento das frases
    for (let i = 0; i < N; i++) {
        const frase = linhas[indice++];
        const resultado = [];

        for (const c of frase) {
            const chave = c.toLowerCase();

            if (!mapa.has(chave)) {
                resultado.push(c);
                continue;
            }

            let destino = mapa.get(chave);

            // Preserva maiúsculas e minúsculas
            if (/[a-z]/i.test(destino)) {
                if (c >= "A" && c <= "Z") {
                    destino = destino.toUpperCase();
                } else {
                    destino = destino.toLowerCase();
                }
            }

            resultado.push(destino);
        }

        saida.push(resultado.join(""));
    }

    saida.push("");
}

process.stdout.write(saida.join("\n") + "\n");