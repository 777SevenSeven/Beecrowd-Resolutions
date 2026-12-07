/*
 * Beecrowd | 1335 - Recuperação de Arquivos
 * Categoria: Strings | Nível 10 | Assunto: Ad Hoc
 * Link: https://judge.beecrowd.com/pt/problems/view/1335
 */

#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <string.h>

#define ALFABETO 27
#define SEPARADOR 26

typedef struct {
    int *transicoes;
    int *comprimento;
    int *sufixo;
    uint64_t *ocorrencias;

    int quantidade_nos;
    int capacidade;
    int ultimo;
} SuffixAutomaton;


// Inicialização do autômato
void inicializar(SuffixAutomaton *sa) {
    sa->capacidade = 16;
    sa->quantidade_nos = 1;
    sa->ultimo = 0;

    sa->transicoes = calloc(
        sa->capacidade * ALFABETO, sizeof(int)
    );

    sa->comprimento = calloc(
        sa->capacidade, sizeof(int)
    );

    sa->sufixo = malloc(
        sa->capacidade * sizeof(int)
    );

    sa->ocorrencias = calloc(
        sa->capacidade, sizeof(uint64_t)
    );

    sa->sufixo[0] = -1;
}


// Aumenta a capacidade quando necessário
void expandir(SuffixAutomaton *sa) {
    int nova_capacidade = sa->capacidade * 2;

    sa->transicoes = realloc(
        sa->transicoes,
        nova_capacidade * ALFABETO * sizeof(int)
    );

    sa->comprimento = realloc(
        sa->comprimento,
        nova_capacidade * sizeof(int)
    );

    sa->sufixo = realloc(
        sa->sufixo,
        nova_capacidade * sizeof(int)
    );

    sa->ocorrencias = realloc(
        sa->ocorrencias,
        nova_capacidade * sizeof(uint64_t)
    );

    memset(
        sa->transicoes + sa->capacidade * ALFABETO,
        0,
        (nova_capacidade - sa->capacidade) *
        ALFABETO * sizeof(int)
    );

    sa->capacidade = nova_capacidade;
}


// Adiciona um caractere ao Suffix Automaton
void adicionar_caractere(SuffixAutomaton *sa, int caractere) {

    if (sa->quantidade_nos >= sa->capacidade) {
        expandir(sa);
    }

    int atual = sa->quantidade_nos++;

    sa->comprimento[atual] =
        sa->comprimento[sa->ultimo] + 1;

    sa->sufixo[atual] = 0;
    sa->ocorrencias[atual] = 0;

    int p = sa->ultimo;
    int indice;

    while (p != -1) {
        indice = p * ALFABETO + caractere;

        if (sa->transicoes[indice] != 0) {
            break;
        }

        sa->transicoes[indice] = atual;
        p = sa->sufixo[p];
    }

    if (p == -1) {
        sa->sufixo[atual] = 0;
    } else {

        int q = sa->transicoes[
            p * ALFABETO + caractere
        ];

        if (sa->comprimento[p] + 1 ==
            sa->comprimento[q]) {

            sa->sufixo[atual] = q;

        } else {

            if (sa->quantidade_nos >= sa->capacidade) {
                expandir(sa);
            }

            int clone = sa->quantidade_nos++;

            sa->comprimento[clone] =
                sa->comprimento[p] + 1;

            sa->sufixo[clone] = sa->sufixo[q];
            sa->ocorrencias[clone] = 0;

            memcpy(
                &sa->transicoes[clone * ALFABETO],
                &sa->transicoes[q * ALFABETO],
                ALFABETO * sizeof(int)
            );

            while (p != -1) {

                indice = p * ALFABETO + caractere;

                if (sa->transicoes[indice] != q) {
                    break;
                }

                sa->transicoes[indice] = clone;
                p = sa->sufixo[p];
            }

            sa->sufixo[q] = clone;
            sa->sufixo[atual] = clone;
        }
    }

    sa->ultimo = atual;
}


// Comparação de máscaras para qsort
int comparar_uint64(const void *a, const void *b) {
    uint64_t x = *(const uint64_t *)a;
    uint64_t y = *(const uint64_t *)b;

    return (x > y) - (x < y);
}


// Resolve um conjunto de arquivos
int resolver(char **arquivos, int quantidade_arquivos) {

    SuffixAutomaton sa;
    inicializar(&sa);

    int tamanho_total = 0;

    // Construção do Suffix Automaton
    for (int i = 0; i < quantidade_arquivos; i++) {

        char *arquivo = arquivos[i];

        for (int j = 0; arquivo[j] != '\0'; j++) {

            adicionar_caractere(
                &sa, arquivo[j] - 'a'
            );

            tamanho_total++;
        }

        adicionar_caractere(&sa, SEPARADOR);
        tamanho_total++;
    }


    // Identificação dos arquivos que contêm cada substring
    for (int i = 0; i < quantidade_arquivos; i++) {

        uint64_t bit = UINT64_C(1) << i;

        int estado = 0;

        for (int j = 0; arquivos[i][j] != '\0'; j++) {

            int caractere = arquivos[i][j] - 'a';

            estado = sa.transicoes[
                estado * ALFABETO + caractere
            ];

            sa.ocorrencias[estado] |= bit;
        }
    }


    // Ordenação dos estados por comprimento
    int *contagem = calloc(
        tamanho_total + 1, sizeof(int)
    );

    for (int i = 1; i < sa.quantidade_nos; i++) {
        contagem[sa.comprimento[i]]++;
    }

    for (int i = 1; i <= tamanho_total; i++) {
        contagem[i] += contagem[i - 1];
    }

    int *ordem = malloc(
        sa.quantidade_nos * sizeof(int)
    );

    for (int i = sa.quantidade_nos - 1; i >= 1; i--) {

        int tamanho = sa.comprimento[i];

        contagem[tamanho]--;

        ordem[contagem[tamanho]] = i;
    }


    // Propagação das máscaras pelos links de sufixo
    for (int i = sa.quantidade_nos - 1; i >= 0; i--) {

        int estado = ordem[i];
        int pai = sa.sufixo[estado];

        if (pai != -1) {
            sa.ocorrencias[pai] |=
                sa.ocorrencias[estado];
        }
    }


    // Coleta das máscaras distintas
    uint64_t *mascaras = malloc(
        sa.quantidade_nos * sizeof(uint64_t)
    );

    int quantidade_mascaras = 0;

    for (int i = 1; i < sa.quantidade_nos; i++) {

        uint64_t mascara = sa.ocorrencias[i];

        if (mascara != 0) {
            mascaras[quantidade_mascaras++] = mascara;
        }
    }


    // Ordenação das máscaras
    qsort(
        mascaras,
        quantidade_mascaras,
        sizeof(uint64_t),
        comparar_uint64
    );


    // Contagem das máscaras únicas
    int resultado = 0;

    for (int i = 0; i < quantidade_mascaras; i++) {

        if (i == 0 || mascaras[i] != mascaras[i - 1]) {
            resultado++;
        }
    }


    // Liberação da memória
    free(mascaras);
    free(contagem);
    free(ordem);

    free(sa.transicoes);
    free(sa.comprimento);
    free(sa.sufixo);
    free(sa.ocorrencias);

    return resultado;
}


// Programa principal
int main() {

    int quantidade;

    while (scanf("%d", &quantidade) == 1 && quantidade != 0) {

        char **arquivos = malloc(
            quantidade * sizeof(char *)
        );

        for (int i = 0; i < quantidade; i++) {

            arquivos[i] = malloc(1000005 * sizeof(char));

            scanf("%1000004s", arquivos[i]);
        }

        printf(
            "%d\n",
            resolver(arquivos, quantidade)
        );

        for (int i = 0; i < quantidade; i++) {
            free(arquivos[i]);
        }

        free(arquivos);
    }

    return 0;
}