/*
 * Beecrowd | 2035 - Projetando Camisetas
 * Categoria: Strings | Nível 8 | Assunto: Strings
 * Link: https://judge.beecrowd.com/pt/problems/view/2035
 */

const fs = require("fs");

const entrada = fs.readFileSync(0, "utf8").trim().split(/\s+/);
let indice = 0;
const saida = [];

while (indice < entrada.length) {
    const n = Number(entrada[indice]);
    indice++;

    if (n === -1) {
        break;
    }

    const equipeA = entrada.slice(indice, indice + n);
    indice += n;

    const equipeB = entrada.slice(indice, indice + n);
    indice += n;

    const filhos = [new Map()];
    const contagemA = [0];
    const contagemB = [0];

    const equipes = [
        [equipeA, contagemA],
        [equipeB, contagemB]
    ];

    for (const [equipe, contagem] of equipes) {
        for (const nome of equipe) {
            let no = 0;

            for (const caractere of nome) {
                let proximo = filhos[no].get(caractere);

                if (proximo === undefined) {
                    proximo = filhos.length;

                    filhos[no].set(caractere, proximo);

                    filhos.push(new Map());
                    contagemA.push(0);
                    contagemB.push(0);
                }

                no = proximo;
                contagem[no]++;
            }
        }
    }

    let resposta = 0;

    for (let no = 1; no < filhos.length; no++) {
        resposta += Math.min(contagemA[no], contagemB[no]);
    }

    saida.push(String(resposta));
}

process.stdout.write(saida.join("\n") + "\n");