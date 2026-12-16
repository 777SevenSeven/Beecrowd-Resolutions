/*
 * Beecrowd | 2055 - Lisp é Melhor que Java, C e C++
 * Categoria: Strings | Nível 5 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/2055
 */

const fs = require("fs");
const linhas = fs.readFileSync(0, "utf8").split(/\r?\n/);

const letras = "ejnqrwxdsyftamcivbkulopghz";
const digitos = "01112223334455666777888999";

const mapa = {};

for (let i = 0; i < letras.length; i++) {
    mapa[letras[i]] = digitos[i];
}

let indice = 0;
let instancia = 0;
const saida = [];

while (indice < linhas.length) {
    const linha = linhas[indice++];

    if (linha.trim() === "") continue;

    const n = Number(linha);

    if (n === 0) break;

    instancia++;

    const dicionario = new Map();

    // Lê as palavras e gera seus códigos
    for (let i = 0; i < n; i++) {
        const palavra = linhas[indice++].trim();

        let codigo = "";

        for (const caractere of palavra) {
            const letra = caractere.toLowerCase();

            if (mapa[letra] !== undefined) {
                codigo += mapa[letra];
            }
        }

        if (codigo !== "") {
            if (!dicionario.has(codigo)) {
                dicionario.set(codigo, []);
            }

            dicionario.get(codigo).push(palavra);
        }
    }

    // Ordena as palavras de cada código
    for (const palavras of dicionario.values()) {
        palavras.sort();
    }

    const tamanhos = [...new Set(
        [...dicionario.keys()].map(codigo => codigo.length)
    )].sort((a, b) => a - b);

    const t = Number(linhas[indice++]);
    const resultados = [];

    // Processa cada telefone
    for (let caso = 0; caso < t; caso++) {
        const telefone = linhas[indice++].trim();
        const numero = telefone.replace(/\D/g, "");
        const m = numero.length;

        const correspondencias = Array.from(
            { length: m },
            () => []
        );

        // Encontra as palavras correspondentes em cada posição
        for (let i = 0; i < m; i++) {
            const opcoes = correspondencias[i];

            for (const tamanho of tamanhos) {
                const fim = i + tamanho;

                if (fim > m) break;

                const palavras = dicionario.get(numero.slice(i, fim));

                if (palavras) {
                    for (const palavra of palavras) {
                        opcoes.push([fim, palavra]);
                    }
                }
            }

            opcoes.sort((a, b) => {
                if (a[1] < b[1]) return -1;
                if (a[1] > b[1]) return 1;
                return 0;
            });
        }

        // Programação dinâmica
        // Estado 0: último elemento não foi dígito isolado.
        // Estado 1: último elemento foi dígito isolado.

        const dp = Array.from(
            { length: m + 1 },
            () => [false, false]
        );

        dp[m] = [true, true];

        for (let i = m - 1; i >= 0; i--) {
            const opcoes = correspondencias[i];

            if (opcoes.length > 0) {
                let possivel = false;

                for (const [fim] of opcoes) {
                    if (dp[fim][0]) {
                        possivel = true;
                        break;
                    }
                }

                dp[i][0] = possivel;
                dp[i][1] = possivel;
            } else {
                dp[i][0] = dp[i + 1][1];
            }
        }

        // Geração das respostas
        if (dp[0][0]) {
            const partes = [];

            function gerar(pos, digitoAnterior) {
                if (pos === m) {
                    resultados.push(
                        telefone + ": " + partes.join(" ")
                    );
                    return;
                }

                const opcoes = correspondencias[pos];

                if (opcoes.length > 0) {
                    for (const [fim, palavra] of opcoes) {
                        if (dp[fim][0]) {
                            partes.push(palavra);
                            gerar(fim, false);
                            partes.pop();
                        }
                    }
                } else if (!digitoAnterior && dp[pos + 1][1]) {
                    partes.push(numero[pos]);
                    gerar(pos + 1, true);
                    partes.pop();
                }
            }

            gerar(0, false);
        }
    }

    // Saída da instância
    saida.push("Instancia " + instancia);
    saida.push(...resultados);
    saida.push("");
}

// Remove linhas vazias excedentes no final
while (saida.length > 0 && saida[saida.length - 1] === "") {
    saida.pop();
}

process.stdout.write(saida.join("\n") + "\n");