/*
 * Beecrowd | 1377 - Recuperador de Arquivos
 * Categoria: Strings | Nível 9 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/1377
 */

//variaveis
const fs = require('fs');

const entrada: string[] = fs.readFileSync(0, 'utf8').split(/\r?\n/);

class Estado {
    tamanho: number = 0;
    link: number = -1;
    ocorrencias: number = 0;
    inicio: number = -1;
}

class Aresta {
    caractere: number;
    destino: number;
    proximo: number;

    constructor(caractere: number, destino: number, proximo: number) {
        this.caractere = caractere;
        this.destino = destino;
        this.proximo = proximo;
    }
}

function contarSubstrings(s: string): number {
    const n = s.length;

    const estados: Estado[] = [new Estado()];

    const arestaCaractere: number[] = [];
    const arestaDestino: number[] = [];
    const arestaProxima: number[] = [];

    let totalArestas = 0;
    let ultimo = 0;

    //desenvolvimento
    function adicionarAresta(
        origem: number,
        c: number,
        destino: number
    ): void {
        arestaCaractere.push(c);
        arestaDestino.push(destino);
        arestaProxima.push(estados[origem].inicio);

        estados[origem].inicio = totalArestas++;
    }

    function buscarAresta(origem: number, c: number): number {
        let e = estados[origem].inicio;

        while (e !== -1) {
            if (arestaCaractere[e] === c) {
                return arestaDestino[e];
            }

            e = arestaProxima[e];
        }

        return -1;
    }

    function alterarAresta(
        origem: number,
        c: number,
        destino: number
    ): void {
        let e = estados[origem].inicio;

        while (e !== -1) {
            if (arestaCaractere[e] === c) {
                arestaDestino[e] = destino;
                return;
            }

            e = arestaProxima[e];
        }
    }

    function copiarTransicoes(origem: number, destino: number): void {
        let e = estados[origem].inicio;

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

        const atual = estados.length;
        estados.push(new Estado());

        estados[atual].tamanho = estados[ultimo].tamanho + 1;
        estados[atual].link = 0;
        estados[atual].ocorrencias = 1;

        let p = ultimo;

        while (p !== -1 && buscarAresta(p, c) === -1) {
            adicionarAresta(p, c, atual);
            p = estados[p].link;
        }

        if (p === -1) {
            estados[atual].link = 0;
        } else {
            const q = buscarAresta(p, c);

            if (estados[p].tamanho + 1 === estados[q].tamanho) {
                estados[atual].link = q;
            } else {
                const clone = estados.length;
                estados.push(new Estado());

                estados[clone].tamanho = estados[p].tamanho + 1;
                estados[clone].link = estados[q].link;
                estados[clone].ocorrencias = 0;

                copiarTransicoes(q, clone);

                while (p !== -1 && buscarAresta(p, c) === q) {
                    alterarAresta(p, c, clone);
                    p = estados[p].link;
                }

                estados[q].link = clone;
                estados[atual].link = clone;
            }
        }

        ultimo = atual;
    }

    const totalEstados = estados.length;

    // Ordenacao por tamanho
    const contagem = new Int32Array(n + 1);
    const ordem = new Int32Array(totalEstados);

    for (let i = 0; i < totalEstados; i++) {
        contagem[estados[i].tamanho]++;
    }

    for (let i = 1; i <= n; i++) {
        contagem[i] += contagem[i - 1];
    }

    for (let i = totalEstados - 1; i >= 0; i--) {
        const tam = estados[i].tamanho;
        ordem[--contagem[tam]] = i;
    }

    // Propagacao das ocorrencias
    for (let i = totalEstados - 1; i >= 0; i--) {
        const v = ordem[i];
        const pai = estados[v].link;

        if (pai !== -1) {
            estados[pai].ocorrencias += estados[v].ocorrencias;
        }
    }

    //saida
    let resposta = 0;

    for (let i = 1; i < totalEstados; i++) {
        if (estados[i].ocorrencias >= 2) {
            resposta += estados[i].tamanho
                      - estados[estados[i].link].tamanho;
        }
    }

    return resposta;
}

//entrada
const saida: string[] = [];

for (const linha of entrada) {
    const s = linha.trim();

    if (s === '' || s === '*') {
        break;
    }

    saida.push(String(contarSubstrings(s)));
}

//saida
console.log(saida.join('\n'));