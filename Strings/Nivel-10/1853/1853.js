/*
 * Beecrowd | 1853 - O Jogo da Confiança de Daenerys
 * Categoria: Strings | Nível 10 | Assunto: Aho-Corasick, Grundy Number…
 * Link: https://judge.beecrowd.com/pt/problems/view/1853
 */

//variaveis
function resolver(adjetivos, strings, limites, L) {
    // Trie
    const filhos = [new Array(L).fill(-1)];
    const falha = [0];
    const proibido = [false];

    for (const palavra of adjetivos) {
        let estado = 0;

        for (const c of palavra) {
            const letra = c.charCodeAt(0) - 97;

            if (filhos[estado][letra] === -1) {
                filhos[estado][letra] = filhos.length;

                filhos.push(new Array(L).fill(-1));
                falha.push(0);
                proibido.push(false);
            }

            estado = filhos[estado][letra];
        }

        proibido[estado] = true;
    }

    // Aho-Corasick
    const fila = [];

    let inicioFila = 0;

    for (let letra = 0; letra < L; letra++) {
        const proximo = filhos[0][letra];

        if (proximo === -1) {
            filhos[0][letra] = 0;
        } else {
            fila.push(proximo);
        }
    }

    while (inicioFila < fila.length) {
        const estado = fila[inicioFila++];

        if (proibido[falha[estado]]) {
            proibido[estado] = true;
        }

        for (let letra = 0; letra < L; letra++) {
            const proximo = filhos[estado][letra];

            if (proximo === -1) {
                filhos[estado][letra] =
                    filhos[falha[estado]][letra];
            } else {
                falha[proximo] =
                    filhos[falha[estado]][letra];

                fila.push(proximo);
            }
        }
    }

    const quantidade = filhos.length;

    // Grundy por estado do automato e quantidade de letras adicionadas
    const maxF = Math.max(...limites);

    const grundy = Array.from(
        { length: quantidade },
        () => new Int32Array(maxF + 1)
    );

    for (let restantes = 1; restantes <= maxF; restantes++) {
        for (let estado = 0; estado < quantidade; estado++) {
            if (proibido[estado]) {
                continue;
            }

            const vistos = new Uint8Array(L + 1);

            for (let letra = 0; letra < L; letra++) {
                const proximo = filhos[estado][letra];

                let valor;

                if (proibido[proximo]) {
                    valor = 0;
                } else {
                    valor = grundy[proximo][restantes - 1];
                }

                if (valor <= L) {
                    vistos[valor] = 1;
                }
            }

            let g = 0;

            while (g <= L && vistos[g]) {
                g++;
            }

            grundy[estado][restantes] = g;
        }
    }

    // XOR dos Grundy de cada string
    let xorTotal = 0;

    for (let i = 0; i < strings.length; i++) {
        let estado = 0;

        for (const c of strings[i]) {
            estado = filhos[estado][c.charCodeAt(0) - 97];
        }

        xorTotal ^= grundy[estado][limites[i]];
    }

    return xorTotal !== 0 ? "Tyrion" : "Daenerys";
}

//entrada
const fs = require("fs");

const dados = fs.readFileSync(0, "utf8").trim().split(/\s+/);

let posicao = 0;
const saida = [];

//desenvolvimento
while (posicao < dados.length && dados[0] !== "") {
    const D = Number(dados[posicao++]);
    const L = Number(dados[posicao++]);

    const adjetivos = [];

    for (let i = 0; i < D; i++) {
        adjetivos.push(dados[posicao++]);
    }

    const S = Number(dados[posicao++]);

    const strings = [];
    const limites = [];

    for (let i = 0; i < S; i++) {
        strings.push(dados[posicao++]);
        limites.push(Number(dados[posicao++]));
    }

    //saida
    saida.push(resolver(adjetivos, strings, limites, L));
}

process.stdout.write(saida.join("\n") + (saida.length ? "\n" : ""));