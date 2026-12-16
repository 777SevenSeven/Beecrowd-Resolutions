/*
 * Beecrowd | 3083 - Emreh, Liug E As Strings
 * Categoria: Strings | Nível 5 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/3083
 */

const fs = require("fs");
const entrada = fs.readFileSync(0, "utf8").split(/\r?\n/);
let indice = 0;

// ALGORITMO Z
function ZFunction(s) {
    const n = s.length;
    const z = new Array(n).fill(0);

    let l = 0;
    let r = 0;

    for (let i = 1; i < n; i++) {
        if (i <= r) {
            z[i] = Math.min(r - i + 1, z[i - l]);
        }

        while (
            i + z[i] < n &&
            s[z[i]] === s[i + z[i]]
        ) {
            z[i]++;
        }

        if (i + z[i] - 1 > r) {
            l = i;
            r = i + z[i] - 1;
        }
    }

    return z;
}

function Inverter(s) {
    return s.split("").reverse().join("");
}

// ENTRADA
const s = entrada[indice++];
const p = entrada[indice++];

const n = s.length;
const m = p.length;

const q = Number(entrada[indice++]);

// DESENVOLVIMENTO

if (m > n) {
    const saida = [];

    for (let i = 0; i < q; i++) {
        indice++;
        saida.push("0");
    }

    process.stdout.write(saida.join("\n") + "\n");
    process.exit(0);
}

// Calcula os prefixos comuns entre P e cada sufixo de S.
const combinado1 = p + "#" + s;
const z1 = ZFunction(combinado1);

// Calcula os sufixos comuns utilizando as strings invertidas.
const combinado2 = Inverter(p) + "#" + Inverter(s);
const z2 = ZFunction(combinado2);

// Quantidade de ocorrências que precisam ser removidas
// quando uma posição é modificada.
const diferenca = new Array(n + 1).fill(0);

// Quantidade de novas ocorrências possíveis.
const novas = Array.from(
    { length: n },
    () => new Array(26).fill(0)
);

let total = 0;

// Analisa todas as janelas de tamanho M.
for (let i = 0; i <= n - m; i++) {
    const prefixo = Math.min(m, z1[m + 1 + i]);

    const indiceReverso = n - i - m;
    const sufixo = Math.min(
        m,
        z2[m + 1 + indiceReverso]
    );

    const soma = prefixo + sufixo;

    // A janela já corresponde exatamente a P.
    if (soma >= m) {
        total++;

        diferenca[i]++;
        diferenca[i + m]--;
    }
    // Existe exatamente um caractere diferente.
    else if (soma === m - 1) {
        const posicao = i + prefixo;
        const caractereNecessario =
            p.charCodeAt(prefixo) - 97;

        novas[posicao][caractereNecessario]++;
    }
}

// Calcula quantas ocorrências originais passam por cada posição.
const ocorrenciasNaPosicao = new Array(n).fill(0);

let acumulado = 0;

for (let i = 0; i < n; i++) {
    acumulado += diferenca[i];
    ocorrenciasNaPosicao[i] = acumulado;
}

// SAÍDA
const saida = [];

for (let i = 0; i < q; i++) {
    const consulta = entrada[indice++].trim().split(/[ \t]+/);

    const posicao = Number(consulta[0]) - 1;
    const novoCaractere = consulta[1][0];

    let resposta = total;

    // Remove ocorrências que seriam destruídas.
    if (s[posicao] !== novoCaractere) {
        resposta -= ocorrenciasNaPosicao[posicao];
    }

    // Adiciona ocorrências que seriam criadas.
    resposta += novas[posicao][
        novoCaractere.charCodeAt(0) - 97
    ];

    saida.push(String(resposta));
}

process.stdout.write(saida.join("\n") + "\n");