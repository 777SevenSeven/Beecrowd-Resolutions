/*
 * Beecrowd | 1364 - Emoticons :-)
 * Categoria: Strings | Nível 8 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/1364
 */

const entrada = require("fs").readFileSync(0, "utf8").split(/\r?\n/);

let indice = 0;
let saida = [];

while (indice < entrada.length) {
    let linha = entrada[indice++];

    if (linha === undefined || linha.trim() === "") {
        continue;
    }

    let [n, m] = linha.trim().split(/\s+/).map(Number);

    if (n === 0 && m === 0) {
        break;
    }

    let emoticons = [];

    for (let i = 0; i < n; i++) {
        emoticons.push(entrada[indice++]);
    }

    let total = 0;

    for (let i = 0; i < m; i++) {
        let texto = entrada[indice++];
        let intervalos = [];

        for (let emoticon of emoticons) {
            let inicio = 0;

            while (true) {
                let posicao = texto.indexOf(emoticon, inicio);

                if (posicao === -1) {
                    break;
                }

                let fim = posicao + emoticon.length - 1;

                intervalos.push([fim, posicao]);

                // Permite encontrar ocorrências sobrepostas
                inicio = posicao + 1;
            }
        }

        // Ordena pelo fim e depois pelo início
        intervalos.sort((a, b) => {
            return a[0] - b[0] || a[1] - b[1];
        });

        let ultima_posicao = -1;

        for (let [fim, inicio] of intervalos) {
            if (inicio > ultima_posicao) {
                total++;
                ultima_posicao = fim;
            }
        }
    }

    saida.push(String(total));
}

process.stdout.write(saida.join("\n") + (saida.length ? "\n" : ""));