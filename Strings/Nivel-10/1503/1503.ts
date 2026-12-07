/*
 * Beecrowd | 1503 - Maior Palíndromo Comum Você Deve Encontrar
 * Categoria: Strings | Nível 10
 * Link: https://judge.beecrowd.com/pt/problems/view/1503
 */

//variaveis
const MOD1: bigint = BigInt("1000000007");
const MOD2: bigint = BigInt("1000000009");
const BASE: bigint = BigInt("911382323");

//entrada
const fs = require("fs");

const dados: string[] = fs.readFileSync(0, "utf8").trim().split(/\s+/);

let posicao: number = 0;
const saida: string[] = [];

//desenvolvimento
function manacher(s: string): [number[], number[]] {
    const n: number = s.length;

    const d1: number[] = new Array(n).fill(0);
    let esquerda: number = 0;
    let direita: number = -1;

    for (let i = 0; i < n; i++) {
        let k: number = i > direita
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

    const d2: number[] = new Array(n).fill(0);

    esquerda = 0;
    direita = -1;

    for (let i = 0; i < n; i++) {
        let k: number = i > direita
            ? 0
            : Math.min(
                d2[esquerda + direita - i + 1],
                direita - i + 1
            );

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

    return [d1, d2];
}

function resolver(strings: string[]): number {
    strings.sort((a, b) => a.length - b.length);

    const base: string = strings[0];
    const m: number = base.length;
    const n: number = strings.length;

    const [d1, d2] = manacher(base);

    const prefixos1: bigint[][] = [];
    const prefixos2: bigint[][] = [];

    for (const s of strings) {
        const h1: bigint[] = [BigInt(0)];
        const h2: bigint[] = [BigInt(0)];

        for (let i = 0; i < s.length; i++) {
            const valor: bigint = BigInt(s.charCodeAt(i) - 96);

            h1.push((h1[i] * BASE + valor) % MOD1);
            h2.push((h2[i] * BASE + valor) % MOD2);
        }

        prefixos1.push(h1);
        prefixos2.push(h2);
    }

    const pot1: bigint[] = new Array(m + 1).fill(BigInt(1));
    const pot2: bigint[] = new Array(m + 1).fill(BigInt(1));

    for (let i = 1; i <= m; i++) {
        pot1[i] = (pot1[i - 1] * BASE) % MOD1;
        pot2[i] = (pot2[i - 1] * BASE) % MOD2;
    }

    function existe(L: number): boolean {
        const candidatos: Set<bigint> = new Set();

        if (L % 2 === 1) {
            const raio: number = Math.floor(L / 2) + 1;

            for (let inicio = 0; inicio <= m - L; inicio++) {
                const centro: number = inicio + Math.floor(L / 2);

                if (d1[centro] < raio) {
                    continue;
                }

                const h1: bigint =
                    ((prefixos1[0][inicio + L] -
                    prefixos1[0][inicio] * pot1[L]) % MOD1 + MOD1) % MOD1;

                const h2: bigint =
                    ((prefixos2[0][inicio + L] -
                    prefixos2[0][inicio] * pot2[L]) % MOD2 + MOD2) % MOD2;

                candidatos.add(h1 * MOD2 + h2);
            }
        } else {
            const raio: number = L / 2;

            for (let inicio = 0; inicio <= m - L; inicio++) {
                const centro: number = inicio + raio;

                if (d2[centro] < raio) {
                    continue;
                }

                const h1: bigint =
                    ((prefixos1[0][inicio + L] -
                    prefixos1[0][inicio] * pot1[L]) % MOD1 + MOD1) % MOD1;

                const h2: bigint =
                    ((prefixos2[0][inicio + L] -
                    prefixos2[0][inicio] * pot2[L]) % MOD2 + MOD2) % MOD2;

                candidatos.add(h1 * MOD2 + h2);
            }
        }

        if (candidatos.size === 0) {
            return false;
        }

        for (let indice = 1; indice < n; indice++) {
            const s: string = strings[indice];
            const tamanho: number = s.length;

            if (tamanho < L) {
                return false;
            }

            const p1: bigint[] = prefixos1[indice];
            const p2: bigint[] = prefixos2[indice];

            let h1: bigint =
                ((p1[L] - p1[0] * pot1[L]) % MOD1 + MOD1) % MOD1;

            let h2: bigint =
                ((p2[L] - p2[0] * pot2[L]) % MOD2 + MOD2) % MOD2;

            const encontrados: Set<bigint> = new Set();

            let chave: bigint = h1 * MOD2 + h2;

            if (candidatos.has(chave)) {
                encontrados.add(chave);
            }

            const pow1: bigint = pot1[L - 1];
            const pow2: bigint = pot2[L - 1];

            for (let inicio = 1; inicio <= tamanho - L; inicio++) {
                const valorSaida: bigint =
                    BigInt(s.charCodeAt(inicio - 1) - 96);

                const valorEntrada: bigint =
                    BigInt(s.charCodeAt(inicio + L - 1) - 96);

                h1 = (
                    ((h1 - valorSaida * pow1) * BASE + valorEntrada) % MOD1
                    + MOD1
                ) % MOD1;

                h2 = (
                    ((h2 - valorSaida * pow2) * BASE + valorEntrada) % MOD2
                    + MOD2
                ) % MOD2;

                chave = h1 * MOD2 + h2;

                if (candidatos.has(chave)) {
                    encontrados.add(chave);

                    if (encontrados.size === candidatos.size) {
                        break;
                    }
                }
            }

            const remover: bigint[] = [];

            candidatos.forEach((candidato: bigint) => {
                if (!encontrados.has(candidato)) {
                    remover.push(candidato);
                }
            });
            
            remover.forEach((candidato: bigint) => {
                candidatos.delete(candidato);
            });

            if (candidatos.size === 0) {
                return false;
            }
        }

        return true;
    }

    let melhorImpar: number = 0;
    let esquerda: number = 0;
    let direita: number = Math.floor((m - 1) / 2);

    while (esquerda <= direita) {
        const meio: number = Math.floor((esquerda + direita) / 2);
        const tamanho: number = 2 * meio + 1;

        if (existe(tamanho)) {
            melhorImpar = tamanho;
            esquerda = meio + 1;
        } else {
            direita = meio - 1;
        }
    }

    let melhorPar: number = 0;
    esquerda = 1;
    direita = Math.floor(m / 2);

    while (esquerda <= direita) {
        const meio: number = Math.floor((esquerda + direita) / 2);
        const tamanho: number = 2 * meio;

        if (existe(tamanho)) {
            melhorPar = tamanho;
            esquerda = meio + 1;
        } else {
            direita = meio - 1;
        }
    }

    return Math.max(melhorImpar, melhorPar);
}

//saida
while (posicao < dados.length && dados[0] !== "") {
    const n: number = parseInt(dados[posicao], 10);
    posicao++;

    const strings: string[] = [];

    for (let i = 0; i < n; i++) {
        strings.push(dados[posicao]);
        posicao++;
    }

    saida.push(String(resolver(strings)));
}

if (saida.length > 0) {
    process.stdout.write(saida.join("\n") + "\n");
}