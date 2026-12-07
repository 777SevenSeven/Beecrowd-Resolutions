/*
 * Beecrowd | 1386 - Códigos Ambíguos
 * Categoria: Strings | Nível 10 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/1386
 */

import * as fs from 'fs';

class Heap {
    private dados: [number, string][] = [];

    inserir(distancia: number, resto: string): void {
        const novo: [number, string] = [distancia, resto];
        let i = this.dados.length;

        this.dados.push(novo);

        while (i > 0) {
            const pai = Math.floor((i - 1) / 2);

            if (this.dados[pai][0] <= novo[0]) break;

            this.dados[i] = this.dados[pai];
            i = pai;
        }

        this.dados[i] = novo;
    }

    remover(): [number, string] | null {
        if (this.dados.length === 0) return null;

        const raiz = this.dados[0];
        const ultimo = this.dados.pop()!;

        if (this.dados.length === 0) return raiz;

        let i = 0;

        while (true) {
            let filho = 2 * i + 1;

            if (filho >= this.dados.length) break;

            if (
                filho + 1 < this.dados.length &&
                this.dados[filho + 1][0] < this.dados[filho][0]
            ) {
                filho++;
            }

            if (ultimo[0] <= this.dados[filho][0]) break;

            this.dados[i] = this.dados[filho];
            i = filho;
        }

        this.dados[i] = ultimo;

        return raiz;
    }

    vazio(): boolean {
        return this.dados.length === 0;
    }
}

function resolver(palavras: string[]): number {
    const distancias = new Map<string, number>();
    const heap = new Heap();

    let melhor = Infinity;

    //variaveis

    //entrada

    //desenvolvimento
    for (let i = 0; i < palavras.length; i++) {
        for (let j = 0; j < palavras.length; j++) {
            if (i === j) continue;

            const a = palavras[i];
            const b = palavras[j];

            if (b.startsWith(a)) {
                const resto = b.substring(a.length);

                if (resto.length > 0) {
                    const novaDistancia = a.length;
                    const atual = distancias.get(resto);

                    if (atual === undefined || novaDistancia < atual) {
                        distancias.set(resto, novaDistancia);
                        heap.inserir(novaDistancia, resto);
                    }
                }
            }
        }
    }

    while (!heap.vazio()) {
        const estado = heap.remover()!;

        const distancia = estado[0];
        const resto = estado[1];

        if (distancias.get(resto) !== distancia) continue;
        if (distancia >= melhor) break;

        for (const palavra of palavras) {
            if (resto === palavra) {
                melhor = Math.min(melhor, distancia + resto.length);
            }
            else if (palavra.startsWith(resto)) {
                const novoResto = palavra.substring(resto.length);
                const novaDistancia = distancia + resto.length;
                const atual = distancias.get(novoResto);

                if (atual === undefined || novaDistancia < atual) {
                    distancias.set(novoResto, novaDistancia);
                    heap.inserir(novaDistancia, novoResto);
                }
            }
            else if (resto.startsWith(palavra)) {
                const novoResto = resto.substring(palavra.length);
                const novaDistancia = distancia + palavra.length;
                const atual = distancias.get(novoResto);

                if (atual === undefined || novaDistancia < atual) {
                    distancias.set(novoResto, novaDistancia);
                    heap.inserir(novaDistancia, novoResto);
                }
            }
        }
    }

    //saida
    return melhor === Infinity ? -1 : melhor;
}

const dados = fs.readFileSync(0, 'utf8').trim().split(/\s+/);

let indice = 0;
const resultados: string[] = [];

while (indice < dados.length) {
    const n = Number(dados[indice++]);

    if (n === 0) break;

    const palavras: string[] = [];

    for (let i = 0; i < n; i++) {
        palavras.push(dados[indice++]);
    }

    resultados.push(String(resolver(palavras)));
}

console.log(resultados.join('\n'));