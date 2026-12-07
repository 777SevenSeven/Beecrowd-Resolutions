/*
 * Beecrowd | 1335 - Recuperação de Arquivos
 * Categoria: Strings | Nível 10 | Assunto: Ad Hoc
 * Link: https://judge.beecrowd.com/pt/problems/view/1335
 */

//variaveis

const ALFABETO: number = 27;
const SEPARADOR: number = 26;


// Suffix Automaton
class SuffixAutomaton {

    transicoes: Int32Array;
    comprimento: Int32Array;
    sufixo: Int32Array;
    ocorrencias: BigUint64Array;

    quantidadeNos: number;
    ultimo: number;

    constructor(tamanhoTotal: number) {

        const capacidade: number = 2 * tamanhoTotal + 1;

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

    adicionarCaractere(caractere: number): void {

        const atual: number = this.quantidadeNos++;

        this.comprimento[atual] =
            this.comprimento[this.ultimo] + 1;

        let p: number = this.ultimo;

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

            const q: number =
                this.transicoes[p * ALFABETO + caractere];

            if (this.comprimento[p] + 1 === this.comprimento[q]) {

                this.sufixo[atual] = q;

            } else {

                const clone: number = this.quantidadeNos++;

                const inicio: number = q * ALFABETO;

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
                    this.transicoes[p * ALFABETO + caractere] === q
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
function resolver(
    dados: Buffer,
    inicios: Int32Array,
    finais: Int32Array,
    tamanhoTotal: number
): number {

    //variaveis

    const quantidadeArquivos: number = inicios.length;

    const sa: SuffixAutomaton =
        new SuffixAutomaton(tamanhoTotal);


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

        const bit: bigint = BigInt(1) << BigInt(i);

        let estado: number = 0;

        for (let j = inicios[i]; j < finais[i]; j++) {

            const caractere: number = dados[j] - 97;

            estado = sa.transicoes[
                estado * ALFABETO + caractere
            ];

            sa.ocorrencias[estado] |= bit;
        }
    }


    // Ordenação dos estados por comprimento
    const quantidadeNos: number = sa.quantidadeNos;

    const contagem: Int32Array =
        new Int32Array(tamanhoTotal + 1);

    for (let estado = 1; estado < quantidadeNos; estado++) {

        contagem[sa.comprimento[estado]]++;
    }

    for (let tamanho = 1; tamanho <= tamanhoTotal; tamanho++) {

        contagem[tamanho] += contagem[tamanho - 1];
    }

    const ordem: Int32Array =
        new Int32Array(quantidadeNos);

    for (let estado = quantidadeNos - 1; estado >= 1; estado--) {

        const tamanho: number = sa.comprimento[estado];

        contagem[tamanho]--;

        ordem[contagem[tamanho]] = estado;
    }


    // Propagação das máscaras pelos links de sufixo
    for (let i = quantidadeNos - 1; i >= 0; i--) {

        const estado: number = ordem[i];

        const pai: number = sa.sufixo[estado];

        if (pai !== -1) {

            sa.ocorrencias[pai] |=
                sa.ocorrencias[estado];
        }
    }


    // Ordenação das máscaras
    const mascaras: BigUint64Array =
        sa.ocorrencias.subarray(1, quantidadeNos);

    mascaras.sort();


    // Contagem das máscaras distintas
    let resultado: number = 0;

    let anterior: bigint = BigInt(0);

    for (let i = 0; i < mascaras.length; i++) {

        const mascara: bigint = mascaras[i];

        if (
            mascara !== BigInt(0) &&
            mascara !== anterior
        ) {

            resultado++;
            anterior = mascara;
        }
    }


    //saida

    return resultado;
}


// Programa principal
function main(): void {

    //variaveis

    const fs = require('fs');

    const dados: Buffer = fs.readFileSync(0);

    const resultados: number[] = [];

    let indice: number = 0;


    //entrada

    function pularEspacos(): void {

        while (
            indice < dados.length &&
            dados[indice] <= 32
        ) {

            indice++;
        }
    }

    function lerInteiro(): number {

        pularEspacos();

        let numero: number = 0;

        while (
            indice < dados.length &&
            dados[indice] > 32
        ) {

            numero = numero * 10 + dados[indice] - 48;
            indice++;
        }

        return numero;
    }

    function lerPosicoes(): [number, number] {

        pularEspacos();

        const inicio: number = indice;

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

        const quantidade: number = lerInteiro();

        if (quantidade === 0) {
            break;
        }

        const inicios: Int32Array =
            new Int32Array(quantidade);

        const finais: Int32Array =
            new Int32Array(quantidade);

        let tamanhoTotal: number = quantidade;

        for (let i = 0; i < quantidade; i++) {

            const posicoes: [number, number] = lerPosicoes();

            inicios[i] = posicoes[0];
            finais[i] = posicoes[1];

            tamanhoTotal +=
                posicoes[1] - posicoes[0];
        }

        const resultado: number = resolver(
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