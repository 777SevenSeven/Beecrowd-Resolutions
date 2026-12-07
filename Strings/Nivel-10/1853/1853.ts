/*
 * Beecrowd | 1853 - O Jogo da Confiança de Daenerys
 * Categoria: Strings | Nível 10 | Assunto: Aho-Corasick, Grundy Number…
 * Link: https://judge.beecrowd.com/pt/problems/view/1853
 */

//variaveis
function resolver(
    adjetivos: string[],
    strings: string[],
    limites: number[],
    L: number
): string {

    // Trie
    const filhos: number[][] = [new Array(L).fill(-1)];
    const falha: number[] = [0];
    const proibido: boolean[] = [false];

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
    const fila: number[] = [];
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
    let maxF = 0;

    for (const limite of limites) {
        if (limite > maxF) {
            maxF = limite;
        }
    }

    const grundy: Int32Array[] = [];

    for (let i = 0; i < quantidade; i++) {
        grundy.push(new Int32Array(maxF + 1));
    }

    for (let restantes = 1; restantes <= maxF; restantes++) {
        for (let estado = 0; estado < quantidade; estado++) {
            if (proibido[estado]) {
                continue;
            }

            const vistos = new Uint8Array(L + 1);

            for (let letra = 0; letra < L; letra++) {
                const proximo = filhos[estado][letra];

                let valor: number;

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

            while (g <= L && vistos[g] === 1) {
                g++;
            }

            grundy[estado][restantes] = g;
        }
    }

    // XOR dos Grundy de cada string
    let xorTotal = 0;

    for (let i = 0; i < strings.length; i++) {
        let estado = 0;

        for (let j = 0; j < strings[i].length; j++) {
            const letra = strings[i].charCodeAt(j) - 97;
            estado = filhos[estado][letra];
        }

        xorTotal ^= grundy[estado][limites[i]];
    }

    return xorTotal !== 0 ? "Tyrion" : "Daenerys";
}

//entrada
const fs = require("fs");

const dados: string[] = fs.readFileSync(0, "utf8")
    .trim()
    .split(/\s+/);

let posicao = 0;
const saida: string[] = [];

//desenvolvimento
while (posicao < dados.length && dados[0] !== "") {
    const D: number = Number(dados[posicao++]);
    const L: number = Number(dados[posicao++]);

    const adjetivos: string[] = [];

    for (let i = 0; i < D; i++) {
        adjetivos.push(dados[posicao++]);
    }

    const S: number = Number(dados[posicao++]);

    const strings: string[] = [];
    const limites: number[] = [];

    for (let i = 0; i < S; i++) {
        strings.push(dados[posicao++]);
        limites.push(Number(dados[posicao++]));
    }

    //saida
    saida.push(resolver(adjetivos, strings, limites, L));
}

process.stdout.write(
    saida.join("\n") + (saida.length > 0 ? "\n" : "")
);