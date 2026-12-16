/*
 * Beecrowd | 3180 - Roubo de Código
 * Categoria: Strings | Nível 6 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/3180
 */

const fs = require("fs");

// ENTRADA
const linhas = fs.readFileSync(0, "utf8").split(/\r?\n/);

while (linhas.length > 0 && linhas[linhas.length - 1] === "") {
    linhas.pop();
}

let pos = 0;

const MOD1 = 1000000007n;
const MOD2 = 1000000009n;
const BASE1 = 911382323n;
const BASE2 = 972663749n;

const respostas = [];

// DESENVOLVIMENTO
while (pos < linhas.length) {
    const N = Number(linhas[pos]);
    pos++;

    const fragmentos = [];
    const identificadores = new Map();

    function normalizar(linha) {
        return linha.trim().split(/\s+/).join(" ");
    }

    function obterId(linha) {
        if (!identificadores.has(linha)) {
            identificadores.set(linha, identificadores.size + 1);
        }

        return identificadores.get(linha);
    }

    // Leitura e normalização dos fragmentos.
    for (let i = 0; i < N; i++) {
        const nome = linhas[pos++];
        const codigo = [];

        while (linhas[pos] !== "***END***") {
            const linha = normalizar(linhas[pos]);
            pos++;

            if (linha) {
                codigo.push(obterId(linha));
            }
        }

        pos++;
        fragmentos.push({ nome, codigo });
    }

    // Leitura e normalização do código consultado.
    const consulta = [];

    while (linhas[pos] !== "***END***") {
        const linha = normalizar(linhas[pos]);
        pos++;

        if (linha) {
            consulta.push(obterId(linha));
        }
    }

    pos++;

    // Potenciação modular.
    function potenciaModular(base, expoente, modulo) {
        let resultado = 1n;

        while (expoente > 0) {
            if (expoente % 2 === 1) {
                resultado = (resultado * base) % modulo;
            }

            base = (base * base) % modulo;
            expoente = Math.floor(expoente / 2);
        }

        return resultado;
    }

    // Calcula os hashes de todas as sequências de tamanho k.
    function criarHashes(sequencia, k, p1, p2) {
        const hashes = new Set();

        if (sequencia.length < k) {
            return hashes;
        }

        let h1 = 0n;
        let h2 = 0n;

        for (let i = 0; i < k; i++) {
            const valor = BigInt(sequencia[i]);

            h1 = (h1 * BASE1 + valor) % MOD1;
            h2 = (h2 * BASE2 + valor) % MOD2;
        }

        hashes.add(h1.toString() + ":" + h2.toString());

        for (let i = k; i < sequencia.length; i++) {
            const antigo = BigInt(sequencia[i - k]);
            const novo = BigInt(sequencia[i]);

            h1 = (
                ((h1 - antigo * p1 % MOD1 + MOD1) * BASE1 + novo)
                % MOD1
            );

            h2 = (
                ((h2 - antigo * p2 % MOD2 + MOD2) * BASE2 + novo)
                % MOD2
            );

            hashes.add(h1.toString() + ":" + h2.toString());
        }

        return hashes;
    }

    // Verifica se uma sequência possui alguma correspondência.
    function existeCorrespondencia(sequencia, hashes, k, p1, p2) {
        if (sequencia.length < k) {
            return false;
        }

        let h1 = 0n;
        let h2 = 0n;

        for (let i = 0; i < k; i++) {
            const valor = BigInt(sequencia[i]);

            h1 = (h1 * BASE1 + valor) % MOD1;
            h2 = (h2 * BASE2 + valor) % MOD2;
        }

        if (hashes.has(h1.toString() + ":" + h2.toString())) {
            return true;
        }

        for (let i = k; i < sequencia.length; i++) {
            const antigo = BigInt(sequencia[i - k]);
            const novo = BigInt(sequencia[i]);

            h1 = (
                ((h1 - antigo * p1 % MOD1 + MOD1) * BASE1 + novo)
                % MOD1
            );

            h2 = (
                ((h2 - antigo * p2 % MOD2 + MOD2) * BASE2 + novo)
                % MOD2
            );

            if (hashes.has(h1.toString() + ":" + h2.toString())) {
                return true;
            }
        }

        return false;
    }

    // Busca binária pelo maior tamanho de sequência comum.
    let maiorFragmento = 0;

    for (const fragmento of fragmentos) {
        maiorFragmento = Math.max(
            maiorFragmento,
            fragmento.codigo.length
        );
    }

    let inicio = 0;
    let fim = Math.min(consulta.length, maiorFragmento);

    while (inicio < fim) {
        const meio = Math.floor((inicio + fim + 1) / 2);

        const expoente = meio - 1;

        const p1 = potenciaModular(BASE1, expoente, MOD1);
        const p2 = potenciaModular(BASE2, expoente, MOD2);

        const hashes = criarHashes(consulta, meio, p1, p2);

        let encontrou = false;

        for (const fragmento of fragmentos) {
            if (
                existeCorrespondencia(
                    fragmento.codigo,
                    hashes,
                    meio,
                    p1,
                    p2
                )
            ) {
                encontrou = true;
                break;
            }
        }

        if (encontrou) {
            inicio = meio;
        } else {
            fim = meio - 1;
        }
    }

    // Identifica todos os fragmentos que atingiram o máximo.
    const melhor = inicio;

    if (melhor === 0) {
        respostas.push("0");
    } else {
        const expoente = melhor - 1;

        const p1 = potenciaModular(BASE1, expoente, MOD1);
        const p2 = potenciaModular(BASE2, expoente, MOD2);

        const hashes = criarHashes(consulta, melhor, p1, p2);

        const nomes = [];

        for (const fragmento of fragmentos) {
            if (
                existeCorrespondencia(
                    fragmento.codigo,
                    hashes,
                    melhor,
                    p1,
                    p2
                )
            ) {
                nomes.push(fragmento.nome);
            }
        }

        respostas.push(melhor + " " + nomes.join(" "));
    }
}

// SAÍDA
process.stdout.write(respostas.join("\n") + "\n");