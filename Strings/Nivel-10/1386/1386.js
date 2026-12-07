/*
 * Beecrowd | 1386 - Códigos Ambíguos
 * Categoria: Strings | Nível 10 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/1386
 */

//variaveis

const fs = require('fs');


// Heap mínimo
class Heap {

    constructor() {
        this.dados = [];
    }

    inserir(distancia, resto) {

        const novo = { distancia, resto };

        this.dados.push(novo);

        let i = this.dados.length - 1;

        while (i > 0) {

            const pai = Math.floor((i - 1) / 2);

            if (this.dados[pai].distancia <= distancia) {
                break;
            }

            this.dados[i] = this.dados[pai];

            i = pai;
        }

        this.dados[i] = novo;
    }

    remover() {

        const resultado = this.dados[0];

        const ultimo = this.dados.pop();

        if (this.dados.length === 0) {
            return resultado;
        }

        let i = 0;

        while (2 * i + 1 < this.dados.length) {

            let filho = 2 * i + 1;

            if (
                filho + 1 < this.dados.length &&
                this.dados[filho + 1].distancia <
                this.dados[filho].distancia
            ) {
                filho++;
            }

            if (ultimo.distancia <= this.dados[filho].distancia) {
                break;
            }

            this.dados[i] = this.dados[filho];

            i = filho;
        }

        this.dados[i] = ultimo;

        return resultado;
    }

    get tamanho() {
        return this.dados.length;
    }
}


// Resolve um conjunto de palavras
function resolver(palavras) {

    //variaveis

    const distancias = new Map();

    const fila = new Heap();

    const n = palavras.length;

    const INF = Infinity;


    //entrada

    // As palavras já são recebidas como um array.


    //desenvolvimento

    // Inicialização das distâncias
    for (let i = 0; i < n; i++) {

        const a = palavras[i];

        for (let j = 0; j < n; j++) {

            if (i === j) {
                continue;
            }

            const b = palavras[j];

            if (b.startsWith(a)) {

                const resto = b.substring(a.length);

                if (resto.length > 0) {

                    const distancia = a.length;

                    if (
                        distancia <
                        (distancias.has(resto)
                            ? distancias.get(resto)
                            : INF)
                    ) {

                        distancias.set(resto, distancia);

                        fila.inserir(distancia, resto);
                    }
                }
            }
        }
    }


    // Busca pelo menor custo
    let melhor = INF;

    while (fila.tamanho > 0) {

        const atual = fila.remover();

        const distancia = atual.distancia;
        const resto = atual.resto;

        if (distancia !== distancias.get(resto)) {
            continue;
        }

        if (distancia >= melhor) {
            break;
        }

        for (let i = 0; i < n; i++) {

            const palavra = palavras[i];

            if (resto === palavra) {

                melhor = Math.min(
                    melhor,
                    distancia + resto.length
                );
            }

            else if (palavra.startsWith(resto)) {

                const novoResto =
                    palavra.substring(resto.length);

                const novaDistancia =
                    distancia + resto.length;

                if (
                    novaDistancia <
                    (distancias.has(novoResto)
                        ? distancias.get(novoResto)
                        : INF)
                ) {

                    distancias.set(
                        novoResto,
                        novaDistancia
                    );

                    fila.inserir(
                        novaDistancia,
                        novoResto
                    );
                }
            }

            else if (resto.startsWith(palavra)) {

                const novoResto =
                    resto.substring(palavra.length);

                const novaDistancia =
                    distancia + palavra.length;

                if (
                    novaDistancia <
                    (distancias.has(novoResto)
                        ? distancias.get(novoResto)
                        : INF)
                ) {

                    distancias.set(
                        novoResto,
                        novaDistancia
                    );

                    fila.inserir(
                        novaDistancia,
                        novoResto
                    );
                }
            }
        }
    }


    //saida

    return melhor === INF ? -1 : melhor;
}


// Programa principal
function main() {

    //variaveis

    const dados = fs.readFileSync(0, 'utf8')
        .trim()
        .split(/\s+/);

    const resultados = [];

    let indice = 0;


    //entrada

    while (indice < dados.length) {

        const n = Number(dados[indice++]);

        if (n === 0) {
            break;
        }

        const palavras = dados.slice(
            indice,
            indice + n
        );

        indice += n;


        //desenvolvimento

        const resultado = resolver(palavras);

        resultados.push(resultado);
    }


    //saida

    process.stdout.write(resultados.join('\n'));

    if (resultados.length > 0) {
        process.stdout.write('\n');
    }
}


main();