/*
 * Beecrowd | 1859 - Arqueologia Congelante
 * Categoria: Strings | Nível 10 | Assunto: Sufixos, corte mínimo
 * Link: https://judge.beecrowd.com/pt/problems/view/1859
 */

import * as fs from 'fs';

const MOD1 = 1000000007;
const MOD2 = 1000000009;
const BASE = 911382;

//variaveis
function inserirHashes(
    s: string,
    k: number,
    indice: number,
    capacidade: number,
    h1Tabela: Float64Array,
    h2Tabela: Float64Array,
    mascara1: Uint32Array,
    mascara2: Uint32Array
): void {
    const n = s.length;
    const texto = s + s.substring(0, k - 1);

    let h1 = 0;
    let h2 = 0;

    for (let i = 0; i < k; i++) {
        const c = texto.charCodeAt(i);

        h1 = (h1 * BASE + c) % MOD1;
        h2 = (h2 * BASE + c) % MOD2;
    }

    let pot1 = 1;
    let pot2 = 1;

    for (let i = 1; i < k; i++) {
        pot1 = (pot1 * BASE) % MOD1;
        pot2 = (pot2 * BASE) % MOD2;
    }

    const bit1 = indice < 32
        ? (1 << indice) >>> 0
        : 0;

    const bit2 = indice >= 32
        ? (1 << (indice - 32)) >>> 0
        : 0;

    //desenvolvimento
    for (let i = 0; i < n; i++) {
        let pos = Math.floor(
            (h1 * 1000003 + h2) % capacidade
        );

        while (
            (mascara1[pos] | mascara2[pos]) !== 0 &&
            (h1Tabela[pos] !== h1 || h2Tabela[pos] !== h2)
        ) {
            pos = (pos + 1) & (capacidade - 1);
        }

        if ((mascara1[pos] | mascara2[pos]) === 0) {
            h1Tabela[pos] = h1;
            h2Tabela[pos] = h2;
        }

        mascara1[pos] |= bit1;
        mascara2[pos] |= bit2;

        if (i + 1 < n) {
            const antigo = texto.charCodeAt(i);
            const novo = texto.charCodeAt(i + k);

            const removido1 = (antigo * pot1) % MOD1;
            const removido2 = (antigo * pot2) % MOD2;

            const parcial1 = (h1 - removido1 + MOD1) % MOD1;
            const parcial2 = (h2 - removido2 + MOD2) % MOD2;

            h1 = (parcial1 * BASE + novo) % MOD1;
            h2 = (parcial2 * BASE + novo) % MOD2;
        }
    }
}

function processarGrupo(
    strings: string[],
    tamanhos: number[],
    comprimento: number[][],
    grafo: Float64Array,
    n: number,
    k: number
): void {
    if (k === 0) {
        for (let i = 0; i < n; i++) {
            for (let j = i + 1; j < n; j++) {
                if (comprimento[i][j] === 0) {
                    grafo[i * n + j] = 1;
                    grafo[j * n + i] = 1;
                }
            }
        }

        return;
    }

    let total = 0;

    for (let i = 0; i < n; i++) {
        if (tamanhos[i] >= k) {
            total += tamanhos[i];
        }
    }

    if (total === 0) {
        return;
    }

    let capacidade = 1;

    while (capacidade < total * 2) {
        capacidade *= 2;
    }

    const h1Tabela = new Float64Array(capacidade);
    const h2Tabela = new Float64Array(capacidade);

    const mascara1 = new Uint32Array(capacidade);
    const mascara2 = new Uint32Array(capacidade);

    //entrada
    for (let i = 0; i < n; i++) {
        if (tamanhos[i] >= k) {
            inserirHashes(
                strings[i],
                k,
                i,
                capacidade,
                h1Tabela,
                h2Tabela,
                mascara1,
                mascara2
            );
        }
    }

    //saida
    for (let pos = 0; pos < capacidade; pos++) {
        const m1 = mascara1[pos];
        const m2 = mascara2[pos];

        if ((m1 | m2) === 0) {
            continue;
        }

        const indices: number[] = [];

        for (let i = 0; i < n; i++) {
            const presente = i < 32
                ? ((m1 >>> i) & 1)
                : ((m2 >>> (i - 32)) & 1);

            if (presente !== 0) {
                indices.push(i);
            }
        }

        for (let a = 0; a < indices.length; a++) {
            const i = indices[a];

            for (let b = a + 1; b < indices.length; b++) {
                const j = indices[b];

                if (comprimento[i][j] === k) {
                    grafo[i * n + j] = 1;
                    grafo[j * n + i] = 1;
                }
            }
        }
    }
}

//desenvolvimento
function corteMinimo(grafo: Float64Array, n: number): number {
    if (n <= 1) {
        return 0;
    }

    const vertices: number[] = [];

    for (let i = 0; i < n; i++) {
        vertices.push(i);
    }

    let melhor = Infinity;

    while (vertices.length > 1) {
        const usados = new Uint8Array(n);
        const pesos = new Float64Array(n);

        let anterior = -1;

        for (let passo = 0; passo < vertices.length; passo++) {
            let escolhido = -1;

            for (let x = 0; x < vertices.length; x++) {
                const v = vertices[x];

                if (
                    usados[v] === 0 &&
                    (escolhido === -1 || pesos[v] > pesos[escolhido])
                ) {
                    escolhido = v;
                }
            }

            if (passo === vertices.length - 1) {
                melhor = Math.min(melhor, pesos[escolhido]);

                if (melhor === 0) {
                    return 0;
                }

                for (let x = 0; x < vertices.length; x++) {
                    const v = vertices[x];

                    if (v !== escolhido && v !== anterior) {
                        const a = anterior * n + v;
                        const b = escolhido * n + v;

                        grafo[a] += grafo[b];
                        grafo[v * n + anterior] = grafo[a];
                    }
                }

                vertices.splice(vertices.indexOf(escolhido), 1);
                break;
            }

            usados[escolhido] = 1;
            anterior = escolhido;

            for (let x = 0; x < vertices.length; x++) {
                const v = vertices[x];

                if (usados[v] === 0) {
                    pesos[v] += grafo[escolhido * n + v];
                }
            }
        }
    }

    return melhor;
}

function resolver(strings: string[], P: number): number {
    const n = strings.length;

    if (P === 0) {
        return n - 1;
    }

    const tamanhos: number[] = [];

    for (let i = 0; i < n; i++) {
        tamanhos.push(strings[i].length);
    }

    const comprimento: number[][] = [];

    for (let i = 0; i < n; i++) {
        comprimento[i] = [];

        for (let j = 0; j < n; j++) {
            const minimo = Math.min(tamanhos[i], tamanhos[j]);

            comprimento[i][j] = Math.floor(
                (minimo * P + 99) / 100
            );
        }
    }

    const grafo = new Float64Array(n * n);

    //entrada
    const grupos: number[] = [];

    for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
            const k = comprimento[i][j];

            if (grupos.indexOf(k) === -1) {
                grupos.push(k);
            }
        }
    }

    //desenvolvimento
    for (let g = 0; g < grupos.length; g++) {
        processarGrupo(
            strings,
            tamanhos,
            comprimento,
            grafo,
            n,
            grupos[g]
        );
    }

    return corteMinimo(grafo, n);
}

//entrada
const dados = fs.readFileSync(0, 'utf8').trim().split(/\s+/);

let posicao = 0;
const saida: string[] = [];

while (posicao < dados.length) {
    const n = Number(dados[posicao++]);
    const P = Number(dados[posicao++]);

    const strings: string[] = [];

    for (let i = 0; i < n; i++) {
        strings.push(dados[posicao++]);
    }

    saida.push(String(resolver(strings, P)));
}

//saida
console.log(saida.join('\n'));