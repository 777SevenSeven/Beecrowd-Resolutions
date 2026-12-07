/*
 * Beecrowd | 1667 - HTML
 * Categoria: Strings | Nível 9 | Assunto: String
 * Link: https://judge.beecrowd.com/pt/problems/view/1667
 */

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MAX_TAMANHO 1000000

int main() {
    //variaveis
    char token[MAX_TAMANHO];
    char linha[81];
    char *saida;

    int tamanhoLinha = 0;
    int tamanhoSaida = 0;
    int capacidadeSaida = MAX_TAMANHO;

    saida = (char *)malloc(capacidadeSaida);

    if (saida == NULL)
        return 1;

    linha[0] = '\0';

    //entrada
    while (scanf("%999999s", token) == 1) {

        //desenvolvimento
        int tamanhoToken = strlen(token);

        if (strcmp(token, "<br>") == 0) {
            if (tamanhoSaida + tamanhoLinha + 2 > capacidadeSaida) {
                capacidadeSaida *= 2;
                saida = (char *)realloc(saida, capacidadeSaida);
            }

            memcpy(saida + tamanhoSaida, linha, tamanhoLinha);
            tamanhoSaida += tamanhoLinha;
            saida[tamanhoSaida++] = '\n';

            linha[0] = '\0';
            tamanhoLinha = 0;
        }
        else if (strcmp(token, "<hr>") == 0) {
            if (tamanhoLinha > 0) {
                if (tamanhoSaida + tamanhoLinha + 2 > capacidadeSaida) {
                    capacidadeSaida *= 2;
                    saida = (char *)realloc(saida, capacidadeSaida);
                }

                memcpy(saida + tamanhoSaida, linha, tamanhoLinha);
                tamanhoSaida += tamanhoLinha;
                saida[tamanhoSaida++] = '\n';

                linha[0] = '\0';
                tamanhoLinha = 0;
            }

            if (tamanhoSaida + 81 > capacidadeSaida) {
                capacidadeSaida *= 2;
                saida = (char *)realloc(saida, capacidadeSaida);
            }

            memset(saida + tamanhoSaida, '-', 80);
            tamanhoSaida += 80;
            saida[tamanhoSaida++] = '\n';
        }
        else {
            if (tamanhoLinha == 0) {
                strcpy(linha, token);
                tamanhoLinha = tamanhoToken;
            }
            else if (tamanhoLinha + 1 + tamanhoToken <= 80) {
                linha[tamanhoLinha++] = ' ';
                strcpy(linha + tamanhoLinha, token);
                tamanhoLinha += tamanhoToken;
            }
            else {
                if (tamanhoSaida + tamanhoLinha + 2 > capacidadeSaida) {
                    capacidadeSaida *= 2;
                    saida = (char *)realloc(saida, capacidadeSaida);
                }

                memcpy(saida + tamanhoSaida, linha, tamanhoLinha);
                tamanhoSaida += tamanhoLinha;
                saida[tamanhoSaida++] = '\n';

                strcpy(linha, token);
                tamanhoLinha = tamanhoToken;
            }
        }
    }

    if (tamanhoLinha > 0) {
        if (tamanhoSaida + tamanhoLinha + 2 > capacidadeSaida) {
            capacidadeSaida *= 2;
            saida = (char *)realloc(saida, capacidadeSaida);
        }

        memcpy(saida + tamanhoSaida, linha, tamanhoLinha);
        tamanhoSaida += tamanhoLinha;
        saida[tamanhoSaida++] = '\n';
    }

    //saida
    fwrite(saida, 1, tamanhoSaida, stdout);

    free(saida);

    return 0;
}