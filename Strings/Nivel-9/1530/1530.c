/*
 * Beecrowd | 1530 - Quantas Substrings?
 * Categoria: Strings | Nível 9 | Assunto: Autômato de sufixos
 * Link: https://judge.beecrowd.com/pt/problems/view/1530
 */

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int tamanho;
    int link;
    int inicio;
} Estado;

typedef struct {
    int destino;
    int proxima;
    unsigned char caractere;
} Aresta;

Estado *estados;
Aresta *arestas;

int quantidadeEstados;
int quantidadeArestas;
int capacidadeArestas;

//variaveis
int ultimo;
long long total;

//desenvolvimento
void adicionarAresta(int estado, unsigned char caractere, int destino) {
    if (quantidadeArestas == capacidadeArestas) {
        capacidadeArestas = capacidadeArestas == 0
            ? 16
            : capacidadeArestas * 2;

        arestas = (Aresta *)realloc(
            arestas,
            capacidadeArestas * sizeof(Aresta)
        );

        if (arestas == NULL)
            exit(1);
    }

    int indice = quantidadeArestas++;

    arestas[indice].destino = destino;
    arestas[indice].caractere = caractere;
    arestas[indice].proxima = estados[estado].inicio;

    estados[estado].inicio = indice;
}

int buscarTransicao(int estado, unsigned char caractere) {
    int atual = estados[estado].inicio;

    while (atual != -1) {
        if (arestas[atual].caractere == caractere)
            return atual;

        atual = arestas[atual].proxima;
    }

    return -1;
}

void inicializar(int tamanho) {
    quantidadeEstados = 1;
    quantidadeArestas = 0;
    capacidadeArestas = 0;

    estados = (Estado *)malloc(
        (2 * tamanho + 5) * sizeof(Estado)
    );

    if (estados == NULL)
        exit(1);

    estados[0].tamanho = 0;
    estados[0].link = -1;
    estados[0].inicio = -1;

    arestas = NULL;

    ultimo = 0;
    total = 0;
}

void liberar() {
    free(estados);
    free(arestas);
}

void adicionar(unsigned char caractere) {
    int atual = quantidadeEstados++;

    estados[atual].tamanho = estados[ultimo].tamanho + 1;
    estados[atual].link = 0;
    estados[atual].inicio = -1;

    int p = ultimo;

    while (p != -1) {
        int indice = buscarTransicao(p, caractere);

        if (indice != -1)
            break;

        adicionarAresta(p, caractere, atual);
        p = estados[p].link;
    }

    if (p == -1) {
        estados[atual].link = 0;
    } else {
        int indice = buscarTransicao(p, caractere);
        int q = arestas[indice].destino;

        if (estados[p].tamanho + 1 == estados[q].tamanho) {
            estados[atual].link = q;
        } else {
            int clone = quantidadeEstados++;

            estados[clone].tamanho = estados[p].tamanho + 1;
            estados[clone].link = estados[q].link;
            estados[clone].inicio = -1;

            // Copia as transicoes do estado q
            int e = estados[q].inicio;

            while (e != -1) {
                int proxima = arestas[e].proxima;
                unsigned char c = arestas[e].caractere;
                int destino = arestas[e].destino;

                adicionarAresta(clone, c, destino);

                e = proxima;
            }

            // Redireciona as transicoes para o clone
            while (p != -1) {
                indice = buscarTransicao(p, caractere);

                if (indice == -1 || arestas[indice].destino != q)
                    break;

                arestas[indice].destino = clone;
                p = estados[p].link;
            }

            estados[q].link = clone;
            estados[atual].link = clone;
        }
    }

    total += estados[atual].tamanho
           - estados[estados[atual].link].tamanho;

    ultimo = atual;
}

//entrada e saida
int main() {
    char linha[1000005];

    while (fgets(linha, sizeof(linha), stdin) != NULL) {
        int tamanho = strlen(linha);

        if (tamanho > 0 && linha[tamanho - 1] == '\n')
            linha[--tamanho] = '\0';

        inicializar(tamanho);

        for (int i = 0; i < tamanho; i++) {
            unsigned char caractere = (unsigned char)linha[i];

            if (caractere == '?') {
                printf("%lld\n", total);
            } else {
                adicionar(caractere);
            }
        }

        liberar();
    }

    return 0;
}