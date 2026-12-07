/*
 * Beecrowd | 1503 - Maior Palíndromo Comum Você Deve Encontrar
 * Categoria: Strings | Nível 10
 * Link: https://judge.beecrowd.com/pt/problems/view/1503
 */

const MOD1 = 10000019;
const MOD2 = 100000007;
const BASE = 911;

//variaveis

//desenvolvimento

function manacher(s) {
    const n = s.length;
    const d1 = new Int32Array(n);
    const d2 = new Int32Array(n);

    let l = 0;
    let r = -1;

    for (let i = 0; i < n; i++) {
        let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);

        while (i - k >= 0 && i + k < n &&
               s[i - k] === s[i + k]) {
            k++;
        }

        d1[i] = k;

        if (i + k - 1 > r) {
            l = i - k + 1;
            r = i + k - 1;
        }
    }

    l = 0;
    r = -1;

    for (let i = 0; i < n; i++) {
        let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);

        while (i - k - 1 >= 0 && i + k < n &&
               s[i - k - 1] === s[i + k]) {
            k++;
        }

        d2[i] = k;

        if (i + k - 1 > r) {
            l = i - k;
            r = i + k - 1;
        }
    }

    return { d1, d2 };
}

function hashSubstring(prefixo, potencias, inicio, tamanho, modulo) {
    return (
        prefixo[inicio + tamanho] -
        prefixo[inicio] * potencias[tamanho] % modulo +
        modulo
    ) % modulo;
}

function chave(h1, h2) {
    return h1 * MOD2 + h2;
}

function existe(L, par, base, d1, d2, strings, hashes, pot1, pot2) {
    const n = base.length;
    let candidatos = new Set();

    //entrada
    if (par) {
        for (let i = 0; i < n; i++) {
            if (d2[i] >= L / 2) {
                const inicio = i - L / 2;

                const h1 = hashSubstring(
                    hashes[0].pref1, pot1, inicio, L, MOD1
                );

                const h2 = hashSubstring(
                    hashes[0].pref2, pot2, inicio, L, MOD2
                );

                candidatos.add(chave(h1, h2));
            }
        }
    } else {
        for (let i = 0; i < n; i++) {
            if (d1[i] >= (L + 1) / 2) {
                const inicio = i - Math.floor(L / 2);

                const h1 = hashSubstring(
                    hashes[0].pref1, pot1, inicio, L, MOD1
                );

                const h2 = hashSubstring(
                    hashes[0].pref2, pot2, inicio, L, MOD2
                );

                candidatos.add(chave(h1, h2));
            }
        }
    }

    if (candidatos.size === 0) {
        return false;
    }

    //desenvolvimento
    for (let k = 1; k < strings.length; k++) {
        const s = strings[k];
        const m = s.length;

        if (m < L) {
            return false;
        }

        const encontrados = new Set();

        let h1 = 0;
        let h2 = 0;

        for (let i = 0; i < L; i++) {
            const valor = s.charCodeAt(i) - 96;

            h1 = (h1 * BASE + valor) % MOD1;
            h2 = (h2 * BASE + valor) % MOD2;
        }

        for (let i = 0; i <= m - L; i++) {
            if (i > 0) {
                const valorSaida = s.charCodeAt(i - 1) - 96;
                const valorEntrada = s.charCodeAt(i + L - 1) - 96;

                h1 = (
                    (h1 - valorSaida * pot1[L - 1] % MOD1 + MOD1) *
                    BASE + valorEntrada
                ) % MOD1;

                h2 = (
                    (h2 - valorSaida * pot2[L - 1] % MOD2 + MOD2) *
                    BASE + valorEntrada
                ) % MOD2;
            }

            const atual = chave(h1, h2);

            if (candidatos.has(atual)) {
                encontrados.add(atual);
            }
        }

        candidatos = encontrados;

        if (candidatos.size === 0) {
            return false;
        }
    }

    //saida
    return candidatos.size > 0;
}

function resolver(strings) {
    strings.sort((a, b) => a.length - b.length);

    const base = strings[0];
    const n = base.length;

    //variaveis
    const { d1, d2 } = manacher(base);

    const pot1 = new Float64Array(n + 1);
    const pot2 = new Float64Array(n + 1);

    pot1[0] = 1;
    pot2[0] = 1;

    const hashes = [];

    //entrada
    for (let i = 1; i <= n; i++) {
        pot1[i] = pot1[i - 1] * BASE % MOD1;
        pot2[i] = pot2[i - 1] * BASE % MOD2;
    }

    //desenvolvimento
    for (const s of strings) {
        const m = s.length;

        const pref1 = new Float64Array(m + 1);
        const pref2 = new Float64Array(m + 1);

        for (let i = 0; i < m; i++) {
            const valor = s.charCodeAt(i) - 96;

            pref1[i + 1] = (pref1[i] * BASE + valor) % MOD1;
            pref2[i + 1] = (pref2[i] * BASE + valor) % MOD2;
        }

        hashes.push({ pref1, pref2 });
    }

    // Busca binária para comprimentos ímpares
    let esq = 1;
    let dir = Math.ceil(n / 2);
    let melhorImpar = 0;

    while (esq <= dir) {
        const meio = Math.floor((esq + dir) / 2);
        const L = 2 * meio - 1;

        if (existe(L, false, base, d1, d2, strings, hashes, pot1, pot2)) {
            melhorImpar = L;
            esq = meio + 1;
        } else {
            dir = meio - 1;
        }
    }

    // Busca binária para comprimentos pares
    esq = 1;
    dir = Math.floor(n / 2);

    let melhorPar = 0;

    while (esq <= dir) {
        const meio = Math.floor((esq + dir) / 2);
        const L = 2 * meio;

        if (existe(L, true, base, d1, d2, strings, hashes, pot1, pot2)) {
            melhorPar = L;
            esq = meio + 1;
        } else {
            dir = meio - 1;
        }
    }

    //saida
    return Math.max(melhorImpar, melhorPar);
}

//entrada
const fs = require('fs');
const dados = fs.readFileSync(0, 'utf8').trim().split(/\s+/);

let pos = 0;
const saida = [];

//desenvolvimento
while (pos < dados.length) {
    const n = Number(dados[pos++]);

    if (!Number.isInteger(n) || n <= 0) {
        break;
    }

    const strings = [];

    for (let i = 0; i < n; i++) {
        strings.push(dados[pos++]);
    }

    saida.push(resolver(strings));
}

//saida
if (saida.length > 0) {
    process.stdout.write(saida.join('\n') + '\n');
}