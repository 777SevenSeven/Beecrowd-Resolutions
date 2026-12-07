/*
 * Beecrowd | 1448 - Telefone Sem Fio
 * Categoria: Strings | Nível 9 | Assunto: Contadores
 * Link: https://judge.beecrowd.com/pt/problems/view/1448
 */

#include <iostream>
#include <string>
#include <limits>
using namespace std;

int main() {
    //variaveis
    int t;
    cin >> t;
    cin.ignore(numeric_limits<streamsize>::max(), '\n');

    //entrada
    for (int instancia = 1; instancia <= t; instancia++) {
        string original, time1, time2;

        getline(cin, original);
        getline(cin, time1);
        getline(cin, time2);

        int acertos1 = 0;
        int acertos2 = 0;
        int desempate = 0;

        //desenvolvimento
        for (int i = 0; i < (int)original.size(); i++) {
            bool certo1 = original[i] == time1[i];
            bool certo2 = original[i] == time2[i];

            if (certo1)
                acertos1++;

            if (certo2)
                acertos2++;

            if (desempate == 0 && certo1 != certo2)
                desempate = certo1 ? 1 : 2;
        }

        string vencedor;

        if (acertos1 > acertos2)
            vencedor = "time 1";
        else if (acertos2 > acertos1)
            vencedor = "time 2";
        else if (desempate == 1)
            vencedor = "time 1";
        else if (desempate == 2)
            vencedor = "time 2";
        else
            vencedor = "empate";

        //saida
        cout << "Instancia " << instancia << "\n";
        cout << vencedor << "\n\n";
    }

    return 0;
}