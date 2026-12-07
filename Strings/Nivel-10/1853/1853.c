/*
 * Beecrowd | 1853 - O Jogo da Confiança de Daenerys
 * Categoria: Strings | Nível 10 | Assunto: Aho-Corasick, Grundy Number…
 * Link: https://judge.beecrowd.com/pt/problems/view/1853
 */

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

//variaveis
typedef struct {
    int **filhos;
    int *falha;
    int *proibido;
    int quantidade;
    int capacidade;
    int L;
} Automato;

void inicializar(Automato *a, int L) {
    a->L = L;
    a->quantidade = 0;
    a->capacidade = 16;

    a->filhos = malloc(a->capacidade * sizeof(int *));
    a->falha = malloc(a->capacidade * sizeof(int));
    a->proibido = calloc(a->capacidade, sizeof(int));

    a->filhos[0] = malloc(L * sizeof(int));

    for (int i = 0; i < L; i++) {
        a->filhos[0][i] = -1;
    }

    a->falha[0] = 0;
    a->quantidade = 1;
}

void adicionarEstado(Automato *a) {
    if (a->quantidade == a->capacidade) {
        a->capacidade *= 2;

        a->filhos = realloc(
            a->filhos,
            a->capacidade * sizeof(int *)
        );

        a->falha = realloc(
            a->falha,
            a->capacidade * sizeof(int)
        );

        a->proibido = realloc(
            a->proibido,
            a->capacidade * sizeof(int)
        );
    }

    int novo = a->quantidade++;

    a->filhos[novo] = malloc(a->L * sizeof(int));

    for (int i = 0; i < a->L; i++) {
        a->filhos[novo][i] = -1;
    }

    a->falha[novo] = 0;
    a->proibido[novo] = 0;
}

void liberarAutomato(Automato *a) {
    for (int i = 0; i < a->quantidade; i++) {
        free(a->filhos[i]);
    }

    free(a->filhos);
    free(a->falha);
    free(a->proibido);
}

//desenvolvimento
char *resolver(
    char **adjetivos,
    int D,
    char **strings,
    int *limites,
    int S,
    int L
) {
    Automato a;
    inicializar(&a, L);

    // Trie
    for (int i = 0; i < D; i++) {
        int estado = 0;

        for (int j = 0; adjetivos[i][j] != '\0'; j++) {
            int letra = adjetivos[i][j] - 'a';

            if (a.filhos[estado][letra] == -1) {
                a.filhos[estado][letra] = a.quantidade;
                adicionarEstado(&a);
            }

            estado = a.filhos[estado][letra];
        }

        a.proibido[estado] = 1;
    }

    // Aho-Corasick
    int *fila = malloc(a.quantidade * sizeof(int));
    int inicioFila = 0;
    int fimFila = 0;

    for (int letra = 0; letra < L; letra++) {
        int proximo = a.filhos[0][letra];

        if (proximo == -1) {
            a.filhos[0][letra] = 0;
        } else {
            fila[fimFila++] = proximo;
        }
    }

    while (inicioFila < fimFila) {
        int estado = fila[inicioFila++];

        if (a.proibido[a.falha[estado]]) {
            a.proibido[estado] = 1;
        }

        for (int letra = 0; letra < L; letra++) {
            int proximo = a.filhos[estado][letra];

            if (proximo == -1) {
                a.filhos[estado][letra] =
                    a.filhos[a.falha[estado]][letra];
            } else {
                a.falha[proximo] =
                    a.filhos[a.falha[estado]][letra];

                fila[fimFila++] = proximo;
            }
        }
    }

    free(fila);

    int quantidade = a.quantidade;

    // Grundy por estado do automato e quantidade de letras adicionadas
    int maxF = 0;

    for (int i = 0; i < S; i++) {
        if (limites[i] > maxF) {
            maxF = limites[i];
        }
    }

    int **grundy = malloc(quantidade * sizeof(int *));

    for (int i = 0; i < quantidade; i++) {
        grundy[i] = calloc(maxF + 1, sizeof(int));
    }

    for (int restantes = 1; restantes <= maxF; restantes++) {
        for (int estado = 0; estado < quantidade; estado++) {
            if (a.proibido[estado]) {
                continue;
            }

            int *vistos = calloc(L + 1, sizeof(int));

            for (int letra = 0; letra < L; letra++) {
                int proximo = a.filhos[estado][letra];

                int valor;

                if (a.proibido[proximo]) {
                    valor = 0;
                } else {
                    valor = grundy[proximo][restantes - 1];
                }

                if (valor <= L) {
                    vistos[valor] = 1;
                }
            }

            int g = 0;

            while (g <= L && vistos[g]) {
                g++;
            }

            grundy[estado][restantes] = g;

            free(vistos);
        }
    }

    // XOR dos Grundy de cada string
    int xorTotal = 0;

    for (int i = 0; i < S; i++) {
        int estado = 0;

        for (int j = 0; strings[i][j] != '\0'; j++) {
            estado = a.filhos[estado][strings[i][j] - 'a'];
        }

        xorTotal ^= grundy[estado][limites[i]];
    }

    for (int i = 0; i < quantidade; i++) {
        free(grundy[i]);
    }

    free(grundy);
    liberarAutomato(&a);

    return xorTotal ? "Tyrion" : "Daenerys";
}

//entrada
int main() {
    int D, L;

    //desenvolvimento
    while (scanf("%d %d", &D, &L) == 2) {
        char **adjetivos = malloc(D * sizeof(char *));

        for (int i = 0; i < D; i++) {
            adjetivos[i] = malloc(100005 * sizeof(char));
            scanf("%100004s", adjetivos[i]);
        }

        int S;
        scanf("%d", &S);

        char **strings = malloc(S * sizeof(char *));
        int *limites = malloc(S * sizeof(int));

        for (int i = 0; i < S; i++) {
            strings[i] = malloc(100005 * sizeof(char));

            scanf("%100004s %d", strings[i], &limites[i]);
        }

        //saida
        printf(
            "%s\n",
            resolver(adjetivos, D, strings, limites, S, L)
        );

        for (int i = 0; i < D; i++) {
            free(adjetivos[i]);
        }

        for (int i = 0; i < S; i++) {
            free(strings[i]);
        }

        free(adjetivos);
        free(strings);
        free(limites);
    }

    return 0;
}