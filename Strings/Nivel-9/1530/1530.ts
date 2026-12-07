/*
 * Beecrowd | 1530 - Quantas Substrings?
 * Categoria: Strings | Nível 9 | Assunto: Autômato de sufixos
 * Link: https://judge.beecrowd.com/pt/problems/view/1530
 */

import * as fs from 'fs';

//variaveis
const entrada: string = fs.readFileSync(0, 'utf8');
const linhas: string[] = entrada.split(/\r?\n/);
const saida: string[] = [];

//desenvolvimento
function resolver(instrucoes: Buffer): void {
    const n: number = instrucoes.length;

    const tamanho: Int32Array = new Int32Array(2 * n + 5);
    const link: Int32Array = new Int32Array(2 * n + 5);
    const inicio: Int32Array = new Int32Array(2 * n + 5);

    let destino: Int32Array = new Int32Array(Math.max(16, 4 * n + 5));
    let proxima: Int32Array = new Int32Array(destino.length);
    let caractere: Uint8Array = new Uint8Array(destino.length);

    let quantidadeEstados: number = 1;
    let quantidadeArestas: number = 0;

    let ultimo: number = 0;
    let total: number = 0;

    inicio.fill(-1);
    link[0] = -1;

    function adicionarAresta(
        estado: number,
        c: number,
        dest: number
    ): void {
        if (quantidadeArestas === destino.length) {
            const novaCapacidade: number = destino.length * 2;

            const novoDestino: Int32Array = new Int32Array(novaCapacidade);
            const novaProxima: Int32Array = new Int32Array(novaCapacidade);
            const novoCaractere: Uint8Array = new Uint8Array(novaCapacidade);

            novoDestino.set(destino);
            novaProxima.set(proxima);
            novoCaractere.set(caractere);

            destino = novoDestino;
            proxima = novaProxima;
            caractere = novoCaractere;
        }

        const indice: number = quantidadeArestas++;

        destino[indice] = dest;
        caractere[indice] = c;
        proxima[indice] = inicio[estado];

        inicio[estado] = indice;
    }

    function buscarTransicao(estado: number, c: number): number {
        let atual: number = inicio[estado];

        while (atual !== -1) {
            if (caractere[atual] === c)
                return atual;

            atual = proxima[atual];
        }

        return -1;
    }

    function adicionar(c: number): void {
        const atual: number = quantidadeEstados++;

        tamanho[atual] = tamanho[ultimo] + 1;
        link[atual] = 0;
        inicio[atual] = -1;

        let p: number = ultimo;

        while (p !== -1) {
            const indice: number = buscarTransicao(p, c);

            if (indice !== -1)
                break;

            adicionarAresta(p, c, atual);
            p = link[p];
        }

        if (p === -1) {
            link[atual] = 0;
        } else {
            const indice: number = buscarTransicao(p, c);
            const q: number = destino[indice];

            if (tamanho[p] + 1 === tamanho[q]) {
                link[atual] = q;
            } else {
                const clone: number = quantidadeEstados++;

                tamanho[clone] = tamanho[p] + 1;
                link[clone] = link[q];
                inicio[clone] = -1;

                // Copia as transicoes do estado q
                let e: number = inicio[q];

                while (e !== -1) {
                    const prox: number = proxima[e];

                    adicionarAresta(
                        clone,
                        caractere[e],
                        destino[e]
                    );

                    e = prox;
                }

                // Redireciona as transicoes para o clone
                while (p !== -1) {
                    const idx: number = buscarTransicao(p, c);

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

    for (let i: number = 0; i < instrucoes.length; i++) {
        const c: number = instrucoes[i];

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