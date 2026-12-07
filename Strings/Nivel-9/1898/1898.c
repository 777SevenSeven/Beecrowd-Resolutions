/*
 * Beecrowd | 1898 - Soma de Propina
 * Categoria: Strings | Nível 9 | Assunto: String
 * Link: https://judge.beecrowd.com/pt/problems/view/1898
 */

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

//variaveis
char primeiro[100005];
char segundo[100005];
char valor1[100005];
char valor2[100005];
char cpf[12];
char restante[100005];

long long total;
long long reais;
long long centavos;

//desenvolvimento
void limpar(const char *texto, char *resultado) {
    int j = 0;

    for (int i = 0; texto[i] != '\0'; i++) {
        char c = texto[i];

        if ((c >= '0' && c <= '9') || c == '.') {
            resultado[j++] = c;
        }
    }

    resultado[j] = '\0';
}

long long paraCentavos(const char *valor) {
    char inteiro[100005];
    char decimal[3] = "00";

    int ponto = -1;
    int tamanho = strlen(valor);

    for (int i = 0; i < tamanho; i++) {
        if (valor[i] == '.') {
            ponto = i;
            break;
        }
    }

    if (ponto != -1) {
        strncpy(inteiro, valor, ponto);
        inteiro[ponto] = '\0';

        int j = 0;
        for (int i = ponto + 1; valor[i] != '\0' && j < 2; i++) {
            decimal[j++] = valor[i];
        }
    } else {
        strcpy(inteiro, valor);
    }

    if (inteiro[0] == '\0') {
        strcpy(inteiro, "0");
    }

    long long parteInteira = atoll(inteiro);
    long long parteDecimal = atoll(decimal);

    return parteInteira * 100 + parteDecimal;
}

int main() {
    //entrada
    fgets(primeiro, sizeof(primeiro), stdin);
    fgets(segundo, sizeof(segundo), stdin);

    primeiro[strcspn(primeiro, "\r\n")] = '\0';
    segundo[strcspn(segundo, "\r\n")] = '\0';

    //variaveis
    limpar(primeiro, valor1);
    limpar(segundo, valor2);

    int digitosCpf = 0;
    int j = 0;

    //desenvolvimento
    for (int i = 0; valor1[i] != '\0'; i++) {
        char c = valor1[i];

        if (c >= '0' && c <= '9') {
            if (digitosCpf < 11) {
                cpf[digitosCpf++] = c;
            } else {
                restante[j++] = c;
            }
        } else {
            restante[j++] = c;
        }
    }

    cpf[digitosCpf] = '\0';
    restante[j] = '\0';

    total = paraCentavos(restante) + paraCentavos(valor2);

    reais = total / 100;
    centavos = total % 100;

    //saida
    printf("cpf %s\n", cpf);
    printf("%lld.%02lld\n", reais, centavos);

    return 0;
}