/*
 * Beecrowd | 1503 - Maior Palíndromo Comum Você Deve Encontrar
 * Categoria: Strings | Nível 10
 * Link: https://judge.beecrowd.com/pt/problems/view/1503
 */

const fs = require('fs');

//variaveis
const MOD1 = 1000000007n;
const MOD2 = 1000000009n;
const BASE = 911382323n;

function manacher(s) {
    const n = s.length;

    const d1 = new Int32Array(n);
    const d2 = new Int32Array(n);

    let esquerda = 0;
    let direita = -1;

    for (let i = 0; i < n; i++) {
        let k = i > direita
            ? 1
            : Math.min(d1[esquerda + direita - i], direita - i + 1);

        while (
            i - k >= 0 &&
            i + k < n &&
            s[i - k] === s[i + k]
        ) {
            k++;
        }

        d1[i] = k;

        if (i + k - 1 > direita) {
            esquerda = i - k + 1;
            direita = i + k - 1;
        }
    }

    esquerda = 0;
    direita = -1;

    for (let i = 0; i < n; i++) {
        let k = i > direita
            ? 0
            : Math.min(d2[esquerda + direita - i + 1], direita - i + 1);

        while (
            i - k - 1 >= 0 &&
            i + k < n &&
            s[i - k - 1] === s[i + k]
        ) {
            k++;
        }

        d2[i] = k;

        if (i + k - 1 > direita) {
            esquerda = i - k;
            direita = i + k - 1;
        }
    }

    return { d1, d2 };
}

function criarHash(s) {
    const n = s.length;

    const h1 = new Array(n + 1).fill(0n);
    const h2 = new Array(n + 1).fill(0n);

    for (let i = 0; i < n; i++) {
        const valor = BigInt(s.charCodeAt(i) - 96);

        h1[i + 1] = (h1[i] * BASE + valor) % MOD1;
        h2[i + 1] = (h2[i] * BASE + valor) % MOD2;
    }

    return { h1, h2 };
}

function criarPotencias(m) {
    const pot1 = new Array(m + 1).fill(1n);
    const pot2 = new Array(m + 1).fill(1n);

    for (let i = 1; i <= m; i++) {
        pot1[i] = pot1[i - 1] * BASE % MOD1;
        pot2[i] = pot2[i - 1] * BASE % MOD2;
    }

    return { pot1, pot2 };
}

function hashSubstring(hash, inicio, tamanho, pot1, pot2) {
    const fim = inicio + tamanho;

    const h1 = (
        hash.h1[fim] - hash.h1[inicio] * pot1[tamanho] % MOD1 + MOD1
    ) % MOD1;

    const h2 = (
        hash.h2[fim] - hash.h2[inicio] * pot2[tamanho] % MOD2 + MOD2
    ) % MOD2;

    return h1 * MOD2 + h2;
}

function resolver(strings) {
    //desenvolvimento
    strings.sort((a, b) => a.length - b.length);

    const base = strings[0];
    const m = base.length;
    const n = strings.length;

    const { d1, d2 } = manacher(base);

    const hashes = strings.map(criarHash);
    const { pot1, pot2 } = criarPotencias(m);

    function existe(L) {
        const candidatos = new Set();

        // Encontrar palíndromos na string base
        if (L % 2 === 1) {
            const raio = Math.floor(L / 2) + 1;

            for (let inicio = 0; inicio <= m - L; inicio++) {
                const centro = inicio + Math.floor(L / 2);

                if (d1[centro] < raio) continue;

                candidatos.add(
                    hashSubstring(hashes[0], inicio, L, pot1, pot2)
                );
            }
        } else {
            const raio = L / 2;

            for (let inicio = 0; inicio <= m - L; inicio++) {
                const centro = inicio + raio;

                if (d2[centro] < raio) continue;

                candidatos.add(
                    hashSubstring(hashes[0], inicio, L, pot1, pot2)
                );
            }
        }

        if (candidatos.size === 0) return false;

        // Verificar candidatos nas demais strings
        for (let indice = 1; indice < n; indice++) {
            const s = strings[indice];
            const tamanho = s.length;

            if (tamanho < L) return false;

            const p1 = hashes[indice].h1;
            const p2 = hashes[indice].h2;

            let h1 = p1[L];
            let h2 = p2[L];

            const pow1 = pot1[L - 1];
            const pow2 = pot2[L - 1];

            const encontrados = new Set();

            let chave = h1 * MOD2 + h2;

            if (candidatos.has(chave)) {
                encontrados.add(chave);
            }

            for (let inicio = 1; inicio <= tamanho - L; inicio++) {
                const valorSaida = BigInt(s.charCodeAt(inicio - 1) - 96);
                const valorEntrada = BigInt(s.charCodeAt(inicio + L - 1) - 96);

                const removido1 = valorSaida * pow1 % MOD1;
                h1 = (h1 - removido1 + MOD1) % MOD1;
                h1 = (h1 * BASE + valorEntrada) % MOD1;

                const removido2 = valorSaida * pow2 % MOD2;
                h2 = (h2 - removido2 + MOD2) % MOD2;
                h2 = (h2 * BASE + valorEntrada) % MOD2;

                chave = h1 * MOD2 + h2;

                if (candidatos.has(chave)) {
                    encontrados.add(chave);

                    if (encontrados.size === candidatos.size) {
                        break;
                    }
                }
            }

            for (const valor of candidatos) {
                if (!encontrados.has(valor)) {
                    candidatos.delete(valor);
                }
            }

            if (candidatos.size === 0) return false;
        }

        return true;
    }

    // Busca binária para tamanhos ímpares
    let melhorImpar = 0;
    let esquerda = 0;
    let direita = Math.floor((m - 1) / 2);

    while (esquerda <= direita) {
        const meio = Math.floor((esquerda + direita) / 2);
        const tamanho = 2 * meio + 1;

        if (existe(tamanho)) {
            melhorImpar = tamanho;
            esquerda = meio + 1;
        } else {
            direita = meio - 1;
        }
    }

    // Busca binária para tamanhos pares
    let melhorPar = 0;
    esquerda = 1;
    direita = Math.floor(m / 2);

    while (esquerda <= direita) {
        const meio = Math.floor((esquerda + direita) / 2);
        const tamanho = 2 * meio;

        if (existe(tamanho)) {
            melhorPar = tamanho;
            esquerda = meio + 1;
        } else {
            direita = meio - 1;
        }
    }

    return Math.max(melhorImpar, melhorPar);
}

//entrada
const dados = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let posicao = 0;
const saida = [];

while (posicao < dados.length) {
    const n = Number(dados[posicao++]);

    const strings = [];

    for (let i = 0; i < n; i++) {
        strings.push(dados[posicao++]);
    }

    saida.push(String(resolver(strings)));
}

//saida
process.stdout.write(saida.join('\n') + '\n');