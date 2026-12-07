/*
 * Beecrowd | 1386 - Códigos Ambíguos
 * Categoria: Strings | Nível 10 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/1386
 */

//variaveis

#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <limits.h>

#define MAX_PALAVRAS 10005
#define TAM_HASH 100003

typedef struct No {
    char *resto;
    int distancia;
    struct No *proximo;
} No;

typedef struct {
    int distancia;
    char *resto;
} Estado;

typedef struct {
    Estado *dados;
    int tamanho;
    int capacidade;
} Heap;

No *tabela[TAM_HASH];


//entrada

unsigned long hash_string(const char *s) {

    unsigned long hash = 5381;

    while (*s) {
        hash = ((hash << 5) + hash) + (unsigned char)*s;
        s++;
    }

    return hash % TAM_HASH;
}


//desenvolvimento

No *buscar(char *resto) {

    unsigned long h = hash_string(resto);

    No *atual = tabela[h];

    while (atual != NULL) {

        if (strcmp(atual->resto, resto) == 0) {
            return atual;
        }

        atual = atual->proximo;
    }

    return NULL;
}


int atualizar(char *resto, int distancia) {

    No *no = buscar(resto);

    if (no != NULL) {

        if (distancia < no->distancia) {
            no->distancia = distancia;
            return 1;
        }

        return 0;
    }

    unsigned long h = hash_string(resto);

    no = (No *)malloc(sizeof(No));

    no->resto = strdup(resto);
    no->distancia = distancia;

    no->proximo = tabela[h];
    tabela[h] = no;

    return 1;
}


void heap_inserir(Heap *heap, int distancia, char *resto) {

    if (heap->tamanho == heap->capacidade) {

        heap->capacidade *= 2;

        heap->dados = (Estado *)realloc(
            heap->dados,
            heap->capacidade * sizeof(Estado)
        );
    }

    int i = heap->tamanho++;

    while (i > 0) {

        int pai = (i - 1) / 2;

        if (heap->dados[pai].distancia <= distancia) {
            break;
        }

        heap->dados[i] = heap->dados[pai];
        i = pai;
    }

    heap->dados[i].distancia = distancia;
    heap->dados[i].resto = resto;
}


Estado heap_remover(Heap *heap) {

    Estado resultado = heap->dados[0];

    Estado ultimo = heap->dados[--heap->tamanho];

    int i = 0;

    while (2 * i + 1 < heap->tamanho) {

        int filho = 2 * i + 1;

        if (
            filho + 1 < heap->tamanho &&
            heap->dados[filho + 1].distancia <
            heap->dados[filho].distancia
        ) {
            filho++;
        }

        if (ultimo.distancia <= heap->dados[filho].distancia) {
            break;
        }

        heap->dados[i] = heap->dados[filho];
        i = filho;
    }

    if (heap->tamanho > 0) {
        heap->dados[i] = ultimo;
    }

    return resultado;
}


int resolver(char **palavras, int n) {

    memset(tabela, 0, sizeof(tabela));

    Heap heap;

    heap.tamanho = 0;
    heap.capacidade = 1024;

    heap.dados = (Estado *)malloc(
        heap.capacidade * sizeof(Estado)
    );


    // Inicialização
    for (int i = 0; i < n; i++) {

        char *a = palavras[i];

        for (int j = 0; j < n; j++) {

            if (i == j) {
                continue;
            }

            char *b = palavras[j];

            int tamanhoA = strlen(a);

            if (strncmp(b, a, tamanhoA) == 0) {

                char *resto = b + tamanhoA;

                if (*resto != '\0') {

                    if (atualizar(resto, tamanhoA)) {

                        No *no = buscar(resto);

                        heap_inserir(
                            &heap,
                            tamanhoA,
                            no->resto
                        );
                    }
                }
            }
        }
    }


    int melhor = INT_MAX;

    while (heap.tamanho > 0) {

        Estado atual = heap_remover(&heap);

        int distancia = atual.distancia;

        char *resto = atual.resto;

        No *no = buscar(resto);

        if (no == NULL || distancia != no->distancia) {
            continue;
        }

        if (distancia >= melhor) {
            break;
        }

        int tamanhoResto = strlen(resto);

        for (int i = 0; i < n; i++) {

            char *palavra = palavras[i];

            int tamanhoPalavra = strlen(palavra);

            if (strcmp(resto, palavra) == 0) {

                int candidato = distancia + tamanhoResto;

                if (candidato < melhor) {
                    melhor = candidato;
                }
            }

            else if (
                strncmp(palavra, resto, tamanhoResto) == 0
            ) {

                char *novoResto = palavra + tamanhoResto;

                int novaDistancia =
                    distancia + tamanhoResto;

                if (atualizar(novoResto, novaDistancia)) {

                    No *novoNo = buscar(novoResto);

                    heap_inserir(
                        &heap,
                        novaDistancia,
                        novoNo->resto
                    );
                }
            }

            else if (
                strncmp(resto, palavra, tamanhoPalavra) == 0
            ) {

                char *novoResto = resto + tamanhoPalavra;

                int novaDistancia =
                    distancia + tamanhoPalavra;

                if (atualizar(novoResto, novaDistancia)) {

                    No *novoNo = buscar(novoResto);

                    heap_inserir(
                        &heap,
                        novaDistancia,
                        novoNo->resto
                    );
                }
            }
        }
    }


    // Liberação da memória
    for (int i = 0; i < TAM_HASH; i++) {

        No *atual = tabela[i];

        while (atual != NULL) {

            No *proximo = atual->proximo;

            free(atual->resto);
            free(atual);

            atual = proximo;
        }
    }

    free(heap.dados);

    return melhor == INT_MAX ? -1 : melhor;
}


//saida

int main() {

    int n;

    while (scanf("%d", &n) == 1 && n != 0) {

        char **palavras = (char **)malloc(
            n * sizeof(char *)
        );

        for (int i = 0; i < n; i++) {

            palavras[i] = (char *)malloc(10005);

            scanf("%10004s", palavras[i]);
        }

        int resultado = resolver(palavras, n);

        printf("%d\n", resultado);

        for (int i = 0; i < n; i++) {
            free(palavras[i]);
        }

        free(palavras);
    }

    return 0;
}