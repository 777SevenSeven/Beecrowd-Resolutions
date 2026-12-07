/*
 * Beecrowd | 1335 - Recuperação de Arquivos
 * Categoria: Strings | Nível 10 | Assunto: Ad Hoc
 * Link: https://judge.beecrowd.com/pt/problems/view/1335
 */

const fs = require('fs');

//variaveis

const ALFABETO = 27;
const SEPARADOR = 26;


// Suffix Automaton
class SuffixAutomaton {

    constructor(tamanhoTotal) {

        const capacidade = 2 * tamanhoTotal + 1;

        this.transicoes = new Int32Array(
            capacidade * ALFABETO
        );

        this.comprimento = new Int32Array(capacidade);

        this.sufixo = new Int32Array(capacidade);

        this.ocorrencias = new BigUint64Array(capacidade);

        this.sufixo[0] = -1;

        this.quantidadeNos = 1;
        this.ultimo = 0;
    }


    // Adiciona um caractere ao Suffix Automaton
    adicionarCaractere(caractere) {

        let atual = this.quantidadeNos++;

        this.comprimento[atual] =
            this.comprimento[this.ultimo] + 1;

        let p = this.ultimo;

        while (
            p !== -1 &&
            this.transicoes[p * ALFABETO + caractere] === 0
        ) {

            this.transicoes[p * ALFABETO + caractere] = atual;

            p = this.sufixo[p];
        }

        if (p === -1) {

            this.sufixo[atual] = 0;

        } else {

            let q = this.transicoes[
                p * ALFABETO + caractere
            ];

            if (this.comprimento[p] + 1 === this.comprimento[q]) {

                this.sufixo[atual] = q;

            } else {

                let clone = this.quantidadeNos++;

                let inicio = q * ALFABETO;

                this.transicoes.set(
                    this.transicoes.subarray(
                        inicio,
                        inicio + ALFABETO
                    ),
                    clone * ALFABETO
                );

                this.comprimento[clone] =
                    this.comprimento[p] + 1;

                this.sufixo[clone] = this.sufixo[q];

                while (
                    p !== -1 &&
                    this.transicoes[
                        p * ALFABETO + caractere
                    ] === q
                ) {

                    this.transicoes[
                        p * ALFABETO + caractere
                    ] = clone;

                    p = this.sufixo[p];
                }

                this.sufixo[q] = clone;
                this.sufixo[atual] = clone;
            }
        }

        this.ultimo = atual;
    }
}


// Resolve um conjunto de arquivos
function resolver(dados, inicios, finais, tamanhoTotal) {

    //variaveis

    const quantidadeArquivos = inicios.length;

    const sa = new SuffixAutomaton(tamanhoTotal);


    //entrada

    // Os arquivos são representados por posições no Buffer.


    //desenvolvimento

    // Construção do Suffix Automaton
    for (let i = 0; i < quantidadeArquivos; i++) {

        for (let j = inicios[i]; j < finais[i]; j++) {

            sa.adicionarCaractere(dados[j] - 97);
        }

        sa.adicionarCaractere(SEPARADOR);
    }


    // Identificação dos arquivos que contêm cada substring
    for (let i = 0; i < quantidadeArquivos; i++) {

        const bit = 1n << BigInt(i);

        let estado = 0;

        for (let j = inicios[i]; j < finais[i]; j++) {

            let caractere = dados[j] - 97;

            estado = sa.transicoes[
                estado * ALFABETO + caractere
            ];

            sa.ocorrencias[estado] |= bit;
        }
    }


    // Ordenação dos estados por comprimento
    const quantidadeNos = sa.quantidadeNos;

    const contagem = new Int32Array(tamanhoTotal + 1);

    for (let estado = 1; estado < quantidadeNos; estado++) {

        contagem[sa.comprimento[estado]]++;
    }

    for (let tamanho = 1; tamanho <= tamanhoTotal; tamanho++) {

        contagem[tamanho] += contagem[tamanho - 1];
    }

    const ordem = new Int32Array(quantidadeNos);

    for (let estado = quantidadeNos - 1; estado >= 1; estado--) {

        const tamanho = sa.comprimento[estado];

        contagem[tamanho]--;

        ordem[contagem[tamanho]] = estado;
    }


    // Propagação das máscaras pelos links de sufixo
    for (let i = quantidadeNos - 1; i >= 0; i--) {

        const estado = ordem[i];

        const pai = sa.sufixo[estado];

        if (pai !== -1) {

            sa.ocorrencias[pai] |=
                sa.ocorrencias[estado];
        }
    }


    // Ordenação das máscaras diretamente no vetor original
    const mascaras = sa.ocorrencias.subarray(
        1,
        quantidadeNos
    );

    mascaras.sort();


    // Contagem das máscaras distintas
    let resultado = 0;
    let anterior = 0n;

    for (let i = 0; i < mascaras.length; i++) {

        const mascara = mascaras[i];

        if (mascara !== 0n && mascara !== anterior) {

            resultado++;

            anterior = mascara;
        }
    }


    //saida

    return resultado;
}


// Programa principal
function main() {

    //variaveis

    const dados = fs.readFileSync(0);

    const resultados = [];

    let indice = 0;


    //entrada

    // Leitura diretamente do Buffer
    function pularEspacos() {

        while (
            indice < dados.length &&
            dados[indice] <= 32
        ) {
            indice++;
        }
    }

    function lerInteiro() {

        pularEspacos();

        let numero = 0;

        while (
            indice < dados.length &&
            dados[indice] > 32
        ) {

            numero = numero * 10 + dados[indice] - 48;

            indice++;
        }

        return numero;
    }

    function lerPosicoes() {

        pularEspacos();

        const inicio = indice;

        while (
            indice < dados.length &&
            dados[indice] > 32
        ) {
            indice++;
        }

        return [inicio, indice];
    }


    //desenvolvimento

    while (indice < dados.length) {

        const quantidade = lerInteiro();

        if (quantidade === 0) {
            break;
        }

        const inicios = new Int32Array(quantidade);
        const finais = new Int32Array(quantidade);

        let tamanhoTotal = 0;

        for (let i = 0; i < quantidade; i++) {

            const posicoes = lerPosicoes();

            inicios[i] = posicoes[0];
            finais[i] = posicoes[1];

            tamanhoTotal +=
                posicoes[1] - posicoes[0] + 1;
        }

        const resultado = resolver(
            dados,
            inicios,
            finais,
            tamanhoTotal
        );

        resultados.push(resultado);
    }


    //saida

    process.stdout.write(resultados.join('\n'));

    if (resultados.length > 0) {
        process.stdout.write('\n');
    }
}


main();