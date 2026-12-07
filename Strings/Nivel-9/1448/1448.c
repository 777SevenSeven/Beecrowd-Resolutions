/*
 * Beecrowd | 1448 - Telefone Sem Fio
 * Categoria: Strings | Nível 9 | Assunto: Contadores
 * Link: https://judge.beecrowd.com/pt/problems/view/1448
 */

#include <stdio.h>
#include <string.h>

#define MAX_N 100005

int main() {
    //variaveis
    int t;
    char original[MAX_N];
    char time1[MAX_N];
    char time2[MAX_N];

    scanf("%d", &t);
    getchar();

    //entrada
    for (int instancia = 1; instancia <= t; instancia++) {
        fgets(original, MAX_N, stdin);
        fgets(time1, MAX_N, stdin);
        fgets(time2, MAX_N, stdin);

        original[strcspn(original, "\r\n")] = '\0';
        time1[strcspn(time1, "\r\n")] = '\0';
        time2[strcspn(time2, "\r\n")] = '\0';

        int acertos1 = 0;
        int acertos2 = 0;
        int desempate = 0;

        //desenvolvimento
        int n = strlen(original);

        for (int i = 0; i < n; i++) {
            int certo1 = original[i] == time1[i];
            int certo2 = original[i] == time2[i];

            if (certo1)
                acertos1++;

            if (certo2)
                acertos2++;

            if (desempate == 0 && certo1 != certo2)
                desempate = certo1 ? 1 : 2;
        }

        //saida
        printf("Instancia %d\n", instancia);

        if (acertos1 > acertos2)
            printf("time 1\n");
        else if (acertos2 > acertos1)
            printf("time 2\n");
        else if (desempate == 1)
            printf("time 1\n");
        else if (desempate == 2)
            printf("time 2\n");
        else
            printf("empate\n");

        printf("\n");
    }

    return 0;
}