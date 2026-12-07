/*
 * Beecrowd | 1859 - Arqueologia Congelante
 * Categoria: Strings | Nível 10 | Assunto: Sufixos, corte mínimo
 * Link: https://judge.beecrowd.com/pt/problems/view/1859
 */

const fs = require('fs');

const MOD1 = 1000000007n;
const MOD2 = 1000000009n;
const BASE = 911382323n;

//variaveis
function hashesCirculares(s, k) {
    const n = s.length;

    if (k === 0) {
        return [0n];
    }

    const texto = s + s.substring(0, k - 1);

    let h1 = 0n;
    let h2 = 0n;

    for (let i = 0; i < k; i++) {
        const c = BigInt(texto.charCodeAt(i));

        h1 = (h1 * BASE + c) % MOD1;
        h2 = (h2 * BASE + c) % MOD2;
    }

    let pot1 = 1n;
    let pot2 = 1n;

    for (let i = 1; i < k; i++) {
        pot1 = (pot1 * BASE) % MOD1;
        pot2 = (pot2 * BASE) % MOD2;
    }

    const resultado = new Set();
    resultado.add((h1 << 32n) | h2);

    //entrada
    for (let i = 1; i < n; i++) {
        const antigo = BigInt(texto.charCodeAt(i - 1));
        const novo = BigInt(texto.charCodeAt(i + k - 1));

        const removido1 = (antigo * pot1) % MOD1;
        const removido2 = (antigo * pot2) % MOD2;

        const parcial1 = (h1 - removido1 + MOD1) % MOD1;
        const parcial2 = (h2 - removido2 + MOD2) % MOD2;

        h1 = (parcial1 * BASE + novo) % MOD1;
        h2 = (parcial2 * BASE + novo) % MOD2;

        resultado.add((h1 << 32n) | h2);
    }

    return resultado;
}

//desenvolvimento
function corteMinimo(grafo) {
    const n = grafo.length;

    if (n <= 1) {
        return 0;
    }

    const vertices = Array.from({ length: n }, (_, i) => i);

    let melhor = Infinity;

    while (vertices.length > 1) {
        const usados = new Array(n).fill(false);
        const pesos = new Array(n).fill(0);

        let anterior = -1;

        for (let passo = 0; passo < vertices.length; passo++) {
            let escolhido = -1;

            for (const v of vertices) {
                if (
                    !usados[v] &&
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

                for (const v of vertices) {
                    if (v !== escolhido && v !== anterior) {
                        grafo[anterior][v] += grafo[escolhido][v];
                        grafo[v][anterior] = grafo[anterior][v];
                    }
                }

                vertices.splice(vertices.indexOf(escolhido), 1);
                break;
            }

            usados[escolhido] = true;
            anterior = escolhido;

            for (const v of vertices) {
                if (!usados[v]) {
                    pesos[v] += grafo[escolhido][v];
                }
            }
        }
    }

    return melhor;
}

function resolver(strings, P) {
    const n = strings.length;
    const tamanhos = strings.map(s => s.length);

    if (P === 0) {
        return n - 1;
    }

    const comprimento = Array.from(
        { length: n },
        () => new Array(n).fill(0)
    );

    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            const minimo = Math.min(tamanhos[i], tamanhos[j]);
            comprimento[i][j] = Math.ceil(minimo * P / 100);
        }
    }

    const grafo = Array.from(
        { length: n },
        () => new Array(n).fill(0)
    );

    const grupos = new Map();

    for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
            const k = comprimento[i][j];

            if (!grupos.has(k)) {
                grupos.set(k, []);
            }

            grupos.get(k).push([i, j]);
        }
    }

    //saida
    for (const [k, pares] of grupos) {
        if (k === 0) {
            for (const [i, j] of pares) {
                grafo[i][j] = 1;
                grafo[j][i] = 1;
            }

            continue;
        }

        const proprietarios = new Map();

        for (let i = 0; i < n; i++) {
            if (tamanhos[i] < k) {
                continue;
            }

            const hashes = hashesCirculares(strings[i], k);

            for (const hash of hashes) {
                if (!proprietarios.has(hash)) {
                    proprietarios.set(hash, []);
                }

                proprietarios.get(hash).push(i);
            }
        }

        const paresRelevantes = new Set(
            pares.map(([i, j]) => i * n + j)
        );

        for (const indices of proprietarios.values()) {
            if (indices.length < 2) {
                continue;
            }

            for (let a = 0; a < indices.length; a++) {
                const i = indices[a];

                for (let b = a + 1; b < indices.length; b++) {
                    const j = indices[b];

                    if (paresRelevantes.has(i * n + j)) {
                        grafo[i][j] = 1;
                        grafo[j][i] = 1;
                    }
                }
            }
        }
    }

    return corteMinimo(grafo);
}

//entrada
const dados = fs.readFileSync(0, 'utf8').trim().split(/\s+/);

let posicao = 0;
const saida = [];

while (posicao < dados.length) {
    const n = Number(dados[posicao++]);
    const P = Number(dados[posicao++]);

    const strings = [];

    for (let i = 0; i < n; i++) {
        strings.push(dados[posicao++]);
    }

    saida.push(String(resolver(strings, P)));
}

//saida
console.log(saida.join('\n'));