/*
 * Beecrowd | 1313 - Dicionário Portuñol
 * Categoria: Strings | Nível 9 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/1313
 */

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MAX_PALAVRA 100005

typedef struct {
    int filho[26];
} No;

int main()
{
    //variaveis
    int p, s;
    char palavra[MAX_PALAVRA];

    //entrada
    while (scanf("%d %d", &p, &s) == 2)
    {
        if (p == 0 && s == 0)
            break;

        //desenvolvimento
        int capacidadePrefixos = 1;
        int capacidadeSufixos = 1;

        No *triePrefixos = calloc(capacidadePrefixos, sizeof(No));
        No *trieSufixos = calloc(capacidadeSufixos, sizeof(No));

        int totalPrefixos = 1;
        int totalSufixos = 1;

        long long inicio[26] = {0};

        // Trie de prefixos
        for (int i = 0; i < p; i++)
        {
            scanf("%s", palavra);

            int no = 0;

            for (int j = 0; palavra[j] != '\0'; j++)
            {
                int c = palavra[j] - 'a';

                if (triePrefixos[no].filho[c] == 0)
                {
                    if (totalPrefixos == capacidadePrefixos)
                    {
                        capacidadePrefixos *= 2;
                        triePrefixos = realloc(
                            triePrefixos,
                            capacidadePrefixos * sizeof(No)
                        );

                        memset(
                            triePrefixos + totalPrefixos,
                            0,
                            (capacidadePrefixos - totalPrefixos) * sizeof(No)
                        );
                    }

                    triePrefixos[no].filho[c] = totalPrefixos++;
                }

                no = triePrefixos[no].filho[c];
            }
        }

        // Trie de sufixos
        for (int i = 0; i < s; i++)
        {
            scanf("%s", palavra);

            int no = 0;
            int profundidade = 0;

            for (int j = strlen(palavra) - 1; j >= 0; j--)
            {
                int c = palavra[j] - 'a';

                if (trieSufixos[no].filho[c] == 0)
                {
                    if (totalSufixos == capacidadeSufixos)
                    {
                        capacidadeSufixos *= 2;
                        trieSufixos = realloc(
                            trieSufixos,
                            capacidadeSufixos * sizeof(No)
                        );

                        memset(
                            trieSufixos + totalSufixos,
                            0,
                            (capacidadeSufixos - totalSufixos) * sizeof(No)
                        );
                    }

                    trieSufixos[no].filho[c] = totalSufixos++;

                    profundidade++;

                    if (profundidade >= 2)
                        inicio[c]++;
                }
                else
                {
                    no = trieSufixos[no].filho[c];
                    profundidade++;
                    continue;
                }

                no = trieSufixos[no].filho[c];
            }
        }

        long long quantidadeSufixos = totalSufixos - 1;
        long long resposta = 0;

        // Percurso iterativo da trie de prefixos
        typedef struct {
            int no;
            int profundidade;
        } Estado;

        Estado *pilha = malloc(totalPrefixos * sizeof(Estado));
        int topo = 0;

        pilha[topo++] = (Estado){0, 0};

        while (topo > 0)
        {
            Estado atual = pilha[--topo];

            int no = atual.no;
            int profundidade = atual.profundidade;

            if (profundidade > 0)
                resposta += quantidadeSufixos;

            for (int c = 0; c < 26; c++)
            {
                int filho = triePrefixos[no].filho[c];

                if (filho != 0)
                {
                    if (profundidade > 0)
                        resposta -= inicio[c];

                    pilha[topo++] = (Estado){
                        filho,
                        profundidade + 1
                    };
                }
            }
        }

        //saida
        printf("%lld\n", resposta);

        free(triePrefixos);
        free(trieSufixos);
        free(pilha);
    }

    return 0;
}