/*
 * Beecrowd | 1530 - Quantas Substrings?
 * Categoria: Strings | Nível 9 | Assunto: Autômato de sufixos
 * Link: https://judge.beecrowd.com/pt/problems/view/1530
 */

const fs = require('fs');

//variaveis
const entrada = fs.readFileSync(0, 'utf8');
const linhas = entrada.split(/\r?\n/);
let saida = [];

//desenvolvimento
function resolver(instrucoes) {
    const n = instrucoes.length;

    const tamanho = new Int32Array(2 * n + 5);
    const link = new Int32Array(2 * n + 5);
    const inicio = new Int32Array(2 * n + 5);

    let destino = new Int32Array(Math.max(16, 4 * n + 5));
    let proxima = new Int32Array(destino.length);
    let caractere = new Uint8Array(destino.length);

    let quantidadeEstados = 1;
    let quantidadeArestas = 0;

    let ultimo = 0;
    let total = 0;

    inicio.fill(-1);
    link[0] = -1;

    function adicionarAresta(estado, c, dest) {
        if (quantidadeArestas === destino.length) {
            const novaCapacidade = destino.length * 2;

            const novoDestino = new Int32Array(novaCapacidade);
            const novaProxima = new Int32Array(novaCapacidade);
            const novoCaractere = new Uint8Array(novaCapacidade);

            novoDestino.set(destino);
            novaProxima.set(proxima);
            novoCaractere.set(caractere);

            destino = novoDestino;
            proxima = novaProxima;
            caractere = novoCaractere;
        }

        const indice = quantidadeArestas++;

        destino[indice] = dest;
        caractere[indice] = c;
        proxima[indice] = inicio[estado];

        inicio[estado] = indice;
    }

    function buscarTransicao(estado, c) {
        let atual = inicio[estado];

        while (atual !== -1) {
            if (caractere[atual] === c)
                return atual;

            atual = proxima[atual];
        }

        return -1;
    }

    function adicionar(c) {
        const atual = quantidadeEstados++;

        tamanho[atual] = tamanho[ultimo] + 1;
        link[atual] = 0;
        inicio[atual] = -1;

        let p = ultimo;

        while (p !== -1) {
            const indice = buscarTransicao(p, c);

            if (indice !== -1)
                break;

            adicionarAresta(p, c, atual);
            p = link[p];
        }

        if (p === -1) {
            link[atual] = 0;
        } else {
            const indice = buscarTransicao(p, c);
            const q = destino[indice];

            if (tamanho[p] + 1 === tamanho[q]) {
                link[atual] = q;
            } else {
                const clone = quantidadeEstados++;

                tamanho[clone] = tamanho[p] + 1;
                link[clone] = link[q];
                inicio[clone] = -1;

                let e = inicio[q];

                while (e !== -1) {
                    const prox = proxima[e];

                    adicionarAresta(
                        clone,
                        caractere[e],
                        destino[e]
                    );

                    e = prox;
                }

                while (p !== -1) {
                    const idx = buscarTransicao(p, c);

                    if (idx === -1 || destino[idx] !== q)
                        break;

                    destino[idx] = clone;
                    p = link[p];
                }

                link[q] = clone;
                link[atual] = clone;
            }
        }

        total += tamanho[atual] - tamanho[link[atual]];
        ultimo = atual;
    }

    for (let i = 0; i < instrucoes.length; i++) {
        const c = instrucoes[i];

        if (c === 63) {
            saida.push(String(total));
        } else {
            adicionar(c);
        }
    }
}

//entrada
for (const linha of linhas) {
    if (linha.length === 0)
        continue;

    resolver(Buffer.from(linha, 'utf8'));
}

//saida
process.stdout.write(saida.join('\n'));

if (saida.length > 0)
    process.stdout.write('\n');