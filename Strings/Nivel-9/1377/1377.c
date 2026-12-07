/*
 * Beecrowd | 1377 - Recuperador de Arquivos
 * Categoria: Strings | Nível 9 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/1377
 */

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MAX_N 200005
#define MAX_ESTADOS (2 * MAX_N)

typedef struct {
    int tamanho;
    int link;
    int ocorrencias;
    int inicio;
} Estado;

typedef struct {
    int destino;
    int proximo;
    unsigned char caractere;
} Aresta;

Estado estados[MAX_ESTADOS];

Aresta *arestas = NULL;
int totalArestas = 0;
int capacidadeArestas = 0;

int totalEstados;

//variaveis
void adicionarAresta(int origem, unsigned char c, int destino) {
    if (totalArestas == capacidadeArestas) {
        capacidadeArestas = capacidadeArestas == 0
            ? 1024
            : capacidadeArestas * 2;

        arestas = realloc(
            arestas,
            capacidadeArestas * sizeof(Aresta)
        );

        if (arestas == NULL) {
            exit(1);
        }
    }

    arestas[totalArestas].caractere = c;
    arestas[totalArestas].destino = destino;
    arestas[totalArestas].proximo = estados[origem].inicio;

    estados[origem].inicio = totalArestas++;
}

int buscarAresta(int origem, unsigned char c) {
    int e = estados[origem].inicio;

    while (e != -1) {
        if (arestas[e].caractere == c) {
            return arestas[e].destino;
        }

        e = arestas[e].proximo;
    }

    return -1;
}

void alterarAresta(int origem, unsigned char c, int destino) {
    int e = estados[origem].inicio;

    while (e != -1) {
        if (arestas[e].caractere == c) {
            arestas[e].destino = destino;
            return;
        }

        e = arestas[e].proximo;
    }
}

void copiarTransicoes(int origem, int destino) {
    int e = estados[origem].inicio;

    while (e != -1) {
        adicionarAresta(
            destino,
            arestas[e].caractere,
            arestas[e].destino
        );

        e = arestas[e].proximo;
    }
}

long long contarSubstrings(char *s) {
    int n = strlen(s);

    totalEstados = 1;
    totalArestas = 0;

    estados[0].tamanho = 0;
    estados[0].link = -1;
    estados[0].ocorrencias = 0;
    estados[0].inicio = -1;

    int ultimo = 0;

    //desenvolvimento
    for (int i = 0; i < n; i++) {
        unsigned char c = (unsigned char)s[i];

        int atual = totalEstados++;

        estados[atual].tamanho = estados[ultimo].tamanho + 1;
        estados[atual].link = 0;
        estados[atual].ocorrencias = 1;
        estados[atual].inicio = -1;

        int p = ultimo;

        while (p != -1 && buscarAresta(p, c) == -1) {
            adicionarAresta(p, c, atual);
            p = estados[p].link;
        }

        if (p == -1) {
            estados[atual].link = 0;
        } else {
            int q = buscarAresta(p, c);

            if (estados[p].tamanho + 1 == estados[q].tamanho) {
                estados[atual].link = q;
            } else {
                int clone = totalEstados++;

                estados[clone].tamanho = estados[p].tamanho + 1;
                estados[clone].link = estados[q].link;
                estados[clone].ocorrencias = 0;
                estados[clone].inicio = -1;

                copiarTransicoes(q, clone);

                while (p != -1 && buscarAresta(p, c) == q) {
                    alterarAresta(p, c, clone);
                    p = estados[p].link;
                }

                estados[q].link = clone;
                estados[atual].link = clone;
            }
        }

        ultimo = atual;
    }

    // Ordenacao por tamanho usando counting sort
    int *contagem = calloc(n + 1, sizeof(int));
    int *ordem = malloc(totalEstados * sizeof(int));

    for (int i = 0; i < totalEstados; i++) {
        contagem[estados[i].tamanho]++;
    }

    for (int i = 1; i <= n; i++) {
        contagem[i] += contagem[i - 1];
    }

    for (int i = totalEstados - 1; i >= 0; i--) {
        int tam = estados[i].tamanho;
        ordem[--contagem[tam]] = i;
    }

    // Propagacao das ocorrencias
    for (int i = totalEstados - 1; i >= 0; i--) {
        int v = ordem[i];
        int pai = estados[v].link;

        if (pai != -1) {
            estados[pai].ocorrencias += estados[v].ocorrencias;
        }
    }

    //saida
    long long resposta = 0;

    for (int i = 1; i < totalEstados; i++) {
        if (estados[i].ocorrencias >= 2) {
            resposta += estados[i].tamanho
                      - estados[estados[i].link].tamanho;
        }
    }

    free(contagem);
    free(ordem);

    return resposta;
}

int main() {
    //entrada
    static char s[MAX_N];

    while (fgets(s, sizeof(s), stdin)) {
        s[strcspn(s, "\r\n")] = '\0';

        if (s[0] == '\0' || strcmp(s, "*") == 0) {
            break;
        }

        //saida
        printf("%lld\n", contarSubstrings(s));
    }

    free(arestas);

    return 0;
}