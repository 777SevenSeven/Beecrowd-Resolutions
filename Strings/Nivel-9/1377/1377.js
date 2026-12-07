/*
 * Beecrowd | 1377 - Recuperador de Arquivos
 * Categoria: Strings | Nível 9 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/1377
 */

const fs = require('fs');

//variaveis
const entrada = fs.readFileSync(0, 'utf8').split(/\r?\n/);

function contarSubstrings(s) {
    const n = s.length;

    const tamanho = [0];
    const link = [-1];
    const ocorrencias = [0];
    const inicio = [-1];

    const arestaCaractere = [];
    const arestaDestino = [];
    const arestaProxima = [];

    let totalEstados = 1;
    let totalArestas = 0;
    let ultimo = 0;

    //desenvolvimento
    function adicionarAresta(origem, c, destino) {
        arestaCaractere.push(c);
        arestaDestino.push(destino);
        arestaProxima.push(inicio[origem]);

        inicio[origem] = totalArestas++;
    }

    function buscarAresta(origem, c) {
        let e = inicio[origem];

        while (e !== -1) {
            if (arestaCaractere[e] === c) {
                return arestaDestino[e];
            }

            e = arestaProxima[e];
        }

        return -1;
    }

    function alterarAresta(origem, c, destino) {
        let e = inicio[origem];

        while (e !== -1) {
            if (arestaCaractere[e] === c) {
                arestaDestino[e] = destino;
                return;
            }

            e = arestaProxima[e];
        }
    }

    function copiarTransicoes(origem, destino) {
        let e = inicio[origem];

        while (e !== -1) {
            adicionarAresta(
                destino,
                arestaCaractere[e],
                arestaDestino[e]
            );

            e = arestaProxima[e];
        }
    }

    for (let i = 0; i < n; i++) {
        const c = s.charCodeAt(i);

        const atual = totalEstados++;

        tamanho[atual] = tamanho[ultimo] + 1;
        link[atual] = 0;
        ocorrencias[atual] = 1;
        inicio[atual] = -1;

        let p = ultimo;

        while (p !== -1 && buscarAresta(p, c) === -1) {
            adicionarAresta(p, c, atual);
            p = link[p];
        }

        if (p === -1) {
            link[atual] = 0;
        } else {
            const q = buscarAresta(p, c);

            if (tamanho[p] + 1 === tamanho[q]) {
                link[atual] = q;
            } else {
                const clone = totalEstados++;

                tamanho[clone] = tamanho[p] + 1;
                link[clone] = link[q];
                ocorrencias[clone] = 0;
                inicio[clone] = -1;

                copiarTransicoes(q, clone);

                while (p !== -1 && buscarAresta(p, c) === q) {
                    alterarAresta(p, c, clone);
                    p = link[p];
                }

                link[q] = clone;
                link[atual] = clone;
            }
        }

        ultimo = atual;
    }

    // Ordenacao por tamanho
    const contagem = new Int32Array(n + 1);
    const ordem = new Int32Array(totalEstados);

    for (let i = 0; i < totalEstados; i++) {
        contagem[tamanho[i]]++;
    }

    for (let i = 1; i <= n; i++) {
        contagem[i] += contagem[i - 1];
    }

    for (let i = totalEstados - 1; i >= 0; i--) {
        const tam = tamanho[i];
        ordem[--contagem[tam]] = i;
    }

    // Propagacao das ocorrencias
    for (let i = totalEstados - 1; i >= 0; i--) {
        const v = ordem[i];
        const pai = link[v];

        if (pai !== -1) {
            ocorrencias[pai] += ocorrencias[v];
        }
    }

    //saida
    let resposta = 0;

    for (let i = 1; i < totalEstados; i++) {
        if (ocorrencias[i] >= 2) {
            resposta += tamanho[i] - tamanho[link[i]];
        }
    }

    return resposta;
}

//saida
const saida = [];

for (const linha of entrada) {
    const s = linha.trim();

    if (s === '' || s === '*') {
        break;
    }

    saida.push(contarSubstrings(s));
}

console.log(saida.join('\n'));