/*
 * Beecrowd | 1781 - Guga e a String
 * Categoria: Strings | Nível 8
 * Link: https://judge.beecrowd.com/pt/problems/view/1781
 */

const entrada = require("fs").readFileSync(0, "utf8").trim().split(/\s+/);

let indice = 0;
let saida = [];

let T = Number(entrada[indice++]);

let vogais = new Set(["a", "e", "i", "o", "u"]);

for (let caso = 1; caso <= T; caso++) {
    let s = entrada[indice++];
    let n = s.length;

    let pos_vogais = [];
    let pos_consoantes = [];

    let caracteres_vogais = [];
    let caracteres_consoantes = [];

    let rank_vogais = Array(n).fill(0);
    let rank_consoantes = Array(n).fill(0);

    for (let i = 0; i < n; i++) {
        let caractere = s[i];

        if (vogais.has(caractere)) {
            rank_vogais[i] = pos_vogais.length;
            pos_vogais.push(i);
            caracteres_vogais.push(caractere);
        } else {
            rank_consoantes[i] = pos_consoantes.length;
            pos_consoantes.push(i);
            caracteres_consoantes.push(caractere);
        }
    }

    let quantidade_vogais = pos_vogais.length;
    let quantidade_consoantes = pos_consoantes.length;

    let deslocamento_vogais = 0;
    let deslocamento_consoantes = 0;

    let Q = Number(entrada[indice++]);

    saida.push(`Caso #${caso}:`);

    for (let q = 0; q < Q; q++) {
        let tipo = Number(entrada[indice++]);

        if (tipo === 0) {
            let x = Number(entrada[indice++]);

            if (quantidade_vogais > 0) {
                deslocamento_vogais =
                    (deslocamento_vogais + x) % quantidade_vogais;
            }

        } else if (tipo === 1) {
            let x = Number(entrada[indice++]);

            if (quantidade_consoantes > 0) {
                deslocamento_consoantes =
                    (deslocamento_consoantes + x) % quantidade_consoantes;
            }

        } else {
            let resultado = Array(n);

            for (let rank = 0; rank < quantidade_vogais; rank++) {
                let posicao = pos_vogais[rank];

                let origem =
                    (rank - deslocamento_vogais + quantidade_vogais)
                    % quantidade_vogais;

                resultado[posicao] = caracteres_vogais[origem];
            }

            for (let rank = 0; rank < quantidade_consoantes; rank++) {
                let posicao = pos_consoantes[rank];

                let origem =
                    (rank - deslocamento_consoantes + quantidade_consoantes)
                    % quantidade_consoantes;

                resultado[posicao] = caracteres_consoantes[origem];
            }

            saida.push(resultado.join(""));
        }
    }
}

process.stdout.write(saida.join("\n") + "\n");